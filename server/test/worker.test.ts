import { describe, expect, it, vi } from "vitest";
import type { VisionProvider } from "../src/services/provider";
import {
  WorkersAiBindingProvider,
  type WorkersAiRunner,
} from "../src/services/workersAiBinding";
import { createWorkerHandler } from "../src/worker";

const JPEG_BYTES = new Uint8Array([
  0xff, 0xd8, 0xff, 0xe0, 0x00, 0x10, 0x4a, 0x46,
]);
const BAD_BYTES = new Uint8Array([0x48, 0x65, 0x6c, 0x6c, 0x6f]);

const validExplainOutput = {
  outcome: "explained",
  whatThisIs: "an electricity bill",
  whatItSays: ["Sample one.", "Sample two.", "Sample three."],
  keyFacts: [{ label: "Amount", value: "₹500" }],
  whatYouMayNeedToDo: ["You may need to pay by the due date."],
  whereToVerify: [{ name: "Electricity office", contact: "1912" }],
  notSureAbout: [],
  refusalCategory: "",
  refusalMessage: "",
};

const validFollowUpOutput = {
  outcome: "answered",
  answer: "The due date shown is 20 December 2026.",
  notSureAbout: [],
  refusalCategory: "",
  refusalMessage: "",
};

const validContext = {
  outcome: "explained",
  language: "hi",
  whatThisIs: "an electricity bill",
  whatItSays: ["Sample one.", "Sample two.", "Sample three."],
  keyFacts: [{ label: "Amount", value: "₹500" }],
  whatYouMayNeedToDo: ["You may need to pay by the due date."],
  whereToVerify: [{ name: "Electricity office", contact: "1912" }],
  notSureAbout: [],
};

const okProvider: VisionProvider = {
  explain: async () => validExplainOutput,
  followUp: async () => validFollowUpOutput,
};

function makeEnv(overrides: Partial<Cloudflare.Env> = {}): Cloudflare.Env {
  return {
    AI: {
      run: async () => ({ response: JSON.stringify(validExplainOutput) }),
    } as unknown as Ai,
    ASSETS: {
      fetch: async (req: RequestInfo | URL) =>
        new Response(`asset:${typeof req === "string" ? req : req instanceof URL ? req.href : req.url}`, {
          status: 200,
        }),
    } as unknown as Fetcher,
    GEMINI_MODEL: "gemini-2.5-flash-lite" as Cloudflare.Env["GEMINI_MODEL"],
    CLOUDFLARE_AI_MODEL: "@cf/meta/llama-4-scout-17b-16e-instruct",
    EXPLAINER_PROVIDER: "gemini",
    MAX_IMAGE_BYTES: "5242880",
    MODEL_TIMEOUT_MS: "15000",
    CORS_ORIGIN: "https://kaagazsaathi.pages.dev",
    ...overrides,
  };
}

function makeCtx(): ExecutionContext {
  return {
    waitUntil: () => {},
    passThroughOnException: () => {},
  } as unknown as ExecutionContext;
}

function makeExplainRequest(
  bytes: Uint8Array | null,
  opts: { mimeType?: string; language?: string } = {},
): Request {
  const form = new FormData();
  if (bytes) {
    const file = new File([Buffer.from(bytes)], "doc.jpg", {
      type: opts.mimeType ?? "image/jpeg",
    });
    form.set("image", file);
  }
  if (opts.language !== undefined) {
    form.set("language", opts.language);
  }
  return new Request("https://kaagazsaathi.example/api/explain", {
    method: "POST",
    body: form,
  });
}

describe("Cloudflare Worker fetch handler", () => {
  it("GET /api/health returns ok with security headers", async () => {
    const worker = createWorkerHandler({ provider: okProvider });
    const res = await worker.fetch!(
      new Request("https://kaagazsaathi.example/api/health"),
      makeEnv(),
      makeCtx(),
    );

    expect(res.status).toBe(200);
    expect(res.headers.get("X-Content-Type-Options")).toBe("nosniff");
    expect(res.headers.get("Referrer-Policy")).toBe("no-referrer");
    expect(await res.json()).toEqual({ status: "ok" });
  });

  it("POST /api/explain explains a valid JPEG defaulting to Hindi", async () => {
    const worker = createWorkerHandler({ provider: okProvider });
    const res = await worker.fetch!(
      makeExplainRequest(JPEG_BYTES),
      makeEnv(),
      makeCtx(),
    );

    expect(res.status).toBe(200);
    const body = (await res.json()) as {
      status: string;
      result: { outcome: string; language: string };
    };
    expect(body.status).toBe("ok");
    expect(body.result.outcome).toBe("explained");
    expect(body.result.language).toBe("hi");
  });

  it("POST /api/explain honours the English language toggle", async () => {
    const worker = createWorkerHandler({ provider: okProvider });
    const res = await worker.fetch!(
      makeExplainRequest(JPEG_BYTES, { language: "en" }),
      makeEnv(),
      makeCtx(),
    );

    expect(res.status).toBe(200);
    const body = (await res.json()) as {
      result: { language: string };
    };
    expect(body.result.language).toBe("en");
  });

  it("POST /api/explain returns 413 TOO_LARGE when the file exceeds MAX_IMAGE_BYTES", async () => {
    const worker = createWorkerHandler({ provider: okProvider });
    const res = await worker.fetch!(
      makeExplainRequest(JPEG_BYTES),
      makeEnv({ MAX_IMAGE_BYTES: "4" as Cloudflare.Env["MAX_IMAGE_BYTES"] }),
      makeCtx(),
    );

    expect(res.status).toBe(413);
    const body = (await res.json()) as { code: string };
    expect(body.code).toBe("TOO_LARGE");
  });

  it("POST /api/explain rejects spoofed magic bytes with 400 INVALID_INPUT", async () => {
    const worker = createWorkerHandler({ provider: okProvider });
    const res = await worker.fetch!(
      makeExplainRequest(BAD_BYTES, { mimeType: "image/jpeg" }),
      makeEnv(),
      makeCtx(),
    );

    expect(res.status).toBe(400);
    const body = (await res.json()) as { code: string };
    expect(body.code).toBe("INVALID_INPUT");
  });

  it("POST /api/explain rejects unsupported MIME types with 400 INVALID_INPUT", async () => {
    const worker = createWorkerHandler({ provider: okProvider });
    const res = await worker.fetch!(
      makeExplainRequest(JPEG_BYTES, { mimeType: "application/pdf" }),
      makeEnv(),
      makeCtx(),
    );

    expect(res.status).toBe(400);
    const body = (await res.json()) as { code: string };
    expect(body.code).toBe("INVALID_INPUT");
  });

  it("POST /api/follow-up answers questions and caps history at 6 turns", async () => {
    let seenHistoryLen = -1;
    const provider: VisionProvider = {
      explain: async () => validExplainOutput,
      followUp: async (input) => {
        seenHistoryLen = input.history.length;
        return validFollowUpOutput;
      },
    };
    const worker = createWorkerHandler({ provider });

    const turns = Array.from({ length: 8 }, (_, i) => ({
      question: `Q${i + 1}`,
      answer: `A${i + 1}`,
    }));
    const form = new FormData();
    form.set(
      "image",
      new File([Buffer.from(JPEG_BYTES)], "doc.jpg", { type: "image/jpeg" }),
    );
    form.set("language", "en");
    form.set("question", "What is the due date?");
    form.set("context", JSON.stringify(validContext));
    form.set("history", JSON.stringify(turns));

    const res = await worker.fetch!(
      new Request("https://kaagazsaathi.example/api/follow-up", {
        method: "POST",
        body: form,
      }),
      makeEnv(),
      makeCtx(),
    );

    expect(res.status).toBe(200);
    expect(seenHistoryLen).toBe(6);
    const body = (await res.json()) as {
      status: string;
      result: { outcome: string; language: string; answer: string };
    };
    expect(body.status).toBe("ok");
    expect(body.result.outcome).toBe("answered");
    expect(body.result.language).toBe("en");
    expect(body.result.answer).toContain("20 December 2026");
  });

  it("uses native env.AI WorkersAiBindingProvider when GEMINI_API_KEY is absent", async () => {
    const runSpy = vi.fn<WorkersAiRunner["run"]>(async () => ({
      response: JSON.stringify(validExplainOutput),
    }));
    const worker = createWorkerHandler();
    const res = await worker.fetch!(
      makeExplainRequest(JPEG_BYTES),
      makeEnv({
        AI: { run: runSpy } as unknown as Ai,
      }),
      makeCtx(),
    );

    expect(res.status).toBe(200);
    expect(runSpy).toHaveBeenCalledTimes(1);
    expect(runSpy.mock.calls[0]?.[0]).toBe(
      "@cf/meta/llama-4-scout-17b-16e-instruct",
    );
  });

  it("falls back to WorkersAiBindingProvider when primary Gemini provider fails", async () => {
    const runSpy = vi.fn<WorkersAiRunner["run"]>(async () => ({
      response: JSON.stringify(validExplainOutput),
    }));
    const failingPrimary: VisionProvider = {
      explain: async () => {
        throw new Error("API key not valid");
      },
      followUp: async () => {
        throw new Error("API key not valid");
      },
    };
    const worker = createWorkerHandler({
      provider: failingPrimary,
      fallbackProvider: new WorkersAiBindingProvider({ run: runSpy }),
    });

    const res = await worker.fetch!(
      makeExplainRequest(JPEG_BYTES),
      makeEnv(),
      makeCtx(),
    );

    expect(res.status).toBe(200);
    expect(runSpy).toHaveBeenCalledTimes(1);
  });

  it("delegates non-API routes to env.ASSETS", async () => {
    const worker = createWorkerHandler({ provider: okProvider });
    const res = await worker.fetch!(
      new Request("https://kaagazsaathi.example/about"),
      makeEnv(),
      makeCtx(),
    );

    expect(res.status).toBe(200);
    expect(await res.text()).toBe("asset:https://kaagazsaathi.example/about");
  });

  it("allows CORS from https://kaagazsaathi.pages.dev and Pages previews, and rejects unknown origins", async () => {
    const worker = createWorkerHandler({ provider: okProvider });

    const preflight = await worker.fetch!(
      new Request("https://kaagazsaathi.murliprajapati228.workers.dev/api/explain", {
        method: "OPTIONS",
        headers: { Origin: "https://kaagazsaathi.pages.dev" },
      }),
      makeEnv(),
      makeCtx(),
    );
    expect(preflight.status).toBe(204);
    expect(preflight.headers.get("Access-Control-Allow-Origin")).toBe(
      "https://kaagazsaathi.pages.dev",
    );

    const previewRes = await worker.fetch!(
      new Request("https://kaagazsaathi.murliprajapati228.workers.dev/api/health", {
        headers: { Origin: "https://abc123.kaagazsaathi.pages.dev" },
      }),
      makeEnv(),
      makeCtx(),
    );
    expect(previewRes.status).toBe(200);
    expect(previewRes.headers.get("Access-Control-Allow-Origin")).toBe(
      "https://abc123.kaagazsaathi.pages.dev",
    );

    const untrustedRes = await worker.fetch!(
      new Request("https://kaagazsaathi.murliprajapati228.workers.dev/api/health", {
        headers: { Origin: "https://evil.example" },
      }),
      makeEnv(),
      makeCtx(),
    );
    expect(untrustedRes.status).toBe(200);
    expect(untrustedRes.headers.get("Access-Control-Allow-Origin")).toBeNull();
  });
});

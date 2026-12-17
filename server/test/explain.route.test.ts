import { describe, expect, it } from "vitest";
import request from "supertest";
import { createApp } from "../src/app";
import { loadConfig } from "../src/config";
import type { VisionProvider } from "../src/services/provider";

const JPEG = Buffer.from([0xff, 0xd8, 0xff, 0xe0, 0x00, 0x10, 0x4a, 0x46]);
const NOT_AN_IMAGE = Buffer.from("hello world, definitely not an image");

const validOutput = {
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

const validFollowUpAnswer = {
  outcome: "answered",
  answer: "The due date shown is 20 December 2026.",
  notSureAbout: [],
  refusalCategory: "",
  refusalMessage: "",
};

const validFollowUpRefusal = {
  outcome: "refused",
  answer: "",
  notSureAbout: [],
  refusalCategory: "medical",
  refusalMessage: "I cannot give medical advice. Please ask a doctor.",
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

function makeApp(
  provider: VisionProvider,
  overrides: Partial<ReturnType<typeof loadConfig>> = {},
  rateLimitEnabled = false,
  fallbackProvider?: VisionProvider,
) {
  const config = {
    ...loadConfig({
      NODE_ENV: "test",
      EXPLAINER_PROVIDER: "mock",
      GEMINI_API_KEY: "",
    }),
    ...overrides,
  };
  return createApp({
    config,
    provider,
    fallbackProvider,
    rateLimitEnabled,
    staticDir: null,
  });
}

const okProvider: VisionProvider = {
  explain: async () => validOutput,
  followUp: async () => validFollowUpAnswer,
};

describe("POST /api/explain", () => {
  it("GET /api/health responds ok", async () => {
    const res = await request(makeApp(okProvider)).get("/api/health");
    expect(res.status).toBe(200);
    expect(res.body).toEqual({ status: "ok" });
  });

  it("explains a valid image, defaulting to Hindi", async () => {
    const res = await request(makeApp(okProvider))
      .post("/api/explain")
      .attach("image", JPEG, { filename: "doc.jpg", contentType: "image/jpeg" });
    expect(res.status).toBe(200);
    expect(res.body.status).toBe("ok");
    expect(res.body.result.outcome).toBe("explained");
    expect(res.body.result.language).toBe("hi");
  });

  it("honours the English language toggle", async () => {
    const res = await request(makeApp(okProvider))
      .post("/api/explain")
      .field("language", "en")
      .attach("image", JPEG, { filename: "doc.jpg", contentType: "image/jpeg" });
    expect(res.status).toBe(200);
    expect(res.body.result.language).toBe("en");
  });

  it("returns 400 INVALID_INPUT when the image is missing", async () => {
    const res = await request(makeApp(okProvider))
      .post("/api/explain")
      .field("language", "hi");
    expect(res.status).toBe(400);
    expect(res.body.code).toBe("INVALID_INPUT");
  });

  it("returns 400 for an unsupported language", async () => {
    const res = await request(makeApp(okProvider))
      .post("/api/explain")
      .field("language", "fr")
      .attach("image", JPEG, { filename: "doc.jpg", contentType: "image/jpeg" });
    expect(res.status).toBe(400);
    expect(res.body.code).toBe("INVALID_INPUT");
  });

  it("rejects a spoofed image (bad magic bytes)", async () => {
    const res = await request(makeApp(okProvider))
      .post("/api/explain")
      .attach("image", NOT_AN_IMAGE, {
        filename: "doc.jpg",
        contentType: "image/jpeg",
      });
    expect(res.status).toBe(400);
    expect(res.body.code).toBe("INVALID_INPUT");
  });

  it("rejects an unsupported mime type", async () => {
    const res = await request(makeApp(okProvider))
      .post("/api/explain")
      .attach("image", JPEG, {
        filename: "doc.pdf",
        contentType: "application/pdf",
      });
    expect(res.status).toBe(400);
    expect(res.body.code).toBe("INVALID_INPUT");
  });

  it("returns 413 TOO_LARGE when the image exceeds the limit", async () => {
    const res = await request(makeApp(okProvider, { maxImageBytes: 4 }))
      .post("/api/explain")
      .attach("image", JPEG, { filename: "doc.jpg", contentType: "image/jpeg" });
    expect(res.status).toBe(413);
    expect(res.body.code).toBe("TOO_LARGE");
  });

  it("returns 502 BAD_MODEL_OUTPUT on malformed model JSON", async () => {
    const res = await request(
      makeApp({
        explain: async () => "not json",
        followUp: async () => validFollowUpAnswer,
      }),
    )
      .post("/api/explain")
      .attach("image", JPEG, { filename: "doc.jpg", contentType: "image/jpeg" });
    expect(res.status).toBe(502);
    expect(res.body.code).toBe("BAD_MODEL_OUTPUT");
  });

  it("passes refusals through as 200 ok", async () => {
    const res = await request(
      makeApp({
        explain: async () => ({
          ...validOutput,
          outcome: "refused",
          whatThisIs: "",
          whatItSays: [],
          keyFacts: [],
          whatYouMayNeedToDo: [],
          whereToVerify: [],
          refusalCategory: "medical",
          refusalMessage: "This looks like a medical document.",
        }),
        followUp: async () => validFollowUpAnswer,
      }),
    )
      .post("/api/explain")
      .attach("image", JPEG, { filename: "doc.jpg", contentType: "image/jpeg" });
    expect(res.status).toBe(200);
    expect(res.body.result.outcome).toBe("refused");
    expect(res.body.result.category).toBe("medical");
  });

  it("returns 503 MODEL_UNAVAILABLE when the provider fails", async () => {
    const res = await request(
      makeApp({
        explain: async () => {
          throw new Error("upstream down");
        },
        followUp: async () => validFollowUpAnswer,
      }),
    )
      .post("/api/explain")
      .attach("image", JPEG, { filename: "doc.jpg", contentType: "image/jpeg" });
    expect(res.status).toBe(503);
    expect(res.body.code).toBe("MODEL_UNAVAILABLE");
  });

  it("returns 429 RATE_LIMITED when the limiter is exceeded", async () => {
    const app = makeApp(okProvider, { rateLimitMax: 1 }, true);
    const first = await request(app)
      .post("/api/explain")
      .attach("image", JPEG, { filename: "doc.jpg", contentType: "image/jpeg" });
    expect(first.status).toBe(200);
    const second = await request(app)
      .post("/api/explain")
      .attach("image", JPEG, { filename: "doc.jpg", contentType: "image/jpeg" });
    expect(second.status).toBe(429);
    expect(second.body.code).toBe("RATE_LIMITED");
  });
});

function followUpRequest(
  app: ReturnType<typeof makeApp>,
  fields: {
    question?: string;
    language?: string;
    context?: string;
    history?: string;
  } = {},
) {
  let req = request(app)
    .post("/api/follow-up")
    .field("language", fields.language ?? "hi")
    .field("question", fields.question ?? "What is the due date?")
    .field("context", fields.context ?? JSON.stringify(validContext))
    .attach("image", JPEG, { filename: "doc.jpg", contentType: "image/jpeg" });
  if (fields.history !== undefined) {
    req = req.field("history", fields.history);
  }
  return req;
}

describe("POST /api/follow-up", () => {
  it("answers a valid follow-up question and defaults to Hindi", async () => {
    const res = await followUpRequest(makeApp(okProvider));
    expect(res.status).toBe(200);
    expect(res.body.status).toBe("ok");
    expect(res.body.result.outcome).toBe("answered");
    expect(res.body.result.language).toBe("hi");
    expect(res.body.result.answer).toContain("20 December 2026");
  });

  it("honours the English language toggle", async () => {
    const res = await followUpRequest(makeApp(okProvider), { language: "en" });
    expect(res.status).toBe(200);
    expect(res.body.result.language).toBe("en");
  });

  it("returns 400 INVALID_INPUT when the image is missing", async () => {
    const res = await request(makeApp(okProvider))
      .post("/api/follow-up")
      .field("language", "hi")
      .field("question", "What is the due date?")
      .field("context", JSON.stringify(validContext));
    expect(res.status).toBe(400);
    expect(res.body.code).toBe("INVALID_INPUT");
  });

  it("returns 400 for an empty question", async () => {
    const res = await followUpRequest(makeApp(okProvider), { question: "" });
    expect(res.status).toBe(400);
    expect(res.body.code).toBe("INVALID_INPUT");
  });

  it("returns 400 when the explanation context is invalid", async () => {
    const res = await followUpRequest(makeApp(okProvider), { context: "{}" });
    expect(res.status).toBe(400);
    expect(res.body.code).toBe("INVALID_INPUT");
  });

  it("returns 400 when the history is malformed", async () => {
    const res = await followUpRequest(makeApp(okProvider), {
      history: "not json",
    });
    expect(res.status).toBe(400);
    expect(res.body.code).toBe("INVALID_INPUT");
  });

  it("keeps only the most recent history turns", async () => {
    const turns = Array.from({ length: 8 }, (_, i) => ({
      question: `Question ${i + 1}`,
      answer: `Answer ${i + 1}`,
    }));
    let receivedHistoryLength = -1;
    const provider: VisionProvider = {
      explain: async () => validOutput,
      followUp: async (input) => {
        receivedHistoryLength = input.history.length;
        return validFollowUpAnswer;
      },
    };
    const res = await followUpRequest(makeApp(provider), {
      history: JSON.stringify(turns),
    });
    expect(res.status).toBe(200);
    expect(receivedHistoryLength).toBe(6);
  });

  it("passes follow-up refusals through as 200 ok", async () => {
    const provider: VisionProvider = {
      explain: async () => validOutput,
      followUp: async () => validFollowUpRefusal,
    };
    const res = await followUpRequest(makeApp(provider));
    expect(res.status).toBe(200);
    expect(res.body.result.outcome).toBe("refused");
    expect(res.body.result.category).toBe("medical");
  });

  it("returns 502 BAD_MODEL_OUTPUT on malformed follow-up output", async () => {
    const provider: VisionProvider = {
      explain: async () => validOutput,
      followUp: async () => ({ outcome: "answered", answer: "" }),
    };
    const res = await followUpRequest(makeApp(provider));
    expect(res.status).toBe(502);
    expect(res.body.code).toBe("BAD_MODEL_OUTPUT");
  });

  it("returns 503 MODEL_UNAVAILABLE when the follow-up provider fails", async () => {
    const provider: VisionProvider = {
      explain: async () => validOutput,
      followUp: async () => {
        throw new Error("upstream down");
      },
    };
    const res = await followUpRequest(makeApp(provider));
    expect(res.status).toBe(503);
    expect(res.body.code).toBe("MODEL_UNAVAILABLE");
  });

  it("routes /api/explain and /api/follow-up to fallbackProvider when primary fails", async () => {
    const failingPrimary: VisionProvider = {
      explain: async () => {
        const err = new Error("API key invalid") as Error & { status?: number };
        err.status = 401;
        throw err;
      },
      followUp: async () => {
        const err = new Error("API key invalid") as Error & { status?: number };
        err.status = 401;
        throw err;
      },
    };
    const app = makeApp(failingPrimary, {}, false, okProvider);

    const explainRes = await request(app)
      .post("/api/explain")
      .attach("image", JPEG, { filename: "doc.jpg", contentType: "image/jpeg" });
    expect(explainRes.status).toBe(200);
    expect(explainRes.body.result.outcome).toBe("explained");

    const followRes = await followUpRequest(app);
    expect(followRes.status).toBe(200);
    expect(followRes.body.result.outcome).toBe("answered");
  });
});

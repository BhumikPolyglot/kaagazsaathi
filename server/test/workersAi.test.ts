import { describe, expect, it } from "vitest";
import { loadConfig } from "../src/config";
import {
  DOCUMENT_KNOWLEDGE_BASE,
  formatRagBlock,
  retrieveRagContext,
} from "../src/services/rag";
import {
  WorkersAiError,
  WorkersAiProvider,
} from "../src/services/workersAi";
import type { ExplainInput, FollowUpInput } from "../src/services/provider";

const explainInput: ExplainInput = {
  imageBase64: "AAAA",
  mimeType: "image/jpeg",
  language: "hi",
};

const followUpInput: FollowUpInput = {
  imageBase64: "AAAA",
  mimeType: "image/png",
  language: "en",
  question: "What is the due date on this electricity bill?",
  context: {
    outcome: "explained",
    language: "en",
    whatThisIs: "an electricity bill",
    whatItSays: ["The bill shows ₹500 due."],
    keyFacts: [{ label: "Amount", value: "₹500" }],
    whatYouMayNeedToDo: ["You may need to pay by the due date."],
    whereToVerify: [{ name: "Electricity Department" }],
    notSureAbout: [],
  },
  history: [],
};

describe("RAG knowledge base & retrieval", () => {
  it("contains no phone numbers or URLs that could leak into invented contacts", () => {
    for (const chunk of DOCUMENT_KNOWLEDGE_BASE) {
      expect(chunk.guidance).not.toMatch(/https?:\/\//i);
      expect(chunk.guidance).not.toMatch(/\b\d{4,}\b/);
    }
  });

  it("retrieves relevant chunks for utility bills and legal boundaries", () => {
    const billChunks = retrieveRagContext({
      query: "electricity bill due date amount payment",
      language: "en",
      limit: 2,
    });
    expect(billChunks[0]?.id).toBe("utility-bills");

    const legalChunks = retrieveRagContext({
      query: "court order legal contract",
      language: "en",
      limit: 2,
    });
    expect(legalChunks[0]?.id).toBe("legal-refusal-boundary");

    const formatted = formatRagBlock(billChunks);
    expect(formatted).toContain("RETRIEVED REFERENCE GUIDANCE");
  });
});

describe("WorkersAiProvider", () => {
  it("validates accountId, apiToken and model identifiers against injection", () => {
    expect(
      () =>
        new WorkersAiProvider({
          accountId: "../evil",
          apiToken: "tok_123",
          model: "@cf/meta/llama-3.2-11b-vision-instruct",
        }),
    ).toThrow(/account ID/i);

    expect(
      () =>
        new WorkersAiProvider({
          accountId: "acct_1234",
          apiToken: "   ",
          model: "@cf/meta/llama-3.2-11b-vision-instruct",
        }),
    ).toThrow(/token/i);

    expect(
      () =>
        new WorkersAiProvider({
          accountId: "acct_1234",
          apiToken: "tok_123",
          model: "@cf/meta/../../secrets",
        }),
    ).toThrow(/model/i);
  });

  it("sends Gemini prompt, RAG guidance, base64 image and json_schema to Cloudflare REST API", async () => {
    let capturedUrl = "";
    let capturedAuth = "";
    let capturedBody: Record<string, unknown> = {};

    const mockFetch: typeof fetch = async (input, init) => {
      capturedUrl = String(input);
      const headers = (init?.headers ?? {}) as Record<string, string>;
      capturedAuth = headers.Authorization ?? "";
      capturedBody = JSON.parse(String(init?.body ?? "{}")) as Record<string, unknown>;
      return new Response(
        JSON.stringify({
          success: true,
          result: {
            response: JSON.stringify({
              outcome: "explained",
              whatThisIs: "एक बिजली बिल",
              whatItSays: ["बिल में ₹500 देय हैं।"],
              keyFacts: [],
              whatYouMayNeedToDo: [],
              whereToVerify: [],
              notSureAbout: [],
              refusalCategory: "",
              refusalMessage: "",
            }),
          },
        }),
        { status: 200, headers: { "Content-Type": "application/json" } },
      );
    };

    const provider = new WorkersAiProvider({
      accountId: "acct_test_123",
      apiToken: "cf_secret_token",
      model: "@cf/meta/llama-3.2-11b-vision-instruct",
      fetchFn: mockFetch,
    });

    const out = await provider.explain(explainInput);
    expect(typeof out).toBe("string");
    expect(capturedUrl).toBe(
      "https://api.cloudflare.com/client/v4/accounts/acct_test_123/ai/run/%40cf/meta/llama-3.2-11b-vision-instruct",
    );
    expect(capturedAuth).toBe("Bearer cf_secret_token");

    const messages = capturedBody.messages as Array<{
      role: string;
      content: unknown;
    }>;
    expect(messages[0]?.role).toBe("system");
    expect(String(messages[0]?.content)).toContain("RETRIEVED REFERENCE GUIDANCE");
    expect(String(messages[0]?.content)).toContain("GROUNDING AND SAFETY RULES");

    const userParts = messages[1]?.content as Array<Record<string, unknown>>;
    expect(userParts[1]).toEqual({
      type: "image_url",
      image_url: { url: "data:image/jpeg;base64,AAAA" },
    });

    const responseFormat = capturedBody.response_format as Record<string, unknown>;
    expect(responseFormat.type).toBe("json_schema");
  });

  it("includes <rag_context> in followUp requests and supports chat.completion choices format", async () => {
    let capturedUserPrompt = "";

    const mockFetch: typeof fetch = async (_input, init) => {
      const body = JSON.parse(String(init?.body ?? "{}")) as {
        messages: Array<{ content: Array<{ text?: string }> }>;
      };
      capturedUserPrompt = body.messages[1]?.content[0]?.text ?? "";
      return new Response(
        JSON.stringify({
          choices: [
            {
              message: {
                content: {
                  outcome: "answered",
                  answer: "The due date is not shown.",
                  notSureAbout: [],
                  refusalCategory: "",
                  refusalMessage: "",
                },
              },
            },
          ],
        }),
        { status: 200, headers: { "Content-Type": "application/json" } },
      );
    };

    const provider = new WorkersAiProvider({
      accountId: "acct_test_123",
      apiToken: "cf_secret_token",
      model: "@cf/meta/llama-4-scout-17b-16e-instruct",
      fetchFn: mockFetch,
    });

    const res = (await provider.followUp(followUpInput)) as Record<string, unknown>;
    expect(res.outcome).toBe("answered");
    expect(capturedUserPrompt).toContain("<rag_context>");
    expect(capturedUserPrompt).toContain("Utility Bills");
    expect(capturedUserPrompt).toContain("<question>");
  });

  it("rejects unsupported mimeType and never leaks API token in error messages", async () => {
    const provider = new WorkersAiProvider({
      accountId: "acct_test_123",
      apiToken: "super_secret_cf_token_value",
      model: "@cf/meta/llama-3.2-11b-vision-instruct",
      fetchFn: async () => new Response("Unauthorized", { status: 401 }),
    });

    await expect(
      provider.explain({ ...explainInput, mimeType: "image/svg+xml" }),
    ).rejects.toMatchObject({ status: "INVALID_MIME" });

    try {
      await provider.explain(explainInput);
      expect.unreachable();
    } catch (err) {
      expect(err).toBeInstanceOf(WorkersAiError);
      expect((err as WorkersAiError).status).toBe(401);
      expect((err as Error).message).not.toContain("super_secret_cf_token_value");
    }
  });
});

describe("loadConfig Cloudflare fallback config", () => {
  it("allows starting without GEMINI_API_KEY when Cloudflare credentials are configured", () => {
    const cfg = loadConfig({
      NODE_ENV: "production",
      CLOUDFLARE_ACCOUNT_ID: "acct_1234",
      CLOUDFLARE_API_TOKEN: "cf_tok_1234",
    });
    expect(cfg.provider).toBe("gemini");
    expect(cfg.geminiApiKey).toBe("");
    expect(cfg.cloudflareAccountId).toBe("acct_1234");
    expect(cfg.cloudflareAiModel).toBe("@cf/meta/llama-3.2-11b-vision-instruct");
  });

  it("throws if neither GEMINI_API_KEY nor Cloudflare credentials are present in gemini mode", () => {
    expect(() =>
      loadConfig({ NODE_ENV: "production", EXPLAINER_PROVIDER: "gemini" }),
    ).toThrow(/GEMINI_API_KEY/);
  });
});

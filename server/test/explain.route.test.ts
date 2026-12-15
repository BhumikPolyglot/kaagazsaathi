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

function makeApp(
  provider: VisionProvider,
  overrides: Partial<ReturnType<typeof loadConfig>> = {},
  rateLimitEnabled = false,
) {
  const config = {
    ...loadConfig({
      NODE_ENV: "test",
      EXPLAINER_PROVIDER: "mock",
      GEMINI_API_KEY: "",
    }),
    ...overrides,
  };
  return createApp({ config, provider, rateLimitEnabled, staticDir: null });
}

const okProvider: VisionProvider = {
  explain: async () => validOutput,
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
      makeApp({ explain: async () => "not json" }),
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

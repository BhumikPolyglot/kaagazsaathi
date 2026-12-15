import { describe, expect, it } from "vitest";
import {
  Explainer,
  ModelOutputError,
  ModelUnavailableError,
} from "../src/services/explainer";
import type { ExplainInput, VisionProvider } from "../src/services/provider";
import { normalizeModelOutput } from "../src/services/parse";

const input: ExplainInput = {
  imageBase64: "AAAA",
  mimeType: "image/jpeg",
  language: "hi",
};

const validExplanation = {
  outcome: "explained",
  whatThisIs: "एक बिजली बिल",
  whatItSays: ["बिल में 500 रुपये देय हैं।", "देय तिथि 20 दिसंबर है।", "यह बिल जनवरी तक का है।"],
  keyFacts: [{ label: "राशि", value: "₹500" }],
  whatYouMayNeedToDo: ["आपको बिल का भुगतान करना पड़ सकता है।"],
  whereToVerify: [{ name: "बिजली विभाग कार्यालय", contact: "1912" }],
  notSureAbout: [],
  refusalCategory: "",
  refusalMessage: "",
};

const validRefusal = {
  outcome: "refused",
  whatThisIs: "",
  whatItSays: [],
  keyFacts: [],
  whatYouMayNeedToDo: [],
  whereToVerify: [],
  notSureAbout: [],
  refusalCategory: "medical",
  refusalMessage: "मेडिकल दस्तावेज़ के लिए डॉक्टर से पूछें।",
};

class StaticProvider implements VisionProvider {
  constructor(private readonly response: unknown | (() => Promise<unknown>)) {}
  async explain(): Promise<unknown> {
    return typeof this.response === "function"
      ? (this.response as () => Promise<unknown>)()
      : this.response;
  }
}

describe("normalizeModelOutput", () => {
  it("normalizes a valid explanation and enforces requested language", () => {
    const result = normalizeModelOutput(validExplanation, "hi");
    expect(result.ok).toBe(true);
    if (!result.ok) return;
    expect(result.result.outcome).toBe("explained");
    expect(result.result.language).toBe("hi");
  });

  it("accepts fenced JSON text from the model", () => {
    const fenced = "```json\n" + JSON.stringify(validExplanation) + "\n```";
    expect(normalizeModelOutput(fenced, "en").ok).toBe(true);
  });

  it("normalizes a valid refusal", () => {
    const result = normalizeModelOutput(validRefusal, "en");
    expect(result.ok).toBe(true);
    if (!result.ok) return;
    expect(result.result.outcome).toBe("refused");
    if (result.result.outcome !== "refused") return;
    expect(result.result.category).toBe("medical");
    expect(result.result.language).toBe("en");
  });

  it("rejects malformed JSON", () => {
    expect(normalizeModelOutput("not json at all", "hi").ok).toBe(false);
  });

  it("rejects an explanation without bullets", () => {
    expect(
      normalizeModelOutput({ ...validExplanation, whatItSays: [] }, "hi").ok,
    ).toBe(false);
  });

  it("rejects a refusal without a valid category", () => {
    expect(
      normalizeModelOutput({ ...validRefusal, refusalCategory: "" }, "hi").ok,
    ).toBe(false);
  });

  it("drops empty optional contacts", () => {
    const result = normalizeModelOutput(
      {
        ...validExplanation,
        whereToVerify: [{ name: "कार्यालय", contact: "   " }],
      },
      "hi",
    );
    expect(result.ok).toBe(true);
    if (!result.ok || result.result.outcome !== "explained") return;
    expect(result.result.whereToVerify).toEqual([{ name: "कार्यालय" }]);
  });
});

describe("Explainer", () => {
  it("returns a validated result from a valid provider response", async () => {
    const explainer = new Explainer(new StaticProvider(validExplanation));
    const result = await explainer.explain(input);
    expect(result.outcome).toBe("explained");
  });

  it("throws ModelOutputError on malformed model output", async () => {
    const explainer = new Explainer(new StaticProvider("{broken"));
    await expect(explainer.explain(input)).rejects.toBeInstanceOf(
      ModelOutputError,
    );
  });

  it("throws ModelUnavailableError when the provider rejects", async () => {
    const explainer = new Explainer(
      new StaticProvider(async () => {
        throw new Error("network down");
      }),
    );
    await expect(explainer.explain(input)).rejects.toBeInstanceOf(
      ModelUnavailableError,
    );
  });

  it("throws ModelUnavailableError when the provider times out", async () => {
    const explainer = new Explainer(
      new StaticProvider(() => new Promise(() => {})),
      { timeoutMs: 10 },
    );
    await expect(explainer.explain(input)).rejects.toBeInstanceOf(
      ModelUnavailableError,
    );
  });
});

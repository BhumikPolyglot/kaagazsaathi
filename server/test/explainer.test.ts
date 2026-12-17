import { describe, expect, it } from "vitest";
import {
  Explainer,
  ModelOutputError,
  ModelUnavailableError,
} from "../src/services/explainer";
import type { ExplainInput, FollowUpInput, VisionProvider } from "../src/services/provider";
import {
  normalizeFollowUpOutput,
  normalizeModelOutput,
} from "../src/services/parse";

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
  refusalMessage: "मेडिकल सवाल के लिए डॉक्टर से पूछें।",
};

const followUpInput: FollowUpInput = {
  imageBase64: "AAAA",
  mimeType: "image/jpeg",
  language: "hi",
  question: "देय तिथि क्या है?",
  context: {
    outcome: "explained",
    language: "hi",
    whatThisIs: "एक बिजली बिल",
    whatItSays: ["बिल में 500 रुपये देय हैं।", "देय तिथि 20 दिसंबर है।"],
    keyFacts: [{ label: "राशि", value: "₹500" }],
    whatYouMayNeedToDo: ["आपको बिल का भुगतान करना पड़ सकता है।"],
    whereToVerify: [{ name: "बिजली विभाग कार्यालय", contact: "1912" }],
    notSureAbout: [],
  },
  history: [],
};

class StaticProvider implements VisionProvider {
  constructor(private readonly response: unknown | (() => Promise<unknown>)) {}
  async explain(): Promise<unknown> {
    return typeof this.response === "function"
      ? (this.response as () => Promise<unknown>)()
      : this.response;
  }
  async followUp(): Promise<unknown> {
    return this.explain();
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

  it("returns a validated follow-up answer", async () => {
    const explainer = new Explainer(new StaticProvider(validFollowUpAnswer));
    const result = await explainer.followUp(followUpInput);
    expect(result.outcome).toBe("answered");
    if (result.outcome !== "answered") return;
    expect(result.language).toBe("hi");
  });

  it("throws ModelOutputError on malformed follow-up output", async () => {
    const explainer = new Explainer(
      new StaticProvider({ outcome: "answered", answer: "  " }),
    );
    await expect(explainer.followUp(followUpInput)).rejects.toBeInstanceOf(
      ModelOutputError,
    );
  });

  it("throws ModelUnavailableError when follow-up provider rejects", async () => {
    const explainer = new Explainer(
      new StaticProvider(async () => {
        throw new Error("network down");
      }),
    );
    await expect(explainer.followUp(followUpInput)).rejects.toBeInstanceOf(
      ModelUnavailableError,
    );
  });

  it("falls back to Workers AI when primary Gemini provider fails (e.g. invalid API key)", async () => {
    const failingPrimary = new StaticProvider(async () => {
      const err = new Error("API key not valid") as Error & { status?: number };
      err.status = 400;
      throw err;
    });
    const fallback = new StaticProvider(validExplanation);
    const explainer = new Explainer(failingPrimary, {
      fallbackProvider: fallback,
    });

    const result = await explainer.explain(input);
    expect(result.outcome).toBe("explained");
    expect(result.language).toBe("hi");
  });

  it("falls back on followUp when primary times out or returns malformed output", async () => {
    const badPrimary = new StaticProvider("{not-json");
    const fallback = new StaticProvider(validFollowUpAnswer);
    const explainer = new Explainer(badPrimary, {
      fallbackProvider: fallback,
    });

    const result = await explainer.followUp(followUpInput);
    expect(result.outcome).toBe("answered");
  });

  it("throws ModelUnavailableError if both primary and fallback providers fail", async () => {
    const failing = new StaticProvider(async () => {
      throw new Error("down");
    });
    const explainer = new Explainer(failing, { fallbackProvider: failing });

    await expect(explainer.explain(input)).rejects.toBeInstanceOf(
      ModelUnavailableError,
    );
  });
});

describe("normalizeFollowUpOutput", () => {
  it("normalizes a valid answer and enforces requested language", () => {
    const result = normalizeFollowUpOutput(validFollowUpAnswer, "en");
    expect(result.ok).toBe(true);
    if (!result.ok) return;
    expect(result.result.outcome).toBe("answered");
    expect(result.result.language).toBe("en");
  });

  it("accepts fenced JSON text from the model", () => {
    const fenced = "```json\n" + JSON.stringify(validFollowUpAnswer) + "\n```";
    expect(normalizeFollowUpOutput(fenced, "hi").ok).toBe(true);
  });

  it("normalizes a valid refusal", () => {
    const result = normalizeFollowUpOutput(validFollowUpRefusal, "hi");
    expect(result.ok).toBe(true);
    if (!result.ok || result.result.outcome !== "refused") return;
    expect(result.result.category).toBe("medical");
  });

  it("rejects malformed JSON and empty answers", () => {
    expect(normalizeFollowUpOutput("not json", "hi").ok).toBe(false);
    expect(
      normalizeFollowUpOutput({ ...validFollowUpAnswer, answer: "   " }, "hi").ok,
    ).toBe(false);
  });

  it("rejects a refusal without a valid category", () => {
    expect(
      normalizeFollowUpOutput(
        { ...validFollowUpRefusal, refusalCategory: "" },
        "hi",
      ).ok,
    ).toBe(false);
  });
});

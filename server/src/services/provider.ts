import type { Explanation, FollowUpTurn, Language } from "@shared/schema";

export interface ExplainInput {
  imageBase64: string;
  mimeType: string;
  language: Language;
}

export interface FollowUpInput {
  imageBase64: string;
  mimeType: string;
  language: Language;
  question: string;
  /** The earlier explanation of the same document (client-held, stateless). */
  context: Explanation;
  /** Earlier follow-up turns in the same session, oldest first. */
  history: FollowUpTurn[];
}

/**
 * Provider boundary. Everything model-specific lives behind this interface;
 * tests use the mock provider, and swapping models means one new implementation.
 * Returns raw parsed JSON from the model (validated later by the explainer).
 */
export interface VisionProvider {
  explain(input: ExplainInput): Promise<unknown>;
  followUp(input: FollowUpInput): Promise<unknown>;
}

/** Deterministic provider for local UI work and tests. No network, no key. */
export class MockProvider implements VisionProvider {
  async explain(input: ExplainInput): Promise<unknown> {
    if (input.language === "en") {
      return {
        outcome: "explained",
        whatThisIs: "a sample electricity bill",
        whatItSays: [
          "This is a placeholder explanation generated without a model.",
          "It shows the result shape the app will render.",
          "Real explanations come from the vision model.",
        ],
        keyFacts: [{ label: "Sample amount", value: "₹ 0.00" }],
        whatYouMayNeedToDo: ["You may need to check the document yourself."],
        whereToVerify: [],
        notSureAbout: ["This is mock data, not a reading of your document."],
        refusalCategory: "",
        refusalMessage: "",
      };
    }
    return {
      outcome: "explained",
      whatThisIs: "एक नमूना बिजली बिल",
      whatItSays: [
        "यह मॉक डेटा से बनी एक नमूना व्याख्या है।",
        "यह दिखाता है कि असली परिणाम किस रूप में दिखेगा।",
        "असली व्याख्या मॉडल से आएगी।",
      ],
      keyFacts: [{ label: "नमूना राशि", value: "₹ 0.00" }],
      whatYouMayNeedToDo: ["आपको दस्तावेज़ स्वयं जाँचना पड़ सकता है।"],
      whereToVerify: [],
      notSureAbout: ["यह नमूना डेटा है, आपके दस्तावेज़ की असली व्याख्या नहीं।"],
      refusalCategory: "",
      refusalMessage: "",
    };
  }

  async followUp(input: FollowUpInput): Promise<unknown> {
    if (input.language === "en") {
      return {
        outcome: "answered",
        answer:
          "This is a mock answer. Real follow-up answers come from the vision model.",
        notSureAbout: ["This is mock data, not a reading of your document."],
        refusalCategory: "",
        refusalMessage: "",
      };
    }
    return {
      outcome: "answered",
      answer: "यह एक नमूना उत्तर है। असली उत्तर मॉडल से आएगा।",
      notSureAbout: ["यह नमूना डेटा है, आपके दस्तावेज़ की असली व्याख्या नहीं।"],
      refusalCategory: "",
      refusalMessage: "",
    };
  }
}

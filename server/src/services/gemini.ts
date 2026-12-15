import { GoogleGenAI } from "@google/genai";
import { buildSystemPrompt, buildUserPrompt } from "./prompt";
import type { ExplainInput, VisionProvider } from "./provider";

/** JSON schema for the raw model output (see ModelOutputSchema in shared). */
const RESPONSE_JSON_SCHEMA = {
  type: "object",
  additionalProperties: false,
  required: [
    "outcome",
    "whatThisIs",
    "whatItSays",
    "keyFacts",
    "whatYouMayNeedToDo",
    "whereToVerify",
    "notSureAbout",
    "refusalCategory",
    "refusalMessage",
  ],
  properties: {
    outcome: { type: "string", enum: ["explained", "refused"] },
    whatThisIs: { type: "string" },
    whatItSays: { type: "array", items: { type: "string" } },
    keyFacts: {
      type: "array",
      items: {
        type: "object",
        additionalProperties: false,
        required: ["label", "value"],
        properties: {
          label: { type: "string" },
          value: { type: "string" },
        },
      },
    },
    whatYouMayNeedToDo: { type: "array", items: { type: "string" } },
    whereToVerify: {
      type: "array",
      items: {
        type: "object",
        additionalProperties: false,
        required: ["name", "contact"],
        properties: {
          name: { type: "string" },
          contact: { type: "string" },
        },
      },
    },
    notSureAbout: { type: "array", items: { type: "string" } },
    refusalCategory: {
      type: "string",
      enum: ["", "medical", "legal", "unsupported"],
    },
    refusalMessage: { type: "string" },
  },
};

export interface GeminiProviderOptions {
  apiKey: string;
  model: string;
}

/**
 * The only module that imports the Google Gen AI SDK. Sends the image inline
 * (base64) in memory; nothing is uploaded to storage or written to disk.
 */
export class GeminiProvider implements VisionProvider {
  private readonly ai: GoogleGenAI;
  private readonly model: string;

  constructor(options: GeminiProviderOptions) {
    if (!options.apiKey) {
      throw new Error("GeminiProvider requires an API key");
    }
    this.ai = new GoogleGenAI({ apiKey: options.apiKey });
    this.model = options.model;
  }

  async explain(input: ExplainInput): Promise<unknown> {
    const response = await this.ai.models.generateContent({
      model: this.model,
      contents: [
        {
          role: "user",
          parts: [
            { text: buildUserPrompt() },
            {
              inlineData: {
                mimeType: input.mimeType,
                data: input.imageBase64,
              },
            },
          ],
        },
      ],
      config: {
        systemInstruction: buildSystemPrompt(input.language),
        temperature: 0.2,
        maxOutputTokens: 2048,
        responseMimeType: "application/json",
        responseJsonSchema: RESPONSE_JSON_SCHEMA,
      },
    });

    const text = response.text;
    if (!text) {
      throw new Error("Empty model response");
    }
    return text;
  }
}

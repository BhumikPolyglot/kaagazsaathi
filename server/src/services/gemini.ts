import { GoogleGenAI } from "@google/genai";
import {
  buildFollowUpSystemPrompt,
  buildFollowUpUserPrompt,
  buildSystemPrompt,
  buildUserPrompt,
} from "./prompt";
import type {
  ExplainInput,
  FollowUpInput,
  VisionProvider,
} from "./provider";
import {
  FOLLOW_UP_RESPONSE_JSON_SCHEMA,
  RESPONSE_JSON_SCHEMA,
} from "./schemas";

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

  private async generateWithImage(params: {
    mimeType: string;
    imageBase64: string;
    userPrompt: string;
    systemPrompt: string;
    jsonSchema: object;
    maxOutputTokens: number;
  }): Promise<string> {
    const response = await this.ai.models.generateContent({
      model: this.model,
      contents: [
        {
          role: "user",
          parts: [
            { text: params.userPrompt },
            {
              inlineData: {
                mimeType: params.mimeType,
                data: params.imageBase64,
              },
            },
          ],
        },
      ],
      config: {
        systemInstruction: params.systemPrompt,
        temperature: 0.2,
        maxOutputTokens: params.maxOutputTokens,
        responseMimeType: "application/json",
        responseJsonSchema: params.jsonSchema,
      },
    });

    const text = response.text;
    if (!text) {
      throw new Error("Empty model response");
    }
    return text;
  }

  async explain(input: ExplainInput): Promise<unknown> {
    return this.generateWithImage({
      mimeType: input.mimeType,
      imageBase64: input.imageBase64,
      userPrompt: buildUserPrompt(input.language),
      systemPrompt: buildSystemPrompt(input.language),
      jsonSchema: RESPONSE_JSON_SCHEMA,
      maxOutputTokens: 2048,
    });
  }

  async followUp(input: FollowUpInput): Promise<unknown> {
    return this.generateWithImage({
      mimeType: input.mimeType,
      imageBase64: input.imageBase64,
      userPrompt: buildFollowUpUserPrompt({
        language: input.language,
        question: input.question,
        context: input.context,
        history: input.history,
      }),
      systemPrompt: buildFollowUpSystemPrompt(input.language),
      jsonSchema: FOLLOW_UP_RESPONSE_JSON_SCHEMA,
      maxOutputTokens: 1024,
    });
  }
}

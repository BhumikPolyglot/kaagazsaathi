import { ALLOWED_IMAGE_MIMES } from "../middleware/upload";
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

const SAFE_MODEL_ID_RE = /^@(?:cf|hf)\/[a-zA-Z0-9._-]+(?:\/[a-zA-Z0-9._-]+)+$/;

const DEFAULT_WORKERS_AI_MODEL = "@cf/meta/llama-4-scout-17b-16e-instruct";

function supportsJsonSchemaMode(model: string): boolean {
  return model.includes("llama-4-scout");
}

export class WorkersAiBindingError extends Error {
  readonly status: string;

  constructor(message: string, status: string) {
    super(message);
    this.name = "WorkersAiBindingError";
    this.status = status;
  }
}

export interface WorkersAiRunner {
  run(model: string, inputs: Record<string, unknown>): Promise<unknown>;
}

interface BindingResponseShape {
  response?: unknown;
  choices?: Array<{
    message?: {
      content?: unknown;
    };
  }>;
}

/**
 * Native Cloudflare Workers AI binding provider (`env.AI.run(...)`).
 * Avoids external REST round-trips and API token management inside Workers,
 * while sharing the exact same grounded prompts, RAG context and JSON schemas
 * as GeminiProvider.
 */
export class WorkersAiBindingProvider implements VisionProvider {
  private readonly model: string;

  constructor(
    private readonly ai: WorkersAiRunner,
    model = DEFAULT_WORKERS_AI_MODEL,
  ) {
    const trimmed = model.trim();
    if (!SAFE_MODEL_ID_RE.test(trimmed) || trimmed.includes("..")) {
      throw new Error("Invalid Cloudflare Workers AI model identifier");
    }
    this.model = trimmed;
  }

  private async generateWithImage(params: {
    mimeType: string;
    imageBase64: string;
    userPrompt: string;
    systemPrompt: string;
    jsonSchema: object;
    maxTokens: number;
  }): Promise<unknown> {
    if (!(ALLOWED_IMAGE_MIMES as readonly string[]).includes(params.mimeType)) {
      throw new WorkersAiBindingError("Unsupported image MIME type", "INVALID_MIME");
    }

    const payload: Record<string, unknown> = {
      messages: [
        { role: "system", content: params.systemPrompt },
        {
          role: "user",
          content: [
            { type: "text", text: params.userPrompt },
            {
              type: "image_url",
              image_url: {
                url: `data:${params.mimeType};base64,${params.imageBase64}`,
              },
            },
          ],
        },
      ],
      temperature: 0.2,
      max_tokens: params.maxTokens,
    };

    if (supportsJsonSchemaMode(this.model)) {
      payload.response_format = {
        type: "json_schema",
        json_schema: params.jsonSchema,
      };
    }

    const raw = await this.ai.run(this.model, payload);

    if (typeof raw === "string" && raw.trim().length > 0) {
      return raw;
    }

    if (raw && typeof raw === "object") {
      const shaped = raw as BindingResponseShape;
      if (shaped.response !== undefined && shaped.response !== null && shaped.response !== "") {
        return shaped.response;
      }
      const choiceContent = shaped.choices?.[0]?.message?.content;
      if (choiceContent !== undefined && choiceContent !== null && choiceContent !== "") {
        return choiceContent;
      }
      if ("outcome" in raw) {
        return raw;
      }
    }

    throw new WorkersAiBindingError("Empty Workers AI binding response", "EMPTY_RESPONSE");
  }

  async explain(input: ExplainInput): Promise<unknown> {
    return this.generateWithImage({
      mimeType: input.mimeType,
      imageBase64: input.imageBase64,
      userPrompt: buildUserPrompt(input.language),
      systemPrompt: buildSystemPrompt(input.language),
      jsonSchema: RESPONSE_JSON_SCHEMA,
      maxTokens: 2048,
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
      maxTokens: 1024,
    });
  }
}

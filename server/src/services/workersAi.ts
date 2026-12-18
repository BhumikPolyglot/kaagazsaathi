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

const SAFE_ACCOUNT_ID_RE = /^[a-zA-Z0-9_-]{4,64}$/;
const SAFE_MODEL_ID_RE = /^@(?:cf|hf)\/[a-zA-Z0-9._-]+(?:\/[a-zA-Z0-9._-]+)+$/;

export class WorkersAiError extends Error {
  readonly status: number | string;

  constructor(message: string, status: number | string) {
    super(message);
    this.name = "WorkersAiError";
    this.status = status;
  }
}

export interface WorkersAiProviderOptions {
  accountId: string;
  apiToken: string;
  model: string;
  timeoutMs?: number;
  fetchFn?: typeof fetch;
}

interface CloudflareWorkersAiEnvelope {
  success?: boolean;
  result?: {
    response?: unknown;
  };
  choices?: Array<{
    message?: {
      content?: unknown;
    };
  }>;
}

/**
 * Cloudflare Workers AI REST provider. Uses the exact same grounded prompts,
 * RAG context and JSON schemas as GeminiProvider. Keeps credentials strictly
 * server-side and never logs prompts, images, tokens or raw responses.
 */
export class WorkersAiProvider implements VisionProvider {
  private readonly endpoint: string;
  private readonly apiToken: string;
  private readonly timeoutMs: number;
  private readonly fetchFn: typeof fetch;

  constructor(options: WorkersAiProviderOptions) {
    const accountId = options.accountId.trim();
    const apiToken = options.apiToken.trim();
    const model = options.model.trim();

    if (!SAFE_ACCOUNT_ID_RE.test(accountId)) {
      throw new Error("Invalid Cloudflare account ID format");
    }
    if (!apiToken) {
      throw new Error("WorkersAiProvider requires an API token");
    }
    if (!SAFE_MODEL_ID_RE.test(model) || model.includes("..")) {
      throw new Error("Invalid Cloudflare Workers AI model identifier");
    }

    const encodedAccount = encodeURIComponent(accountId);
    const encodedModel = model
      .split("/")
      .map((segment) => encodeURIComponent(segment))
      .join("/");

    this.endpoint = `https://api.cloudflare.com/client/v4/accounts/${encodedAccount}/ai/run/${encodedModel}`;
    this.apiToken = apiToken;
    this.timeoutMs = options.timeoutMs ?? 15_000;
    this.fetchFn = options.fetchFn ?? fetch;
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
      throw new WorkersAiError("Unsupported image MIME type", "INVALID_MIME");
    }

    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), this.timeoutMs);

    try {
      const response = await this.fetchFn(this.endpoint, {
        method: "POST",
        headers: {
          Authorization: `Bearer ${this.apiToken}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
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
          response_format: {
            type: "json_schema",
            json_schema: params.jsonSchema,
          },
        }),
        signal: controller.signal,
      });

      if (!response.ok) {
        throw new WorkersAiError(
          `Workers AI request failed with status ${response.status}`,
          response.status,
        );
      }

      const payload = (await response.json()) as CloudflareWorkersAiEnvelope;
      if (payload.success === false) {
        throw new WorkersAiError("Workers AI returned unsuccessful status", "API_ERROR");
      }

      const nativeOutput = payload.result?.response;
      if (nativeOutput !== undefined && nativeOutput !== null && nativeOutput !== "") {
        return nativeOutput;
      }

      const chatOutput = payload.choices?.[0]?.message?.content;
      if (chatOutput !== undefined && chatOutput !== null && chatOutput !== "") {
        return chatOutput;
      }

      throw new WorkersAiError("Empty Workers AI response", "EMPTY_RESPONSE");
    } catch (err) {
      if (err instanceof WorkersAiError) {
        throw err;
      }
      if (err instanceof Error && err.name === "AbortError") {
        throw new WorkersAiError("Workers AI request timed out", "timeout");
      }
      throw new WorkersAiError("Workers AI request failed", "network");
    } finally {
      clearTimeout(timer);
    }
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

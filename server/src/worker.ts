import { z } from "zod";
import {
  ExplanationSchema,
  FollowUpHistorySchema,
  FollowUpQuestionSchema,
  MAX_FOLLOW_UP_HISTORY,
  type Language,
} from "../../shared/schema";
import { logError, logRequest } from "./logger";
import { ALLOWED_IMAGE_MIMES, sniffImageMime } from "./middleware/upload";
import {
  Explainer,
  ModelOutputError,
  ModelUnavailableError,
} from "./services/explainer";
import { GeminiProvider } from "./services/gemini";
import { MockProvider, type VisionProvider } from "./services/provider";
import {
  WorkersAiBindingProvider,
  type WorkersAiRunner,
} from "./services/workersAiBinding";

const LanguageSchema = z.enum(["hi", "en"]);
const DEFAULT_MAX_IMAGE_BYTES = 5 * 1024 * 1024;
const DEFAULT_MODEL_TIMEOUT_MS = 15_000;
const DEFAULT_GEMINI_MODEL = "gemini-3.5-flash-lite";
const DEFAULT_WORKERS_AI_MODEL = "@cf/meta/llama-4-scout-17b-16e-instruct";
const MAX_MULTIPART_OVERHEAD_BYTES = 512 * 1024;

export interface WorkerRuntimeOptions {
  provider?: VisionProvider;
  fallbackProvider?: VisionProvider;
  maxImageBytes?: number;
  timeoutMs?: number;
}

type WorkerEnv = Cloudflare.Env & {
  GEMINI_API_KEY?: string;
};

const PAGES_PREVIEW_ORIGIN_RE =
  /^https:\/\/[a-z0-9-]+\.kaagazsaathi\.pages\.dev$/;
const LOCAL_DEV_ORIGIN_RE =
  /^http:\/\/(?:localhost|127\.0\.0\.1):(?:5173|4173|8787|8788)$/;

function resolveAllowedOrigin(
  request: Request,
  env: WorkerEnv,
): string | null {
  const origin = request.headers.get("origin");
  if (!origin) return null;

  const configured = (env.CORS_ORIGIN ?? "https://kaagazsaathi.pages.dev")
    .split(",")
    .map((o) => o.trim())
    .filter(Boolean);

  if (configured.includes(origin)) return origin;
  if (PAGES_PREVIEW_ORIGIN_RE.test(origin)) return origin;
  if (LOCAL_DEV_ORIGIN_RE.test(origin)) return origin;
  return null;
}

function withCors(
  request: Request,
  env: WorkerEnv,
  response: Response,
): Response {
  const allowedOrigin = resolveAllowedOrigin(request, env);
  if (!allowedOrigin) return response;

  const headers = new Headers(response.headers);
  headers.set("Access-Control-Allow-Origin", allowedOrigin);
  headers.append("Vary", "Origin");
  return new Response(response.body, {
    status: response.status,
    statusText: response.statusText,
    headers,
  });
}

function preflightResponse(request: Request, env: WorkerEnv): Response {
  const allowedOrigin = resolveAllowedOrigin(request, env);
  const headers = new Headers({
    "X-Content-Type-Options": "nosniff",
    "Referrer-Policy": "no-referrer",
  });
  if (allowedOrigin) {
    headers.set("Access-Control-Allow-Origin", allowedOrigin);
    headers.set("Access-Control-Allow-Methods", "GET, POST, OPTIONS");
    headers.set("Access-Control-Allow-Headers", "Content-Type");
    headers.set("Access-Control-Max-Age", "86400");
    headers.append("Vary", "Origin");
  }
  return new Response(null, { status: 204, headers });
}

function apiJson(body: unknown, status = 200): Response {
  return new Response(JSON.stringify(body), {
    status,
    headers: {
      "Content-Type": "application/json; charset=utf-8",
      "X-Content-Type-Options": "nosniff",
      "Referrer-Policy": "no-referrer",
      "Cache-Control": "no-store",
    },
  });
}

function errorJson(
  status: number,
  code: string,
  message: string,
): Response {
  return apiJson({ status: "error", code, message }, status);
}

function parsePositiveInt(raw: string | undefined, fallback: number): number {
  if (!raw) return fallback;
  const parsed = Number.parseInt(raw, 10);
  return Number.isFinite(parsed) && parsed > 0 ? parsed : fallback;
}

function readOptionalSecret(env: WorkerEnv, key: "GEMINI_API_KEY"): string {
  const val = env[key];
  return typeof val === "string" ? val.trim() : "";
}

function adaptWorkersAi(ai: Ai): WorkersAiRunner {
  return {
    run: (model: string, inputs: Record<string, unknown>) =>
      (ai.run as (m: string, i: Record<string, unknown>) => Promise<unknown>)(
        model,
        inputs,
      ),
  };
}

function uint8ArrayToBase64(bytes: Uint8Array): string {
  const chunkSize = 0x8000;
  let binary = "";
  for (let i = 0; i < bytes.length; i += chunkSize) {
    const chunk = bytes.subarray(i, i + chunkSize);
    binary += String.fromCharCode(...chunk);
  }
  return btoa(binary);
}

function resolveProviders(
  env: WorkerEnv,
  options: WorkerRuntimeOptions,
): {
  provider: VisionProvider | undefined;
  fallbackProvider: VisionProvider | undefined;
} {
  if (options.provider) {
    return {
      provider: options.provider,
      fallbackProvider: options.fallbackProvider,
    };
  }

  const mode = (env.EXPLAINER_PROVIDER ?? "gemini").trim().toLowerCase();
  const geminiKey = readOptionalSecret(env, "GEMINI_API_KEY");
  const geminiModel =
    (env.GEMINI_MODEL ?? DEFAULT_GEMINI_MODEL).trim() || DEFAULT_GEMINI_MODEL;
  const workersAiModel =
    (env.CLOUDFLARE_AI_MODEL ?? DEFAULT_WORKERS_AI_MODEL).trim() ||
    DEFAULT_WORKERS_AI_MODEL;

  const workersAiProvider = env.AI
    ? new WorkersAiBindingProvider(adaptWorkersAi(env.AI), workersAiModel)
    : undefined;

  if (mode === "mock") {
    return { provider: new MockProvider(), fallbackProvider: undefined };
  }

  if (mode === "workers-ai" || mode === "cloudflare" || geminiKey.length === 0) {
    return {
      provider: workersAiProvider,
      fallbackProvider: undefined,
    };
  }

  return {
    provider: new GeminiProvider({ apiKey: geminiKey, model: geminiModel }),
    fallbackProvider: workersAiProvider,
  };
}

function parseLanguage(raw: FormDataEntryValue | null): Language | null {
  if (raw === null || raw === "") return "hi";
  if (typeof raw !== "string") return null;
  const parsed = LanguageSchema.safeParse(raw.trim());
  return parsed.success ? parsed.data : null;
}

async function extractValidatedImage(
  request: Request,
  form: FormData,
  maxImageBytes: number,
): Promise<
  | { ok: true; mimeType: string; imageBase64: string; bytesLength: number }
  | { ok: false; response: Response }
> {
  const imageEntry = form.get("image");
  if (!imageEntry || typeof imageEntry === "string") {
    return {
      ok: false,
      response: errorJson(
        400,
        "INVALID_INPUT",
        "Please attach a clear photo of your document (JPG, PNG, or WebP).",
      ),
    };
  }

  const declaredMime = imageEntry.type.trim().toLowerCase();
  if (!(ALLOWED_IMAGE_MIMES as readonly string[]).includes(declaredMime)) {
    return {
      ok: false,
      response: errorJson(
        400,
        "INVALID_INPUT",
        "Unsupported file type. Please upload a JPG, PNG, or WebP image.",
      ),
    };
  }

  if (imageEntry.size > maxImageBytes) {
    return {
      ok: false,
      response: errorJson(
        413,
        "TOO_LARGE",
        `Image exceeds the ${Math.round(maxImageBytes / (1024 * 1024))} MB limit.`,
      ),
    };
  }

  const bytes = new Uint8Array(await imageEntry.arrayBuffer());
  if (bytes.byteLength === 0) {
    return {
      ok: false,
      response: errorJson(400, "INVALID_INPUT", "Uploaded image is empty."),
    };
  }

  if (bytes.byteLength > maxImageBytes) {
    return {
      ok: false,
      response: errorJson(
        413,
        "TOO_LARGE",
        `Image exceeds the ${Math.round(maxImageBytes / (1024 * 1024))} MB limit.`,
      ),
    };
  }

  const sniffedMime = sniffImageMime(bytes);
  if (!sniffedMime) {
    return {
      ok: false,
      response: errorJson(
        400,
        "INVALID_INPUT",
        "The uploaded file does not look like a valid JPG, PNG, or WebP image.",
      ),
    };
  }

  // Enforce declared Content-Length only as an upper-bound sanity guard above.
  void request;

  return {
    ok: true,
    mimeType: sniffedMime,
    imageBase64: uint8ArrayToBase64(bytes),
    bytesLength: bytes.byteLength,
  };
}

function extractErrorCode(err: unknown): string {
  if (err && typeof err === "object" && "code" in err && typeof err.code === "string") {
    return err.code;
  }
  if (err instanceof Error) {
    return err.name;
  }
  return "UNKNOWN";
}

function mapExplainerFailure(err: unknown): Response {
  if (err instanceof ModelOutputError) {
    return errorJson(
      502,
      "BAD_MODEL_OUTPUT",
      "Could not read a valid structured explanation. Please try again with a clearer photo.",
    );
  }
  if (err instanceof ModelUnavailableError) {
    return errorJson(
      503,
      "MODEL_UNAVAILABLE",
      "The document reader is temporarily unavailable. Please try again in a moment.",
    );
  }
  return errorJson(
    500,
    "SERVER_ERROR",
    "Something went wrong while processing your document.",
  );
}

async function handleExplain(
  request: Request,
  env: WorkerEnv,
  options: WorkerRuntimeOptions,
): Promise<Response> {
  const startedAt = Date.now();
  const maxImageBytes =
    options.maxImageBytes ??
    parsePositiveInt(env.MAX_IMAGE_BYTES, DEFAULT_MAX_IMAGE_BYTES);
  const timeoutMs =
    options.timeoutMs ??
    parsePositiveInt(env.MODEL_TIMEOUT_MS, DEFAULT_MODEL_TIMEOUT_MS);

  const contentLengthHeader = request.headers.get("content-length");
  if (contentLengthHeader) {
    const contentLength = Number.parseInt(contentLengthHeader, 10);
    if (
      Number.isFinite(contentLength) &&
      contentLength > maxImageBytes + MAX_MULTIPART_OVERHEAD_BYTES
    ) {
      return errorJson(
        413,
        "TOO_LARGE",
        `Image exceeds the ${Math.round(maxImageBytes / (1024 * 1024))} MB limit.`,
      );
    }
  }

  let form: FormData;
  try {
    form = await request.formData();
  } catch {
    return errorJson(
      400,
      "INVALID_INPUT",
      "Request must be multipart/form-data with an image field.",
    );
  }

  const language = parseLanguage(form.get("language"));
  if (!language) {
    return errorJson(
      400,
      "INVALID_INPUT",
      "Unsupported language. Please choose Hindi or English.",
    );
  }

  const image = await extractValidatedImage(request, form, maxImageBytes);
  if (!image.ok) return image.response;

  const { provider, fallbackProvider } = resolveProviders(env, options);
  if (!provider) {
    return errorJson(
      503,
      "MODEL_UNAVAILABLE",
      "No AI explanation provider is configured for this Worker.",
    );
  }

  const explainer = new Explainer(provider, { timeoutMs, fallbackProvider });

  try {
    const result = await explainer.explain({
      mimeType: image.mimeType,
      imageBase64: image.imageBase64,
      language,
    });

    logRequest({
      method: request.method,
      path: "/api/explain",
      status: 200,
      ms: Date.now() - startedAt,
    });

    return apiJson({ status: "ok", result });
  } catch (err) {
    logError("worker_explain_failed", { code: extractErrorCode(err) });
    const res = mapExplainerFailure(err);
    logRequest({
      method: request.method,
      path: "/api/explain",
      status: res.status,
      ms: Date.now() - startedAt,
    });
    return res;
  }
}

async function handleFollowUp(
  request: Request,
  env: WorkerEnv,
  options: WorkerRuntimeOptions,
): Promise<Response> {
  const startedAt = Date.now();
  const maxImageBytes =
    options.maxImageBytes ??
    parsePositiveInt(env.MAX_IMAGE_BYTES, DEFAULT_MAX_IMAGE_BYTES);
  const timeoutMs =
    options.timeoutMs ??
    parsePositiveInt(env.MODEL_TIMEOUT_MS, DEFAULT_MODEL_TIMEOUT_MS);

  const contentLengthHeader = request.headers.get("content-length");
  if (contentLengthHeader) {
    const contentLength = Number.parseInt(contentLengthHeader, 10);
    if (
      Number.isFinite(contentLength) &&
      contentLength > maxImageBytes + MAX_MULTIPART_OVERHEAD_BYTES
    ) {
      return errorJson(
        413,
        "TOO_LARGE",
        `Image exceeds the ${Math.round(maxImageBytes / (1024 * 1024))} MB limit.`,
      );
    }
  }

  let form: FormData;
  try {
    form = await request.formData();
  } catch {
    return errorJson(
      400,
      "INVALID_INPUT",
      "Request must be multipart/form-data.",
    );
  }

  const language = parseLanguage(form.get("language"));
  if (!language) {
    return errorJson(
      400,
      "INVALID_INPUT",
      "Unsupported language. Please choose Hindi or English.",
    );
  }

  const rawQuestion = form.get("question");
  const questionCheck = FollowUpQuestionSchema.safeParse(
    typeof rawQuestion === "string" ? rawQuestion.trim() : "",
  );
  if (!questionCheck.success) {
    return errorJson(
      400,
      "INVALID_INPUT",
      "Please enter a valid follow-up question.",
    );
  }

  const rawContext = form.get("context");
  if (typeof rawContext !== "string" || rawContext.trim().length === 0) {
    return errorJson(
      400,
      "INVALID_INPUT",
      "Missing prior document explanation context.",
    );
  }

  let parsedContextJson: unknown;
  try {
    parsedContextJson = JSON.parse(rawContext);
  } catch {
    return errorJson(
      400,
      "INVALID_INPUT",
      "Invalid explanation context JSON.",
    );
  }

  const contextCheck = ExplanationSchema.safeParse(parsedContextJson);
  if (!contextCheck.success || contextCheck.data.outcome !== "explained") {
    return errorJson(
      400,
      "INVALID_INPUT",
      "Invalid prior explanation context.",
    );
  }

  const rawHistory = form.get("history");
  let history: z.infer<typeof FollowUpHistorySchema> = [];
  if (typeof rawHistory === "string" && rawHistory.trim().length > 0) {
    let parsedHistoryJson: unknown;
    try {
      parsedHistoryJson = JSON.parse(rawHistory);
    } catch {
      return errorJson(400, "INVALID_INPUT", "Invalid follow-up history JSON.");
    }
    const slicedHistory = Array.isArray(parsedHistoryJson)
      ? parsedHistoryJson.slice(-MAX_FOLLOW_UP_HISTORY)
      : parsedHistoryJson;
    const historyCheck = FollowUpHistorySchema.safeParse(slicedHistory);
    if (!historyCheck.success) {
      return errorJson(400, "INVALID_INPUT", "Invalid follow-up history.");
    }
    history = historyCheck.data;
  }

  const image = await extractValidatedImage(request, form, maxImageBytes);
  if (!image.ok) return image.response;

  const { provider, fallbackProvider } = resolveProviders(env, options);
  if (!provider) {
    return errorJson(
      503,
      "MODEL_UNAVAILABLE",
      "No AI explanation provider is configured for this Worker.",
    );
  }

  const explainer = new Explainer(provider, { timeoutMs, fallbackProvider });

  try {
    const result = await explainer.followUp({
      mimeType: image.mimeType,
      imageBase64: image.imageBase64,
      language,
      question: questionCheck.data,
      context: contextCheck.data,
      history,
    });

    logRequest({
      method: request.method,
      path: "/api/follow-up",
      status: 200,
      ms: Date.now() - startedAt,
    });

    return apiJson({ status: "ok", result });
  } catch (err) {
    logError("worker_followup_failed", { code: extractErrorCode(err) });
    const res = mapExplainerFailure(err);
    logRequest({
      method: request.method,
      path: "/api/follow-up",
      status: res.status,
      ms: Date.now() - startedAt,
    });
    return res;
  }
}

export interface WorkerHandler {
  fetch(
    request: Request,
    env: Cloudflare.Env,
    ctx?: ExecutionContext,
  ): Promise<Response>;
}

export function createWorkerHandler(
  options: WorkerRuntimeOptions = {},
): WorkerHandler {
  return {
    async fetch(request: Request, env: Cloudflare.Env): Promise<Response> {
      const workerEnv = env as WorkerEnv;
      try {
        const url = new URL(request.url);

        if (url.pathname.startsWith("/api/") && request.method === "OPTIONS") {
          return preflightResponse(request, workerEnv);
        }

        if (url.pathname === "/api/health" && request.method === "GET") {
          return withCors(request, workerEnv, apiJson({ status: "ok" }));
        }

        if (url.pathname === "/api/explain" && request.method === "POST") {
          return withCors(
            request,
            workerEnv,
            await handleExplain(request, workerEnv, options),
          );
        }

        if (url.pathname === "/api/follow-up" && request.method === "POST") {
          return withCors(
            request,
            workerEnv,
            await handleFollowUp(request, workerEnv, options),
          );
        }

        if (url.pathname.startsWith("/api/")) {
          return withCors(
            request,
            workerEnv,
            errorJson(404, "NOT_FOUND", "API endpoint not found."),
          );
        }

        if (env.ASSETS) {
          return await env.ASSETS.fetch(request);
        }

        return errorJson(404, "NOT_FOUND", "Asset binding is unavailable.");
      } catch (err) {
        logError("worker_unhandled_error", { code: extractErrorCode(err) });
        return withCors(
          request,
          workerEnv,
          errorJson(500, "SERVER_ERROR", "Unexpected server error."),
        );
      }
    },
  };
}

export default createWorkerHandler() satisfies ExportedHandler<Cloudflare.Env>;

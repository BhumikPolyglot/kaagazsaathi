export type ProviderMode = "gemini" | "workers-ai" | "mock";

export interface AppConfig {
  nodeEnv: "development" | "test" | "production";
  port: number;
  geminiApiKey: string;
  geminiModel: string;
  cloudflareAccountId: string;
  cloudflareApiToken: string;
  cloudflareAiModel: string;
  provider: ProviderMode;
  maxImageBytes: number;
  modelTimeoutMs: number;
  rateLimitWindowMs: number;
  rateLimitMax: number;
}

const DEFAULT_MAX_IMAGE_BYTES = 5 * 1024 * 1024;
const DEFAULT_CLOUDFLARE_MODEL = "@cf/meta/llama-3.2-11b-vision-instruct";

export function hasCloudflareConfig(
  config: Pick<AppConfig, "cloudflareAccountId" | "cloudflareApiToken">,
): boolean {
  return (
    config.cloudflareAccountId.trim().length > 0 &&
    config.cloudflareApiToken.trim().length > 0
  );
}

export function loadConfig(
  env: Record<string, string | undefined> = process.env,
): AppConfig {
  const nodeEnv =
    env.NODE_ENV === "production"
      ? "production"
      : env.NODE_ENV === "test"
        ? "test"
        : "development";

  const rawProvider = (env.EXPLAINER_PROVIDER ?? "gemini").trim().toLowerCase();
  const provider: ProviderMode =
    rawProvider === "mock"
      ? "mock"
      : rawProvider === "workers-ai" || rawProvider === "cloudflare"
        ? "workers-ai"
        : "gemini";

  const geminiApiKey = (env.GEMINI_API_KEY ?? "").trim();
  const cloudflareAccountId = (env.CLOUDFLARE_ACCOUNT_ID ?? "").trim();
  const cloudflareApiToken = (env.CLOUDFLARE_API_TOKEN ?? "").trim();
  const hasCf = cloudflareAccountId.length > 0 && cloudflareApiToken.length > 0;

  if (provider === "workers-ai" && !hasCf) {
    throw new Error(
      "CLOUDFLARE_ACCOUNT_ID and CLOUDFLARE_API_TOKEN are required when EXPLAINER_PROVIDER=workers-ai.",
    );
  }

  if (provider === "gemini" && !geminiApiKey && !hasCf) {
    throw new Error(
      "GEMINI_API_KEY is missing and Cloudflare Workers AI credentials are not set. " +
        "Copy .env.example to .env and set GEMINI_API_KEY or CLOUDFLARE_ACCOUNT_ID + CLOUDFLARE_API_TOKEN, " +
        "or set EXPLAINER_PROVIDER=mock for local UI work without a model.",
    );
  }

  const port = Number(env.PORT ?? 8787);
  if (!Number.isInteger(port) || port <= 0) {
    throw new Error(`Invalid PORT: ${env.PORT}`);
  }

  return {
    nodeEnv,
    port,
    geminiApiKey,
    geminiModel: env.GEMINI_MODEL || "gemini-3.5-flash-lite",
    cloudflareAccountId,
    cloudflareApiToken,
    cloudflareAiModel: env.CLOUDFLARE_AI_MODEL || DEFAULT_CLOUDFLARE_MODEL,
    provider,
    maxImageBytes: Number(env.MAX_IMAGE_BYTES ?? DEFAULT_MAX_IMAGE_BYTES),
    modelTimeoutMs: Number(env.MODEL_TIMEOUT_MS ?? 15_000),
    rateLimitWindowMs: Number(env.RATE_LIMIT_WINDOW_MS ?? 10 * 60 * 1000),
    rateLimitMax: Number(env.RATE_LIMIT_MAX ?? 30),
  };
}

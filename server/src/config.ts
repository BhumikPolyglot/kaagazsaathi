export type ProviderMode = "workers-ai" | "mock";

export interface AppConfig {
  nodeEnv: "development" | "test" | "production";
  port: number;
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
const DEFAULT_CLOUDFLARE_MODEL = "@cf/meta/llama-4-scout-17b-16e-instruct";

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

  const rawProvider = (env.EXPLAINER_PROVIDER ?? "workers-ai")
    .trim()
    .toLowerCase();
  const provider: ProviderMode =
    rawProvider === "mock" ? "mock" : "workers-ai";

  const cloudflareAccountId = (env.CLOUDFLARE_ACCOUNT_ID ?? "").trim();
  const cloudflareApiToken = (env.CLOUDFLARE_API_TOKEN ?? "").trim();
  const hasCf = cloudflareAccountId.length > 0 && cloudflareApiToken.length > 0;

  if (provider === "workers-ai" && !hasCf) {
    throw new Error(
      "CLOUDFLARE_ACCOUNT_ID and CLOUDFLARE_API_TOKEN are required when EXPLAINER_PROVIDER=workers-ai. " +
        "Copy .env.example to .env and set them, or set EXPLAINER_PROVIDER=mock for local UI work without a model.",
    );
  }

  const port = Number(env.PORT ?? 8787);
  if (!Number.isInteger(port) || port <= 0) {
    throw new Error(`Invalid PORT: ${env.PORT}`);
  }

  return {
    nodeEnv,
    port,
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

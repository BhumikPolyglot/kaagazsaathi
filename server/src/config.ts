export interface AppConfig {
  nodeEnv: "development" | "test" | "production";
  port: number;
  geminiApiKey: string;
  geminiModel: string;
  provider: "gemini" | "mock";
  maxImageBytes: number;
  modelTimeoutMs: number;
  rateLimitWindowMs: number;
  rateLimitMax: number;
}

const DEFAULT_MAX_IMAGE_BYTES = 5 * 1024 * 1024;

export function loadConfig(env: NodeJS.ProcessEnv = process.env): AppConfig {
  const nodeEnv =
    env.NODE_ENV === "production"
      ? "production"
      : env.NODE_ENV === "test"
        ? "test"
        : "development";

  const provider = env.EXPLAINER_PROVIDER === "mock" ? "mock" : "gemini";
  const geminiApiKey = env.GEMINI_API_KEY ?? "";

  if (provider === "gemini" && !geminiApiKey) {
    throw new Error(
      "GEMINI_API_KEY is missing. Copy .env.example to .env and set it, " +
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
    provider,
    maxImageBytes: Number(env.MAX_IMAGE_BYTES ?? DEFAULT_MAX_IMAGE_BYTES),
    modelTimeoutMs: Number(env.MODEL_TIMEOUT_MS ?? 15_000),
    rateLimitWindowMs: Number(env.RATE_LIMIT_WINDOW_MS ?? 10 * 60 * 1000),
    rateLimitMax: Number(env.RATE_LIMIT_MAX ?? 30),
  };
}

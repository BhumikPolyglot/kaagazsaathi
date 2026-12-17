import "dotenv/config";
import { createApp } from "./app";
import { hasCloudflareConfig, loadConfig } from "./config";
import { logInfo } from "./logger";
import { GeminiProvider } from "./services/gemini";
import { MockProvider, type VisionProvider } from "./services/provider";
import { WorkersAiProvider } from "./services/workersAi";

const config = loadConfig();

function buildWorkersAiProvider(): WorkersAiProvider {
  return new WorkersAiProvider({
    accountId: config.cloudflareAccountId,
    apiToken: config.cloudflareApiToken,
    model: config.cloudflareAiModel,
    timeoutMs: config.modelTimeoutMs,
  });
}

let provider: VisionProvider;
let fallbackProvider: VisionProvider | undefined;

if (config.provider === "mock") {
  provider = new MockProvider();
} else if (config.provider === "workers-ai") {
  provider = buildWorkersAiProvider();
} else if (!config.geminiApiKey && hasCloudflareConfig(config)) {
  // No Gemini key configured: route directly to Cloudflare Workers AI.
  provider = buildWorkersAiProvider();
} else {
  provider = new GeminiProvider({
    apiKey: config.geminiApiKey,
    model: config.geminiModel,
  });
  if (hasCloudflareConfig(config)) {
    fallbackProvider = buildWorkersAiProvider();
  }
}

const app = createApp({ config, provider, fallbackProvider });

const server = app.listen(config.port, () => {
  logInfo("server_started", {
    port: config.port,
    env: config.nodeEnv,
    provider: config.provider,
    fallbackConfigured: fallbackProvider ? "workers-ai" : "none",
  });
});

function shutdown(): void {
  server.close(() => process.exit(0));
}

process.on("SIGINT", shutdown);
process.on("SIGTERM", shutdown);

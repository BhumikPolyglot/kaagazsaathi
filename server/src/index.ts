import "dotenv/config";
import { createApp } from "./app";
import { loadConfig } from "./config";
import { logInfo } from "./logger";
import { MockProvider, type VisionProvider } from "./services/provider";
import { WorkersAiProvider } from "./services/workersAi";

const config = loadConfig();

const provider: VisionProvider =
  config.provider === "mock"
    ? new MockProvider()
    : new WorkersAiProvider({
        accountId: config.cloudflareAccountId,
        apiToken: config.cloudflareApiToken,
        model: config.cloudflareAiModel,
        timeoutMs: config.modelTimeoutMs,
      });

const app = createApp({ config, provider });

const server = app.listen(config.port, () => {
  logInfo("server_started", {
    port: config.port,
    env: config.nodeEnv,
    provider: config.provider,
  });
});

function shutdown(): void {
  server.close(() => process.exit(0));
}

process.on("SIGINT", shutdown);
process.on("SIGTERM", shutdown);

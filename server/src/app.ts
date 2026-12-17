import express, {
  type NextFunction,
  type Request,
  type Response,
} from "express";
import multer from "multer";
import path from "node:path";
import fs from "node:fs";
import type { AppConfig } from "./config";
import type { ApiResponse } from "@shared/schema";
import { logError, logRequest } from "./logger";
import { createRateLimiter } from "./middleware/rateLimit";
import { createExplainRouter } from "./routes/explain";
import { Explainer } from "./services/explainer";
import type { VisionProvider } from "./services/provider";

export interface CreateAppOptions {
  config: AppConfig;
  provider: VisionProvider;
  fallbackProvider?: VisionProvider;
  /** Override for tests. */
  rateLimitEnabled?: boolean;
  /** Override for tests; defaults to client/dist when it exists. */
  staticDir?: string | null;
}

export function createApp(options: CreateAppOptions): express.Express {
  const { config } = options;
  const app = express();
  app.disable("x-powered-by");

  // Content-free request logging (no bodies, no document text).
  app.use((req, res, next) => {
    const started = process.hrtime.bigint();
    const path = req.path;
    res.on("finish", () => {
      const ms = Number(process.hrtime.bigint() - started) / 1_000_000;
      logRequest({ method: req.method, path, status: res.statusCode, ms });
    });
    next();
  });

  app.use((_req, res, next) => {
    res.setHeader("X-Content-Type-Options", "nosniff");
    res.setHeader("Referrer-Policy", "no-referrer");
    next();
  });

  const api = express.Router();
  api.use(
    createRateLimiter({
      windowMs: config.rateLimitWindowMs,
      max: config.rateLimitMax,
      enabled: options.rateLimitEnabled ?? config.nodeEnv !== "test",
    }),
  );
  api.use(
    createExplainRouter({
      explainer: new Explainer(options.provider, {
        timeoutMs: config.modelTimeoutMs,
        fallbackProvider: options.fallbackProvider,
      }),
      maxImageBytes: config.maxImageBytes,
    }),
  );
  app.use("/api", api);

  // In production, serve the built single-page app from the same origin.
  const staticDir =
    options.staticDir === undefined
      ? path.resolve(process.cwd(), "client", "dist")
      : options.staticDir;
  if (staticDir && config.nodeEnv === "production" && fs.existsSync(staticDir)) {
    app.use(express.static(staticDir));
    app.get(/^(?!\/api(?:\/|$)).*/, (_req, res) => {
      res.sendFile(path.join(staticDir, "index.html"));
    });
  }

  // Multer / upload errors and unexpected failures.
  app.use((err: unknown, _req: Request, res: Response, _next: NextFunction) => {
    if (err instanceof multer.MulterError) {
      if (err.code === "LIMIT_FILE_SIZE") {
        const body: ApiResponse = {
          status: "error",
          code: "TOO_LARGE",
          message: "The image is too large. Please use a photo under 5 MB.",
        };
        res.status(413).json(body);
        return;
      }
      const body: ApiResponse = {
        status: "error",
        code: "INVALID_INPUT",
        message: "Could not read the upload. Please try another photo.",
      };
      res.status(400).json(body);
      return;
    }
    if (err instanceof Error && err.message === "UNSUPPORTED_IMAGE_TYPE") {
      const body: ApiResponse = {
        status: "error",
        code: "INVALID_INPUT",
        message: "Unsupported image file. Use a JPEG, PNG or WebP photo.",
      };
      res.status(400).json(body);
      return;
    }

    logError("unhandled_error", {
      code: err instanceof Error ? err.name : "unknown",
    });
    const body: ApiResponse = {
      status: "error",
      code: "SERVER_ERROR",
      message: "Something went wrong. Please try again.",
    };
    res.status(500).json(body);
  });

  return app;
}

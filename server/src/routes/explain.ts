import { Router, type Response } from "express";
import type { ApiErrorCode, ApiResponse, Language } from "@shared/schema";
import {
  Explainer,
  ModelOutputError,
  ModelUnavailableError,
} from "../services/explainer";
import { createUploadMiddleware, sniffImageMime } from "../middleware/upload";

export interface ExplainRouterDeps {
  explainer: Explainer;
  maxImageBytes: number;
}

function sendError(
  res: Response,
  status: number,
  code: ApiErrorCode,
  message: string,
): void {
  const body: ApiResponse = { status: "error", code, message };
  res.status(status).json(body);
}

export function createExplainRouter(deps: ExplainRouterDeps): Router {
  const router = Router();
  const upload = createUploadMiddleware(deps.maxImageBytes);

  router.get("/health", (_req, res) => {
    res.json({ status: "ok" });
  });

  router.post("/explain", upload, async (req, res) => {
    const rawLanguage = (req.body as Record<string, unknown> | undefined)
      ?.language;
    let language: Language = "hi";
    if (rawLanguage !== undefined && rawLanguage !== "") {
      if (rawLanguage !== "hi" && rawLanguage !== "en") {
        sendError(res, 400, "INVALID_INPUT", "Unsupported language.");
        return;
      }
      language = rawLanguage;
    }

    const file = req.file;
    if (!file || !file.buffer || file.buffer.length === 0) {
      sendError(res, 400, "INVALID_INPUT", "Please include an image.");
      return;
    }

    const mimeType = sniffImageMime(file.buffer);
    if (!mimeType) {
      sendError(
        res,
        400,
        "INVALID_INPUT",
        "Unsupported image file. Use a JPEG, PNG or WebP photo.",
      );
      return;
    }

    try {
      const result = await deps.explainer.explain({
        imageBase64: file.buffer.toString("base64"),
        mimeType,
        language,
      });
      const body: ApiResponse = { status: "ok", result };
      res.json(body);
    } catch (err) {
      if (err instanceof ModelOutputError) {
        sendError(
          res,
          502,
          "BAD_MODEL_OUTPUT",
          "We could not read this document reliably. Please try a clearer photo.",
        );
        return;
      }
      if (err instanceof ModelUnavailableError) {
        sendError(
          res,
          503,
          "MODEL_UNAVAILABLE",
          "The explanation service is busy right now. Please try again.",
        );
        return;
      }
      throw err;
    }
  });

  return router;
}

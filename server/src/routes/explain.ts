import { Router, type Response } from "express";
import {
  ExplanationSchema,
  FollowUpHistorySchema,
  FollowUpQuestionSchema,
  MAX_FOLLOW_UP_HISTORY,
  type ApiErrorCode,
  type ApiResponse,
  type FollowUpApiResponse,
  type Language,
} from "@shared/schema";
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

/** Maps pipeline errors to safe API responses; returns false if unhandled. */
function sendExplainerError(
  res: Response,
  err: unknown,
  badOutputMessage: string,
): boolean {
  if (err instanceof ModelOutputError) {
    sendError(res, 502, "BAD_MODEL_OUTPUT", badOutputMessage);
    return true;
  }
  if (err instanceof ModelUnavailableError) {
    sendError(
      res,
      503,
      "MODEL_UNAVAILABLE",
      "The explanation service is busy right now. Please try again.",
    );
    return true;
  }
  return false;
}

function parseJsonField(raw: unknown): { ok: true; value: unknown } | { ok: false } {
  if (typeof raw !== "string" || raw.trim() === "") return { ok: false };
  try {
    return { ok: true, value: JSON.parse(raw) };
  } catch {
    return { ok: false };
  }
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
      if (
        !sendExplainerError(
          res,
          err,
          "We could not read this document reliably. Please try a clearer photo.",
        )
      ) {
        throw err;
      }
    }
  });

  router.post("/follow-up", upload, async (req, res) => {
    const body = (req.body ?? {}) as Record<string, unknown>;

    const rawLanguage = body.language;
    let language: Language = "hi";
    if (rawLanguage !== undefined && rawLanguage !== "") {
      if (rawLanguage !== "hi" && rawLanguage !== "en") {
        sendError(res, 400, "INVALID_INPUT", "Unsupported language.");
        return;
      }
      language = rawLanguage;
    }

    const question = FollowUpQuestionSchema.safeParse(body.question);
    if (!question.success) {
      sendError(
        res,
        400,
        "INVALID_INPUT",
        "Please include a follow-up question (2 to 500 characters).",
      );
      return;
    }

    const parsedContext = parseJsonField(body.context);
    const context = parsedContext.ok
      ? ExplanationSchema.safeParse(parsedContext.value)
      : null;
    if (!context || !context.success) {
      sendError(
        res,
        400,
        "INVALID_INPUT",
        "The document explanation context is missing or invalid.",
      );
      return;
    }

    let history: unknown[] = [];
    if (body.history !== undefined && body.history !== "") {
      const parsedHistory = parseJsonField(body.history);
      if (!parsedHistory.ok || !Array.isArray(parsedHistory.value)) {
        sendError(res, 400, "INVALID_INPUT", "Invalid follow-up history.");
        return;
      }
      // Keep the most recent turns so the prompt stays bounded.
      history = parsedHistory.value.slice(-MAX_FOLLOW_UP_HISTORY);
    }
    const parsedHistory = FollowUpHistorySchema.safeParse(history);
    if (!parsedHistory.success) {
      sendError(res, 400, "INVALID_INPUT", "Invalid follow-up history.");
      return;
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
      const result = await deps.explainer.followUp({
        imageBase64: file.buffer.toString("base64"),
        mimeType,
        language,
        question: question.data,
        context: context.data,
        history: parsedHistory.data,
      });
      const response: FollowUpApiResponse = { status: "ok", result };
      res.json(response);
    } catch (err) {
      if (
        !sendExplainerError(
          res,
          err,
          "We could not answer that follow-up reliably. Please try again.",
        )
      ) {
        throw err;
      }
    }
  });

  return router;
}

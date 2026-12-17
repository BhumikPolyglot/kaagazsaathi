import type { ExplainResult, FollowUpResult } from "@shared/schema";
import { logError, logInfo } from "../logger";
import {
  normalizeFollowUpOutput,
  normalizeModelOutput,
  type ParseResult,
} from "./parse";
import type {
  ExplainInput,
  FollowUpInput,
  VisionProvider,
} from "./provider";

export class ModelOutputError extends Error {
  constructor() {
    super("Model output was malformed or incomplete");
    this.name = "ModelOutputError";
  }
}

export class ModelUnavailableError extends Error {
  constructor(message = "Model call failed or timed out") {
    super(message);
    this.name = "ModelUnavailableError";
  }
}

export interface ExplainerOptions {
  timeoutMs?: number;
  fallbackProvider?: VisionProvider;
}

function withTimeout<T>(promise: Promise<T>, timeoutMs: number): Promise<T> {
  let timer: NodeJS.Timeout | undefined;
  const timeout = new Promise<never>((_, reject) => {
    timer = setTimeout(
      () => reject(new ModelUnavailableError("Model call timed out")),
      timeoutMs,
    );
  });
  return Promise.race([promise, timeout]).finally(() => {
    if (timer) clearTimeout(timer);
  }) as Promise<T>;
}

/**
 * AI engine pipeline: provider call (with timeout) -> parse/validate ->
 * normalized result, with optional fallbackProvider when the primary provider
 * fails (e.g., invalid/expired API key, rate limit, timeout) or returns
 * malformed output. Holds no state between calls.
 */
export class Explainer {
  private readonly timeoutMs: number;
  private readonly fallbackProvider?: VisionProvider;

  constructor(
    private readonly provider: VisionProvider,
    options: ExplainerOptions = {},
  ) {
    this.timeoutMs = options.timeoutMs ?? 15_000;
    this.fallbackProvider = options.fallbackProvider;
  }

  private async callProvider(run: () => Promise<unknown>): Promise<unknown> {
    try {
      return await withTimeout(run(), this.timeoutMs);
    } catch (err) {
      if (err instanceof ModelUnavailableError) {
        logError("model_call_failed", { code: "timeout" });
        throw err;
      }
      const status =
        err && typeof err === "object" && "status" in err
          ? String((err as { status: unknown }).status)
          : "unknown";
      const name = err instanceof Error ? err.name : "unknown";
      // Content-free: only error class and HTTP status, never the prompt,
      // image, credentials or model response.
      logError("model_call_failed", { code: `${name}_${status}` });
      throw new ModelUnavailableError();
    }
  }

  private async runWithFallback<T>(
    runPrimary: () => Promise<unknown>,
    runFallback: (() => Promise<unknown>) | undefined,
    normalize: (raw: unknown) => ParseResult<T>,
  ): Promise<T> {
    let primaryErr: unknown = null;
    try {
      const raw = await this.callProvider(runPrimary);
      const parsed = normalize(raw);
      if (parsed.ok) return parsed.result;
      primaryErr = new ModelOutputError();
    } catch (err) {
      primaryErr = err;
    }

    if (!runFallback) {
      throw primaryErr;
    }

    logInfo("provider_fallback", {
      reason:
        primaryErr instanceof ModelOutputError
          ? "bad_output"
          : "primary_unavailable",
    });

    const fallbackRaw = await this.callProvider(runFallback);
    const fallbackParsed = normalize(fallbackRaw);
    if (!fallbackParsed.ok) {
      throw new ModelOutputError();
    }
    return fallbackParsed.result;
  }

  async explain(input: ExplainInput): Promise<ExplainResult> {
    const fallback = this.fallbackProvider;
    return this.runWithFallback(
      () => this.provider.explain(input),
      fallback ? () => fallback.explain(input) : undefined,
      (raw) => normalizeModelOutput(raw, input.language),
    );
  }

  async followUp(input: FollowUpInput): Promise<FollowUpResult> {
    const fallback = this.fallbackProvider;
    return this.runWithFallback(
      () => this.provider.followUp(input),
      fallback ? () => fallback.followUp(input) : undefined,
      (raw) => normalizeFollowUpOutput(raw, input.language),
    );
  }
}

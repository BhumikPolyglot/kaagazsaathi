import type { ExplainResult, FollowUpResult } from "@shared/schema";
import { logError } from "../logger";
import { normalizeFollowUpOutput, normalizeModelOutput } from "./parse";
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
 * normalized result. Throws typed errors so the route can map them to safe API
 * responses. Holds no state between calls.
 */
export class Explainer {
  private readonly timeoutMs: number;

  constructor(
    private readonly provider: VisionProvider,
    options: ExplainerOptions = {},
  ) {
    this.timeoutMs = options.timeoutMs ?? 15_000;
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
      // image or model response.
      logError("model_call_failed", { code: `${name}_${status}` });
      throw new ModelUnavailableError();
    }
  }

  async explain(input: ExplainInput): Promise<ExplainResult> {
    const raw = await this.callProvider(() => this.provider.explain(input));
    const parsed = normalizeModelOutput(raw, input.language);
    if (!parsed.ok) {
      throw new ModelOutputError();
    }
    return parsed.result;
  }

  async followUp(input: FollowUpInput): Promise<FollowUpResult> {
    const raw = await this.callProvider(() => this.provider.followUp(input));
    const parsed = normalizeFollowUpOutput(raw, input.language);
    if (!parsed.ok) {
      throw new ModelOutputError();
    }
    return parsed.result;
  }
}

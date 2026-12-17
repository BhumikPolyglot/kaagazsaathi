import {
  ExplanationSchema,
  FollowUpAnswerSchema,
  FollowUpResultSchema,
  ModelFollowUpOutputSchema,
  ModelOutputSchema,
  RefusalSchema,
  type ExplainResult,
  type FollowUpResult,
  type Language,
} from "@shared/schema";

export type ParseResult<T = ExplainResult> =
  | { ok: true; result: T }
  | { ok: false };

/** Accepts either raw model text (possibly fenced JSON) or an already-parsed object. */
export function parseModelText(raw: unknown): unknown {
  if (typeof raw !== "string") return raw;
  const text = raw.trim();
  const fullFence = /^```(?:json)?\s*([\s\S]*?)\s*```$/i.exec(text);
  if (fullFence?.[1]) {
    return JSON.parse(fullFence[1].trim());
  }

  try {
    return JSON.parse(text);
  } catch {
    const embeddedFence = /```(?:json)?\s*([\s\S]*?)\s*```/i.exec(text);
    if (embeddedFence?.[1]) {
      return JSON.parse(embeddedFence[1].trim());
    }
    const firstBrace = text.indexOf("{");
    const lastBrace = text.lastIndexOf("}");
    if (firstBrace !== -1 && lastBrace > firstBrace) {
      return JSON.parse(text.slice(firstBrace, lastBrace + 1));
    }
    throw new SyntaxError("No valid JSON object found in model output");
  }
}

const clean = (values: string[]): string[] =>
  values.map((v) => v.trim()).filter((v) => v.length > 0);

/**
 * Validates raw model output against the shared schema and normalizes it into
 * an ExplainResult. The requested language is enforced server-side; any
 * structural problem returns { ok: false } so the caller can serve a safe
 * fallback instead of guessing.
 */
export function normalizeModelOutput(
  raw: unknown,
  requestedLanguage: Language,
): ParseResult {
  let parsedJson: unknown;
  try {
    parsedJson = parseModelText(raw);
  } catch {
    return { ok: false };
  }

  const parsed = ModelOutputSchema.safeParse(parsedJson);
  if (!parsed.success) return { ok: false };
  const out = parsed.data;

  if (out.outcome === "refused") {
    const refusal = RefusalSchema.safeParse({
      outcome: "refused",
      language: requestedLanguage,
      category: out.refusalCategory,
      message: out.refusalMessage.trim(),
    });
    return refusal.success
      ? { ok: true, result: refusal.data }
      : { ok: false };
  }

  const explanation = ExplanationSchema.safeParse({
    outcome: "explained",
    language: requestedLanguage,
    whatThisIs: out.whatThisIs.trim(),
    whatItSays: clean(out.whatItSays),
    keyFacts: out.keyFacts.map((f) => ({
      label: f.label.trim(),
      value: f.value.trim(),
    })),
    whatYouMayNeedToDo: clean(out.whatYouMayNeedToDo),
    whereToVerify: out.whereToVerify.map((c) => {
      const contact = (c.contact ?? "").trim();
      return contact ? { name: c.name.trim(), contact } : { name: c.name.trim() };
    }),
    notSureAbout: clean(out.notSureAbout),
  });

  return explanation.success
    ? { ok: true, result: explanation.data }
    : { ok: false };
}

/**
 * Validates raw follow-up model output and normalizes it into a
 * FollowUpResult (answered | refused). Any structural problem returns
 * { ok: false } so the route can serve a safe fallback.
 */
export function normalizeFollowUpOutput(
  raw: unknown,
  requestedLanguage: Language,
): ParseResult<FollowUpResult> {
  let parsedJson: unknown;
  try {
    parsedJson = parseModelText(raw);
  } catch {
    return { ok: false };
  }

  const parsed = ModelFollowUpOutputSchema.safeParse(parsedJson);
  if (!parsed.success) return { ok: false };
  const out = parsed.data;

  if (out.outcome === "refused") {
    const refusal = RefusalSchema.safeParse({
      outcome: "refused",
      language: requestedLanguage,
      category: out.refusalCategory,
      message: out.refusalMessage.trim(),
    });
    return refusal.success ? { ok: true, result: refusal.data } : { ok: false };
  }

  const answer = FollowUpAnswerSchema.safeParse({
    outcome: "answered",
    language: requestedLanguage,
    answer: out.answer.trim(),
    notSureAbout: clean(out.notSureAbout),
  });
  if (!answer.success) return { ok: false };

  const result = FollowUpResultSchema.safeParse(answer.data);
  return result.success ? { ok: true, result: result.data } : { ok: false };
}

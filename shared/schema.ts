import { z } from "zod";

export const LanguageSchema = z.enum(["hi", "en"]);
export type Language = z.infer<typeof LanguageSchema>;

export const RefusalCategorySchema = z.enum(["medical", "legal", "unsupported"]);
export type RefusalCategory = z.infer<typeof RefusalCategorySchema>;

const shortText = (max: number) => z.string().trim().min(1).max(max);

export const KeyFactSchema = z.object({
  label: shortText(80),
  value: shortText(200),
});
export type KeyFact = z.infer<typeof KeyFactSchema>;

export const VerifyContactSchema = z.object({
  /** Office, helpline or portal named ON the document. */
  name: shortText(120),
  /** Number or URL copied from the document only. */
  contact: z.string().trim().max(160).optional(),
});
export type VerifyContact = z.infer<typeof VerifyContactSchema>;

export const ExplanationSchema = z.object({
  outcome: z.literal("explained"),
  language: LanguageSchema,
  /** One line, e.g. "an electricity bill". */
  whatThisIs: shortText(240),
  /** 3-5 short bullets in simple language. */
  whatItSays: z.array(shortText(260)).min(1).max(6),
  /** Amounts, dates, deadlines copied exactly from the document. */
  keyFacts: z.array(KeyFactSchema).max(12),
  /** Plain steps, framed as "you may need to", never "you must". */
  whatYouMayNeedToDo: z.array(shortText(260)).max(8),
  /** Issuing office / helpline / portal named on the document. */
  whereToVerify: z.array(VerifyContactSchema).max(6),
  /** Blurry, cut-off or ambiguous parts. */
  notSureAbout: z.array(shortText(260)).max(8),
});
export type Explanation = z.infer<typeof ExplanationSchema>;

export const RefusalSchema = z.object({
  outcome: z.literal("refused"),
  language: LanguageSchema,
  category: RefusalCategorySchema,
  message: shortText(400),
});
export type Refusal = z.infer<typeof RefusalSchema>;

export const ExplainResultSchema = z.discriminatedUnion("outcome", [
  ExplanationSchema,
  RefusalSchema,
]);
export type ExplainResult = z.infer<typeof ExplainResultSchema>;

export const MAX_FOLLOW_UP_HISTORY = 6;

export const FollowUpQuestionSchema = z.string().trim().min(2).max(500);

export const FollowUpTurnSchema = z.object({
  question: FollowUpQuestionSchema,
  answer: z.string().trim().min(1).max(1200),
});
export type FollowUpTurn = z.infer<typeof FollowUpTurnSchema>;

export const FollowUpHistorySchema = z
  .array(FollowUpTurnSchema)
  .max(MAX_FOLLOW_UP_HISTORY);

export const FollowUpAnswerSchema = z.object({
  outcome: z.literal("answered"),
  language: LanguageSchema,
  /** Short plain-language answer grounded in the document. */
  answer: shortText(1200),
  /** Parts of the document or answer that are uncertain or not visible. */
  notSureAbout: z.array(shortText(260)).max(6),
});
export type FollowUpAnswer = z.infer<typeof FollowUpAnswerSchema>;

export const FollowUpResultSchema = z.discriminatedUnion("outcome", [
  FollowUpAnswerSchema,
  RefusalSchema,
]);
export type FollowUpResult = z.infer<typeof FollowUpResultSchema>;

export const ApiErrorCodeSchema = z.enum([
  "INVALID_INPUT",
  "TOO_LARGE",
  "RATE_LIMITED",
  "MODEL_UNAVAILABLE",
  "BAD_MODEL_OUTPUT",
  "SERVER_ERROR",
]);
export type ApiErrorCode = z.infer<typeof ApiErrorCodeSchema>;

/** Wire contract between client and server. */
export type ApiResponse =
  | { status: "ok"; result: ExplainResult }
  | { status: "error"; code: ApiErrorCode; message: string };

export type FollowUpApiResponse =
  | { status: "ok"; result: FollowUpResult }
  | { status: "error"; code: ApiErrorCode; message: string };

/**
 * Raw shape requested from the vision model. A flat object (all fields present)
 * is compatible with Gemini's structured-output schema subset. The server
 * normalizes this into the discriminated `ExplainResult`.
 */
export const ModelOutputSchema = z.object({
  outcome: z.enum(["explained", "refused"]),
  whatThisIs: z.string().default(""),
  whatItSays: z.array(z.string()).default([]),
  keyFacts: z
    .array(z.object({ label: z.string(), value: z.string() }))
    .default([]),
  whatYouMayNeedToDo: z.array(z.string()).default([]),
  whereToVerify: z
    .array(z.object({ name: z.string(), contact: z.string().optional() }))
    .default([]),
  notSureAbout: z.array(z.string()).default([]),
  refusalCategory: z.enum(["medical", "legal", "unsupported", ""]).default(""),
  refusalMessage: z.string().default(""),
});
export type ModelOutput = z.infer<typeof ModelOutputSchema>;

/**
 * Raw shape requested from the model for follow-up questions. Same flat
 * structure as ModelOutputSchema so it fits Gemini's structured output subset;
 * the server normalizes it into the discriminated FollowUpResult.
 */
export const ModelFollowUpOutputSchema = z.object({
  outcome: z.enum(["answered", "refused"]),
  answer: z.string().default(""),
  notSureAbout: z.array(z.string()).default([]),
  refusalCategory: z.enum(["medical", "legal", "unsupported", ""]).default(""),
  refusalMessage: z.string().default(""),
});
export type ModelFollowUpOutput = z.infer<typeof ModelFollowUpOutputSchema>;

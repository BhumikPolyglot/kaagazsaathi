import type { ApiErrorCode, ExplainResult } from "@shared/schema";

export type FlowErrorCode = ApiErrorCode | "NETWORK" | "IMAGE_READ_FAILED";

export type FlowStage =
  | { kind: "idle" }
  | { kind: "preparing" }
  | { kind: "loading"; image: Blob; switching: boolean }
  | { kind: "result"; image: Blob; result: ExplainResult }
  | { kind: "error"; code: FlowErrorCode; image: Blob | null };

export type AppView = "home" | "try";

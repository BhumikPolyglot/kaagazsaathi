import type {
  ApiResponse,
  Explanation,
  FollowUpApiResponse,
  FollowUpTurn,
  Language,
} from "@shared/schema";

const REQUEST_TIMEOUT_MS = 25_000;
const DEFAULT_WORKER_API_ORIGIN =
  "https://kaagazsaathi.murliprajapati228.workers.dev";

function getApiBaseUrl(): string {
  const configured = (import.meta.env.VITE_API_BASE_URL as string | undefined)
    ?.trim()
    .replace(/\/+$/, "");
  if (configured) return configured;

  if (
    typeof window !== "undefined" &&
    window.location.hostname.endsWith(".pages.dev")
  ) {
    return DEFAULT_WORKER_API_ORIGIN;
  }

  return "";
}

function apiUrl(path: string): string {
  return `${getApiBaseUrl()}${path}`;
}

export type ExplainCallResult =
  | ApiResponse
  | { status: "error"; code: "NETWORK"; message: string };

export type FollowUpCallResult =
  | FollowUpApiResponse
  | { status: "error"; code: "NETWORK"; message: string };

async function postForm<T extends { status: string }>(
  url: string,
  form: FormData,
): Promise<T | { status: "error"; code: "NETWORK" | "SERVER_ERROR"; message: string }> {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), REQUEST_TIMEOUT_MS);

  try {
    const res = await fetch(url, {
      method: "POST",
      body: form,
      signal: controller.signal,
    });

    let body: unknown;
    try {
      body = await res.json();
    } catch {
      return {
        status: "error",
        code: "SERVER_ERROR",
        message: "Invalid server response.",
      };
    }

    if (
      body &&
      typeof body === "object" &&
      "status" in body &&
      ((body as { status?: unknown }).status === "ok" ||
        (body as { status?: unknown }).status === "error")
    ) {
      return body as T;
    }
    return {
      status: "error",
      code: "SERVER_ERROR",
      message: "Unexpected server response.",
    };
  } catch {
    return {
      status: "error",
      code: "NETWORK",
      message: "Network request failed.",
    };
  } finally {
    clearTimeout(timer);
  }
}

/**
 * Sends the prepared image to the server endpoint. Stateless: the image lives
 * only in this request and is not saved anywhere on the client.
 */
export async function explainDocument(params: {
  image: Blob;
  language: Language;
}): Promise<ExplainCallResult> {
  const form = new FormData();
  form.append("image", params.image, "document.jpg");
  form.append("language", params.language);
  return postForm<ApiResponse>(apiUrl("/api/explain"), form);
}

/**
 * Asks a follow-up question about the same document. Stateless: the image,
 * current explanation and bounded Q&A history are sent on each request from
 * client memory and not stored anywhere.
 */
export async function askFollowUp(params: {
  image: Blob;
  language: Language;
  question: string;
  context: Explanation;
  history: FollowUpTurn[];
}): Promise<FollowUpCallResult> {
  const form = new FormData();
  form.append("image", params.image, "document.jpg");
  form.append("language", params.language);
  form.append("question", params.question);
  form.append("context", JSON.stringify(params.context));
  form.append("history", JSON.stringify(params.history));
  return postForm<FollowUpApiResponse>(apiUrl("/api/follow-up"), form);
}

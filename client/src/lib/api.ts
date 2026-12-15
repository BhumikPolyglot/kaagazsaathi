import type { ApiResponse, Language } from "@shared/schema";

const REQUEST_TIMEOUT_MS = 25_000;

export type ExplainCallResult =
  | ApiResponse
  | { status: "error"; code: "NETWORK"; message: string };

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

  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), REQUEST_TIMEOUT_MS);

  try {
    const res = await fetch("/api/explain", {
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
      ((body as ApiResponse).status === "ok" ||
        (body as ApiResponse).status === "error")
    ) {
      return body as ApiResponse;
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

/**
 * Content-free logging. Never log request bodies, images, model prompts,
 * model outputs or document text — only routing/status/timing metadata.
 */

export interface RequestLogFields {
  method: string;
  path: string;
  status: number;
  ms: number;
}

export function logRequest(fields: RequestLogFields): void {
  console.log(
    JSON.stringify({
      level: "info",
      msg: "request",
      method: fields.method,
      path: fields.path,
      status: fields.status,
      ms: Math.round(fields.ms),
    }),
  );
}

export function logError(event: string, detail?: { code?: string }): void {
  console.error(
    JSON.stringify({ level: "error", msg: event, code: detail?.code }),
  );
}

export function logInfo(event: string, detail?: Record<string, string | number>): void {
  console.log(JSON.stringify({ level: "info", msg: event, ...detail }));
}

import type { FlowCopy } from "../lib/copy";

interface ErrorFallbackProps {
  message: string;
  copy: FlowCopy;
  canRetry: boolean;
  onRetry: () => void;
  onReset: () => void;
}

export function ErrorFallback({
  message,
  copy,
  canRetry,
  onRetry,
  onReset,
}: ErrorFallbackProps) {
  return (
    <section className="error-card" role="alert">
      <p>{message}</p>
      <div className="capture-actions">
        {canRetry && (
          <button type="button" className="btn-primary" onClick={onRetry}>
            {copy.retry}
          </button>
        )}
        <button type="button" className="btn-secondary" onClick={onReset}>
          {copy.newDocument}
        </button>
      </div>
    </section>
  );
}

import type { FlowCopy } from "../lib/copy";

interface LoadingStateProps {
  copy: FlowCopy;
  /** True when re-requesting the same document in the other language. */
  switchingLanguage?: boolean;
}

export function LoadingState({ copy, switchingLanguage }: LoadingStateProps) {
  return (
    <section className="loading-card" role="status" aria-live="polite">
      <span className="spinner" aria-hidden="true" />
      <h2>{switchingLanguage ? copy.switchingLanguage : copy.loadingTitle}</h2>
      {!switchingLanguage && <p>{copy.loadingBody}</p>}
    </section>
  );
}

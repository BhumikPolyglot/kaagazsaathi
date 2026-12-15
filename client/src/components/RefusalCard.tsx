import type { Refusal } from "@shared/schema";
import type { FlowCopy } from "../lib/copy";

interface RefusalCardProps {
  result: Refusal;
  copy: FlowCopy;
}

export function RefusalCard({ result, copy }: RefusalCardProps) {
  return (
    <article className="result-card refusal-card">
      <header className="result-header">
        <p className="result-kicker">{copy.refusalHeading}</p>
        <span className="refusal-badge">{copy.refusalLabel[result.category]}</span>
      </header>
      <p className="refusal-message">{result.message}</p>
      <p className="banner" role="note">
        {copy.disclaimer}
      </p>
    </article>
  );
}

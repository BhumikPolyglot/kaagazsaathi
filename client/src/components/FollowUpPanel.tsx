import type { FormEvent } from "react";
import type { FollowUpResult } from "@shared/schema";
import type { FlowCopy } from "../lib/copy";

export interface FollowUpTurnView {
  question: string;
  result: FollowUpResult;
}

interface FollowUpPanelProps {
  copy: FlowCopy;
  turns: FollowUpTurnView[];
  question: string;
  onQuestionChange: (value: string) => void;
  onSubmit: () => void;
  loading: boolean;
  errorMessage: string | null;
}

export function FollowUpPanel({
  copy,
  turns,
  question,
  onQuestionChange,
  onSubmit,
  loading,
  errorMessage,
}: FollowUpPanelProps) {
  const { followUp, refusalLabel } = copy;
  const canSubmit = !loading && question.trim().length >= 2;

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (canSubmit) onSubmit();
  }

  return (
    <section className="follow-up" aria-label={followUp.title}>
      <h3>{followUp.title}</h3>
      <p className="muted">{followUp.hint}</p>

      {turns.length > 0 && (
        <div className="follow-up-thread" aria-live="polite">
          {turns.map((turn, index) => (
            <article key={index} className="follow-up-turn">
              <p className="follow-up-question">{turn.question}</p>
              {turn.result.outcome === "answered" ? (
                <>
                  <p className="follow-up-answer">{turn.result.answer}</p>
                  {turn.result.notSureAbout.length > 0 && (
                    <div className="follow-up-uncertain">
                      <h4>{followUp.notSureLabel}</h4>
                      <ul className="bullets uncertainty">
                        {turn.result.notSureAbout.map((item, i) => (
                          <li key={i}>{item}</li>
                        ))}
                      </ul>
                    </div>
                  )}
                </>
              ) : (
                <div className="follow-up-refusal">
                  <span className="refusal-badge">
                    {refusalLabel[turn.result.category]}
                  </span>
                  <p>{turn.result.message}</p>
                </div>
              )}
            </article>
          ))}
        </div>
      )}

      {loading && (
        <p className="follow-up-loading" role="status">
          {followUp.loading}
        </p>
      )}

      {errorMessage && (
        <p className="follow-up-error" role="alert">
          {errorMessage}
        </p>
      )}

      <form className="follow-up-form" onSubmit={handleSubmit}>
        <label className="visually-hidden" htmlFor="follow-up-question">
          {followUp.ariaLabel}
        </label>
        <textarea
          id="follow-up-question"
          value={question}
          onChange={(event) => onQuestionChange(event.target.value)}
          placeholder={followUp.placeholder}
          maxLength={500}
          rows={2}
          disabled={loading}
        />
        <button
          type="submit"
          className="btn-primary"
          disabled={!canSubmit}
        >
          {followUp.submit}
        </button>
      </form>

      <p className="banner" role="note">
        {copy.disclaimer}
      </p>
    </section>
  );
}

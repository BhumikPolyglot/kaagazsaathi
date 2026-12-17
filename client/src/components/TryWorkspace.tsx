import { DocumentCapture } from "./DocumentCapture";
import { ErrorFallback } from "./ErrorFallback";
import { FollowUpPanel, type FollowUpTurnView } from "./FollowUpPanel";
import { LoadingState } from "./LoadingState";
import { RefusalCard } from "./RefusalCard";
import { ResultCard } from "./ResultCard";
import type { FlowCopy, LandingCopy } from "../lib/copy";
import type { FlowErrorCode, FlowStage } from "../lib/flow-types";

interface TryWorkspaceProps {
  copy: FlowCopy;
  landing: LandingCopy;
  stage: FlowStage;
  busy: boolean;
  followUps: FollowUpTurnView[];
  followUpInput: string;
  followUpLoading: boolean;
  followUpError: FlowErrorCode | null;
  onSelectFile: (file: File) => void;
  onReset: () => void;
  onRetry: () => void;
  onBackHome: () => void;
  onFollowUpInputChange: (value: string) => void;
  onSubmitFollowUp: () => void;
}

export function TryWorkspace({
  copy,
  landing,
  stage,
  busy,
  followUps,
  followUpInput,
  followUpLoading,
  followUpError,
  onSelectFile,
  onReset,
  onRetry,
  onBackHome,
  onFollowUpInputChange,
  onSubmitFollowUp,
}: TryWorkspaceProps) {
  const tryCopy = landing.tryPage;

  return (
    <section className="try-section" aria-labelledby="try-heading">
      <div className="container try-container">
        <div className="try-head">
          <button type="button" className="back-link" onClick={onBackHome}>
            <span aria-hidden="true">←</span> {tryCopy.back}
          </button>
          <p className="section-kicker">{tryCopy.kicker}</p>
          <h1 id="try-heading">{tryCopy.title}</h1>
          <p className="section-subtitle">{tryCopy.subtitle}</p>
        </div>

        <div className="try-panel">
          {stage.kind === "idle" && (
            <div className="try-idle">
              <DocumentCapture copy={copy} onSelect={onSelectFile} disabled={busy} />
              <ul className="try-assurance">
                {landing.hero.trust.map((item) => (
                  <li key={item}>
                    <span aria-hidden="true">✓</span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          )}

          {stage.kind === "preparing" && <LoadingState copy={copy} />}

          {stage.kind === "loading" && (
            <>
              <LoadingState copy={copy} switchingLanguage={stage.switching} />
              <div className="toolbar">
                <button type="button" className="btn-secondary" onClick={onReset}>
                  {copy.newDocument}
                </button>
              </div>
            </>
          )}

          {stage.kind === "result" && (
            <>
              <div className="toolbar">
                <button type="button" className="btn-secondary" onClick={onReset}>
                  {copy.newDocument}
                </button>
              </div>
              {stage.result.outcome === "explained" ? (
                <>
                  <ResultCard result={stage.result} copy={copy} />
                  <FollowUpPanel
                    copy={copy}
                    turns={followUps}
                    question={followUpInput}
                    onQuestionChange={onFollowUpInputChange}
                    onSubmit={onSubmitFollowUp}
                    loading={followUpLoading}
                    errorMessage={followUpError ? copy.errors[followUpError] : null}
                  />
                </>
              ) : (
                <RefusalCard result={stage.result} copy={copy} />
              )}
            </>
          )}

          {stage.kind === "error" && (
            <>
              <section className="privacy-note" aria-label="Privacy reminder">
                <strong>{copy.privacyStrong}</strong> {copy.privacyBody}
              </section>
              <ErrorFallback
                message={copy.errors[stage.code]}
                copy={copy}
                canRetry={stage.image !== null}
                onRetry={onRetry}
                onReset={onReset}
              />
            </>
          )}
        </div>
      </div>
    </section>
  );
}

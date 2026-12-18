import type { Language } from "@shared/schema";
import { DocumentCapture } from "./DocumentCapture";
import { ErrorFallback } from "./ErrorFallback";
import { FollowUpPanel, type FollowUpTurnView } from "./FollowUpPanel";
import { LoadingState } from "./LoadingState";
import { RefusalCard } from "./RefusalCard";
import { ResultCard } from "./ResultCard";
import { UNSPLASH_IMAGES, unsplashWidth } from "../lib/images";
import type { FlowCopy, LandingCopy } from "../lib/copy";
import type { FlowErrorCode, FlowStage } from "../lib/flow-types";

interface TryWorkspaceProps {
  language: Language;
  copy: FlowCopy;
  landing: LandingCopy;
  stage: FlowStage;
  busy: boolean;
  isOffline?: boolean;
  canInstall?: boolean;
  isIos?: boolean;
  initialAction?: "camera" | "gallery" | null;
  onConsumedAction?: () => void;
  onPromptInstall?: () => void;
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
  language,
  copy,
  landing,
  stage,
  busy,
  isOffline = false,
  canInstall = false,
  isIos = false,
  initialAction = null,
  onConsumedAction,
  onPromptInstall,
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
        <div className="try-topbar">
          <button type="button" className="back-link" onClick={onBackHome}>
            <span aria-hidden="true">←</span> {tryCopy.back}
          </button>

          {canInstall && onPromptInstall && (
            <button
              type="button"
              className="try-install-btn"
              onClick={onPromptInstall}
            >
              {language === "hi" ? "ऐप इंस्टॉल करें ↓" : "Install app ↓"}
            </button>
          )}
        </div>

        {isOffline && (
          <div className="try-offline-banner" role="status">
            {language === "hi"
              ? "आप अभी ऑफ़लाइन हैं। नया दस्तावेज़ समझने के लिए इंटरनेट कनेक्शन चालू करें।"
              : "You are currently offline. Connect to the internet to explain a new document."}
          </div>
        )}

        {stage.kind === "idle" ? (
          <div className="try-studio">
            <div className="try-studio-info">
              <h1 id="try-heading">{tryCopy.title}</h1>
              <p className="try-studio-sub">{tryCopy.subtitle}</p>

              <div className="try-photo-preview">
                <img
                  src={unsplashWidth(UNSPLASH_IMAGES.glassesBook, 900)}
                  alt=""
                  loading="lazy"
                  decoding="async"
                  width="900"
                  height="540"
                />
              </div>

              <ol className="try-guide-list">
                {tryCopy.trust.map((item, idx) => (
                  <li key={item}>
                    <span className="guide-num">{String(idx + 1).padStart(2, "0")}</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ol>

              {isIos && !canInstall && (
                <p className="try-ios-hint">
                  {language === "hi"
                    ? "सीधे होम स्क्रीन से खोलने के लिए Safari में Share → Add to Home Screen चुनें।"
                    : 'Tip: Tap Share → "Add to Home Screen" in Safari to launch straight to the camera.'}
                </p>
              )}
            </div>

            <div className="try-studio-upload">
              <DocumentCapture
                language={language}
                copy={copy}
                onSelect={onSelectFile}
                disabled={busy}
                initialAction={initialAction}
                onConsumedAction={onConsumedAction}
              />
              <p className="try-disclaimer-note">{copy.disclaimer}</p>
            </div>
          </div>
        ) : (
          <div className="try-active-column">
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
                <p className="try-error-reminder">
                  <strong>{copy.privacyStrong}</strong> {copy.privacyBody}
                </p>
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
        )}
      </div>
    </section>
  );
}

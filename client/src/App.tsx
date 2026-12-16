import { useEffect, useRef, useState } from "react";
import {
  MAX_FOLLOW_UP_HISTORY,
  type ApiErrorCode,
  type ExplainResult,
  type Language,
} from "@shared/schema";
import { DocumentCapture } from "./components/DocumentCapture";
import { ErrorFallback } from "./components/ErrorFallback";
import { FollowUpPanel, type FollowUpTurnView } from "./components/FollowUpPanel";
import { LoadingState } from "./components/LoadingState";
import { RefusalCard } from "./components/RefusalCard";
import { ResultCard } from "./components/ResultCard";
import { askFollowUp, explainDocument } from "./lib/api";
import { FLOW_COPY, LANDING_COPY } from "./lib/copy";
import { ImagePrepError, prepareImageForUpload } from "./lib/image";

type FlowErrorCode = ApiErrorCode | "NETWORK" | "IMAGE_READ_FAILED";

type Stage =
  | { kind: "idle" }
  | { kind: "preparing" }
  | { kind: "loading"; image: Blob; switching: boolean }
  | { kind: "result"; image: Blob; result: ExplainResult }
  | { kind: "error"; code: FlowErrorCode; image: Blob | null };

export function App() {
  const [language, setLanguage] = useState<Language>("hi");
  const [stage, setStage] = useState<Stage>({ kind: "idle" });
  const requestId = useRef(0);
  const followUpRequestId = useRef(0);
  const [followUps, setFollowUps] = useState<FollowUpTurnView[]>([]);
  const [followUpInput, setFollowUpInput] = useState("");
  const [followUpLoading, setFollowUpLoading] = useState(false);
  const [followUpError, setFollowUpError] = useState<FlowErrorCode | null>(null);

  const landing = LANDING_COPY[language];
  const copy = FLOW_COPY[language];

  useEffect(() => {
    document.documentElement.lang = language;
    document.title = landing.title;
  }, [language, landing.title]);

  function clearFollowUps() {
    followUpRequestId.current += 1;
    setFollowUps([]);
    setFollowUpInput("");
    setFollowUpLoading(false);
    setFollowUpError(null);
  }

  async function runExplain(image: Blob, lang: Language, switching: boolean) {
    const id = ++requestId.current;
    clearFollowUps();
    setStage({ kind: "loading", image, switching });
    const response = await explainDocument({ image, language: lang });
    if (id !== requestId.current) return;
    if (response.status === "ok") {
      setStage({ kind: "result", image, result: response.result });
    } else {
      setStage({ kind: "error", code: response.code, image });
    }
  }

  async function handleFile(file: File) {
    const id = ++requestId.current;
    clearFollowUps();
    setStage({ kind: "preparing" });
    try {
      const image = await prepareImageForUpload(file);
      if (id !== requestId.current) return;
      await runExplain(image, language, false);
    } catch (err) {
      if (id !== requestId.current) return;
      const code: FlowErrorCode =
        err instanceof ImagePrepError ? err.code : "IMAGE_READ_FAILED";
      setStage({ kind: "error", code, image: null });
    }
  }

  async function handleAskFollowUp() {
    if (stage.kind !== "result" || stage.result.outcome !== "explained") return;
    const question = followUpInput.trim();
    if (question.length < 2 || followUpLoading) return;

    const id = ++followUpRequestId.current;
    const context = stage.result;
    const history = followUps
      .map((turn) => ({
        question: turn.question,
        answer:
          turn.result.outcome === "answered"
            ? turn.result.answer
            : turn.result.message,
      }))
      .slice(-MAX_FOLLOW_UP_HISTORY);

    setFollowUpLoading(true);
    setFollowUpError(null);
    const response = await askFollowUp({
      image: stage.image,
      language,
      question,
      context,
      history,
    });
    if (id !== followUpRequestId.current) return;
    setFollowUpLoading(false);
    if (response.status === "ok") {
      setFollowUps((turns) => [
        ...turns,
        { question, result: response.result },
      ]);
      setFollowUpInput("");
    } else {
      setFollowUpError(response.code);
    }
  }

  function handleToggleLanguage() {
    const next: Language = language === "hi" ? "en" : "hi";
    setLanguage(next);
    // If a document is already loaded, re-explain it in the new language
    // using the in-memory image; nothing is stored.
    if (
      (stage.kind === "result" || stage.kind === "error") &&
      stage.image
    ) {
      void runExplain(stage.image, next, true);
    }
  }

  function reset() {
    requestId.current += 1;
    clearFollowUps();
    setStage({ kind: "idle" });
  }

  const busy = stage.kind === "preparing" || stage.kind === "loading";

  return (
    <div className="page">
      <header className="site-header">
        <div className="brand">
          <span className="brand-mark" aria-hidden="true">
            क
          </span>
          <span className="brand-name">{landing.brand}</span>
        </div>
        <button
          type="button"
          className="lang-toggle"
          onClick={handleToggleLanguage}
          aria-label={landing.toggleAria}
        >
          {landing.toggleLabel}
        </button>
      </header>

      <main className="hero">
        {stage.kind === "idle" && (
          <>
            <p className="eyebrow">{landing.eyebrow}</p>
            <h1>
              {landing.heroLead} <span>{landing.heroEmphasis}</span>
            </h1>
            <p className="lead">{landing.intro}</p>

            <DocumentCapture copy={copy} onSelect={handleFile} disabled={busy} />

            <section className="features" aria-label="What it does">
              {landing.features.map((feature) => (
                <article key={feature.title}>
                  <h2>{feature.title}</h2>
                  <p>{feature.body}</p>
                </article>
              ))}
            </section>

            <p className="disclaimer">{landing.disclaimer}</p>
          </>
        )}

        {stage.kind === "preparing" && (
          <LoadingState copy={copy} />
        )}

        {stage.kind === "loading" && (
          <>
            <LoadingState copy={copy} switchingLanguage={stage.switching} />
            <div className="toolbar">
              <button type="button" className="btn-secondary" onClick={reset}>
                {copy.newDocument}
              </button>
            </div>
          </>
        )}

        {stage.kind === "result" && (
          <>
            <div className="toolbar">
              <button type="button" className="btn-secondary" onClick={reset}>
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
                  onQuestionChange={setFollowUpInput}
                  onSubmit={() => void handleAskFollowUp()}
                  loading={followUpLoading}
                  errorMessage={
                    followUpError ? copy.errors[followUpError] : null
                  }
                />
              </>
            ) : (
              <RefusalCard result={stage.result} copy={copy} />
            )}
          </>
        )}

        {stage.kind === "error" && (
          <>
            <PrivacyNoticeInline copy={copy} />
            <ErrorFallback
              message={copy.errors[stage.code]}
              copy={copy}
              canRetry={stage.image !== null}
              onRetry={() => {
                if (stage.image) void runExplain(stage.image, language, true);
              }}
              onReset={reset}
            />
          </>
        )}
      </main>

      <footer className="site-footer">
        <span>{landing.brand}</span>
        <span>{landing.footerTagline}</span>
      </footer>
    </div>
  );
}

function PrivacyNoticeInline({ copy }: { copy: (typeof FLOW_COPY)["hi"] }) {
  return (
    <section className="privacy-note" aria-label="Privacy reminder">
      <strong>{copy.privacyStrong}</strong> {copy.privacyBody}
    </section>
  );
}

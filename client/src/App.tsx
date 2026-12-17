import { useEffect, useRef, useState } from "react";
import {
  MAX_FOLLOW_UP_HISTORY,
  type Language,
} from "@shared/schema";
import type { FollowUpTurnView } from "./components/FollowUpPanel";
import { LandingPage } from "./components/LandingPage";
import { LanguageGate } from "./components/LanguageGate";
import { SiteFooter } from "./components/SiteFooter";
import { SiteHeader } from "./components/SiteHeader";
import { TryWorkspace } from "./components/TryWorkspace";
import { askFollowUp, explainDocument } from "./lib/api";
import { FLOW_COPY, LANDING_COPY } from "./lib/copy";
import type { AppView, FlowErrorCode, FlowStage } from "./lib/flow-types";
import { ImagePrepError, prepareImageForUpload } from "./lib/image";

const LANGUAGE_STORAGE_KEY = "kaagazsaathi.language";

function readSavedLanguage(): Language | null {
  try {
    const saved = window.localStorage.getItem(LANGUAGE_STORAGE_KEY);
    return saved === "hi" || saved === "en" ? saved : null;
  } catch {
    return null;
  }
}

function saveLanguage(language: Language): void {
  try {
    window.localStorage.setItem(LANGUAGE_STORAGE_KEY, language);
  } catch {
    // Ignore storage errors (e.g. restricted private browsing).
  }
}

export function App() {
  const [initialLanguage] = useState<Language | null>(() => readSavedLanguage());
  const [language, setLanguage] = useState<Language>(initialLanguage ?? "hi");
  const [showGate, setShowGate] = useState(initialLanguage === null);
  const [view, setView] = useState<AppView>("home");
  const [stage, setStage] = useState<FlowStage>({ kind: "idle" });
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
    document.title = showGate
      ? `${landing.brand} — ${landing.gate.heading}`
      : view === "try"
        ? `${landing.tryPage.title} — ${landing.brand}`
        : landing.title;
  }, [language, landing, showGate, view]);

  function handleGateSelect(next: Language) {
    saveLanguage(next);
    setLanguage(next);
    setShowGate(false);
    setView("home");
    window.scrollTo(0, 0);
  }

  function goTry() {
    setView("try");
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function navigateHome(sectionId: string) {
    if (view !== "home") {
      setView("home");
      requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          document.getElementById(sectionId)?.scrollIntoView({ behavior: "smooth" });
        });
      });
      return;
    }
    document.getElementById(sectionId)?.scrollIntoView({ behavior: "smooth" });
  }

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
      setFollowUps((turns) => [...turns, { question, result: response.result }]);
      setFollowUpInput("");
    } else {
      setFollowUpError(response.code);
    }
  }

  function handleToggleLanguage() {
    const next: Language = language === "hi" ? "en" : "hi";
    saveLanguage(next);
    setLanguage(next);
    // Re-explain the in-memory document when a result is already on screen.
    if ((stage.kind === "result" || stage.kind === "error") && stage.image) {
      void runExplain(stage.image, next, true);
    }
  }

  function handleRetry() {
    if (stage.kind === "error" && stage.image) {
      void runExplain(stage.image, language, true);
    }
  }

  function reset() {
    requestId.current += 1;
    clearFollowUps();
    setStage({ kind: "idle" });
  }

  const busy = stage.kind === "preparing" || stage.kind === "loading";

  if (showGate) {
    return <LanguageGate copy={landing} onSelect={handleGateSelect} />;
  }

  return (
    <div className="app-shell">
      <SiteHeader
        copy={landing}
        view={view}
        onNavigate={navigateHome}
        onTry={goTry}
        onToggleLanguage={handleToggleLanguage}
      />

      <main className={view === "home" ? "main-home" : "main-try"}>
        {view === "home" ? (
          <LandingPage copy={landing} onTry={goTry} onNavigate={navigateHome} />
        ) : (
          <TryWorkspace
            copy={copy}
            landing={landing}
            stage={stage}
            busy={busy}
            followUps={followUps}
            followUpInput={followUpInput}
            followUpLoading={followUpLoading}
            followUpError={followUpError}
            onSelectFile={handleFile}
            onReset={reset}
            onRetry={handleRetry}
            onBackHome={() => navigateHome("home")}
            onFollowUpInputChange={setFollowUpInput}
            onSubmitFollowUp={() => void handleAskFollowUp()}
          />
        )}
      </main>

      <SiteFooter copy={landing} onTry={goTry} onNavigate={navigateHome} />
    </div>
  );
}

import { lazy, Suspense, useEffect, useRef, useState } from "react";
import { MAX_FOLLOW_UP_HISTORY, type Language } from "@shared/schema";
import type { FollowUpTurnView } from "./components/FollowUpPanel";
import { resetGoogleTranslate } from "./components/GoogleTranslate";
import { LanguageGate } from "./components/LanguageGate";
import { SiteHeader } from "./components/SiteHeader";
import { askFollowUp, explainDocument } from "./lib/api";
import { FLOW_COPY, LANDING_COPY } from "./lib/copy";
import type { AppView, FlowErrorCode, FlowStage } from "./lib/flow-types";
import { ImagePrepError, prepareImageForUpload } from "./lib/image";
import {
  claimSharedFile,
  isStandaloneMode,
  readLaunchParams,
  useInstallPrompt,
} from "./lib/pwa";

const LandingPage = lazy(() =>
  import("./components/LandingPage").then((m) => ({ default: m.LandingPage })),
);
const TryWorkspace = lazy(() =>
  import("./components/TryWorkspace").then((m) => ({ default: m.TryWorkspace })),
);
const SiteFooter = lazy(() =>
  import("./components/SiteFooter").then((m) => ({ default: m.SiteFooter })),
);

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
  const languageRef = useRef<Language>(language);
  languageRef.current = language;

  const [initialLaunch] = useState(() => readLaunchParams());
  const defaultLaunchView: AppView =
    initialLaunch.view === "try" ||
    (initialLaunch.view !== "home" && isStandaloneMode())
      ? "try"
      : "home";

  const [showGate, setShowGate] = useState(initialLanguage === null);
  const [view, setView] = useState<AppView>(defaultLaunchView);
  const [pendingAction, setPendingAction] = useState<"camera" | "gallery" | null>(
    initialLaunch.action,
  );
  const [isOffline, setIsOffline] = useState<boolean>(() =>
    typeof navigator !== "undefined" ? !navigator.onLine : false,
  );
  const { canInstall, isIos, promptInstall } = useInstallPrompt();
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

  useEffect(() => {
    const onOnline = () => setIsOffline(false);
    const onOffline = () => setIsOffline(true);
    window.addEventListener("online", onOnline);
    window.addEventListener("offline", onOffline);
    return () => {
      window.removeEventListener("online", onOnline);
      window.removeEventListener("offline", onOffline);
    };
  }, []);

  useEffect(() => {
    const token = initialLaunch.shareToken;
    if (!token) return;
    let active = true;
    void claimSharedFile(token).then((sharedFile) => {
      if (!active) return;
      try {
        window.history.replaceState(null, "", "/?view=try");
      } catch {
        // Ignore history restriction.
      }
      if (sharedFile) {
        setShowGate(false);
        setView("try");
        void handleFile(sharedFile);
      }
    });
    return () => {
      active = false;
    };
    // Run once on initial launch when shared via Web Share Target.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  function handleGateSelect(next: Language) {
    saveLanguage(next);
    languageRef.current = next;
    setLanguage(next);
    setShowGate(false);
    setView(defaultLaunchView);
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
          if (sectionId === "home") {
            window.scrollTo({ top: 0, behavior: "smooth" });
          } else {
            document.getElementById(sectionId)?.scrollIntoView({ behavior: "smooth" });
          }
        });
      });
      return;
    }
    if (sectionId === "home") {
      window.scrollTo({ top: 0, behavior: "smooth" });
    } else {
      document.getElementById(sectionId)?.scrollIntoView({ behavior: "smooth" });
    }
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
      // Read latest language via ref so toggling during image prep applies immediately.
      await runExplain(image, languageRef.current, false);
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
      language: languageRef.current,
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

  function applyLanguage(next: Language) {
    if (next === "en") {
      resetGoogleTranslate();
    }
    saveLanguage(next);
    languageRef.current = next;
    setLanguage(next);
    // Re-run in-flight, completed, or errored explanation in the newly selected language.
    if (
      (stage.kind === "loading" || stage.kind === "result" || stage.kind === "error") &&
      stage.image
    ) {
      void runExplain(stage.image, next, true);
    }
  }

  function handleToggleLanguage() {
    const next: Language = languageRef.current === "hi" ? "en" : "hi";
    applyLanguage(next);
  }

  function handleGoogleTranslateSelect(next: Language) {
    if (next === languageRef.current) return;
    saveLanguage(next);
    languageRef.current = next;
    setLanguage(next);
    if (
      (stage.kind === "loading" || stage.kind === "result" || stage.kind === "error") &&
      stage.image
    ) {
      void runExplain(stage.image, next, true);
    }
  }

  function handleRetry() {
    if (stage.kind === "error" && stage.image) {
      void runExplain(stage.image, languageRef.current, true);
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
        language={language}
        copy={landing}
        view={view}
        transparentOverHero={view === "home"}
        canInstall={canInstall}
        onInstallApp={() => void promptInstall()}
        onNavigate={navigateHome}
        onTry={goTry}
        onToggleLanguage={handleToggleLanguage}
        onSelectSiteLanguage={handleGoogleTranslateSelect}
      />

      <main id="main-content" className={view === "home" ? "main-home" : "main-try"}>
        <Suspense fallback={<div className="route-fallback" aria-busy="true" />}>
          {view === "home" ? (
            <LandingPage
              language={language}
              copy={landing}
              onTry={goTry}
              onNavigate={navigateHome}
            />
          ) : (
            <TryWorkspace
              language={language}
              copy={copy}
              landing={landing}
              stage={stage}
              busy={busy}
              isOffline={isOffline}
              canInstall={canInstall}
              isIos={isIos}
              initialAction={pendingAction}
              onConsumedAction={() => setPendingAction(null)}
              onPromptInstall={() => void promptInstall()}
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
        </Suspense>
      </main>

      <Suspense fallback={null}>
        <SiteFooter
          language={language}
          onTry={goTry}
          onNavigate={navigateHome}
          onToggleLanguage={handleToggleLanguage}
        />
      </Suspense>
    </div>
  );
}

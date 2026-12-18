import { useEffect, useRef } from "react";
import type { Language } from "@shared/schema";

declare global {
  interface Window {
    googleTranslateElementInit?: () => void;
    google?: {
      translate?: {
        TranslateElement?: new (
          options: {
            pageLanguage: string;
            includedLanguages?: string;
            autoDisplay?: boolean;
          },
          elementId: string,
        ) => unknown;
      };
    };
  }
}

const SCRIPT_ID = "google-translate-script";
const CONTAINER_ID = "google_translate_element";
const INCLUDED_LANGUAGES = "en,hi,bn,gu,kn,ml,mr,ne,or,pa,ta,te,ur";

export function resetGoogleTranslate(): void {
  try {
    const combo = document.querySelector(`#${CONTAINER_ID} select.goog-te-combo`);
    if (combo instanceof HTMLSelectElement && combo.value !== "" && combo.value !== "en") {
      combo.value = "en";
      combo.dispatchEvent(new Event("change", { bubbles: true }));
    }
    const domain = window.location.hostname;
    document.cookie = "googtrans=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;";
    if (domain.includes(".")) {
      document.cookie = `googtrans=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/; domain=.${domain};`;
    }
  } catch {
    // Ignore cookie / DOM issues in restricted contexts.
  }
}

interface GoogleTranslateProps {
  onSelectSiteLanguage?: (language: Language) => void;
}

export function GoogleTranslate({ onSelectSiteLanguage }: GoogleTranslateProps) {
  const onSelectRef = useRef(onSelectSiteLanguage);
  onSelectRef.current = onSelectSiteLanguage;

  useEffect(() => {
    const container = document.getElementById(CONTAINER_ID);
    if (!container) return;

    function bindComboListener() {
      const combo = document.querySelector(`#${CONTAINER_ID} select.goog-te-combo`);
      if (!(combo instanceof HTMLSelectElement) || combo.dataset.ksBound === "true") return;
      combo.dataset.ksBound = "true";
      combo.setAttribute("aria-label", "Translate full page with Google Translate");

      combo.addEventListener("change", () => {
        const chosen = combo.value;
        if (chosen === "hi") {
          onSelectRef.current?.("hi");
        } else if (chosen === "en" || chosen === "") {
          onSelectRef.current?.("en");
        }
      });
    }

    function initElement() {
      const host = document.getElementById(CONTAINER_ID);
      if (!host || !window.google?.translate?.TranslateElement) return;
      if (!host.querySelector(".goog-te-combo")) {
        host.innerHTML = "";
        new window.google.translate.TranslateElement(
          {
            pageLanguage: "en",
            includedLanguages: INCLUDED_LANGUAGES,
            autoDisplay: false,
          },
          CONTAINER_ID,
        );
      }
      setTimeout(bindComboListener, 150);
    }

    window.googleTranslateElementInit = initElement;

    if (window.google?.translate?.TranslateElement) {
      initElement();
      return;
    }

    let script = document.getElementById(SCRIPT_ID) as HTMLScriptElement | null;
    if (!script) {
      script = document.createElement("script");
      script.id = SCRIPT_ID;
      script.src =
        "https://translate.google.com/translate_a/element.js?cb=googleTranslateElementInit";
      script.async = true;
      script.defer = true;
      document.body.appendChild(script);
    }

    const observer = new MutationObserver(() => {
      bindComboListener();
    });
    observer.observe(container, { childList: true, subtree: true });

    return () => {
      observer.disconnect();
    };
  }, []);

  return (
    <div
      id={CONTAINER_ID}
      className="ks-google-translate notranslate"
      translate="no"
      title="Translate full page"
    />
  );
}

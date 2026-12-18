import type { Language } from "@shared/schema";
import type { LandingCopy } from "../lib/copy";

interface LanguageGateProps {
  copy: LandingCopy;
  onSelect: (language: Language) => void;
}

export function LanguageGate({ copy, onSelect }: LanguageGateProps) {
  const languages: Language[] = ["hi", "en"];

  return (
    <main className="language-gate">
      <div className="gate-orb gate-orb-one" aria-hidden="true" />
      <div className="gate-orb gate-orb-two" aria-hidden="true" />

      <section className="gate-card" aria-labelledby="gate-heading">
        <div className="brand gate-brand notranslate" translate="no">
          <img
            src="/logo.jpg"
            alt=""
            className="ks-brand-logo-img"
            width="36"
            height="36"
            aria-hidden="true"
          />
          <span className="brand-name">{copy.brand}</span>
        </div>

        <p className="gate-kicker">{copy.gate.subheading}</p>
        <h1 id="gate-heading">{copy.gate.heading}</h1>

        <div className="gate-options">
          {languages.map((lang) => {
            const option = copy.gate.options[lang];
            return (
              <button
                key={lang}
                type="button"
                className="gate-option"
                lang={lang}
                onClick={() => onSelect(lang)}
              >
                <span className="gate-option-label">{option.label}</span>
                <span className="gate-option-sub">{option.nativelabel}</span>
                <span className="gate-option-body">{option.body}</span>
                <span className="gate-option-arrow" aria-hidden="true">
                  →
                </span>
              </button>
            );
          })}
        </div>

        <p className="gate-note">{copy.gate.note}</p>
      </section>
    </main>
  );
}

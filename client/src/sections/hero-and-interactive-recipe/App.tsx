import type { LandingCopy } from "../../lib/copy";

interface HeroProps {
  copy: LandingCopy;
  onTry: () => void;
  onNavigate: (sectionId: string) => void;
}

export default function HeroAndInteractiveRecipe({ copy, onTry, onNavigate }: HeroProps) {
  const { hero, demo } = copy;

  return (
    <section className="hero-section" id="home">
      <div className="hero-inner">
        <p className="eyebrow">{demo.kicker}</p>

        <h1>
          {hero.headline}
          <br />
          <strong>{hero.emphasis}</strong>
        </h1>

        <p className="subtitle">{hero.intro}</p>

        <div className="actions">
          <button type="button" className="pill primary" onClick={onTry}>
            {hero.primaryCta}
            <span aria-hidden="true">→</span>
          </button>
          <a
            href="#how"
            className="pill"
            onClick={(e) => {
              e.preventDefault();
              onNavigate("how");
            }}
          >
            {hero.secondaryCta}
            <span aria-hidden="true">↓</span>
          </a>
        </div>

        <ul className="trust-row">
          {hero.trust.map((item) => (
            <li key={item}>
              <span aria-hidden="true">✓</span>
              {item}
            </li>
          ))}
        </ul>

        <div className="demo-wrap">
          <p className="demo-caption">
            {demo.docLabel} · {demo.heading}
          </p>

          <div className="search-panel" aria-label={demo.kicker}>
            <div className="search-bar">
              <div className="input-wrapper">
                <svg
                  className="search-icon"
                  width="18"
                  height="18"
                  viewBox="0 0 20 20"
                  fill="none"
                  aria-hidden="true"
                >
                  <path
                    d="M9.58 17.5a7.917 7.917 0 1 0 0-15.834 7.917 7.917 0 0 0 0 15.834M18.33 18.33l-1.67-1.67"
                    stroke="currentColor"
                    strokeWidth="1.6"
                    strokeLinecap="round"
                  />
                </svg>
                <span className="search-query">{demo.docTitle}</span>
              </div>

              <div className="stats">
                <span>
                  {demo.docAmount} · {demo.docDue}
                </span>
              </div>
            </div>

            <ol className="results">
              <li>
                <div className="result-title">
                  <span className="dot dot-blue" aria-hidden="true" />
                  <span>
                    <mark>{demo.resultTitle}</mark>
                  </span>
                </div>
                <span className="result-badge">{demo.docLabel}</span>
              </li>

              {demo.resultBullets.map((bullet, idx) => (
                <li key={bullet}>
                  <div className="result-title">
                    <span className="dot" aria-hidden="true" />
                    <span>{bullet}</span>
                  </div>
                  {demo.facts[idx] && (
                    <span className="fact-chip">
                      {demo.facts[idx]!.label}: <mark>{demo.facts[idx]!.value}</mark>
                    </span>
                  )}
                </li>
              ))}

              <li>
                <div className="result-title">
                  <span className="dot dot-dark" aria-hidden="true" />
                  <span>{demo.step}</span>
                </div>
                <button
                  type="button"
                  className="row-action"
                  onClick={onTry}
                  aria-label={hero.primaryCta}
                >
                  ↗
                </button>
              </li>

              <li>
                <div className="result-title">
                  <span className="ask-kicker">{demo.followUpLabel}:</span>
                  <span>
                    <mark>{demo.followUpQuestion}</mark>
                  </span>
                </div>
                <button
                  type="button"
                  className="row-action row-action-blue"
                  onClick={onTry}
                  aria-label={hero.primaryCta}
                >
                  →
                </button>
              </li>
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}

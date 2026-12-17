import type { LandingCopy } from "../../lib/copy";

interface ClosingCtaProps {
  copy: LandingCopy;
  onTry: () => void;
  onNavigate: (sectionId: string) => void;
}

export default function ClosingSearchCallTo({ copy, onTry, onNavigate }: ClosingCtaProps) {
  const { finalCta, demo } = copy;

  return (
    <section className="closing-cta">
      <div className="closing-grid">
        <div className="closing-copy">
          <p className="eyebrow">{copy.hero.trust[0]}</p>
          <h2>{finalCta.title}</h2>
          <p>{finalCta.body}</p>
          <div className="closing-actions">
            <button type="button" className="pill pill-blue" onClick={onTry}>
              {finalCta.primary} <span aria-hidden="true">→</span>
            </button>
            <a
              href="#faq"
              className="pill"
              onClick={(e) => {
                e.preventDefault();
                onNavigate("faq");
              }}
            >
              {finalCta.secondary}
            </a>
          </div>
        </div>

        <div className="closing-window" aria-hidden="true">
          <div className="closing-bar">
            <span className="closing-query">{demo.docTitle}</span>
            <span className="closing-meta">{demo.docAmount}</span>
          </div>
          <ul className="closing-rows">
            <li>
              <span className="dot dot-blue" />
              <span>{demo.resultTitle}</span>
            </li>
            {demo.resultBullets.map((b) => (
              <li key={b}>
                <span className="dot" />
                <span>{b}</span>
              </li>
            ))}
            <li>
              <span className="dot dot-green" />
              <span>{demo.step}</span>
            </li>
          </ul>
        </div>
      </div>
    </section>
  );
}

import { useState } from "react";
import type { LandingCopy } from "../lib/copy";

interface LandingPageProps {
  copy: LandingCopy;
  onTry: () => void;
  onNavigate: (sectionId: string) => void;
}

export function LandingPage({ copy, onTry, onNavigate }: LandingPageProps) {
  return (
    <div className="landing">
      <Hero copy={copy} onTry={onTry} onNavigate={onNavigate} />
      <Modes copy={copy} />
      <Features copy={copy} />
      <Steps copy={copy} />
      <Documents copy={copy} />
      <Privacy copy={copy} />
      <Faq copy={copy} />
      <FinalCta copy={copy} onTry={onTry} onNavigate={onNavigate} />
    </div>
  );
}

function scrollTo(id: string, onNavigate: (sectionId: string) => void) {
  onNavigate(id);
}

function Hero({
  copy,
  onTry,
  onNavigate,
}: {
  copy: LandingCopy;
  onTry: () => void;
  onNavigate: (sectionId: string) => void;
}) {
  const { hero, demo } = copy;
  return (
    <section className="hero" id="home">
      <div className="hero-sky" aria-hidden="true" />

      <div className="hero-copy">
        <a className="hero-badge" href="#features" onClick={(e) => { e.preventDefault(); scrollTo("features", onNavigate); }}>
          <span className="badge-dot" aria-hidden="true" />
          {hero.badge}
          <span aria-hidden="true">→</span>
        </a>

        <h1>
          {hero.headline}
          <em>{hero.emphasis}</em>
        </h1>

        <p className="hero-intro">{hero.intro}</p>

        <div className="hero-actions">
          <button type="button" className="btn-cap btn-cap-primary" onClick={onTry}>
            {hero.primaryCta}
            <span aria-hidden="true">→</span>
          </button>
          <a
            href="#how"
            className="btn-cap btn-cap-secondary"
            onClick={(e) => {
              e.preventDefault();
              scrollTo("how", onNavigate);
            }}
          >
            {hero.secondaryCta}
            <span aria-hidden="true">↓</span>
          </a>
        </div>

        <ul className="hero-trust">
          {hero.trust.map((item) => (
            <li key={item}>
              <span aria-hidden="true">✓</span>
              {item}
            </li>
          ))}
        </ul>
      </div>

      <div className="hero-stage">
        <div className="hero-stage-glow" aria-hidden="true" />
        <div className="preview-shell" aria-label={demo.kicker}>
          <div className="preview-bar">
            <span className="preview-dots" aria-hidden="true">
              <i />
              <i />
              <i />
            </span>
            <span className="preview-url">kaagazsaathi · {demo.docLabel}</span>
            <span className="preview-live">
              <i aria-hidden="true" />
              {copy.brand}
            </span>
          </div>

          <div className="preview-body">
            <div className="preview-doc">
              <div className="preview-doc-top">
                <span className="preview-tag">{demo.docLabel}</span>
                <span className="preview-doc-seal" aria-hidden="true">क</span>
              </div>
              <h3>{demo.docTitle}</h3>
              <div className="preview-lines" aria-hidden="true">
                <span />
                <span />
                <span />
                <span />
              </div>
              <p className="preview-amount">{demo.docAmount}</p>
              <p className="preview-due">{demo.docDue}</p>
            </div>

            <div className="preview-result">
              <span className="preview-result-kicker">{demo.kicker}</span>
              <h3>{demo.resultTitle}</h3>
              <ul>
                {demo.resultBullets.map((bullet) => (
                  <li key={bullet}>{bullet}</li>
                ))}
              </ul>
              <div className="preview-facts">
                {demo.facts.map((fact) => (
                  <div key={fact.label}>
                    <span>{fact.label}</span>
                    <strong>{fact.value}</strong>
                  </div>
                ))}
              </div>
              <p className="preview-step">{demo.step}</p>
              <div className="preview-ask">
                <span>{demo.followUpLabel}</span>
                <p>{demo.followUpQuestion}</p>
                <i aria-hidden="true">→</i>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function SectionHeader({
  kicker,
  title,
  subtitle,
}: {
  kicker: string;
  title: string;
  subtitle: string;
}) {
  return (
    <header className="section-header">
      <p className="section-kicker">{kicker}</p>
      <h2>{title}</h2>
      <p className="section-subtitle">{subtitle}</p>
    </header>
  );
}

function Modes({ copy }: { copy: LandingCopy }) {
  const [active, setActive] = useState(0);
  const { modes, demo } = copy;
  const item = modes.items[active] ?? modes.items[0]!;

  return (
    <section className="section modes-section" aria-labelledby="modes-title">
      <div className="container">
        <div className="section-header">
          <p className="section-kicker">{modes.kicker}</p>
          <h2 id="modes-title">{modes.title}</h2>
          <p className="section-subtitle">{modes.subtitle}</p>
        </div>

        <div className="mode-card">
          <div className="mode-tabs" role="tablist" aria-label={modes.kicker}>
            {modes.items.map((mode, index) => (
              <button
                key={mode.tab}
                type="button"
                role="tab"
                aria-selected={active === index}
                className={active === index ? "mode-tab is-active" : "mode-tab"}
                onClick={() => setActive(index)}
              >
                <span className="mode-tab-dot" aria-hidden="true" />
                {mode.tab}
              </button>
            ))}
          </div>

          <div className="mode-body">
            <div className="mode-copy">
              <h3>{item.title}</h3>
              <p>{item.body}</p>
              <ul className="check-list">
                {item.bullets.map((bullet) => (
                  <li key={bullet}>
                    <span aria-hidden="true">✓</span>
                    {bullet}
                  </li>
                ))}
              </ul>
            </div>

            <div className="mode-visual" aria-hidden="true">
              {active === 0 && (
                <div className="mode-mock mode-mock-result">
                  <span className="mock-kicker">{demo.kicker}</span>
                  <strong>{demo.resultTitle}</strong>
                  <ul>
                    {demo.resultBullets.map((bullet) => (
                      <li key={bullet}>{bullet}</li>
                    ))}
                  </ul>
                  <div className="mock-facts">
                    {demo.facts.map((fact) => (
                      <span key={fact.label}>
                        {fact.label}
                        <b>{fact.value}</b>
                      </span>
                    ))}
                  </div>
                  <p>{demo.step}</p>
                </div>
              )}

              {active === 1 && (
                <div className="mode-mock mode-mock-chat">
                  <div className="chat-bubble chat-user">
                    <span>{demo.followUpLabel}</span>
                    <p>{demo.followUpQuestion}</p>
                  </div>
                  <div className="chat-bubble chat-bot">
                    <span>{demo.resultTitle}</span>
                    <p>{demo.step}</p>
                  </div>
                  <div className="chat-input">
                    <span>{demo.followUpQuestion}</span>
                    <b>→</b>
                  </div>
                </div>
              )}

              {active === 2 && (
                <div className="mode-mock mode-mock-verify">
                  <span className="mock-kicker">{demo.docLabel}</span>
                  <strong>{demo.docTitle}</strong>
                  <div className="verify-row">
                    <span>✓</span>
                    <p>{demo.docDue}</p>
                  </div>
                  <div className="verify-row">
                    <span>✓</span>
                    <p>{demo.docAmount}</p>
                  </div>
                  <div className="verify-note">{demo.step}</div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Features({ copy }: { copy: LandingCopy }) {
  const { features } = copy;
  return (
    <section className="section" id="features">
      <div className="container">
        <SectionHeader
          kicker={features.kicker}
          title={features.title}
          subtitle={features.subtitle}
        />
        <div className="feature-grid">
          {features.items.map((feature) => (
            <article key={feature.title} className="feature-card">
              <span className="feature-icon" aria-hidden="true">
                {feature.icon}
              </span>
              <h3>{feature.title}</h3>
              <p>{feature.body}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function Steps({ copy }: { copy: LandingCopy }) {
  const { steps } = copy;
  return (
    <section className="section section-soft" id="how">
      <div className="container">
        <SectionHeader kicker={steps.kicker} title={steps.title} subtitle={steps.subtitle} />
        <ol className="steps-grid">
          {steps.items.map((step, index) => (
            <li key={step.title} className="step-card">
              <span className="step-number" aria-hidden="true">
                {String(index + 1).padStart(2, "0")}
              </span>
              <h3>{step.title}</h3>
              <p>{step.body}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

function Documents({ copy }: { copy: LandingCopy }) {
  const { docs } = copy;
  return (
    <section className="section" id="docs">
      <div className="container">
        <SectionHeader kicker={docs.kicker} title={docs.title} subtitle={docs.subtitle} />
        <div className="docs-grid">
          {docs.items.map((doc) => (
            <article key={doc.title} className="doc-card">
              <span className="doc-icon" aria-hidden="true">
                {doc.icon}
              </span>
              <h3>{doc.title}</h3>
              <p>{doc.body}</p>
            </article>
          ))}
        </div>
        <p className="docs-note">{docs.note}</p>
      </div>
    </section>
  );
}

function Privacy({ copy }: { copy: LandingCopy }) {
  const { privacy } = copy;
  return (
    <section className="section section-dark" id="privacy">
      <div className="container privacy-layout">
        <div className="privacy-intro">
          <p className="section-kicker">{privacy.kicker}</p>
          <h2>{privacy.title}</h2>
          <p>{privacy.body}</p>
        </div>
        <div className="privacy-points">
          {privacy.points.map((point, index) => (
            <article key={point.title} className="privacy-point">
              <span aria-hidden="true">{String(index + 1).padStart(2, "0")}</span>
              <div>
                <h3>{point.title}</h3>
                <p>{point.body}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function Faq({ copy }: { copy: LandingCopy }) {
  const { faq } = copy;
  return (
    <section className="section section-soft" id="faq">
      <div className="container faq-layout">
        <div className="faq-intro">
          <p className="section-kicker">{faq.kicker}</p>
          <h2>{faq.title}</h2>
          <div className="contact-card">
            <p className="section-kicker">{copy.contact.kicker}</p>
            <h3>{copy.contact.title}</h3>
            <p>{copy.contact.body}</p>
          </div>
        </div>
        <div className="faq-list">
          {faq.items.map((item) => (
            <details key={item.q} className="faq-item">
              <summary>
                {item.q}
                <span aria-hidden="true">+</span>
              </summary>
              <p>{item.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

function FinalCta({
  copy,
  onTry,
  onNavigate,
}: {
  copy: LandingCopy;
  onTry: () => void;
  onNavigate: (sectionId: string) => void;
}) {
  const { finalCta } = copy;
  return (
    <section className="section final-cta">
      <div className="container">
        <div className="final-cta-card">
          <div className="final-cta-orb" aria-hidden="true" />
          <h2>{finalCta.title}</h2>
          <p>{finalCta.body}</p>
          <div className="hero-actions">
            <button type="button" className="btn-cap btn-cap-primary" onClick={onTry}>
              {finalCta.primary}
              <span aria-hidden="true">→</span>
            </button>
            <a
              href="#faq"
              className="btn-cap btn-cap-secondary"
              onClick={(e) => {
                e.preventDefault();
                scrollTo("faq", onNavigate);
              }}
            >
              {finalCta.secondary}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

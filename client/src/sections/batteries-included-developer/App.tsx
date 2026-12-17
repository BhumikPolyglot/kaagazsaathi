import { useRef, useState, type KeyboardEvent } from "react";
import type { LandingCopy } from "../../lib/copy";

interface ModesProps {
  copy: LandingCopy;
}

export default function BatteriesIncludedDeveloper({ copy }: ModesProps) {
  const [active, setActive] = useState(0);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const { modes, demo } = copy;
  const item = modes.items[active] ?? modes.items[0]!;
  const tabCount = modes.items.length;

  function handleTabKeyDown(event: KeyboardEvent<HTMLButtonElement>, index: number) {
    let next = index;
    if (event.key === "ArrowRight") next = (index + 1) % tabCount;
    else if (event.key === "ArrowLeft") next = (index - 1 + tabCount) % tabCount;
    else if (event.key === "Home") next = 0;
    else if (event.key === "End") next = tabCount - 1;
    else return;

    event.preventDefault();
    setActive(next);
    tabRefs.current[next]?.focus();
  }

  return (
    <section className="modes-section" aria-labelledby="modes-title">
      <div className="modes-inner">
        <div className="mode-shell">
          <div className="mode-guide">
            <div>
              <p className="eyebrow">{modes.kicker}</p>
              <h2 id="modes-title">{modes.title}</h2>
              <p className="mode-subtext">{modes.subtitle}</p>
            </div>

            <div className="mode-active-copy">
              <p className="step-label">0{active + 1} / 03</p>
              <h3>{item.title}</h3>
              <p className="mode-desc">{item.body}</p>
              <ul className="check-list">
                {item.bullets.map((bullet) => (
                  <li key={bullet}>
                    <span aria-hidden="true">✓</span>
                    {bullet}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="code-panel">
            <div className="toolbar">
              <div className="tabs" role="tablist" aria-label={modes.kicker}>
                {modes.items.map((mode, index) => (
                  <button
                    key={mode.tab}
                    ref={(el) => {
                      tabRefs.current[index] = el;
                    }}
                    id={`mode-tab-${index}`}
                    type="button"
                    role="tab"
                    tabIndex={active === index ? 0 : -1}
                    aria-selected={active === index}
                    aria-controls={`mode-panel-${index}`}
                    className={active === index ? "tab-btn is-active" : "tab-btn"}
                    onClick={() => setActive(index)}
                    onKeyDown={(event) => handleTabKeyDown(event, index)}
                  >
                    {mode.tab}
                  </button>
                ))}
              </div>
              <span className="panel-meta">{copy.brand}</span>
            </div>

            <div
              id={`mode-panel-${active}`}
              role="tabpanel"
              aria-labelledby={`mode-tab-${active}`}
              className="dark-pane"
            >
              {active === 0 && (
                <div className="dark-content">
                  <span className="code-comment">{demo.kicker}</span>
                  <h4>{demo.resultTitle}</h4>
                  <ul className="dark-list">
                    {demo.resultBullets.map((bullet) => (
                      <li key={bullet}>{bullet}</li>
                    ))}
                  </ul>
                  <div className="dark-facts">
                    {demo.facts.map((fact) => (
                      <div key={fact.label} className="dark-fact">
                        <span>{fact.label}</span>
                        <b>{fact.value}</b>
                      </div>
                    ))}
                  </div>
                  <p className="dark-step">{demo.step}</p>
                </div>
              )}

              {active === 1 && (
                <div className="dark-content">
                  <span className="code-comment">{demo.followUpLabel}</span>
                  <div className="dark-bubble">
                    <span>Q</span>
                    <p>{demo.followUpQuestion}</p>
                  </div>
                  <div className="dark-bubble is-bot">
                    <span>A</span>
                    <p>{demo.step}</p>
                  </div>
                  <div className="dark-input">
                    <span>{demo.followUpQuestion}</span>
                    <b>→</b>
                  </div>
                </div>
              )}

              {active === 2 && (
                <div className="dark-content">
                  <span className="code-comment">{demo.docLabel}</span>
                  <h4>{demo.docTitle}</h4>
                  <div className="dark-verify">
                    <span>✓</span>
                    <p>{demo.docDue}</p>
                  </div>
                  <div className="dark-verify">
                    <span>✓</span>
                    <p>{demo.docAmount}</p>
                  </div>
                  <p className="dark-step">{demo.step}</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

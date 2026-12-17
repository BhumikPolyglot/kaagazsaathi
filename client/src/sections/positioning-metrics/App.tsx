import type { LandingCopy } from "../../lib/copy";

interface PositioningProps {
  copy: LandingCopy;
}

export default function PositioningMetrics({ copy }: PositioningProps) {
  const { steps } = copy;
  return (
    <section className="positioning-section" id="how">
      <div className="positioning-inner">
        <header className="positioning-head">
          <div className="eyebrow">{steps.kicker}</div>
          <h2>{steps.title}</h2>
          <p>{steps.subtitle}</p>
        </header>

        <ol className="metrics-grid">
          {steps.items.map((step, index) => (
            <li key={step.title} className={index === 1 ? "metric-card is-lime" : "metric-card"}>
              <span className="metric-num" aria-hidden="true">
                {String(index + 1).padStart(2, "0")}
              </span>
              <div className="metric-copy">
                <h3>{step.title}</h3>
                <p>{step.body}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

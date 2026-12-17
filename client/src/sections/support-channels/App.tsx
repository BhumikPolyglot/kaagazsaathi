import type { LandingCopy } from "../../lib/copy";

interface PrivacyProps {
  copy: LandingCopy;
}

export default function SupportChannels({ copy }: PrivacyProps) {
  const { privacy } = copy;

  return (
    <section className="support-section" id="privacy">
      <div className="support-layout">
        <div className="support-intro">
          <p className="eyebrow">{privacy.kicker}</p>
          <h2>{privacy.title}</h2>
          <p>{privacy.body}</p>
        </div>

        <div className="support-frame">
          <div className="support-cards">
            {privacy.points.map((point, index) => (
              <article
                key={point.title}
                className={
                  index === privacy.points.length - 1
                    ? "support-card is-cobalt"
                    : "support-card"
                }
              >
                <div className="support-card-top">
                  <span className="support-badge" aria-hidden="true">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <p>{point.body}</p>
                </div>
                <h3>{point.title}</h3>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

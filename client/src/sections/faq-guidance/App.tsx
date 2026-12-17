import type { LandingCopy } from "../../lib/copy";

interface FaqProps {
  copy: LandingCopy;
}

export default function FaqGuidance({ copy }: FaqProps) {
  const { faq } = copy;

  return (
    <section className="faq-section" id="faq">
      <div className="faq-layout">
        <div className="faq-intro">
          <div className="eyebrow">{faq.kicker}</div>
          <h2>{faq.title}</h2>
          <div className="contact-card">
            <div className="eyebrow is-lime">{copy.contact.kicker}</div>
            <h3>{copy.contact.title}</h3>
            <p>{copy.contact.body}</p>
          </div>
        </div>

        <div className="faq-list">
          {faq.items.map((item) => (
            <details key={item.q} className="faq-item">
              <summary>
                <span>{item.q}</span>
                <i aria-hidden="true">+</i>
              </summary>
              <p>{item.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

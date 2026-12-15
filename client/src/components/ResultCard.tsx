import type { Explanation } from "@shared/schema";
import type { FlowCopy } from "../lib/copy";

interface ResultCardProps {
  result: Explanation;
  copy: FlowCopy;
}

export function ResultCard({ result, copy }: ResultCardProps) {
  const { labels } = copy;
  return (
    <article className="result-card">
      <header className="result-header">
        <p className="result-kicker">{copy.resultHeading}</p>
        <h2>{result.whatThisIs}</h2>
      </header>

      <Section title={labels.whatItSays}>
        <ul className="bullets">
          {result.whatItSays.map((item, index) => (
            <li key={index}>{item}</li>
          ))}
        </ul>
      </Section>

      <Section title={labels.keyFacts}>
        {result.keyFacts.length > 0 ? (
          <dl className="facts">
            {result.keyFacts.map((fact, index) => (
              <div key={index} className="fact">
                <dt>{fact.label}</dt>
                <dd>{fact.value}</dd>
              </div>
            ))}
          </dl>
        ) : (
          <p className="muted">{copy.noKeyFacts}</p>
        )}
      </Section>

      <Section title={labels.whatYouMayNeedToDo}>
        {result.whatYouMayNeedToDo.length > 0 ? (
          <ol className="steps">
            {result.whatYouMayNeedToDo.map((step, index) => (
              <li key={index}>{step}</li>
            ))}
          </ol>
        ) : (
          <p className="muted">{copy.noSteps}</p>
        )}
      </Section>

      <Section title={labels.whereToVerify}>
        {result.whereToVerify.length > 0 ? (
          <ul className="contacts">
            {result.whereToVerify.map((contact, index) => (
              <li key={index}>
                <strong>{contact.name}</strong>
                {contact.contact ? <span>{contact.contact}</span> : null}
              </li>
            ))}
          </ul>
        ) : (
          <p className="muted">{copy.noContacts}</p>
        )}
      </Section>

      <Section title={labels.notSureAbout}>
        {result.notSureAbout.length > 0 ? (
          <ul className="bullets uncertainty">
            {result.notSureAbout.map((item, index) => (
              <li key={index}>{item}</li>
            ))}
          </ul>
        ) : (
          <p className="muted">{copy.allClear}</p>
        )}
      </Section>

      <p className="banner" role="note">
        {copy.disclaimer}
      </p>
    </article>
  );
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="result-section">
      <h3>{title}</h3>
      {children}
    </section>
  );
}

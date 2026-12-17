import type { LandingCopy } from "../../lib/copy";
import { UNSPLASH_IMAGES } from "../../lib/images";

interface DocumentsProps {
  copy: LandingCopy;
  onTry: () => void;
}

const DOC_PHOTOS = [
  UNSPLASH_IMAGES.officialPaper,
  UNSPLASH_IMAGES.signingForm,
  UNSPLASH_IMAGES.billPayment,
  UNSPLASH_IMAGES.glassesBook,
  UNSPLASH_IMAGES.legalContract,
  UNSPLASH_IMAGES.medicalPills,
] as const;

export default function SearchEngineComparison({ copy, onTry }: DocumentsProps) {
  const { docs } = copy;

  return (
    <section className="comparison-band" id="docs">
      <div className="comparison-inner">
        <p className="eyebrow">{docs.kicker}</p>
        <h2>{docs.title}</h2>
        <p className="intro">{docs.subtitle}</p>

        <button type="button" className="pill" onClick={onTry}>
          {copy.hero.primaryCta} <span aria-hidden="true">→</span>
        </button>

        <div className="window-card">
          <div className="window-header">
            <span>{docs.kicker}</span>
            <span>{copy.brand}</span>
          </div>

          <div className="docs-rows">
            {docs.items.map((doc, index) => (
              <article key={doc.title} className="doc-row">
                <div className="doc-media" aria-hidden="true">
                  <img
                    className="doc-photo"
                    src={DOC_PHOTOS[index % DOC_PHOTOS.length]!}
                    alt=""
                    loading="lazy"
                    decoding="async"
                  />
                  <span className="doc-badge">{doc.icon}</span>
                </div>
                <div className="doc-text">
                  <h3>{doc.title}</h3>
                  <p>{doc.body}</p>
                </div>
              </article>
            ))}
          </div>

          <p className="docs-note">{docs.note}</p>
        </div>
      </div>
    </section>
  );
}

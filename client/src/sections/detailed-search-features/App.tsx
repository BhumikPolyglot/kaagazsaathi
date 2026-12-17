import type { LandingCopy } from "../../lib/copy";
import { UNSPLASH_IMAGES } from "../../lib/images";

interface FeaturesProps {
  copy: LandingCopy;
  onTry: () => void;
}

const FEATURE_PHOTOS = [
  UNSPLASH_IMAGES.notebookGlasses,
  UNSPLASH_IMAGES.checklistPen,
  UNSPLASH_IMAGES.glassesBook,
  UNSPLASH_IMAGES.mobileReading,
  UNSPLASH_IMAGES.notesPhone,
  UNSPLASH_IMAGES.officialPaper,
] as const;

export default function DetailedSearchFeatures({ copy, onTry }: FeaturesProps) {
  const { features } = copy;

  return (
    <section className="features-section" id="features">
      <div className="features-inner">
        <div className="bento-grid">
          <div className="bento-intro">
            <div className="eyebrow">{features.kicker}</div>
            <h2>{features.title}</h2>
            <p>{features.subtitle}</p>
          </div>

          {features.items.map((feature, index) => (
            <article key={feature.title} className="bento-card">
              <div className="bento-visual" aria-hidden="true">
                <img
                  className="bento-photo"
                  src={FEATURE_PHOTOS[index % FEATURE_PHOTOS.length]!}
                  alt=""
                  loading="lazy"
                  decoding="async"
                />
                <span className="bento-badge">{feature.icon}</span>
              </div>
              <div className="bento-copy">
                <h3>{feature.title}</h3>
                <p>{feature.body}</p>
              </div>
            </article>
          ))}

          <div className="bento-cta-card">
            <div>
              <h3>{copy.brand}</h3>
              <p>{copy.hero.primaryCta}</p>
            </div>
            <button type="button" className="pill" onClick={onTry}>
              {copy.nav.try} <span aria-hidden="true">→</span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

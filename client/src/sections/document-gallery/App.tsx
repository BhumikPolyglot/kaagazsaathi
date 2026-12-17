import type { LandingCopy } from "../../lib/copy";
import { UNSPLASH_IMAGES } from "../../lib/images";

interface DocumentGalleryProps {
  copy: LandingCopy;
  onTry: () => void;
}

export default function DocumentGallery({ copy, onTry }: DocumentGalleryProps) {
  const { docs } = copy;
  const photos = [
    UNSPLASH_IMAGES.officialPaper,
    UNSPLASH_IMAGES.signingForm,
    UNSPLASH_IMAGES.billPayment,
    UNSPLASH_IMAGES.glassesBook,
  ];

  return (
    <section className="gallery-section">
      <div className="gallery-inner">
        <div className="gallery-top">
          <h2>{docs.title}</h2>
          <button type="button" className="gallery-action" onClick={onTry}>
            {copy.hero.primaryCta} →
          </button>
        </div>

        <div className="gallery-mosaic">
          {docs.items.slice(0, 3).map((item, idx) => (
            <figure key={item.title} className="gallery-tile">
              <figcaption>
                <span>{item.title}</span>
                <small>{item.icon}</small>
              </figcaption>
              <img
                src={photos[idx]!}
                alt=""
                loading="lazy"
                decoding="async"
              />
            </figure>
          ))}
        </div>

        <figure className="gallery-wide">
          <figcaption>
            <span>{docs.items[3]?.title ?? docs.title}</span>
            <small>{docs.items[3]?.body ?? docs.note}</small>
          </figcaption>
          <img
            src={photos[3]!}
            alt=""
            loading="lazy"
            decoding="async"
          />
        </figure>
      </div>
    </section>
  );
}

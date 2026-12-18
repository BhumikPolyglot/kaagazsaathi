import { useEffect, useRef, useState } from 'react';
import { UNSPLASH_IMAGES, unsplashWidth } from '../../lib/images';

export default function App({ language = 'hi', onTry }) {
  const section = useRef(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    if (!section.current) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.15 },
    );
    observer.observe(section.current);
    return () => observer.disconnect();
  }, []);

  return (
    <div>
      <section
        ref={section}
        id="conversion"
        className={visible ? 'conversion is-visible' : 'conversion'}
        aria-labelledby="trial-title"
      >
        <div className="cta-backdrop" aria-hidden="true">
          <img
            src={unsplashWidth(UNSPLASH_IMAGES.notebookGlasses, 1600)}
            alt=""
            loading="lazy"
            decoding="async"
            width="1600"
            height="900"
          />
          <div className="cta-scrim" />
        </div>
        <h2 id="trial-title" className="enter">
          {language === 'hi'
            ? 'आज ही अपना दस्तावेज़ समझें'
            : 'Understand your document today'}
        </h2>
        <p className="enter">
          {language === 'hi'
            ? 'मुफ़्त और सुरक्षित। कोई लॉगिन नहीं। हमेशा आधिकारिक दफ़्तर से पुष्टि करें।'
            : 'Free & private. No account required. Always verify with the printed office.'}
        </p>
        <a
          className="trial-cta enter"
          href="#try"
          onClick={(e) => {
            e.preventDefault();
            onTry?.();
          }}
        >
          <span className="cta-label">
            {language === 'hi' ? 'दस्तावेज़ समझें' : 'Explain a document'}
          </span>
          <span className="cta-arrow-window" aria-hidden="true">
            <span className="cta-arrow">→</span>
          </span>
        </a>
        <span className="layout-anchor" aria-hidden="true" />
      </section>
    </div>
  );
}

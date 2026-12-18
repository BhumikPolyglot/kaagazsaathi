import React, { useEffect, useRef, useState } from 'react';
import { UNSPLASH_IMAGES, unsplashWidth } from '../../lib/images';

function CTA({ className = '', label, onTry }) {
  return (
    <button type="button" className={'cta ' + className} onClick={onTry}>
      <span>{label}</span>
      <i aria-hidden="true">→</i>
    </button>
  );
}

function Stats({ language, reducedMotion }) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (reducedMotion) {
      setVisible(true);
      return undefined;
    }
    if (!ref.current) return undefined;
    const o = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setVisible(true);
          o.disconnect();
        }
      },
      { threshold: 0.25 },
    );
    o.observe(ref.current);
    return () => o.disconnect();
  }, [reducedMotion]);

  const items =
    language === 'hi'
      ? [
          ['2', '', 'सरल भाषाएँ (हिन्दी व अंग्रेज़ी)'],
          ['0', ' MB', 'व्याख्या के बाद सेव डेटा'],
          ['100', '%', 'मुफ़्त · बिना किसी लॉगिन के'],
        ]
      : [
          ['2', '', 'Plain Languages (HI & EN)'],
          ['0', ' MB', 'Saved After Explaining'],
          ['100', '%', 'Free · No Account Needed'],
        ];

  return (
    <div className="hero-stats">
      <div className="stats-intro">
        {language === 'hi'
          ? 'सरकारी नोटिस, योजना फ़ॉर्म, बिजली बिल और दवा की पर्ची — साफ़ और भरोसेमंद व्याख्या।'
          : 'Built for everyday citizens reading bills, scheme forms, notices, and medical print.'}
      </div>
      <div className={'stats ' + (visible ? 'revealed' : '')} ref={ref}>
        {items.map(([digits, suffix, label], i) => (
          <div className="stat" style={{ '--delay': `${0.15 + i * 0.15}s` }} key={label}>
            <div className="stat-counter" aria-label={digits + suffix}>
              {reducedMotion ? (
                <span>{digits}</span>
              ) : (
                [...digits].map((d, j) => (
                  <span className="digit" key={j}>
                    <span
                      className="digit-strip"
                      style={{
                        '--number': Number(d),
                        '--roll-delay': `${0.15 + i * 0.15 + j * 0.08}s`,
                      }}
                    >
                      {Array.from({ length: 20 }, (_, k) => (
                        <span key={k}>{k % 10}</span>
                      ))}
                    </span>
                  </span>
                ))
              )}
              {suffix && <span className="stat-suffix">{suffix}</span>}
            </div>
            <p>{label}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default function App({ language = 'hi', onTry }) {
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia?.('(prefers-reduced-motion: reduce)');
    if (!mq) return undefined;
    const sync = () => setReducedMotion(mq.matches);
    sync();
    mq.addEventListener?.('change', sync);
    return () => mq.removeEventListener?.('change', sync);
  }, []);

  const primaryCta = language === 'hi' ? 'दस्तावेज़ समझें' : 'Explain a document';
  const heroBg = unsplashWidth(UNSPLASH_IMAGES.glassesBook, 1600);

  return (
    <div id="home" className="hero-section-shell">
      <section id="homepage-hero" className="hero">
        <div className="dynamic-background" aria-hidden="true">
          <img
            className="hero-bg-image"
            src={heroBg}
            alt=""
            width="1600"
            height="900"
            decoding="async"
            fetchPriority="high"
          />
          <div className="background-gradient" />
        </div>

        <div className="hero-copy">
          <h1>
            {language === 'hi' ? (
              <>
                <span>हर कागज़ को</span>
                <span>आसान समझें</span>
              </>
            ) : (
              <>
                <span>Any official paper,</span>
                <span>made simple</span>
              </>
            )}
          </h1>
          <CTA label={primaryCta} onTry={onTry} />
          <p className="hero-subnote">
            {language === 'hi'
              ? 'मुफ़्त, बिना लॉगिन। हम आपकी फ़ोटो कभी सेव नहीं करते।'
              : 'Free & private. No account needed. We never store your photo.'}
          </p>
        </div>

        <Stats language={language} reducedMotion={reducedMotion} />
      </section>
    </div>
  );
}

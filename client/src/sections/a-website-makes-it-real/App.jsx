import React, { useEffect, useRef, useState } from 'react';
import { UNSPLASH_IMAGES, unsplashWidth } from '../../lib/images';

const HERO_WALKTHROUGHS = {
  en: [
    {
      tag: 'Electricity Bill',
      title: 'RS 1,480 due by 24 May',
      summary: 'Your meter reading is 312 units. Pay before 24 May to avoid a RS 115 late fee.',
      points: [
        ['Total Due', 'RS 1,480 (includes RS 180 arrears)'],
        ['Due Date', '24 May (12 days left)'],
        ['Next Step', 'You may pay online via BBPS or at your ward counter and keep the receipt'],
      ],
    },
    {
      tag: 'Scheme Form',
      title: 'PM Awas Housing Application',
      summary: 'First-page eligibility check and list of 4 attachments needed before submitting.',
      points: [
        ['Page Purpose', 'Self-declaration of family income & pucca house status'],
        ['Attach Copies', 'Aadhaar, Ration Card, Bank Passbook, Passport Photo'],
        ['Next Step', 'You may sign Box 9 on page 2 and submit at the Gram Panchayat or ULB desk'],
      ],
    },
    {
      tag: 'Medicine Print',
      title: 'Amoxicillin + Clavulanate 625 mg',
      summary: 'Prescribed bacterial antibiotic strip. Complete the full course after meals.',
      points: [
        ['Dose Shown', '1 tablet twice daily after breakfast and dinner'],
        ['Caution', 'Do not stop early without checking; note any allergy warnings'],
        ['Next Step', 'Confirm exact duration in days with your doctor or pharmacist'],
      ],
    },
    {
      tag: 'Civic Notice',
      title: 'Municipal Water Connection Renewal',
      summary: 'Routine annual verification notice — supply stays active if renewed within 15 days.',
      points: [
        ['Reference No.', 'WTR/2026/08419 (Ward 14)'],
        ['Required Proof', 'Last paid water receipt + ID copy'],
        ['Next Step', 'You may visit Ward 14 Citizen Center between 10 AM and 2 PM'],
      ],
    },
    {
      tag: 'Follow-Up Q&A',
      title: 'Ask simple questions on your paper',
      summary: 'Unsure about one clause? Ask directly below the explanation in everyday words.',
      points: [
        ['Your Question', '"What happens if I pay 3 days after 24 May?"'],
        ['Plain Reply', 'Section 4 states a flat RS 115 surcharge applies after 24 May.'],
        ['Grounded', 'Every reply uses only what appears in your uploaded photo'],
      ],
    },
  ],
  hi: [
    {
      tag: 'बिजली बिल',
      title: '24 मई तक ₹1,480 जमा करें',
      summary: 'इस माह की खपत 312 यूनिट है। ₹115 विलंब शुल्क से बचने के लिए 24 मई से पहले भरें।',
      points: [
        ['कुल देय राशि', '₹1,480 (₹180 पिछला बकाया शामिल)'],
        ['अंतिम तिथि', '24 मई (12 दिन शेष)'],
        ['अगला कदम', 'नज़दीकी केंद्र या ऑनलाइन जमा कर रसीद संभाल कर रखें'],
      ],
    },
    {
      tag: 'योजना फ़ॉर्म',
      title: 'प्रधानमंत्री आवास आवेदन पत्र',
      summary: 'पात्रता की जाँच और जमा करने से पहले लगने वाले 4 ज़रूरी दस्तावेज़ों की सूची।',
      points: [
        ['फ़ॉर्म का उद्देश्य', 'परिवार की आय और पक्के मकान की स्व-घोषणा'],
        ['साथ लगाएँ', 'आधार, राशन कार्ड, बैंक पासबुक और फ़ोटो'],
        ['अगला कदम', 'पृष्ठ 2 पर बॉक्स 9 में हस्ताक्षर कर ग्राम पंचायत या नगर निकाय में दें'],
      ],
    },
    {
      tag: 'दवा पर्चा',
      title: 'Amoxicillin + Clavulanate 625 mg',
      summary: 'बैक्टीरियल संक्रमण की दवा। भोजन के बाद पूरा कोर्स पूरा करने की सलाह दी गई है।',
      points: [
        ['खुराक', 'सुबह और रात भोजन के बाद 1-1 गोली'],
        ['सावधानी', 'बिना पूछे बीच में न रोकें; एलर्जी होने पर तुरंत डॉक्टर को बताएँ'],
        ['अगला कदम', 'कितने दिन खानी है, अपने डॉक्टर या केमिस्ट से पक्का करें'],
      ],
    },
    {
      tag: 'नगर निगम नोटिस',
      title: 'नल कनेक्शन वार्षिक नवीनीकरण',
      summary: 'सामान्य सत्यापन नोटिस — 15 दिन में रसीद दिखाने पर कनेक्शन चालू रहेगा।',
      points: [
        ['संदर्भ संख्या', 'WTR/2026/08419 (वार्ड 14)'],
        ['क्या ले जाएँ', 'पिछली जमा रसीद और पहचान पत्र की फ़ोटोकॉपी'],
        ['अगला कदम', 'वार्ड 14 नागरिक केंद्र में सुबह 10 से 2 बजे के बीच मिलें'],
      ],
    },
    {
      tag: 'फ़ॉलो-अप सवाल',
      title: 'अपने ही कागज़ पर सीधे सवाल पूछें',
      summary: 'कोई पंक्ति समझ न आए? व्याख्या के ठीक नीचे सरल भाषा में पूछें।',
      points: [
        ['आपका सवाल', '“अगर 24 मई के 3 दिन बाद बिल भरें तो क्या होगा?”'],
        ['सरल जवाब', 'बिंदु 4 के अनुसार 24 मई के बाद ₹115 अतिरिक्त शुल्क लगेगा।'],
        ['भरोसा', 'हर जवाब केवल आपकी अपलोड की गई फ़ोटो पर आधारित होता है'],
      ],
    },
  ],
};

const SLIDE_IMAGES = [
  unsplashWidth(UNSPLASH_IMAGES.billPayment, 1200),
  unsplashWidth(UNSPLASH_IMAGES.signingForm, 1200),
  unsplashWidth(UNSPLASH_IMAGES.medicineBlister, 1200),
  unsplashWidth(UNSPLASH_IMAGES.officialPaper, 1200),
  unsplashWidth(UNSPLASH_IMAGES.notesPhone, 1200),
];

function CTA({ className = '', label, onTry }) {
  return (
    <button type="button" className={'cta ' + className} onClick={onTry}>
      <span>{label}</span>
      <i aria-hidden="true">→</i>
    </button>
  );
}

function Promo({ onClose, language, onTry }) {
  const [info, setInfo] = useState(false);
  const ctaLabel = language === 'hi' ? 'दस्तावेज़ समझें' : 'Explain a document';
  return (
    <div className="promo" role="region" aria-label={language === 'hi' ? 'गोपनीयता सूचना' : 'Privacy notice'}>
      <span className="promo-text">
        {language === 'hi' ? (
          <>
            कोई लॉगिन नहीं · <b>आपकी फ़ोटो सेव नहीं होती</b> — हिन्दी या अंग्रेज़ी में समझें
          </>
        ) : (
          <>
            No login required · <b>We never save your photos</b> — Hindi or English
          </>
        )}
      </span>
      <div className="promo-controls">
        <button type="button" className="coupon" onClick={onTry}>
          {ctaLabel} →
        </button>
        <div
          className="info-wrap"
          onMouseEnter={() => setInfo(true)}
          onMouseLeave={() => setInfo(false)}
        >
          <button
            type="button"
            className="info"
            aria-label={language === 'hi' ? 'गोपनीयता विवरण' : 'Privacy details'}
            aria-expanded={info}
            onFocus={() => setInfo(true)}
            onBlur={() => setInfo(false)}
            onClick={() => setInfo((v) => !v)}
          >
            ⓘ
          </button>
          {info && (
            <div className="offer-tooltip">
              <b>{language === 'hi' ? 'शून्य डेटा संग्रहण' : 'Zero-Storage Privacy'}</b>
              <p>
                {language === 'hi'
                  ? 'फ़ोटो आपके ब्राउज़र में छोटी होकर केवल व्याख्या के लिए पढ़ी जाती है। हम इसे कभी सेव नहीं करते।'
                  : 'Photos are resized in your browser and read only to explain your document. We never store images.'}
              </p>
              <button type="button" onClick={() => setInfo(false)}>
                {language === 'hi' ? 'बंद करें' : 'Close'}
              </button>
            </div>
          )}
        </div>
      </div>
      <button
        type="button"
        className="promo-close"
        aria-label={language === 'hi' ? 'सूचना बंद करें' : 'Close notice'}
        onClick={onClose}
      >
        ×
      </button>
    </div>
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

export default function App({
  language = 'hi',
  promoVisible = true,
  onClosePromo,
  onTry,
}) {
  const slides = HERO_WALKTHROUGHS[language] || HERO_WALKTHROUGHS.en;
  const [active, setActive] = useState(0);
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia?.('(prefers-reduced-motion: reduce)');
    if (!mq) return undefined;
    const sync = () => setReducedMotion(mq.matches);
    sync();
    mq.addEventListener?.('change', sync);
    return () => mq.removeEventListener?.('change', sync);
  }, []);

  const current = slides[active];
  const primaryCta = language === 'hi' ? 'दस्तावेज़ समझें' : 'Explain a document';
  const heroBg = unsplashWidth(UNSPLASH_IMAGES.glassesBook, 1600);

  return (
    <div id="home" className="hero-section-shell">
      {promoVisible && <Promo onClose={onClosePromo} language={language} onTry={onTry} />}
      <section
        id="homepage-hero"
        className="hero"
        style={{ '--promo-height': promoVisible ? '44px' : '0px' }}
      >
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

        <div className="hero-ledger" aria-label={language === 'hi' ? 'दस्तावेज़ व्याख्या का लाइव उदाहरण' : 'Example document breakdown'}>
          <div className="ledger-tabs" role="tablist" aria-label={language === 'hi' ? 'उदाहरण चुनें' : 'Select document example'}>
            {slides.map((s, i) => (
              <button
                key={s.tag}
                type="button"
                role="tab"
                aria-selected={i === active}
                className={'ledger-tab ' + (i === active ? 'active' : '')}
                onClick={() => setActive(i)}
              >
                <span className="ledger-num">{String(i + 1).padStart(2, '0')}</span>
                <span className="ledger-name">{s.tag}</span>
              </button>
            ))}
          </div>

          <div className="ledger-detail" role="tabpanel">
            <div className="ledger-visual">
              <img
                key={SLIDE_IMAGES[active]}
                src={SLIDE_IMAGES[active]}
                alt={current.tag}
                width="1200"
                height="525"
                decoding="async"
              />
              <div className="ledger-visual-fade" aria-hidden="true" />
              <span className="ledger-kicker">{current.tag}</span>
            </div>
            <div className="ledger-head">
              <h2>{current.title}</h2>
              <p className="ledger-summary">{current.summary}</p>
            </div>
            <dl className="ledger-rows">
              {current.points.map(([k, v]) => (
                <div className="ledger-row" key={k}>
                  <dt>{k}</dt>
                  <dd>{v}</dd>
                </div>
              ))}
            </dl>
            <div className="ledger-foot">
              <button type="button" className="ledger-link" onClick={onTry}>
                {primaryCta} →
              </button>
            </div>
          </div>
        </div>

        <Stats language={language} reducedMotion={reducedMotion} />
      </section>
    </div>
  );
}

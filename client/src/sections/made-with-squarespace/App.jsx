import { useState } from 'react';
import { UNSPLASH_IMAGES, unsplashWidth } from '../../lib/images';

const SPECIMEN_PHOTOS = [
  unsplashWidth(UNSPLASH_IMAGES.billPayment, 900),
  unsplashWidth(UNSPLASH_IMAGES.signingForm, 900),
  unsplashWidth(UNSPLASH_IMAGES.officialPaper, 900),
  unsplashWidth(UNSPLASH_IMAGES.medicineBlister, 900),
];

const SAMPLES = {
  en: [
    {
      type: 'Electricity Bill',
      originalLine: '"Gross Amt RS 1,480 / Net RS 1,365 if paid before due date incl. arrears RS 180"',
      plainSummary: 'Pay RS 1,365 before 24 May to avoid a RS 115 surcharge. RS 180 is carried over from last month.',
      action: 'You may pay via official BBPS portal or your local ward counter before 24 May.',
    },
    {
      type: 'PM Awas Form',
      originalLine: '"Attach self-attested KYC & income declaration for ULB verification (Box 9)"',
      plainSummary: 'Submit pages 1–2 with copies of Aadhaar, Ration Card, bank passbook, and 1 passport photo.',
      action: 'You may sign Box 9 on page 2 and submit the set at the civic application desk.',
    },
    {
      type: 'Municipal Notice',
      originalLine: '"Notice u/s 142: Annual water connection WTR/2026/08419 verification within 15 days"',
      plainSummary: 'Routine annual verification for connection WTR/2026/08419. Showing your last receipt keeps supply active.',
      action: 'You may visit Ward 14 Citizen Center (10 AM–2 PM) within 15 days with your receipt.',
    },
    {
      type: 'Medicine Strip',
      originalLine: '"Amoxicillin 500 mg + Clavulanic Acid 125 mg · Batch 42A · Exp 09/2027"',
      plainSummary: 'Prescribed bacterial antibiotic strip (valid until Sept 2027). Complete the dose as directed.',
      action: 'Confirm exact duration in days with your doctor or pharmacist before stopping.',
    },
  ],
  hi: [
    {
      type: 'बिजली बिल',
      originalLine: '“अंतिम तिथि से पूर्व शुद्ध राशि ₹1,365 / बाद में अधिभार सहित ₹1,480 (बकाया ₹180)”',
      plainSummary: '₹115 अतिरिक्त शुल्क से बचने के लिए 24 मई से पहले ₹1,365 जमा करें। इसमें ₹180 पिछला बकाया शामिल है।',
      action: 'आप आधिकारिक ऑनलाइन पोर्टल या नज़दीकी बिजली केंद्र पर 24 मई से पहले भुगतान कर सकते हैं।',
    },
    {
      type: 'योजना फ़ॉर्म',
      originalLine: '“स्व-सत्यापित केवाईसी एवं आय घोषणा संलग्न कर निकाय में प्रस्तुत करें (बॉक्स 9)”',
      plainSummary: 'पृष्ठ 1–2 के साथ आधार, राशन कार्ड, बैंक पासबुक और 1 फ़ोटो की प्रति लगाएँ।',
      action: 'जमा करने से पहले पृष्ठ 2 के बॉक्स 9 में हस्ताक्षर करना पड़ सकता है।',
    },
    {
      type: 'नगर निगम नोटिस',
      originalLine: '“सूचना पत्र: 15 दिवस में जल संयोजन WTR/2026/08419 का सत्यापन कराना अनिवार्य”',
      plainSummary: 'कनेक्शन WTR/2026/08419 की सामान्य जाँच। पिछली जमा रसीद दिखाने पर नल कनेक्शन चालू रहेगा।',
      action: 'आपको 15 दिन के भीतर वार्ड 14 नागरिक केंद्र (सुबह 10–2 बजे) जाना पड़ सकता है।',
    },
    {
      type: 'दवा पर्चा',
      originalLine: '“Amoxicillin 500 mg + Clavulanic Acid 125 mg · Batch 42A · Exp 09/2027”',
      plainSummary: 'बैक्टीरियल संक्रमण की दवा (सितंबर 2027 तक मान्य)। केवल डॉक्टर के निर्देश अनुसार लें।',
      action: 'कोर्स कितने दिन लेना है, अपने डॉक्टर या केमिस्ट से अवश्य पुष्टि करें।',
    },
  ],
};

export default function App({ language = 'hi', onTry }) {
  const samples = SAMPLES[language] || SAMPLES.en;
  const [selected, setSelected] = useState(0);
  const current = samples[selected];
  const ctaLabel = language === 'hi' ? 'दस्तावेज़ समझें' : 'Explain a document';

  return (
    <div>
      <section className="made-with" aria-labelledby="sample-explanations-title">
        <div className="section-head">
          <h2 id="sample-explanations-title">
            {language === 'hi' ? 'असली दस्तावेज़, सरल भाषा में' : 'Real documents, plain answers'}
          </h2>
          <p>
            {language === 'hi'
              ? 'देखें कठिन सरकारी और दैनिक कागज़ अपलोड करने के बाद कैसे साफ़ बिंदुओं में बदलते हैं।'
              : 'Compare difficult lines from a paper against the structured plain explanation you receive.'}
          </p>
        </div>

        <div className="specimen-tabs" role="tablist" aria-label={language === 'hi' ? 'उदाहरण चुनें' : 'Select document example'}>
          {samples.map((s, idx) => (
            <button
              key={s.type}
              type="button"
              role="tab"
              aria-selected={selected === idx}
              className={'specimen-tab ' + (selected === idx ? 'active' : '')}
              onClick={() => setSelected(idx)}
            >
              {String(idx + 1).padStart(2, '0')} {s.type}
            </button>
          ))}
        </div>

        <div className="specimen-compare" role="tabpanel">
          <div className="compare-media">
            <img
              key={SPECIMEN_PHOTOS[selected]}
              src={SPECIMEN_PHOTOS[selected]}
              alt={current.type}
              loading="lazy"
              decoding="async"
              width="900"
              height="675"
            />
          </div>

          <div className="compare-col compare-original">
            <span className="col-label">
              {language === 'hi' ? 'कागज़ पर लिखी कठिन पंक्ति' : 'Original printed line'}
            </span>
            <p className="raw-quote">{current.originalLine}</p>
          </div>

          <div className="compare-col compare-plain">
            <span className="col-label">
              {language === 'hi' ? (
                <>
                  <span className="notranslate" translate="no">KaagazSaathi</span> की सरल व्याख्या
                </>
              ) : (
                'Plain explanation'
              )}
            </span>
            <p className="plain-text">{current.plainSummary}</p>
            <div className="plain-next">
              <strong>{language === 'hi' ? 'संभावित अगला कदम: ' : 'What you may need to do: '}</strong>
              <span>{current.action}</span>
            </div>
          </div>
        </div>

        <div className="section-cta-wrap">
          <button type="button" className="explore-btn" onClick={onTry}>
            <span>{ctaLabel}</span>
            <span aria-hidden="true">→</span>
          </button>
        </div>
      </section>
    </div>
  );
}

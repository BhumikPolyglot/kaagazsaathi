import { useState } from 'react';
import { UNSPLASH_IMAGES, unsplashWidth } from '../../lib/images';

const SLIDES_BY_LANG = {
  en: [
    {
      label: 'Electricity Bills',
      title: 'Read power bills clearly',
      body: 'See the exact payable amount, billing period, due date, late-fee terms, and official helpline printed on the bill.',
      foot: 'Homeowners · Tenants · Small Shops',
      image: unsplashWidth(UNSPLASH_IMAGES.billPayment, 1200),
    },
    {
      label: 'Water & Phone',
      title: 'Check utility charges',
      body: 'Spot arrears, meter readings, cycle dates, and consumer numbers without hunting through crowded tables.',
      foot: 'Municipal Water · Broadband · Mobile Postpaid',
      image: unsplashWidth(UNSPLASH_IMAGES.notebookGlasses, 1200),
    },
    {
      label: 'Scheme Forms',
      title: 'Decode application forms',
      body: 'Understand what a scheme, pension, ration, or scholarship form asks for and which attachments are listed.',
      foot: 'PM Awas · Ration Card · Pension & KYC',
      image: unsplashWidth(UNSPLASH_IMAGES.signingForm, 1200),
    },
    {
      label: 'Govt Notices',
      title: 'Understand official notices',
      body: 'See which department sent the notice, what verification or deadline is mentioned, and the printed office contact.',
      foot: 'Municipal Slips · Verification Letters · Tax Notices',
      image: unsplashWidth(UNSPLASH_IMAGES.officialPaper, 1200),
    },
    {
      label: 'Medicine Strips',
      title: 'Read printed label details',
      body: 'See medicine names, strengths, batch and expiry dates, and printed usage lines clearly — without diagnosing.',
      foot: 'Tablets · Capsules · Syrups & Drops',
      image: unsplashWidth(UNSPLASH_IMAGES.medicineBlister, 1200),
    },
    {
      label: 'Prescriptions',
      title: 'Organize doctor instructions',
      body: 'Extract legible medication names, printed timings, and flag any blurry handwriting honestly so you can verify with your doctor.',
      foot: 'OPD Slips · Clinic Prescriptions · Discharge Notes',
      image: unsplashWidth(UNSPLASH_IMAGES.medicalPills, 1200),
    },
    {
      label: 'Lab Reports',
      title: 'Spot printed test labels',
      body: 'See what test panels, sample dates, and printed values appear on the report before discussing them with your clinician.',
      foot: 'Blood Panels · Diagnostic Reports · Receipts',
      image: unsplashWidth(UNSPLASH_IMAGES.mobileReading, 1200),
    },
    {
      label: 'Follow-Up Q&A',
      title: 'Ask about any line',
      body: 'Type follow-up questions in Hindi or English about any amount, deadline, or office printed on your uploaded photo.',
      foot: 'Due Dates · Required Documents · Helpline Verification',
      image: unsplashWidth(UNSPLASH_IMAGES.notesPhone, 1200),
    },
  ],
  hi: [
    {
      label: 'बिजली बिल',
      title: 'बिजली बिल आसानी से समझें',
      body: 'देय राशि, बिल की अवधि, अंतिम तारीख, लेट फ़ीस और बिल पर छपा आधिकारिक हेल्पलाइन नंबर साफ़ देखें।',
      foot: 'घरेलू उपभोक्ता · किरायेदार · दुकान मालिक',
      image: unsplashWidth(UNSPLASH_IMAGES.billPayment, 1200),
    },
    {
      label: 'पानी व फ़ोन बिल',
      title: 'हर शुल्क साफ़ देखें',
      body: 'बकाया राशि, मीटर रीडिंग, बिल साइकिल और उपभोक्ता संख्या बिना उलझन के समझें।',
      foot: 'नगर निगम जल बिल · ब्रॉडबैंड · पोस्टपेड',
      image: unsplashWidth(UNSPLASH_IMAGES.notebookGlasses, 1200),
    },
    {
      label: 'योजना फ़ॉर्म',
      title: 'आवेदन फ़ॉर्म का अर्थ जानें',
      body: 'योजना, पेंशन, राशन या छात्रवृत्ति फ़ॉर्म में क्या जानकारी मांगी गई है और कौन से दस्तावेज़ जोड़ने हैं, सब समझें।',
      foot: 'पीएम आवास · राशन कार्ड · पेंशन व केवाईसी',
      image: unsplashWidth(UNSPLASH_IMAGES.signingForm, 1200),
    },
    {
      label: 'सरकारी नोटिस',
      title: 'सरकारी पत्र और आदेश पढ़ें',
      body: 'किस विभाग ने नोटिस भेजा, क्या सत्यापन मांगा गया है और छपी हुई अंतिम तारीख क्या है — तुरंत जानें।',
      foot: 'नगर निगम नोटिस · सत्यापन पत्र · कर रसीद',
      image: unsplashWidth(UNSPLASH_IMAGES.officialPaper, 1200),
    },
    {
      label: 'दवा के पत्ते',
      title: 'दवा पर छपा विवरण पढ़ें',
      body: 'दवा का नाम, ताक़त (mg), बैच/एक्सपायरी तारीख और छपे निर्देश साफ़ देखें — बिना किसी मेडिकल सलाह के।',
      foot: 'टैबलेट स्ट्रिप · कैप्सूल · सिरप',
      image: unsplashWidth(UNSPLASH_IMAGES.medicineBlister, 1200),
    },
    {
      label: 'डॉक्टर का पर्चा',
      title: 'छपे निर्देश व्यवस्थित पढ़ें',
      body: 'स्पष्ट लिखी दवाओं और खुराक की पंक्तियाँ पढ़ें और अस्पष्ट लिखावट को ईमानदारी से चिह्नित करें।',
      foot: 'ओपीडी पर्चा · क्लिनिक प्रिस्क्रिप्शन · डिस्चार्ज सार',
      image: unsplashWidth(UNSPLASH_IMAGES.medicalPills, 1200),
    },
    {
      label: 'लैब रिपोर्ट',
      title: 'रिपोर्ट के मुख्य बिंदु देखें',
      body: 'रिपोर्ट में छपे टेस्ट के नाम, तारीखें और मान साफ़ देखें ताकि आप डॉक्टर से सही सवाल पूछ सकें।',
      foot: 'ब्लड रिपोर्ट · जांच रसीद · स्वास्थ्य सारांश',
      image: unsplashWidth(UNSPLASH_IMAGES.mobileReading, 1200),
    },
    {
      label: 'फ़ॉलो-अप सवाल',
      title: 'किसी भी लाइन पर सवाल पूछें',
      body: 'अपलोड किए गए कागज़ पर लिखी किसी तारीख, राशि, दफ़्तर या शर्त के बारे में सीधे सवाल पूछें।',
      foot: 'अंतिम तिथि · ज़रूरी कागज़ात · हेल्पलाइन',
      image: unsplashWidth(UNSPLASH_IMAGES.notesPhone, 1200),
    },
  ],
};

export default function App({ language = 'hi', onTry }) {
  const slides = SLIDES_BY_LANG[language] || SLIDES_BY_LANG.en;
  const [active, setActive] = useState(0);
  const current = slides[active];
  const ctaLabel = language === 'hi' ? 'दस्तावेज़ समझें' : 'Explain a document';

  return (
    <div id="docs">
      <section id="grow-your-business" className="editorial-split" aria-labelledby="grow-title">
        <div className="headline">
          <h2 id="grow-title">
            {language === 'hi' ? 'हर तरह का कागज़ समझें' : 'Understand every paper'}
          </h2>
          <p>
            {language === 'hi'
              ? 'बिजली बिल से लेकर सरकारी योजना फ़ॉर्म और दवा के पर्चे तक।'
              : 'You deserve clear answers for the papers that affect your daily life.'}
          </p>
        </div>

        <div className="category-strip" role="tablist" aria-label={language === 'hi' ? 'दस्तावेज़ श्रेणियाँ' : 'Document categories'}>
          {slides.map((s, i) => (
            <button
              key={s.label}
              type="button"
              role="tab"
              aria-selected={i === active}
              className={'category-tab ' + (i === active ? 'active' : '')}
              onClick={() => setActive(i)}
            >
              {s.label}
            </button>
          ))}
        </div>

        <div className="split-stage" role="tabpanel">
          <div className="split-copy">
            <span className="split-counter">
              {String(active + 1).padStart(2, '0')} / {String(slides.length).padStart(2, '0')}
            </span>
            <h3>{current.title}</h3>
            <p className="split-body">{current.body}</p>
            <p className="split-foot">
              {language === 'hi' ? 'उपयोगी: ' : 'Covers: '}
              {current.foot}
            </p>
            <div className="split-actions">
              <button type="button" className="split-cta" onClick={onTry}>
                {ctaLabel} →
              </button>
              <div className="split-nav">
                <button
                  type="button"
                  onClick={() => setActive((i) => (i + slides.length - 1) % slides.length)}
                  aria-label={language === 'hi' ? 'पिछला' : 'Previous'}
                >
                  ←
                </button>
                <button
                  type="button"
                  onClick={() => setActive((i) => (i + 1) % slides.length)}
                  aria-label={language === 'hi' ? 'अगला' : 'Next'}
                >
                  →
                </button>
              </div>
            </div>
          </div>

          <div className="split-media">
            <img
              key={current.image}
              src={current.image}
              alt={current.title}
              loading="lazy"
              decoding="async"
              width="1200"
              height="800"
            />
          </div>
        </div>
      </section>
    </div>
  );
}

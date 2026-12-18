import { useState } from 'react';
import { UNSPLASH_IMAGES, unsplashWidth } from '../../lib/images';

const ROW_IMAGES = [
  unsplashWidth(UNSPLASH_IMAGES.glassesBook, 900),
  unsplashWidth(UNSPLASH_IMAGES.notesPhone, 900),
  unsplashWidth(UNSPLASH_IMAGES.mobileReading, 900),
  unsplashWidth(UNSPLASH_IMAGES.billPayment, 900),
  unsplashWidth(UNSPLASH_IMAGES.notebookGlasses, 900),
  unsplashWidth(UNSPLASH_IMAGES.officialPaper, 900),
  unsplashWidth(UNSPLASH_IMAGES.legalContract, 900),
  unsplashWidth(UNSPLASH_IMAGES.signingForm, 900),
  unsplashWidth(UNSPLASH_IMAGES.checklistPen, 900),
  unsplashWidth(UNSPLASH_IMAGES.medicineBlister, 900),
  unsplashWidth(UNSPLASH_IMAGES.medicalPills, 900),
];

const FEATURES_BY_LANG = {
  en: [
    { title: 'Plain Hindi & English', text: 'Read any official notice, bill, or form in everyday Devanagari Hindi or simple English.' },
    { title: 'Fast Bilingual Reading', text: 'Reads printed, stamped, and handwritten documents reliably in clear everyday words.' },
    { title: 'Follow-Up Questions', text: 'Ask everyday follow-up questions grounded strictly in your uploaded photo — recent turns stay in context.' },
    { title: 'Exact Digits & Dates', text: 'Copies rupee amounts, due dates, and reference numbers verbatim without guessing.' },
    { title: 'Blurry Text Warnings', text: 'Lists anything cut off, faded, or illegible in "Not Sure About" instead of inventing details.' },
    { title: 'Printed Contacts Only', text: 'Extracts helpline numbers, offices, and portals only when actually printed on the document.' },
    { title: 'Zero-Storage Privacy', text: 'Photos resize in your browser and are read without ever saving your image.' },
    { title: 'Form Field Breakdown', text: 'Explains what blank or filled government and KYC forms ask you to attach or fill out.' },
    { title: 'Clear Next Steps', text: 'Frames possible actions neutrally as "you may need to", never pushy directives.' },
    { title: 'Safe Medical Reading', text: 'Reads medicine strips, prescriptions, and reports plainly without diagnosing illnesses.' },
    { title: 'Mobile Camera Ready', text: 'Compresses large phone photos automatically before upload so it works smoothly on mobile data.' },
  ],
  hi: [
    { title: 'सरल हिन्दी और अंग्रेज़ी', text: 'किसी भी नोटिस, बिल या फ़ॉर्म को रोज़मर्रा की हिन्दी या आसान अंग्रेज़ी में समझें।' },
    { title: 'तेज़ द्विभाषी रीडिंग', text: 'छपे, मुहर लगे या स्पष्ट हस्तलिखित कागज़ों को सरल भाषा में भरोसेमंद तरीके से समझाता है।' },
    { title: 'फ़ॉलो-अप सवाल पूछें', text: 'अपने ही कागज़ पर सीधे सवाल पूछें — पिछली बातचीत संदर्भ में बनी रहती है।' },
    { title: 'सटीक अंक और तारीखें', text: 'रकम, अंतिम तारीख और संदर्भ संख्या बिना बदले ठीक वैसी ही दिखाई जाती हैं।' },
    { title: 'धुंधले हिस्से की चेतावनी', text: 'अस्पष्ट या कटे हुए हिस्से को अंदाज़े के बजाय "अनिश्चित जानकारी" में अलग दिखाया जाता है।' },
    { title: 'सिर्फ़ छपे हेल्पलाइन नंबर', text: 'दफ़्तर या पोर्टल तभी दिखाए जाते हैं जब वे असल में कागज़ पर छपे हों।' },
    { title: 'शून्य डेटा संग्रहण', text: 'फ़ोटो आपके ब्राउज़र में छोटी होकर केवल व्याख्या के लिए पढ़ी जाती है — कभी सेव नहीं होती।' },
    { title: 'फ़ॉर्म के भागों की समझ', text: 'खाली या भरे सरकारी व केवाईसी फ़ॉर्म में क्या जानकारी व दस्तावेज़ मांगे गए हैं, साफ़ जानें।' },
    { title: 'स्पष्ट अगले कदम', text: 'सलाह या दबाव के बिना संभावित अगले कदम आसान भाषा में सामने आते हैं।' },
    { title: 'सुरक्षित मेडिकल रीडिंग', text: 'दवा पट्टी व पर्चे का छपा विवरण साफ़ पढ़ें — बिना किसी निदान या उपचार सलाह के।' },
    { title: 'मोबाइल कैमरे के अनुकूल', text: 'बड़ी फ़ोटो अपलोड से पहले स्वचालित छोटी होकर तेज़ी से विश्लेषित होती है।' },
  ],
};

export default function App({ language = 'hi', onTry }) {
  const rows = FEATURES_BY_LANG[language] || FEATURES_BY_LANG.en;
  const [activeRow, setActiveRow] = useState(0);
  const ctaLabel = language === 'hi' ? 'दस्तावेज़ समझें' : 'Explain a document';

  return (
    <div id="features">
      <section id="one-platform" className="feature-ledger" aria-labelledby="platform-title">
        <div className="ledger-aside">
          <h2 id="platform-title">
            {language === 'hi'
              ? 'कागज़ समझने के लिए सब कुछ एक जगह'
              : 'Everything you need to read official papers'}
          </h2>
          <p>
            {language === 'hi'
              ? 'स्पष्ट सारांश, सटीक तारीखें, धुंधले हिस्से की चेतावनी और फ़ॉलो-अप सवाल — सब कुछ आपकी भाषा में।'
              : 'Understand what a paper says, double-check every date and figure, and ask follow-up questions privately.'}
          </p>
          <button type="button" className="ledger-cta" onClick={onTry}>
            {ctaLabel} →
          </button>

          <div className="aside-visual">
            <img
              key={ROW_IMAGES[activeRow]}
              src={ROW_IMAGES[activeRow]}
              alt={rows[activeRow]?.title || ''}
              loading="lazy"
              decoding="async"
              width="900"
              height="675"
            />
            <span className="aside-caption">
              {String(activeRow + 1).padStart(2, '0')} · {rows[activeRow]?.title}
            </span>
          </div>
        </div>

        <ol className="ledger-list">
          {rows.map((row, index) => (
            <li
              className={'ledger-item ' + (activeRow === index ? 'is-active' : '')}
              key={row.title}
              onMouseEnter={() => setActiveRow(index)}
            >
              <span className="item-index">{String(index + 1).padStart(2, '0')}</span>
              <div className="item-body">
                <h3>{row.title}</h3>
                <p>{row.text}</p>
              </div>
            </li>
          ))}
        </ol>
      </section>
    </div>
  );
}

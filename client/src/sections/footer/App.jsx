import React, { useEffect, useRef, useState } from 'react';

function FooterMark() {
  return (
    <span className="footer-brand-lockup notranslate" translate="no">
      <img
        src="/logo.jpg"
        alt=""
        className="footer-logo-img"
        width="32"
        height="32"
        aria-hidden="true"
      />
      <span className="footer-brand-name">KaagazSaathi</span>
    </span>
  );
}

function PrivacyShield() {
  return (
    <svg width="28" height="28" viewBox="0 0 24 24" fill="none" aria-hidden="true" style={{ flexShrink: 0 }}>
      <path d="M12 2L4 5.5V11.5C4 16.8 7.4 21.6 12 23C16.6 21.6 20 16.8 20 11.5V5.5L12 2Z" stroke="currentColor" strokeWidth="1.6" />
      <path d="M9 12.2L11 14.2L15.2 10" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

const COLUMNS_BY_LANG = {
  en: [
    [
      {
        title: 'Document Types',
        links: [
          { text: 'Electricity & Water Bills', sectionId: 'docs' },
          { text: 'Scheme & Application Forms', sectionId: 'docs' },
          { text: 'Government Notices', sectionId: 'docs' },
          { text: 'Medicine Strips', sectionId: 'docs' },
          { text: 'Prescriptions & Lab Reports', sectionId: 'docs' },
          { text: 'KYC & Bank Forms', sectionId: 'docs' },
        ],
      },
    ],
    [
      {
        title: 'Capabilities',
        links: [
          { text: 'Plain Hindi & English', sectionId: 'features' },
          { text: 'Key Facts & Due Dates', sectionId: 'features' },
          { text: 'Blurry Text Warnings', sectionId: 'features' },
          { text: 'Printed Helplines Only', sectionId: 'features' },
          { text: 'Follow-Up Q&A', action: 'try' },
        ],
      },
      {
        title: 'Workflow',
        links: [
          { text: 'Explain a document', action: 'try' },
          { text: 'How to Read Papers', sectionId: 'how' },
          { text: 'Common Questions', sectionId: 'faq' },
        ],
      },
    ],
    [
      {
        title: 'Safety & Limits',
        links: [
          { text: 'Zero-Storage Architecture', sectionId: 'privacy' },
          { text: 'Not Legal Advice', sectionId: 'faq' },
          { text: 'Not Medical Diagnosis', sectionId: 'faq' },
          { text: 'Verify With Official Office', sectionId: 'how' },
        ],
      },
    ],
    [
      {
        title: 'KaagazSaathi',
        links: [
          { text: 'Home', sectionId: 'home' },
          { text: 'Explain a document', action: 'try' },
          { text: 'Switch to हिन्दी', action: 'toggleLang' },
          { text: 'Frequently Asked Questions', sectionId: 'faq' },
        ],
      },
    ],
  ],
  hi: [
    [
      {
        title: 'दस्तावेज़ प्रकार',
        links: [
          { text: 'बिजली व पानी के बिल', sectionId: 'docs' },
          { text: 'सरकारी योजना फ़ॉर्म', sectionId: 'docs' },
          { text: 'सरकारी नोटिस व आदेश', sectionId: 'docs' },
          { text: 'दवा की पट्टी व पर्चा', sectionId: 'docs' },
          { text: 'लैब व स्वास्थ्य रिपोर्ट', sectionId: 'docs' },
          { text: 'केवाईसी व बैंक फ़ॉर्म', sectionId: 'docs' },
        ],
      },
    ],
    [
      {
        title: 'मुख्य सुविधाएँ',
        links: [
          { text: 'आसान हिन्दी व अंग्रेज़ी', sectionId: 'features' },
          { text: 'सटीक तारीखें व रकम', sectionId: 'features' },
          { text: 'धुंधले हिस्से की चेतावनी', sectionId: 'features' },
          { text: 'केवल छपे संपर्क नंबर', sectionId: 'features' },
          { text: 'फ़ॉलो-अप सवाल पूछें', action: 'try' },
        ],
      },
      {
        title: 'उपयोग',
        links: [
          { text: 'दस्तावेज़ समझें', action: 'try' },
          { text: 'कागज़ कैसे समझें', sectionId: 'how' },
          { text: 'सामान्य सवाल', sectionId: 'faq' },
        ],
      },
    ],
    [
      {
        title: 'सुरक्षा और सीमाएँ',
        links: [
          { text: 'शून्य डेटा संग्रहण', sectionId: 'privacy' },
          { text: 'कोई कानूनी सलाह नहीं', sectionId: 'faq' },
          { text: 'कोई मेडिकल निदान नहीं', sectionId: 'faq' },
          { text: 'दफ़्तर से पुष्टि करें', sectionId: 'how' },
        ],
      },
    ],
    [
      {
        title: 'KaagazSaathi',
        links: [
          { text: 'होम पेज', sectionId: 'home' },
          { text: 'दस्तावेज़ समझें', action: 'try' },
          { text: 'English में बदलें', action: 'toggleLang' },
          { text: 'अक्सर पूछे जाने वाले सवाल', sectionId: 'faq' },
        ],
      },
    ],
  ],
};

function Language({ language, onToggleLanguage }) {
  const [open, setOpen] = useState(false);
  const wrap = useRef(null);
  const button = useRef(null);
  useEffect(() => {
    const outside = (e) => {
      if (!wrap.current?.contains(e.target)) setOpen(false);
    };
    const key = (e) => {
      if (e.key === 'Escape') {
        setOpen(false);
        button.current?.focus();
      }
    };
    document.addEventListener('pointerdown', outside);
    document.addEventListener('keydown', key);
    return () => {
      document.removeEventListener('pointerdown', outside);
      document.removeEventListener('keydown', key);
    };
  }, []);

  const currentLabel = language === 'hi' ? 'हिन्दी' : 'English';
  const options = [
    ['hi', 'हिन्दी'],
    ['en', 'English'],
  ];

  return (
    <div className="language" ref={wrap}>
      <button
        type="button"
        ref={button}
        aria-label="Select language:"
        aria-expanded={open}
        onClick={() => setOpen(!open)}
      >
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="1.6" />
          <ellipse cx="12" cy="12" rx="4" ry="9" stroke="currentColor" strokeWidth="1.4" />
          <path d="M3.5 9.5H20.5M3.5 14.5H20.5" stroke="currentColor" strokeWidth="1.4" />
        </svg>
        {currentLabel}
        <span className={'chevron ' + (open ? 'up' : '')} />
      </button>
      <div className={'language-menu ' + (open ? 'is-open' : '')} inert={!open ? true : undefined}>
        <div className="language-options">
          {options.map(([code, name]) => (
            <button
              type="button"
              key={code}
              className={code === language ? 'selected' : ''}
              style={{ width: '100%', textAlign: 'left', padding: '8px 12px', color: 'inherit' }}
              onClick={() => {
                setOpen(false);
                if (code !== language) onToggleLanguage?.();
              }}
            >
              {name}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

function Group({ group, onSelect }) {
  const [open, setOpen] = useState(false);
  return (
    <section className={'link-group ' + (open ? 'expanded' : '')}>
      <h2>
        <button
          type="button"
          className={group.title === 'KaagazSaathi' ? 'notranslate' : undefined}
          translate={group.title === 'KaagazSaathi' ? 'no' : undefined}
          onClick={() => setOpen(!open)}
          aria-expanded={open}
        >
          {group.title}
          <span>{open ? '↑' : '↓'}</span>
        </button>
        <span
          className={group.title === 'KaagazSaathi' ? 'desktop-heading notranslate' : 'desktop-heading'}
          translate={group.title === 'KaagazSaathi' ? 'no' : undefined}
        >
          {group.title}
        </span>
      </h2>
      <div className="group-links">
        <ul>
          {group.links.map((link) => (
            <li key={link.text}>
              <a
                href={link.sectionId ? `#${link.sectionId}` : '#try'}
                onClick={(e) => {
                  e.preventDefault();
                  onSelect(link);
                }}
              >
                {link.text}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

function PrivacyDialog({ language, close }) {
  useEffect(() => {
    const k = (e) => {
      if (e.key === 'Escape') close();
    };
    document.addEventListener('keydown', k);
    return () => document.removeEventListener('keydown', k);
  }, [close]);

  return (
    <div className="privacy-overlay" onClick={close}>
      <div
        className="privacy-dialog"
        role="dialog"
        aria-modal="true"
        aria-label="Privacy Summary"
        onClick={(e) => e.stopPropagation()}
      >
        <button type="button" className="close" aria-label="Close" onClick={close}>
          ×
        </button>
        <h2>{language === 'hi' ? 'गोपनीयता और डेटा सुरक्षा' : 'Zero-Storage Privacy'}</h2>
        <p>
          {language === 'hi'
            ? 'KaagazSaathi में कोई उपयोगकर्ता खाता, ट्रैकिंग कुकी या दस्तावेज़ संग्रहण नहीं है। आपकी चुनी गई भाषा ("hi" या "en") केवल आपके ब्राउज़र में सहेजी जाती है।'
            : 'KaagazSaathi uses no advertising cookies, no login, and no document storage. Only your chosen UI language ("hi" or "en") is saved locally in your browser.'}
        </p>
        <div className="advertising">
          <div>
            <h3>{language === 'hi' ? 'फ़ोटो और प्रश्न' : 'Uploaded Photos & Questions'}</h3>
            <p>
              {language === 'hi'
                ? 'फ़ोटो आपके डिवाइस पर रीसाइज़ होती है (EXIF/GPS हट जाता है), केवल उसी अनुरोध के लिए पढ़ी जाती है, और कभी सेव नहीं की जाती।'
                : 'Photos are resized locally (stripping EXIF/GPS), processed strictly for your request, and never saved or stored.'}
            </p>
          </div>
        </div>
        <button type="button" className="submit" onClick={close}>
          {language === 'hi' ? 'समझ गया' : 'Got it'}
        </button>
      </div>
    </div>
  );
}

export default function App({ language = 'hi', onTry, onNavigate, onToggleLanguage }) {
  const [privacy, setPrivacy] = useState(false);
  const columns = COLUMNS_BY_LANG[language] || COLUMNS_BY_LANG.en;

  const handleSelect = (link) => {
    if (link.action === 'try') onTry?.();
    else if (link.action === 'toggleLang') onToggleLanguage?.();
    else if (link.sectionId) onNavigate?.(link.sectionId);
  };

  return (
    <>
      <footer id="footer">
        <div className="footer-content">
          <div className="brand">
            <div>
              <a
                href="#home"
                aria-label="KaagazSaathi homepage"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate?.('home');
                }}
              >
                <FooterMark />
              </a>
              <p className="tagline">
                {language === 'hi'
                  ? 'हर सरकारी कागज़ और बिल, आसान भाषा में'
                  : 'Any official paper, made simple'}
              </p>
            </div>
            <div className="mobile-language">
              <Language language={language} onToggleLanguage={onToggleLanguage} />
            </div>
            <div className="badge">
              <PrivacyShield />
              <p>
                {language === 'hi' ? (
                  <>
                    शून्य डेटा संग्रहण।
                    <br />
                    फ़ोटो कभी सेव नहीं होती।
                  </>
                ) : (
                  <>
                    Zero-storage privacy.
                    <br />
                    We never save your photos.
                  </>
                )}
              </p>
            </div>
          </div>
          <nav className="columns" aria-label="Footer">
            {columns.map((col, i) => (
              <div className="column" key={i}>
                {col.map((group) => (
                  <Group key={group.title} group={group} onSelect={handleSelect} />
                ))}
              </div>
            ))}
          </nav>
        </div>
        <div className="time-copyright">
          {language === 'hi'
            ? 'यह केवल सरल व्याख्या है, कानूनी या मेडिकल सलाह नहीं। किसी भी कदम से पहले आधिकारिक दफ़्तर या हेल्पलाइन पर पुष्टि करें।'
            : 'This is a plain-language explanation, not legal or medical advice. Always verify at the official office or printed helpline before acting.'}
        </div>
        <div className="fineprint">
          <Language language={language} onToggleLanguage={onToggleLanguage} />
          <ul className="legal">
            <li>
              <a
                href="#how"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate?.('how');
                }}
              >
                {language === 'hi' ? 'उपयोग विधि' : 'How It Works'}
              </a>
            </li>
            <li>
              <a
                href="#privacy"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate?.('privacy');
                }}
              >
                {language === 'hi' ? 'गोपनीयता' : 'Privacy'}
              </a>
            </li>
            <li>
              <button
                type="button"
                className="privacy-choices"
                onClick={() => setPrivacy(true)}
              >
                {language === 'hi' ? 'डेटा सुरक्षा विवरण' : 'Privacy Details'}
              </button>
            </li>
            <li>
              <a
                href="#faq"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate?.('faq');
                }}
              >
                {language === 'hi' ? 'सामान्य सवाल' : 'FAQ'}
              </a>
            </li>
            <li className="copyright notranslate" translate="no">© 2026 KaagazSaathi</li>
          </ul>
        </div>
      </footer>
      {privacy && <PrivacyDialog language={language} close={() => setPrivacy(false)} />}
    </>
  );
}

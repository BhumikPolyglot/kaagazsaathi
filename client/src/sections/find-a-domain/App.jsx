import { useEffect, useMemo, useRef, useState } from 'react';

const DOC_TOPICS = {
  en: [
    {
      keywords: 'electricity bill power meter due arrears late fee',
      title: 'Electricity & Utility Bills',
      answer: 'Shows total due, due date, unit consumption, previous arrears, and late-payment terms.',
    },
    {
      keywords: 'scheme form awas pension ration kyc scholarship application',
      title: 'Government Scheme & KYC Forms',
      answer: 'Explains what each blank/filled page asks for, required ID copies, and signature boxes.',
    },
    {
      keywords: 'notice municipal tax letter verification order letter',
      title: 'Civic Notices & Letters',
      answer: 'Highlights the issuing department, action deadline, reference number, and printed office address.',
    },
    {
      keywords: 'medicine strip prescription pill tablet lab report doctor',
      title: 'Medicine Strips & Prescriptions',
      answer: 'Reads printed medicine names, strengths (mg), batch/expiry dates, and warns on unclear handwriting without diagnosing.',
    },
  ],
  hi: [
    {
      keywords: 'बिजली पानी बिल बकाया मीटर यूनिट तारीख electricity bill',
      title: 'बिजली, पानी व अन्य बिल',
      answer: 'देय राशि, अंतिम तिथि, यूनिट खपत, पिछला बकाया और लेट फ़ीस की शर्तें साफ़ भाषा में बताता है।',
    },
    {
      keywords: 'योजना फ़ॉर्म आवास पेंशन राशन केवाईसी छात्रवृत्ति आवेदन scheme form',
      title: 'सरकारी योजना व केवाईसी फ़ॉर्म',
      answer: 'फ़ॉर्म के हर हिस्से का उद्देश्य, साथ लगने वाले दस्तावेज़ और हस्ताक्षर की जगह स्पष्ट करता है।',
    },
    {
      keywords: 'नोटिस नगर निगम पत्र आदेश सत्यापन टैक्स notice letter',
      title: 'सरकारी नोटिस व पत्र',
      answer: 'जारी करने वाला विभाग, समय-सीमा, संदर्भ संख्या और छपा हुआ कार्यालय पता तुरंत दिखाता है।',
    },
    {
      keywords: 'दवा पट्टी पर्चा गोली रिपोर्ट डॉक्टर एक्सपायरी medicine prescription',
      title: 'दवा के पत्ते व डॉक्टर का पर्चा',
      answer: 'छपा नाम, ताक़त (mg), बैच/एक्सपायरी और निर्देश पढ़कर बताता है — बिना किसी निदान या मेडिकल सलाह के।',
    },
  ],
};

function SearchIcon() {
  return (
    <svg viewBox="0 0 22 22" aria-hidden="true">
      <path
        fillRule="evenodd"
        d="M14.1922 15.6064C13.0236 16.4816 11.5723 17 10 17C6.13401 17 3 13.866 3 10C3 6.13401 6.13401 3 10 3C13.866 3 17 6.13401 17 10C17 11.5723 16.4816 13.0236 15.6064 14.1922L19.2072 17.793L17.793 19.2072L14.1922 15.6064ZM15 10C15 12.7614 12.7614 15 10 15C7.23858 15 5 12.7614 5 10C5 7.23858 7.23858 5 10 5C12.7614 5 15 7.23858 15 10Z"
        fill="currentColor"
      />
    </svg>
  );
}

export default function App({ language = 'hi', copy, onTry }) {
  const section = useRef(null);
  const [visible, setVisible] = useState(false);
  const [query, setQuery] = useState('');
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (!section.current) return undefined;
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

  const catalog = useMemo(() => {
    const topics = (DOC_TOPICS[language] || DOC_TOPICS.en).map((t) => ({
      title: t.title,
      answer: t.answer,
      haystack: `${t.title} ${t.answer} ${t.keywords}`.toLowerCase(),
    }));
    const faqs = (copy?.faq?.items || []).map((f) => ({
      title: f.q,
      answer: f.a,
      haystack: `${f.q} ${f.a}`.toLowerCase(),
    }));
    return [...topics, ...faqs];
  }, [language, copy]);

  const trimmed = query.trim().toLowerCase();
  const matches = useMemo(() => {
    if (!trimmed) return [];
    const tokens = trimmed.split(/\s+/).filter(Boolean);
    return catalog
      .filter((item) => tokens.some((tok) => item.haystack.includes(tok)))
      .slice(0, 4);
  }, [trimmed, catalog]);

  const quickChips =
    language === 'hi'
      ? ['बिजली बिल', 'योजना फ़ॉर्म', 'नगर निगम नोटिस', 'दवा पर्चा']
      : ['Electricity bill', 'Scheme form', 'Municipal notice', 'Medicine strip'];

  const ctaLabel = language === 'hi' ? 'दस्तावेज़ समझें' : 'Explain a document';

  return (
    <div>
      <section
        ref={section}
        id="your-domain"
        className={visible ? 'domain is-visible' : 'domain'}
        aria-labelledby="domain-title"
      >
        <h2 id="domain-title">
          {language === 'hi'
            ? 'आपके पास कौन-सा कागज़ या फ़ॉर्म आया है?'
            : 'Got a confusing notice, bill, or form?'}
        </h2>
        <form
          onSubmit={(e) => {
            e.preventDefault();
            if (!trimmed) {
              onTry?.();
              return;
            }
            setSubmitted(true);
          }}
        >
          <div className="search-icon">
            <SearchIcon />
          </div>
          <input
            name="query"
            type="search"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setSubmitted(false);
            }}
            autoComplete="off"
            spellCheck="false"
            aria-label={
              language === 'hi'
                ? 'दस्तावेज़ का प्रकार या प्रश्न खोजें'
                : 'Search document types or questions'
            }
            placeholder={
              language === 'hi'
                ? 'खोजें: बिजली बिल, पीएम आवास फ़ॉर्म, नोटिस, दवा...'
                : 'Search: electricity bill, scheme form, notice, medicine...'
            }
          />
          <button
            type="submit"
            className="search-submit"
            aria-label={trimmed ? (language === 'hi' ? 'जानकारी देखें' : 'Show matching guide') : ctaLabel}
          >
            <svg width="22" height="22" viewBox="0 0 22 22" aria-hidden="true">
              <path
                d="M9.25 18H12l7-7-7-7H9.25l6 6H3v2h12.25l-6 6z"
                fill="currentColor"
              />
            </svg>
          </button>
        </form>

        <div className="quick-chips" role="group" aria-label={language === 'hi' ? 'लोकप्रिय दस्तावेज़' : 'Popular topics'}>
          {quickChips.map((chip) => (
            <button
              key={chip}
              type="button"
              className={'chip-btn ' + (trimmed === chip.toLowerCase() ? 'active' : '')}
              onClick={() => {
                setQuery(chip);
                setSubmitted(true);
              }}
            >
              {chip}
            </button>
          ))}
        </div>

        {(trimmed.length > 0 || submitted) && (
          <div className="lookup-results" aria-live="polite">
            {matches.length > 0 ? (
              <div className="results-grid">
                {matches.map((m) => (
                  <div className="result-item" key={m.title}>
                    <h3>{m.title}</h3>
                    <p>{m.answer}</p>
                  </div>
                ))}
              </div>
            ) : (
              <p className="no-match">
                {language === 'hi'
                  ? `“${query.trim()}” के लिए प्रीसेट गाइड नहीं मिली — फ़ोटो अपलोड करें, हम सीधे आपका कागज़ पढ़कर समझाएँगे।`
                  : `No preset guide matched "${query.trim()}" — upload a photo and we will read your exact document directly.`}
              </p>
            )}
            <button type="button" className="lookup-cta" onClick={onTry}>
              {ctaLabel} →
            </button>
          </div>
        )}

        <p className="domain-note">
          {language === 'hi' ? 'क्या आपके पास फ़ोटो तैयार है? ' : 'Already have a photo ready? '}
          <a
            href="#try"
            onClick={(e) => {
              e.preventDefault();
              onTry?.();
            }}
          >
            {ctaLabel}
          </a>
        </p>
      </section>
    </div>
  );
}

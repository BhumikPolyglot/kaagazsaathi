import { useEffect, useRef, useState } from 'react';

const STEPS_BY_LANG = {
  en: [
    {
      title: 'Snap or upload a clear photo',
      body: 'Choose a photo of any bill, scheme form, official notice, or medicine strip in JPG, PNG, or WebP. Your browser shrinks and cleans EXIF metadata before upload.',
    },
    {
      title: 'Pick Hindi or English anytime',
      body: 'Read the full breakdown in everyday Devanagari Hindi or simple English, and switch languages at any time without re-uploading.',
    },
    {
      title: 'See what the document is & says',
      body: 'Get a plain 1-line summary of what the paper is plus 3 to 5 everyday bullet points written without legal or bureaucratic jargon.',
    },
    {
      title: 'Check exact numbers & blurry areas',
      body: 'Verify copied rupee amounts, dates, and reference codes side-by-side, with blurry or cut-off spots flagged in "Not Sure About".',
    },
    {
      title: 'Follow printed contacts & next steps',
      body: 'See suggested next actions framed neutrally as "you may need to" along with any official office or helpline actually printed on the page.',
    },
    {
      title: 'Ask follow-up questions in your own words',
      body: 'Need clarity on a late fee, required attachment, or printed dose line? Ask follow-up questions grounded strictly in your uploaded photo — recent turns stay in context.',
    },
  ],
  hi: [
    {
      title: 'कागज़ की साफ़ फ़ोटो लें या चुनें',
      body: 'बिजली बिल, योजना फ़ॉर्म, सरकारी नोटिस या दवा के पत्ते की JPG, PNG या WebP फ़ोटो चुनें। अपलोड से पहले फ़ोटो आपके ब्राउज़र में ही सुरक्षित रूप से छोटी होती है।',
    },
    {
      title: 'हिन्दी या अंग्रेज़ी चुनें',
      body: 'पूरी व्याख्या आसान रोज़मर्रा की हिन्दी या सरल अंग्रेज़ी में पढ़ें, और बिना दोबारा अपलोड किए भाषा बदलें।',
    },
    {
      title: 'दस्तावेज़ का सार समझें',
      body: 'पहली लाइन में जानें कि यह कागज़ क्या है, और 3–5 छोटे बिंदुओं में बिना कठिन शब्दों के पूरा मतलब समझें।',
    },
    {
      title: 'सटीक अंक और धुंधले हिस्से जाँचें',
      body: 'कागज़ पर छपी रकम, तारीखें और नंबर ठीक वैसे ही देखें; जो हिस्सा धुंधला या कटा है, वह "अनिश्चित जानकारी" में साफ़ दिखेगा।',
    },
    {
      title: 'संभावित कदम और छपे संपर्क देखें',
      body: 'बिना दबाव के संभावित अगले कदम जानें और केवल वही दफ़्तर या हेल्पलाइन नंबर देखें जो असल में कागज़ पर छपा है।',
    },
    {
      title: 'अपने शब्दों में फ़ॉलो-अप सवाल पूछें',
      body: 'किसी लेट फ़ीस, ज़रूरी दस्तावेज़ या छपी लाइन पर कोई संदेह हो तो अपनी फ़ोटो के आधार पर सीधे सवाल पूछें — पिछली बातचीत संदर्भ में रहती है।',
    },
  ],
};

export default function App({ language = 'hi' }) {
  const steps = STEPS_BY_LANG[language] || STEPS_BY_LANG.en;
  const [open, setOpen] = useState(false);
  const [height, setHeight] = useState(0);
  const content = useRef(null);
  const list = useRef(null);

  useEffect(() => {
    if (!content.current || !list.current) return;
    const resize = new ResizeObserver(() => {
      if (content.current) setHeight(content.current.scrollHeight);
    });
    resize.observe(content.current);
    const observer = new IntersectionObserver(
      (entries) =>
        entries.forEach((entry) => {
          if (entry.isIntersecting && entry.intersectionRect.height > 0) {
            entry.target.classList.add('revealed');
            observer.unobserve(entry.target);
          }
        }),
      { threshold: 0.1 },
    );
    list.current.querySelectorAll('li').forEach((el) => observer.observe(el));
    return () => {
      resize.disconnect();
      observer.disconnect();
    };
  }, [language]);

  return (
    <div id="how">
      <section id="homepage-how-to" className={open ? 'how-to is-open' : 'how-to'}>
        <button
          type="button"
          className="accordion-title"
          id="how-to-title"
          aria-expanded={open}
          aria-controls="how-to-content"
          onClick={() => setOpen((v) => !v)}
        >
          <h2>{language === 'hi' ? 'कागज़ात कैसे समझें' : 'How to read any document'}</h2>
          <span className="icon" aria-hidden="true">
            <svg width="16" height="16" viewBox="0 0 16 16">
              <path className="vertical" d="M8 0H6.185V14H8Z" />
              <path className="horizontal" d="M0 6.185H14V8H0Z" />
            </svg>
          </span>
        </button>
        <section
          id="how-to-content"
          aria-labelledby="how-to-title"
          aria-hidden={!open}
          inert={!open ? true : undefined}
          className="content-wrapper"
          style={{ height: open ? height : 0 }}
        >
          <div ref={content} className="steps">
            <ol ref={list}>
              {steps.map(({ title, body }) => (
                <li key={title}>
                  <div className="step-text">
                    <h3>{title}</h3>
                    <p>{body}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </section>
      </section>
    </div>
  );
}

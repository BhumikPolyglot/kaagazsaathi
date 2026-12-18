import { useEffect, useRef, useState } from 'react';

const RESOURCES_BY_LANG = {
  en: [
    {
      title: 'Zero-Storage Document Reader',
      body: 'Photos resize on your device and are processed only to explain your document — never saved or stored.',
      action: 'try',
    },
    {
      title: 'Official Confirmation & Safety',
      body: (
        <>
          <span className="notranslate" translate="no">KaagazSaathi</span> gives plain explanations — never legal or medical advice. Always confirm at the printed office.
        </>
      ),
      action: 'faq',
    },
  ],
  hi: [
    {
      title: 'शून्य-संग्रहण दस्तावेज़ रीडर',
      body: 'फ़ोटो आपके डिवाइस पर छोटी होती है और केवल व्याख्या के लिए पढ़ी जाती है — कभी सेव नहीं की जाती।',
      action: 'try',
    },
    {
      title: 'आधिकारिक पुष्टि और सुरक्षा',
      body: (
        <>
          <span className="notranslate" translate="no">KaagazSaathi</span> सरल व्याख्या देता है — कानूनी या मेडिकल सलाह नहीं। किसी भी कदम से पहले छपे दफ़्तर से पुष्टि करें।
        </>
      ),
      action: 'faq',
    },
  ],
};

export default function App({ language = 'hi', onTry, onNavigate }) {
  const resources = RESOURCES_BY_LANG[language] || RESOURCES_BY_LANG.en;
  const [open, setOpen] = useState(false);
  const content = useRef(null);
  const [height, setHeight] = useState(0);

  useEffect(() => {
    if (!content.current) return undefined;
    const resize = new ResizeObserver(() => {
      if (content.current) setHeight(content.current.scrollHeight);
    });
    resize.observe(content.current);

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('revealed');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1 },
    );
    content.current.querySelectorAll('a').forEach((card) => observer.observe(card));
    return () => {
      resize.disconnect();
      observer.disconnect();
    };
  }, [language]);

  return (
    <div>
      <section className={open ? 'support-accordion is-open' : 'support-accordion'}>
        <button
          type="button"
          className="accordion-title"
          id="support-title"
          aria-expanded={open}
          aria-controls="support-panel"
          onClick={() => setOpen((v) => !v)}
        >
          <h2>{language === 'hi' ? 'गोपनीयता और सुरक्षित उपयोग' : 'Privacy & Safe Support'}</h2>
          <span className="accordion-icon" aria-hidden="true">
            <svg width="16" height="16" viewBox="0 0 16 16">
              <path className="vertical" fill="white" d="M6.185 0H8V14H6.185Z" />
              <path className="horizontal" fill="white" d="M0 6.185H14V8H0Z" />
            </svg>
          </span>
        </button>
        <section
          className="accordion-panel"
          id="support-panel"
          aria-labelledby="support-title"
          aria-hidden={!open}
          inert={!open ? true : undefined}
          style={{ height: open ? height : 0 }}
        >
          <div ref={content} className="support-content">
            <div className="support-links">
              {resources.map((resource) => (
                <a
                  className="support-card"
                  key={resource.title}
                  href={resource.action === 'try' ? '#try' : '#faq'}
                  onClick={(e) => {
                    e.preventDefault();
                    if (resource.action === 'try') onTry?.();
                    else onNavigate?.('faq');
                  }}
                >
                  <div className="card-inner">
                    <h3>{resource.title}</h3>
                    <p className="card-body">{resource.body}</p>
                    <p className="card-arrow" aria-hidden="true">→</p>
                  </div>
                </a>
              ))}
            </div>
          </div>
        </section>
      </section>
    </div>
  );
}

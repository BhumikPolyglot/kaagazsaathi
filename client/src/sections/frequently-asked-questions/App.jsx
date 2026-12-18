import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import defaultQuestions from './faq.json';

function Icon({ open }) {
  return (
    <svg className={`plus ${open ? 'is-open' : ''}`} width="16" height="16" viewBox="0 0 16 16" aria-hidden="true">
      <path d="M6.185 0H8V14H6.185Z" fill="white" />
      <path className="crossbar" d="M0 6.185H14V8H0Z" fill="white" />
    </svg>
  );
}

function Collapse({ open, id, labelledBy, children, className = '' }) {
  const ref = useRef(null);
  const [height, setHeight] = useState(0);
  useLayoutEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (open) {
      setHeight(el.scrollHeight);
    } else {
      setHeight(el.getBoundingClientRect().height);
      const frame = requestAnimationFrame(() => requestAnimationFrame(() => setHeight(0)));
      return () => cancelAnimationFrame(frame);
    }
  }, [open, children]);

  return (
    <section
      ref={ref}
      id={id}
      aria-labelledby={labelledBy}
      aria-hidden={!open}
      inert={!open ? true : undefined}
      className={`collapse ${className}`}
      style={{ height }}
      onTransitionEnd={(e) => {
        if (e.target === ref.current && open) setHeight('auto');
      }}
    >
      {children}
    </section>
  );
}

function Question({ item, index, active, onToggle, enabled }) {
  const ref = useRef(null);
  const [seen, setSeen] = useState(false);
  useEffect(() => {
    if (!enabled || seen || !ref.current) return;
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setSeen(true);
          observer.disconnect();
        }
      },
      { threshold: 0.05 },
    );
    observer.observe(ref.current);
    return () => observer.disconnect();
  }, [enabled, seen]);

  return (
    <div ref={ref} className={`question ${seen ? 'seen' : ''}`}>
      <button
        type="button"
        id={`question-${index}`}
        className="question-title"
        aria-expanded={active}
        aria-controls={`answer-${index}`}
        onClick={onToggle}
      >
        <h3>{item.q}</h3>
        <Icon open={active} />
      </button>
      <Collapse open={active} id={`answer-${index}`} labelledBy={`question-${index}`}>
        <div className="answer">
          <p>{item.a}</p>
        </div>
      </Collapse>
    </div>
  );
}

export default function App({ language = 'hi', copy }) {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(-1);

  const questions = copy?.faq?.items?.length
    ? copy.faq.items
    : defaultQuestions.map((d) => ({
        q: d.question,
        a: d.answer.replace(/<[^>]+>/g, ''),
      }));

  return (
    <div id="faq">
      <div className="faq-section">
        <button
          type="button"
          className="section-title"
          id="faq-title"
          aria-expanded={open}
          aria-controls="faq-content"
          onClick={() => setOpen(!open)}
        >
          <h2>{copy?.faq?.title || (language === 'hi' ? 'अक्सर पूछे जाने वाले सवाल' : 'Frequently asked questions')}</h2>
          <Icon open={open} />
        </button>
        <Collapse open={open} id="faq-content" labelledBy="faq-title">
          <div className="faq-content">
            <div className="questions">
              {questions.map((item, index) => (
                <Question
                  key={item.q}
                  item={item}
                  index={index}
                  enabled={open}
                  active={active === index}
                  onToggle={() => setActive(active === index ? -1 : index)}
                />
              ))}
            </div>
          </div>
        </Collapse>
      </div>
    </div>
  );
}

import { useEffect, useRef } from 'react';
import { UNSPLASH_IMAGES, unsplashWidth } from '../../lib/images';

const RIBBON_PHOTOS = [
  { src: unsplashWidth(UNSPLASH_IMAGES.billPayment, 700), alt: 'Electricity and household bill check' },
  { src: unsplashWidth(UNSPLASH_IMAGES.signingForm, 700), alt: 'Filling an application form' },
  { src: unsplashWidth(UNSPLASH_IMAGES.officialPaper, 700), alt: 'Official letter and notice' },
  { src: unsplashWidth(UNSPLASH_IMAGES.glassesBook, 700), alt: 'Reading documents carefully at a desk' },
];

const BADGES = [
  {
    id: 'bills',
    labelEn: 'Bills',
    labelHi: 'बिल',
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
        <path d="M7 3h10v18l-2.5-1.6L12 21l-2.5-1.6L7 21V3z" />
        <path d="M10 8h4M10 12h4M10 16h2" />
      </svg>
    ),
  },
  {
    id: 'forms',
    labelEn: 'Forms',
    labelHi: 'फ़ॉर्म',
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
        <rect x="5" y="3" width="14" height="18" rx="2" />
        <path d="M8.5 8h7M8.5 12h7M8.5 16h4" />
      </svg>
    ),
  },
  {
    id: 'notices',
    labelEn: 'Notices',
    labelHi: 'नोटिस',
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
        <path d="M4 6h16v12H4z" />
        <path d="M4 7l8 6 8-6" />
      </svg>
    ),
  },
  {
    id: 'medical',
    labelEn: 'Medical Print',
    labelHi: 'दवा पर्चा',
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
        <rect x="4" y="4" width="16" height="16" rx="4" />
        <path d="M12 8v8M8 12h8" />
      </svg>
    ),
  },
  {
    id: 'privacy',
    labelEn: 'Zero Storage',
    labelHi: 'शून्य संग्रहण',
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
        <path d="M12 3l7 3v5c0 4.8-3 8.6-7 10-4-1.4-7-5.2-7-10V6l7-3z" />
        <path d="M9.5 12l1.8 1.8 3.5-3.6" />
      </svg>
    ),
  },
];

function Reveal({ as: Tag = 'div', delay = 0, children, ...props }) {
  const ref = useRef(null);
  useEffect(() => {
    if (!ref.current) return undefined;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && ref.current) {
          ref.current.classList.add('revealed');
          observer.disconnect();
        }
      },
      { threshold: 0.1 },
    );
    observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);
  return (
    <Tag
      ref={ref}
      {...props}
      className={`reveal ${props.className || ''}`}
      style={{ '--delay': `${delay}s` }}
    >
      {children}
    </Tag>
  );
}

export default function App({ language = 'hi' }) {
  return (
    <div id="privacy">
      <section id="customers-served" className="customers-served" aria-labelledby="trusted-title">
        <div className="trust-icons" aria-hidden="true">
          {BADGES.map((badge, index) => (
            <Reveal as="div" className="trust-badge" key={badge.id} delay={index * 0.08}>
              {badge.icon}
              <span>{language === 'hi' ? badge.labelHi : badge.labelEn}</span>
            </Reveal>
          ))}
        </div>
        <div className="headline">
          <Reveal as="h2" id="trusted-title" delay={0.12}>
            {language === 'hi'
              ? 'हर परिवार, बुज़ुर्ग और आवेदक के लिए साफ़ व भरोसेमंद मदद'
              : 'Built for everyday citizens, seniors, and families reading critical papers'}
          </Reveal>
        </div>

        <div className="photo-ribbon" aria-hidden="true">
          {RIBBON_PHOTOS.map((p) => (
            <div className="ribbon-frame" key={p.src}>
              <img src={p.src} alt="" loading="lazy" decoding="async" width="700" height="440" />
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

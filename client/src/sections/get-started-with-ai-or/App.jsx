import { UNSPLASH_IMAGES, unsplashWidth } from '../../lib/images';

function SplitPane({ image, title, description, label, onTry }) {
  return (
    <div className="split-pane">
      <div className="pane-media">
        <img src={image} alt="" loading="lazy" decoding="async" width="900" height="520" />
      </div>
      <h3>{title}</h3>
      <p className="description">{description}</p>
      <a
        className="pane-cta"
        href="#try"
        onClick={(e) => {
          e.preventDefault();
          onTry?.();
        }}
      >
        {label} →
      </a>
    </div>
  );
}

export default function App({ language = 'hi', onTry }) {
  const unifiedCta = language === 'hi' ? 'दस्तावेज़ समझें' : 'Explain a document';
  return (
    <div>
      <section id="get-started" className="get-started">
        <div className="background" aria-hidden="true">
          <img
            src={unsplashWidth(UNSPLASH_IMAGES.glassesBook, 1600)}
            alt=""
            loading="lazy"
            decoding="async"
            width="1600"
            height="900"
          />
          <div />
        </div>
        <div className="headline">
          <div className="dots" aria-hidden="true">
            <i />
            <i />
            <i />
          </div>
          <h2>
            {language === 'hi' ? (
              <>
                एआई के साथ कठिन कागज़
                <br className="desktop-break" /> समझना अब बेहद आसान
              </>
            ) : (
              <>
                Reading official papers has never
                <br className="desktop-break" /> been easier with AI
              </>
            )}
          </h2>
          <p>
            {language === 'hi'
              ? 'किसी तकनीकी ज्ञान या अकाउंट की ज़रूरत नहीं।'
              : 'No account or expertise required.'}
          </p>
        </div>

        <div className="split-row">
          <SplitPane
            image={unsplashWidth(UNSPLASH_IMAGES.notesPhone, 900)}
            title={language === 'hi' ? 'फ़ोटो से तुरंत व्याख्या' : 'Instant Photo Reader'}
            description={
              language === 'hi'
                ? 'बिल, नोटिस, योजना फ़ॉर्म या दवा की पट्टी की फ़ोटो लें और सेकंड में आसान सारांश पाएँ।'
                : 'Snap or upload a bill, form, notice, or medicine strip for a structured breakdown.'
            }
            label={unifiedCta}
            onTry={onTry}
          />
          <SplitPane
            image={unsplashWidth(UNSPLASH_IMAGES.checklistPen, 900)}
            title={language === 'hi' ? 'कागज़ पर जुड़े सवाल पूछें' : 'Document Follow-Up Q&A'}
            description={
              language === 'hi'
                ? 'रकम, अंतिम तिथि या ज़रूरी दस्तावेज़ों के बारे में सीधे अपनी भाषा में पूछें।'
                : 'Ask plain questions grounded only in your uploaded photo — nothing invented.'
            }
            label={unifiedCta}
            onTry={onTry}
          />
        </div>

        <p className="recognition">
          {language === 'hi'
            ? 'सरल भाषा में पठनीय व्याख्या · बिना लॉगिन · शून्य फ़ोटो संग्रहण'
            : 'Built for everyday reading · No login · Zero-storage privacy'}
        </p>
      </section>
    </div>
  );
}

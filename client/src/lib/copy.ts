import type { Language } from "@shared/schema";

export interface ModeItem {
  tab: string;
  title: string;
  body: string;
  bullets: string[];
}

export interface LandingCopy {
  title: string;
  brand: string;
  nav: {
    home: string;
    features: string;
    how: string;
    docs: string;
    privacy: string;
    faq: string;
    try: string;
  };
  toggleLabel: string;
  toggleAria: string;
  gate: {
    heading: string;
    subheading: string;
    options: Record<Language, { label: string; nativelabel: string; body: string }>;
    note: string;
  };
  hero: {
    badge: string;
    headline: string;
    emphasis: string;
    intro: string;
    primaryCta: string;
    secondaryCta: string;
    trust: string[];
  };
  demo: {
    kicker: string;
    heading: string;
    docLabel: string;
    docTitle: string;
    docAmount: string;
    docDue: string;
    resultTitle: string;
    resultBullets: string[];
    facts: { label: string; value: string }[];
    step: string;
    followUpLabel: string;
    followUpQuestion: string;
  };
  modes: {
    kicker: string;
    title: string;
    subtitle: string;
    items: ModeItem[];
  };
  features: {
    kicker: string;
    title: string;
    subtitle: string;
    items: { icon: string; title: string; body: string }[];
  };
  steps: {
    kicker: string;
    title: string;
    subtitle: string;
    items: { title: string; body: string }[];
  };
  docs: {
    kicker: string;
    title: string;
    subtitle: string;
    items: { icon: string; title: string; body: string }[];
    note: string;
  };
  privacy: {
    kicker: string;
    title: string;
    body: string;
    points: { title: string; body: string }[];
  };
  faq: {
    kicker: string;
    title: string;
    items: { q: string; a: string }[];
  };
  finalCta: {
    title: string;
    body: string;
    primary: string;
    secondary: string;
  };
  contact: {
    kicker: string;
    title: string;
    body: string;
    button: string;
  };
  tryPage: {
    kicker: string;
    title: string;
    subtitle: string;
    back: string;
    privacyStrong: string;
    privacyBody: string;
  };
  footer: {
    tagline: string;
    columns: { title: string; links: string[] }[];
    legalNote: string;
    copyright: string;
  };
  disclaimer: string;
}

export const LANDING_COPY: Record<Language, LandingCopy> = {
  hi: {
    title: "KaagazSaathi — सरकारी कागज़ात, योजना फ़ॉर्म और बिल आसान भाषा में",
    brand: "KaagazSaathi",
    nav: {
      home: "होम",
      features: "सुविधाएँ",
      how: "यह कैसे काम करता है",
      docs: "कौन से दस्तावेज़",
      privacy: "निजता व सीमाएँ",
      faq: "सवाल-जवाब",
      try: "अभी आज़माइए",
    },
    toggleLabel: "English",
    toggleAria: "Switch to English",
    gate: {
      heading: "अपनी भाषा चुनिए",
      subheading: "Choose your language",
      options: {
        hi: {
          label: "हिंदी",
          nativelabel: "आसान हिंदी में समझिए",
          body: "सरकारी नोटिस, योजना फ़ॉर्म और बिल का मतलब व अगले कदम आसान हिंदी में पढ़िए।",
        },
        en: {
          label: "English",
          nativelabel: "Understand in simple English",
          body: "Read what official notices, scheme forms, and bills say in plain English.",
        },
      },
      note: "आप ऊपर दिए बटन से कभी भी भाषा बदल सकते हैं।",
    },
    hero: {
      badge: "सरकारी नोटिस, योजना फ़ॉर्म और बिल — आसान हिंदी और English में",
      headline: "सिर्फ़ शब्द अनुवाद नहीं,",
      emphasis: "पूरा मतलब और अगला कदम समझिए।",
      intro:
        "सरकारी नोटिस, योजना फ़ॉर्म या बिजली, पानी व फ़ोन बिल की एक फ़ोटो भेजिए। KaagazSaathi आसान हिंदी या English में बताता है कि दस्तावेज़ क्या है, उसमें क्या लिखा है, आपको क्या करना पड़ सकता है और कहाँ जाकर पुष्टि करनी चाहिए।",
      primaryCta: "दस्तावेज़ आज़माइए",
      secondaryCta: "यह कैसे काम करता है",
      trust: ["कोई खाता या भुगतान नहीं", "दस्तावेज़ सेव नहीं होते", "कानूनी या मेडिकल सलाह नहीं"],
    },
    demo: {
      kicker: "आपका दस्तावेज़, आसान भाषा में",
      heading: "यह एक बिजली बिल है",
      docLabel: "बिजली बिल",
      docTitle: "बिजली विभाग — मासिक बिल",
      docAmount: "₹1,240",
      docDue: "देय तिथि 20 दिसंबर 2026",
      resultTitle: "यह एक बिजली बिल है।",
      resultBullets: [
        "इस बिल में ₹1,240 की राशि देय दिखाई गई है।",
        "भुगतान की देय तिथि 20 दिसंबर 2026 लिखी है।",
      ],
      facts: [
        { label: "राशि", value: "₹1,240" },
        { label: "देय तिथि", value: "20 दिसंबर 2026" },
      ],
      step: "आपको 20 दिसंबर 2026 तक बिल का भुगतान करना पड़ सकता है।",
      followUpLabel: "उसी दस्तावेज़ से पूछिए",
      followUpQuestion: "देय तिथि क्या है?",
    },
    modes: {
      kicker: "हर नतीजे के 6 साफ़ हिस्से",
      title: "अनुवाद टूल शब्द देते हैं. हम मतलब समझाते हैं.",
      subtitle:
        "कठिन सरकारी भाषा को छोटे वाक्यों में बदला जाता है — सिर्फ़ फ़ोटो में दिखने वाली बातों से, बिना किसी अंदाज़े के।",
      items: [
        {
          tab: "समझिए",
          title: "दस्तावेज़ क्या है, उसमें क्या लिखा है और मुख्य बातें",
          body: "हर नतीजा बताता है कि कागज़ किस बारे में है, 3 से 5 छोटे बिंदुओं में क्या लिखा है, और राशि व तारीख़ जैसी मुख्य जानकारी बिल्कुल वैसी ही कॉपी करता है।",
          bullets: [
            "यह क्या है — एक साफ़ पंक्ति में पहचान",
            "इसमें क्या लिखा है — रोज़मर्रा की भाषा में छोटे बिंदु",
            "मुख्य जानकारी — राशि, तारीख़ और आख़िरी तिथि बिना बदले",
          ],
        },
        {
          tab: "जाँचिए",
          title: "आपको क्या करना पड़ सकता है और कहाँ पुष्टि करें",
          body: "हम कभी “आपको यह करना ही होगा” जैसा आदेश नहीं देते। सिर्फ़ दस्तावेज़ में दिखने वाले अगले कदम और उस पर छपा दफ़्तर, हेल्पलाइन या पोर्टल दिखाते हैं।",
          bullets: [
            "“आपको … करना पड़ सकता है” के रूप में साफ़ कदम",
            "दफ़्तर, हेल्पलाइन या वेबसाइट तभी दिखती है जब कागज़ पर छपी हो",
            "कठिन कागज़ से धोखाधड़ी या तारीख़ चूकने से बचाव",
          ],
        },
        {
          tab: "सीमाएँ",
          title: "जो पक्का नहीं है, वह अलग से — कोई गढ़ी बात नहीं",
          body: "अगर फ़ोटो धुंधली है, किनारा कटा है या लिखावट साफ़ नहीं है, तो अंदाज़ा लगाने के बजाय “क्या पक्का नहीं है” में बताया जाता है।",
          bullets: [
            "धुंधले, कटे या अस्पष्ट हिस्से अलग से दिखाए जाते हैं",
            "कोर्ट ऑर्डर, अनुबंध और मेडिकल सलाह से साफ़ इनकार",
            "जानकारी केवल समझाने के लिए है, सलाह नहीं",
          ],
        },
      ],
    },
    features: {
      kicker: "क्यों बनाया गया",
      title: "बुज़ुर्गों, परिवारों और कम पढ़े-लिखे नागरिकों के लिए",
      subtitle:
        "नियमों की तालिका धुंधली फ़ोटो या अलग लेआउट नहीं पढ़ सकती। विज़न AI पढ़कर आसान भाषा में बात सामने रखता है।",
      items: [
        {
          icon: "01",
          title: "मतलब और अगले कदम",
          body: "मशीनी अनुवाद सिर्फ़ शब्द बदलता है; KaagazSaathi समझाता है कि कागज़ किस बारे में है और आगे क्या करना पड़ सकता है।",
        },
        {
          icon: "02",
          title: "तारीख़ व राशि हूबहू",
          body: "फ़ोटो में छपी रकम, देय तिथि, रेफ़रेंस नंबर और हेल्पलाइन बिना बदले कॉपी की जाती हैं — कोई जानकारी गढ़ी नहीं जाती।",
        },
        {
          icon: "03",
          title: "अस्पष्ट बात पर ईमानदारी",
          body: "कम रोशनी, तिरछी फ़ोटो या अस्पष्ट लिखावट होने पर अंदाज़ा नहीं लगाया जाता; उसे “क्या पक्का नहीं है” में लिख दिया जाता है।",
        },
        {
          icon: "04",
          title: "कम डेटा में भी तेज़",
          body: "फ़ोटो भेजने से पहले फ़ोन पर ही छोटी कर दी जाती है, ताकि धीमे मोबाइल नेटवर्क या हॉटस्पॉट पर भी काम चल सके।",
        },
        {
          icon: "05",
          title: "हिंदी डिफ़ॉल्ट, एक क्लिक में English",
          body: "परिवार का कोई भी सदस्य एक टैप में भाषा बदल सकता है — खुला हुआ दस्तावेज़ बिना दोबारा अपलोड किए नई भाषा में समझाया जाता है।",
        },
        {
          icon: "06",
          title: "सवाल-जवाब और सख़्त सीमाएँ",
          body: "नतीजा आने के बाद उसी कागज़ से जुड़े सवाल पूछिए। कानूनी व्याख्या या मेडिकल सलाह माँगने पर यह साफ़ मना कर देता है।",
        },
      ],
    },
    steps: {
      kicker: "यह कैसे काम करता है",
      title: "तीन आसान कदम",
      subtitle: "ना कोई खाता, ना कोई शुल्क, ना कोई दस्तावेज़ सेव।",
      items: [
        {
          title: "निजी जानकारी ढकें और फ़ोटो लें",
          body: "आधार नंबर, फ़ोन नंबर और बैंक खाता संख्या ढककर कैमरे से सीधी फ़ोटो खींचिए या गैलरी से चुनिए (JPEG, PNG, WebP)।",
        },
        {
          title: "कुछ सेकंड में 6 हिस्सों में जवाब",
          body: "यह क्या है, इसमें क्या लिखा है, मुख्य तथ्य, अगले कदम, कहाँ जाँच करें और क्या पक्का नहीं है — सब एक साथ दिखता है।",
        },
        {
          title: "दफ़्तर या हेल्पलाइन पर पुष्टि करें",
          body: "ज़रूरत हो तो उसी दस्तावेज़ पर सवाल पूछिए या भाषा बदलिए, और कोई भी कदम उठाने से पहले आधिकारिक दफ़्तर पर पुष्टि कीजिए।",
        },
      ],
    },
    docs: {
      kicker: "दायरा और सीमाएँ",
      title: "क्या समझाया जाता है और क्या नहीं",
      subtitle:
        "सरकारी और रोज़मर्रा के कागज़ों पर केंद्रित — ईमानदार सीमाओं के साथ ताकि गलत सलाह या भ्रम न हो।",
      items: [
        {
          icon: "📄",
          title: "सरकारी नोटिस और पत्र",
          body: "विभागों से आए नोटिस, आदेश और सूचनाएँ — ताकि कोई लाभ या आख़िरी तारीख़ न छूटे।",
        },
        {
          icon: "📝",
          title: "योजना और आवेदन फ़ॉर्म",
          body: "फ़ॉर्म किस योजना का है, कौन-से कागज़ या खाने ज़रूरी हैं और जमा करने का अगला कदम क्या हो सकता है।",
        },
        {
          icon: "💡",
          title: "बिजली, पानी और फ़ोन बिल",
          body: "कुल राशि, देय तिथि, उपभोक्ता संख्या और भुगतान या शिकायत की छपी जानकारी।",
        },
        {
          icon: "🔍",
          title: "तिरछी फ़ोटो या अलग लेआउट",
          body: "अपरिचित फ़ॉर्मेट या हल्के धुंधले कागज़ — जितना साफ़ दिखे उतना समझाता है और बाकी को संदिग्ध में रखता है।",
        },
        {
          icon: "⚖️",
          title: "कानूनी आदेश व अनुबंध नहीं",
          body: "कोर्ट ऑर्डर, अनुबंध, एफ़आईआर या कानूनी विवाद की व्याख्या नहीं करता — इसके लिए वकील या लीगल एड से बात करें।",
        },
        {
          icon: "🩺",
          title: "मेडिकल सलाह व निदान नहीं",
          body: "रोग का निदान, इलाज या कौन-सी दवा लें — ऐसी कोई मेडिकल सलाह नहीं दी जाती। इसके लिए डॉक्टर या फ़ार्मासिस्ट से पूछें।",
        },
      ],
      note:
        "ईमानदार सीमा: इसका उपयोग करने के लिए स्मार्टफोन और हिंदी या English पढ़ना ज़रूरी है; अन्य क्षेत्रीय भाषाएँ अभी शामिल नहीं हैं।",
    },
    privacy: {
      kicker: "ज़िम्मेदार AI व निजता",
      title: "आपका दस्तावेज़ कहीं सेव नहीं होता",
      body:
        "KaagazSaathi केवल मेमोरी में फ़ोटो पढ़कर जवाब बनाता है और तुरंत हटा देता है। न कोई डेटाबेस है, न लॉग, न उपयोगकर्ता प्रोफ़ाइल।",
      points: [
        {
          title: "केवल मेमोरी में प्रोसेसिंग",
          body: "अपलोड की गई फ़ोटो और जवाब किसी डेटाबेस, सर्वर फ़ाइल, लॉग या बैकअप में सेव नहीं किए जाते।",
        },
        {
          title: "कोई खाता, स्कोरिंग या ट्रैकिंग नहीं",
          body: "न लॉगिन, न ईमेल, न फ़ोन नंबर और न कोई भुगतान। किसी व्यक्ति का स्कोर या प्रोफ़ाइल नहीं बनाया जाता।",
        },
        {
          title: "अपलोड से पहले व्यक्तिगत नंबर ढकें",
          body: "हर अपलोड से पहले याद दिलाया जाता है कि आधार नंबर, फ़ोन नंबर और बैंक खाता संख्या ढककर ही फ़ोटो भेजें।",
        },
      ],
    },
    faq: {
      kicker: "सवाल-जवाब",
      title: "अक्सर पूछे जाने वाले सवाल",
      items: [
        {
          q: "क्या मेरी फ़ोटो या दस्तावेज़ सेव होता है?",
          a: "नहीं। फ़ोटो सिर्फ़ जवाब बनाने के लिए सर्वर की मेमोरी में उपयोग होती है और तुरंत छोड़ दी जाती है। न इमेज सेव होती है और न दस्तावेज़ की सामग्री लॉग होती है।",
        },
        {
          q: "यह सामान्य अनुवाद (Translate) ऐप से अलग कैसे है?",
          a: "अनुवाद टूल केवल शब्दों को दूसरी भाषा में बदलते हैं, जिससे सरकारी भाषा का मतलब और अगला कदम फिर भी अस्पष्ट रहता है। KaagazSaathi सीधे बताता है कि दस्तावेज़ क्या है, मुख्य तारीख़ व राशि क्या है, और आपको क्या करना पड़ सकता है।",
        },
        {
          q: "कौन से दस्तावेज़ दायरे में हैं और कौन से नहीं?",
          a: "दायरे में: सरकारी नोटिस, योजना व आवेदन फ़ॉर्म, और बिजली/पानी/फ़ोन बिल। दायरे से बाहर: कोर्ट ऑर्डर, अनुबंध व कानूनी व्याख्या, तथा मेडिकल निदान या इलाज की सलाह।",
        },
        {
          q: "इसकी मुख्य सीमाएँ क्या हैं?",
          a: "इसके लिए स्मार्टफोन और हिंदी या English पढ़ने की समझ ज़रूरी है — अन्य क्षेत्रीय भाषाएँ अभी समर्थित नहीं हैं। बहुत धुंधली फ़ोटो, अस्पष्ट हस्तलेखन, असामान्य लेआउट या स्थानीय बोलियों में यह ग़लती कर सकता है।",
        },
        {
          q: "अगर कागज़ का कोई हिस्सा धुंधला या कटा हो तो क्या होगा?",
          a: "KaagazSaathi कोई राशि, तारीख़ या हेल्पलाइन अपनी तरफ़ से नहीं जोड़ता। जो हिस्सा साफ़ नहीं दिखता, उसे अलग से “क्या पक्का नहीं है” में दिखा दिया जाता है।",
        },
        {
          q: "क्या यह धीमे मोबाइल इंटरनेट पर काम करता है?",
          a: "हाँ। अपलोड से पहले ही आपके ब्राउज़र में फ़ोटो का आकार छोटा किया जाता है, ताकि कम डेटा और सामान्य मोबाइल हॉटस्पॉट पर भी नतीजा जल्दी मिले।",
        },
      ],
    },
    finalCta: {
      title: "हर ज़रूरी कागज़, अब आसान भाषा में।",
      body: "सरकारी नोटिस, योजना फ़ॉर्म या बिल की एक फ़ोटो भेजकर तुरंत आसान भाषा में समझिए।",
      primary: "दस्तावेज़ आज़माइए",
      secondary: "सवाल-जवाब देखिए",
    },
    contact: {
      kicker: "किसके लिए बनाया गया · SDG 10",
      title: "कम असमानता, सबके लिए साफ़ जानकारी",
      body: "KaagazSaathi उन बुज़ुर्गों, कम पढ़े-लिखे नागरिकों और परिवार के सदस्यों के लिए बनाया गया है जो अंग्रेज़ी या कठिन सरकारी शब्दावली के कारण अपने हक़ की योजनाओं व तारीख़ों से चूक जाते हैं।",
      button: "दस्तावेज़ आज़माइए",
    },
    tryPage: {
      kicker: "KaagazSaathi आज़माइए",
      title: "अपना दस्तावेज़ समझिए",
      subtitle:
        "सरकारी नोटिस, योजना फ़ॉर्म या बिल की फ़ोटो भेजिए और कुछ ही सेकंड में आसान भाषा में समझिए। फ़ोटो सेव नहीं होती।",
      back: "होम पर वापस",
      privacyStrong: "अपलोड करने से पहले:",
      privacyBody:
        "आधार नंबर, फ़ोन नंबर और बैंक खाता संख्या ढक दें। हम आपका दस्तावेज़ सेव नहीं करते।",
    },
    footer: {
      tagline:
        "सरकारी नोटिस, योजना फ़ॉर्म और बिजली/पानी/फ़ोन बिल — आसान हिंदी और English में। यह समझाने वाला टूल है, कानूनी या मेडिकल सलाह नहीं।",
      columns: [
        {
          title: "उत्पाद",
          links: ["होम", "सुविधाएँ", "यह कैसे काम करता है", "दस्तावेज़ आज़माइए"],
        },
        {
          title: "दस्तावेज़ दायरा",
          links: ["सरकारी नोटिस", "योजना व आवेदन फ़ॉर्म", "बिजली, पानी और फ़ोन बिल", "अस्पष्ट लेआउट"],
        },
        {
          title: "निजता व सीमाएँ",
          links: ["केवल मेमोरी में", "कोई खाता नहीं", "क्या पक्का नहीं है", "सवाल-जवाब"],
        },
      ],
      legalNote:
        "यह जानकारी समझाने के लिए है, कानूनी या मेडिकल सलाह नहीं। कोई भी कदम उठाने से पहले दस्तावेज़ पर छपे दफ़्तर या हेल्पलाइन पर पुष्टि करें।",
      copyright: "© KaagazSaathi 2026",
    },
    disclaimer:
      "यह जानकारी समझाने के लिए है, सलाह नहीं। कोई भी कदम उठाने से पहले दफ़्तर या हेल्पलाइन पर पुष्टि करें।",
  },
  en: {
    title: "KaagazSaathi — Official notices, scheme forms & bills in plain language",
    brand: "KaagazSaathi",
    nav: {
      home: "Home",
      features: "Features",
      how: "How it works",
      docs: "Scope",
      privacy: "Privacy & limits",
      faq: "FAQ",
      try: "Try it now",
    },
    toggleLabel: "हिंदी",
    toggleAria: "हिंदी में बदलें",
    gate: {
      heading: "Choose your language",
      subheading: "अपनी भाषा चुनिए",
      options: {
        hi: {
          label: "हिंदी",
          nativelabel: "आसान हिंदी में समझिए",
          body: "सरकारी नोटिस, योजना फ़ॉर्म और बिल का मतलब व अगले कदम आसान हिंदी में पढ़िए।",
        },
        en: {
          label: "English",
          nativelabel: "Understand in simple English",
          body: "Read what official notices, scheme forms, and utility bills say in plain English.",
        },
      },
      note: "You can switch language later at any time.",
    },
    hero: {
      badge: "Government notices, scheme forms & bills — in plain Hindi & English",
      headline: "Beyond word translation.",
      emphasis: "Understand meaning & next steps.",
      intro:
        "Photograph a government notice, scheme application form, or electricity, water, or phone bill. KaagazSaathi explains what it is, what it says, what you may need to do, and where to verify it — in plain Hindi or English.",
      primaryCta: "Try a document",
      secondaryCta: "See how it works",
      trust: ["No accounts or payments", "Documents never stored", "Not legal or medical advice"],
    },
    demo: {
      kicker: "Your document, in plain language",
      heading: "This is an electricity bill",
      docLabel: "Electricity bill",
      docTitle: "Electricity Department — Monthly bill",
      docAmount: "₹1,240",
      docDue: "Due date: 20 December 2026",
      resultTitle: "This is an electricity bill.",
      resultBullets: [
        "The bill shows an amount due of ₹1,240.",
        "The due date printed on the bill is 20 December 2026.",
      ],
      facts: [
        { label: "Amount", value: "₹1,240" },
        { label: "Due date", value: "20 December 2026" },
      ],
      step: "You may need to pay this bill by 20 December 2026.",
      followUpLabel: "Ask about this document",
      followUpQuestion: "What is the due date?",
    },
    modes: {
      kicker: "Structured 6-part output",
      title: "Translation gives words. KaagazSaathi gives meaning.",
      subtitle:
        "Built so older or non-English-fluent citizens don't miss schemes or deadlines — grounded strictly in what is visible on the page.",
      items: [
        {
          tab: "Understand",
          title: "What this is, what it says, and exact key facts",
          body: "Every result opens with a one-line summary, 3 to 5 short plain-language bullets, and amounts, dates, and deadlines copied verbatim from the document.",
          bullets: [
            "What this is — identified in one plain line",
            "What it says — 3 to 5 short sentences without officialese",
            "Key facts — numbers and dates copied exactly as printed",
          ],
        },
        {
          tab: "Act & Verify",
          title: "What you may need to do, and where to confirm",
          body: "Steps are always framed as “you may need to”, never “you must”. An office, helpline, or portal is shown only when it is printed on the document itself.",
          bullets: [
            "Practical next steps framed gently without guesswork",
            "Issuing office, helpline, or URL copied only if visible",
            "Helps prevent missed deadlines or middleman scams",
          ],
        },
        {
          tab: "Limits",
          title: "Honest uncertainty — never invented facts",
          body: "When lighting is dim, a corner is cut off, or handwriting is unclear, KaagazSaathi lists those gaps under “What I am not sure about” instead of guessing.",
          bullets: [
            "Blurry, cropped, or ambiguous text called out clearly",
            "Refuses court orders, contracts, and legal or medical advice",
            "Fixed reminder: explanation only, verify before acting",
          ],
        },
      ],
    },
    features: {
      kicker: "Why vision AI",
      title: "Built for older adults, families & everyday readers",
      subtitle:
        "Rule tables break on blurry photos and unfamiliar layouts. A vision-capable model reads the page and explains it plainly.",
      items: [
        {
          icon: "01",
          title: "Meaning & next steps",
          body: "Translation apps swap words without context. KaagazSaathi explains what the paper actually asks of you.",
        },
        {
          icon: "02",
          title: "Exact facts, never invented",
          body: "Amounts, dates, and helplines are copied straight from the photo. Missing helplines are never made up.",
        },
        {
          icon: "03",
          title: "Uncertainty stated openly",
          body: "If part of the paper is blurry, tilted, or handwritten beyond reading, it goes under “What I am not sure about”.",
        },
        {
          icon: "04",
          title: "Works on weak hotspots",
          body: "Photos are resized in your browser before upload so transfers stay small and fast on mobile data.",
        },
        {
          icon: "05",
          title: "Hindi default, one-tap English",
          body: "Built Hindi-first with an instant English toggle — switch languages without re-uploading the document.",
        },
        {
          icon: "06",
          title: "Follow-up Q&A & clear refusals",
          body: "Ask follow-up questions about the same document, while legal interpretation or medical advice requests are safely refused.",
        },
      ],
    },
    steps: {
      kicker: "User flow",
      title: "Three simple steps",
      subtitle: "No forms, no accounts, no stored documents.",
      items: [
        {
          title: "Cover personal details & snap a photo",
          body: "Hide Aadhaar, phone, and bank account numbers first. Take a photo or pick one from your gallery (JPEG, PNG, WebP).",
        },
        {
          title: "Get the 6-part plain breakdown",
          body: "In a few seconds, see what it is, what it says, key facts, possible next steps, where to verify, and what is unclear.",
        },
        {
          title: "Verify at the official office",
          body: "Ask follow-ups or switch languages if needed, then confirm at the office or helpline printed on your paper before acting.",
        },
      ],
    },
    docs: {
      kicker: "Scope & boundaries",
      title: "What is in scope — and what is out of scope",
      subtitle:
        "Focused on common notices, scheme forms, and utility bills, with clear guardrails stated up front.",
      items: [
        {
          icon: "📄",
          title: "Government notices",
          body: "Department letters, announcements, and official orders explained so deadlines and entitlements are clear.",
        },
        {
          icon: "📝",
          title: "Scheme & application forms",
          body: "Understand what a form is for, what details it asks for, and what steps may follow.",
        },
        {
          icon: "💡",
          title: "Electricity, water & phone bills",
          body: "Amounts due, billing dates, consumer numbers, and payment info printed on the bill.",
        },
        {
          icon: "🔍",
          title: "Blurry or unfamiliar layouts",
          body: "Reads what is legible across varied layouts and flags unreadable areas honestly in “What I am not sure about”.",
        },
        {
          icon: "⚖️",
          title: "Out of scope: legal documents",
          body: "Court orders, contracts, and legal disputes are refused — consult a lawyer or legal aid instead.",
        },
        {
          icon: "🩺",
          title: "Out of scope: medical advice",
          body: "Never diagnoses conditions, interprets clinical risk, or recommends medicine or treatment — ask a doctor or pharmacist.",
        },
      ],
      note:
        "Honest limits: requires a smartphone and Hindi or English reading ability; other regional languages are not yet covered.",
    },
    privacy: {
      kicker: "Responsible AI & privacy",
      title: "Processed in memory. Never stored.",
      body:
        "Your photo and its explanation are used only in memory to generate the answer and are immediately discarded — never saved or logged.",
      points: [
        {
          title: "Zero storage, zero logging",
          body: "Uploaded images and outputs are never written to a database, disk file, backup, or server log.",
        },
        {
          title: "No accounts, payments, or profiling",
          body: "No login, email, phone number, scoring, or ranking of users — ever.",
        },
        {
          title: "Cover sensitive numbers first",
          body: "A privacy reminder appears before every upload: cover Aadhaar, phone, and bank account numbers first.",
        },
      ],
    },
    faq: {
      kicker: "FAQ & honest limits",
      title: "Questions people often ask",
      items: [
        {
          q: "Is my photo stored or logged?",
          a: "No. Your photo is processed in memory only to generate the explanation and is immediately discarded. Neither the image nor its contents are stored or logged.",
        },
        {
          q: "How is this different from a translation app?",
          a: "Translation tools give literal words, leaving official jargon and next steps confusing. KaagazSaathi explains what the document means, extracts exact key facts, and outlines what you may need to do next.",
        },
        {
          q: "Which documents are supported vs. refused?",
          a: "In scope: government notices, scheme/application forms, and electricity, water, or phone bills. Out of scope: court orders, contracts, legal disputes, and any medical advice or diagnosis.",
        },
        {
          q: "What are the main limitations?",
          a: "It requires a smartphone and reading ability in Hindi or English — other regional languages are not yet supported. Heavy blur, poor handwriting, unusual layouts, or dialects can also cause errors.",
        },
        {
          q: "What if something on the document is blurry or missing?",
          a: "KaagazSaathi never invents dates, amounts, or helplines. Unreadable or cut-off parts are listed openly under “What I am not sure about”.",
        },
        {
          q: "Does it work on slow mobile connections?",
          a: "Yes. Images are resized on your device before upload so requests stay lightweight even on a weak hotspot.",
        },
      ],
    },
    finalCta: {
      title: "Official paperwork, made clear in seconds.",
      body: "Upload one photo of a notice, scheme form, or utility bill and read it in plain Hindi or English.",
      primary: "Try a document",
      secondary: "Read the FAQ",
    },
    contact: {
      kicker: "Built for SDG 10 · Reduced Inequalities",
      title: "Who KaagazSaathi is built for",
      body: "Designed for older adults, less-literate or non-English-fluent citizens, and family members helping them read notices, forms, and bills without getting cheated or missing deadlines.",
      button: "Try a document",
    },
    tryPage: {
      kicker: "Try KaagazSaathi",
      title: "Understand your document",
      subtitle:
        "Send a photo of a government notice, scheme form, or bill and get a plain-language breakdown in seconds. Your photo is not stored.",
      back: "Back to home",
      privacyStrong: "Before uploading:",
      privacyBody:
        "Cover Aadhaar, phone and account numbers before uploading. We do not store your document.",
    },
    footer: {
      tagline:
        "Explaining government notices, scheme forms, and utility bills in plain Hindi and English. An explanation tool — never legal or medical advice.",
      columns: [
        {
          title: "Product",
          links: ["Home", "Features", "How it works", "Try a document"],
        },
        {
          title: "Document scope",
          links: ["Government notices", "Scheme & application forms", "Utility bills", "Honest limits"],
        },
        {
          title: "Responsible AI",
          links: ["In-memory only", "No accounts", "What I am not sure about", "FAQ"],
        },
      ],
      legalNote:
        "This is an explanation, not advice. Confirm at the office or helpline printed on the document before acting.",
      copyright: "© KaagazSaathi 2026",
    },
    disclaimer:
      "This is an explanation, not advice. Confirm at the office or helpline before acting.",
  },
};

export interface FlowCopy {
  uploadTitle: string;
  uploadHint: string;
  takePhoto: string;
  chooseGallery: string;
  privacyStrong: string;
  privacyBody: string;
  loadingTitle: string;
  loadingBody: string;
  newDocument: string;
  resultHeading: string;
  switchingLanguage: string;
  labels: {
    whatThisIs: string;
    whatItSays: string;
    keyFacts: string;
    whatYouMayNeedToDo: string;
    whereToVerify: string;
    notSureAbout: string;
  };
  noKeyFacts: string;
  noSteps: string;
  noContacts: string;
  allClear: string;
  refusalHeading: string;
  refusalLabel: Record<"medical" | "legal" | "unsupported", string>;
  errors: {
    INVALID_INPUT: string;
    TOO_LARGE: string;
    RATE_LIMITED: string;
    MODEL_UNAVAILABLE: string;
    BAD_MODEL_OUTPUT: string;
    SERVER_ERROR: string;
    NETWORK: string;
    IMAGE_READ_FAILED: string;
  };
  retry: string;
  readAloud: string;
  stopReading: string;
  followUp: {
    title: string;
    hint: string;
    placeholder: string;
    ariaLabel: string;
    submit: string;
    loading: string;
    notSureLabel: string;
  };
  disclaimer: string;
}

export const DISCLAIMER: Record<Language, string> = {
  hi: "यह जानकारी समझाने के लिए है, सलाह नहीं। कोई भी कदम उठाने से पहले दफ़्तर या हेल्पलाइन पर पुष्टि करें।",
  en: "This is an explanation, not advice. Confirm at the office or helpline before acting.",
};

export const FLOW_COPY: Record<Language, FlowCopy> = {
  hi: {
    uploadTitle: "दस्तावेज़ की फ़ोटो भेजिए",
    uploadHint: "साफ़ रोशनी में सीधी फ़ोटो लें। JPEG, PNG या WebP — 5 MB तक।",
    takePhoto: "फ़ोटो खींचिए",
    chooseGallery: "गैलरी से चुनिए",
    privacyStrong: "अपलोड करने से पहले:",
    privacyBody:
      "आधार नंबर, फ़ोन नंबर और बैंक खाता संख्या ढक दें। हम आपका दस्तावेज़ सेव नहीं करते।",
    loadingTitle: "दस्तावेज़ पढ़ा जा रहा है…",
    loadingBody: "इसमें कुछ सेकंड लग सकते हैं।",
    newDocument: "नया दस्तावेज़",
    resultHeading: "आपका दस्तावेज़, आसान भाषा में",
    switchingLanguage: "भाषा बदली जा रही है…",
    labels: {
      whatThisIs: "यह क्या है",
      whatItSays: "इसमें क्या लिखा है",
      keyFacts: "मुख्य जानकारी",
      whatYouMayNeedToDo: "आपको क्या करना पड़ सकता है",
      whereToVerify: "कहाँ जाकर जाँच करें",
      notSureAbout: "क्या पक्का नहीं है",
    },
    noKeyFacts: "दस्तावेज़ में कोई राशि या तारीख़ साफ़ नहीं दिखी।",
    noSteps: "इस दस्तावेज़ से कोई साफ़ अगला कदम नहीं दिखता।",
    noContacts: "दस्तावेज़ पर कोई दफ़्तर या हेल्पलाइन नहीं लिखी है।",
    allClear: "दस्तावेज़ की सभी बातें साफ़ पढ़ी जा सकीं।",
    refusalHeading: "यह दस्तावेज़ मैं नहीं समझा सकता",
    refusalLabel: {
      medical: "मेडिकल सलाह दायरे से बाहर",
      legal: "कानूनी दस्तावेज़",
      unsupported: "यह दस्तावेज़ समर्थित नहीं है",
    },
    errors: {
      INVALID_INPUT: "यह फ़ाइल नहीं पढ़ी जा सकी। कृपया JPEG, PNG या WebP फ़ोटो चुनिए।",
      TOO_LARGE: "फ़ोटो बहुत बड़ी है। 5 MB से छोटी फ़ोटो चुनिए।",
      RATE_LIMITED: "बहुत ज़्यादा अनुरोध हो गए। थोड़ी देर बाद फिर कोशिश कीजिए।",
      MODEL_UNAVAILABLE: "व्याख्या सेवा अभी व्यस्त है। कृपया फिर कोशिश कीजिए।",
      BAD_MODEL_OUTPUT: "दस्तावेज़ भरोसे से नहीं पढ़ा जा सका। कृपया साफ़ फ़ोटो से फिर कोशिश कीजिए।",
      SERVER_ERROR: "कुछ गड़बड़ हो गई। कृपया फिर कोशिश कीजिए।",
      NETWORK: "इंटरनेट या सर्वर से संपर्क नहीं हुआ। कनेक्शन जाँचकर फिर कोशिश कीजिए।",
      IMAGE_READ_FAILED: "फ़ोटो तैयार नहीं हो सकी। दूसरी फ़ोटो चुनिए।",
    },
    retry: "फिर कोशिश कीजिए",
    readAloud: "सुनिए",
    stopReading: "रोकिए",
    followUp: {
      title: "इस दस्तावेज़ के बारे में और पूछिए",
      hint: "अपना सवाल लिखिए — जवाब केवल दस्तावेज़ में लिखी बातों से दिया जाएगा।",
      placeholder: "जैसे: भुगतान की आख़िरी तारीख़ क्या है?",
      ariaLabel: "इस दस्तावेज़ के बारे में सवाल लिखिए",
      submit: "पूछिए",
      loading: "जवाब तैयार हो रहा है…",
      notSureLabel: "क्या पक्का नहीं है",
    },
    disclaimer: DISCLAIMER.hi,
  },
  en: {
    uploadTitle: "Send a photo of your document",
    uploadHint: "Take a straight, well-lit photo. JPEG, PNG or WebP — up to 5 MB.",
    takePhoto: "Take photo",
    chooseGallery: "Choose from gallery",
    privacyStrong: "Before uploading:",
    privacyBody:
      "Cover Aadhaar, phone and account numbers before uploading. We do not store your document.",
    loadingTitle: "Reading your document…",
    loadingBody: "This can take a few seconds.",
    newDocument: "New document",
    resultHeading: "Your document, in plain language",
    switchingLanguage: "Switching language…",
    labels: {
      whatThisIs: "What this is",
      whatItSays: "What it says",
      keyFacts: "Key facts",
      whatYouMayNeedToDo: "What you may need to do",
      whereToVerify: "Where to verify",
      notSureAbout: "What I am not sure about",
    },
    noKeyFacts: "No amounts or dates were clearly visible on the document.",
    noSteps: "No clear next step is shown on this document.",
    noContacts: "No office or helpline is printed on the document.",
    allClear: "All parts of the document were readable.",
    refusalHeading: "I cannot explain this document",
    refusalLabel: {
      medical: "Medical advice out of scope",
      legal: "Legal document",
      unsupported: "Unsupported document",
    },
    errors: {
      INVALID_INPUT: "This file could not be read. Please choose a JPEG, PNG or WebP photo.",
      TOO_LARGE: "The photo is too large. Please choose one under 5 MB.",
      RATE_LIMITED: "Too many requests. Please wait a moment and try again.",
      MODEL_UNAVAILABLE: "The explanation service is busy right now. Please try again.",
      BAD_MODEL_OUTPUT: "The document could not be read reliably. Please try again with a clearer photo.",
      SERVER_ERROR: "Something went wrong. Please try again.",
      NETWORK: "Could not reach the server. Check your connection and try again.",
      IMAGE_READ_FAILED: "The photo could not be prepared. Please choose another photo.",
    },
    retry: "Try again",
    readAloud: "Read aloud",
    stopReading: "Stop",
    followUp: {
      title: "Ask more about this document",
      hint: "Type your question — answers use only what is written on the document.",
      placeholder: "e.g. What is the last date to pay?",
      ariaLabel: "Ask a question about this document",
      submit: "Ask",
      loading: "Finding your answer…",
      notSureLabel: "What I am not sure about",
    },
    disclaimer: DISCLAIMER.en,
  },
};

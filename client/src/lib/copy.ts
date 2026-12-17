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
    title: "KaagazSaathi — आपके कागज़ात, आसान भाषा में",
    brand: "KaagazSaathi",
    nav: {
      home: "होम",
      features: "सुविधाएँ",
      how: "यह कैसे काम करता है",
      docs: "कौन से दस्तावेज़",
      privacy: "निजता",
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
          nativelabel: "हिंदी में समझिए",
          body: "हर दस्तावेज़ की बात आसान हिंदी में पढ़िए और सुनिए।",
        },
        en: {
          label: "English",
          nativelabel: "Understand in English",
          body: "Read every document's key points in simple, everyday English.",
        },
      },
      note: "आप बाद में भी भाषा बदल सकते हैं।",
    },
    hero: {
      badge: "नया · दवा की पट्टी और पर्चे भी आसान भाषा में",
      headline: "कागज़ी भाषा छोड़िए,",
      emphasis: "बात सीधे समझिए।",
      intro:
        "सरकारी नोटिस, फ़ॉर्म, बिल या दवा की पट्टी की एक फ़ोटो भेजिए। KaagazSaathi बताएगा कि दस्तावेज़ क्या है, उसमें क्या लिखा है, आपको क्या करना पड़ सकता है और कहाँ जाँच करनी चाहिए।",
      primaryCta: "दस्तावेज़ आज़माइए",
      secondaryCta: "यह कैसे काम करता है",
      trust: ["कोई खाता नहीं", "दस्तावेज़ सेव नहीं होते", "हिंदी और English"],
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
        "बिल में ₹1,240 देय हैं।",
        "देय तिथि 20 दिसंबर 2026 है।",
      ],
      facts: [
        { label: "राशि", value: "₹1,240" },
        { label: "देय तिथि", value: "20 दिसंबर 2026" },
      ],
      step: "आपको 20 दिसंबर 2026 तक भुगतान करना पड़ सकता है।",
      followUpLabel: "दस्तावेज़ के बारे में पूछिए",
      followUpQuestion: "देय तिथि क्या है?",
    },
    modes: {
      kicker: "एक ऐप, तीन तरह की मदद",
      title: "फ़ोटो भेजिए. बाकी हम समझा देंगे.",
      subtitle:
        "हर जवाब सिर्फ़ दस्तावेज़ में दिखाई देने वाली बातों से आता है। कोई अंदाज़ा नहीं, कोई गढ़ी हुई तारीख़ या राशि नहीं।",
      items: [
        {
          tab: "समझिए",
          title: "दस्तावेज़ की पूरी बात, सीधे शब्दों में",
          body: "कठिन सरकारी भाषा को छोटे, रोज़मर्रा के वाक्यों में पढ़िए। जो दिखता है, वही समझाया जाता है।",
          bullets: [
            "यह दस्तावेज़ क्या है और किस बारे में है",
            "राशि, तारीख़ और ज़रूरी नंबर बिल्कुल वैसे ही जैसे छपे हैं",
            "आपको क्या करना पड़ सकता है और कहाँ जाँच करें",
          ],
        },
        {
          tab: "पूछिए",
          title: "जो समझ न आए, उसके बारे में सीधे पूछिए",
          body: "एक ही दस्तावेज़ पर आगे भी सवाल पूछिए। जवाब छोटे और साफ़ रहते हैं, और जो नहीं दिखता वह साफ़-साफ़ बताया जाता है।",
          bullets: [
            "“आख़िरी तारीख़ क्या है?” जैसे सवाल",
            "“इस फ़ॉर्म में कौन-सा खाना भरना है?”",
            "जो बात फ़ोटो में साफ़ नहीं, वह “क्या पक्का नहीं” में",
          ],
        },
        {
          tab: "जाँचिए",
          title: "भरोसे से आगे बढ़िए, जाँच के साथ",
          body: "हर नतीजे में बताया जाता है कि कहाँ जाकर पुष्टि करनी है। दफ़्तर या हेल्पलाइन का नंबर सिर्फ़ तभी दिखता है जब वह दस्तावेज़ पर छपा हो।",
          bullets: [
            "दस्तावेज़ पर छपा दफ़्तर, हेल्पलाइन या पोर्टल",
            "धुंधली या अधूरी बातें अलग से बताई जाती हैं",
            "यह जानकारी है, सलाह नहीं",
          ],
        },
      ],
    },
    features: {
      kicker: "सुविधाएँ",
      title: "जो ज़रूरी है, वही साफ़-साफ़",
      subtitle:
        "बिना भारी शब्दों और बिना उलझन के — दस्तावेज़ को समझने के लिए ज़रूरी हर बात एक जगह।",
      items: [
        {
          icon: "01",
          title: "आसान भाषा में बात",
          body: "हर दस्तावेज़ के मुख्य बिंदु छोटे वाक्यों में, ताकि पहली बार पढ़ने पर भी बात समझ आए।",
        },
        {
          icon: "02",
          title: "अगला कदम साफ़",
          body: "आपको क्या करना पड़ सकता है, यह सिर्फ़ दस्तावेज़ में लिखी बातों से बताया जाता है।",
        },
        {
          icon: "03",
          title: "जो पक्का नहीं, वह साफ़",
          body: "धुंधली, कटी या अधूरी जानकारी “क्या पक्का नहीं है” में बताई जाती है — अंदाज़ा नहीं लगाया जाता।",
        },
        {
          icon: "04",
          title: "दवा की पट्टी और पर्चे",
          body: "छपी जानकारी — नाम, ताकत, मात्रा, तारीख़ और निर्देश — समझिए। निदान या दवा की सलाह नहीं दी जाती।",
        },
        {
          icon: "05",
          title: "भाषा एक क्लिक में",
          body: "हिंदी और अंग्रेज़ी के बीच कभी भी बदलिए। दस्तावेज़ दोबारा अपलोड किए बिना नया जवाब पाइए।",
        },
        {
          icon: "06",
          title: "सवाल-जवाब की सुविधा",
          body: "नतीजा आने के बाद भी उसी दस्तावेज़ के बारे में सवाल पूछिए — जवाब फ़ोटो से ही आते हैं।",
        },
      ],
    },
    steps: {
      kicker: "यह कैसे काम करता है",
      title: "तीन आसान कदम",
      subtitle: "ना कोई फ़ॉर्म, ना कोई खाता, ना कोई फ़ाइल सेव।",
      items: [
        {
          title: "फ़ोटो भेजिए",
          body: "दस्तावेज़ की साफ़, सीधी फ़ोटो खींचिए या गैलरी से चुनिए। JPEG, PNG या WebP — 5 MB तक।",
        },
        {
          title: "हम पढ़कर समझाते हैं",
          body: "कुछ ही सेकंड में आपको मिलता है: यह क्या है, इसमें क्या लिखा है, मुख्य जानकारी और अगले कदम।",
        },
        {
          title: "जाँचकर आगे बढ़िए",
          body: "दस्तावेज़ पर छपे दफ़्तर या हेल्पलाइन पर पुष्टि कीजिए। ज़रूरत हो तो उसी दस्तावेज़ पर सवाल पूछिए।",
        },
      ],
    },
    docs: {
      kicker: "कौन से दस्तावेज़",
      title: "रोज़ काम आने वाले कागज़",
      subtitle:
        "आम सरकारी और रोज़मर्रा के दस्तावेज़ों के लिए बनाया गया — हर जवाब सिर्फ़ फ़ोटो में दिखाई देने वाली बातों पर आधारित।",
      items: [
        {
          icon: "📄",
          title: "सरकारी नोटिस",
          body: "विभाग से आए पत्र, सूचनाएँ और ज़रूरी आदेश — आसान भाषा में।",
        },
        {
          icon: "📝",
          title: "योजना और आवेदन फ़ॉर्म",
          body: "फ़ॉर्म में क्या लिखा है, कौन-सी जानकारी माँगी गई है और आगे क्या करना है।",
        },
        {
          icon: "💡",
          title: "बिजली, पानी और फ़ोन बिल",
          body: "राशि, देय तिथि, उपभोक्ता नंबर और भुगतान की जानकारी।",
        },
        {
          icon: "💊",
          title: "दवा की पट्टी और पर्चा",
          body: "दवा का नाम, ताकत, मात्रा, बैच, एक्सपायरी और छपे निर्देश — बिना किसी निदान या सलाह के।",
        },
        {
          icon: "🧪",
          title: "लैब रिपोर्ट और मेडिकल बिल",
          body: "रिपोर्ट या बिल में छपी जानकारी समझिए; नतीजों का मतलब डॉक्टर से पूछिए।",
        },
        {
          icon: "⚖️",
          title: "कानूनी दस्तावेज़ नहीं",
          body: "कोर्ट ऑर्डर, अनुबंध या कानूनी नोटिस को हम व्याख्या नहीं करते — वकील या लीगल एड से बात कीजिए।",
        },
      ],
      note:
        "मेडिकल दस्तावेज़ों के लिए हम सिर्फ़ छपी जानकारी समझाते हैं — कोई निदान, दवा या इलाज की सलाह नहीं।",
    },
    privacy: {
      kicker: "निजता और भरोसा",
      title: "आपका दस्तावेज़, आपके पास",
      body:
        "KaagazSaathi आपकी फ़ोटो को सेव नहीं करता। दस्तावेज़ सिर्फ़ जवाब बनाने के लिए मेमोरी में इस्तेमाल होता है और फिर छोड़ दिया जाता है।",
      points: [
        {
          title: "सेव नहीं होता",
          body: "फ़ोटो या उसका नतीजा किसी डेटाबेस, सर्वर फ़ाइल या बैकअप में नहीं रखा जाता।",
        },
        {
          title: "कोई खाता नहीं",
          body: "लॉगिन, ईमेल या फ़ोन नंबर की ज़रूरत नहीं। जो पूछना है, बिना नाम के पूछिए।",
        },
        {
          title: "पहले से सावधानी",
          body: "भेजने से पहले आधार नंबर, फ़ोन नंबर और बैंक खाता संख्या ढक दें।",
        },
      ],
    },
    faq: {
      kicker: "सवाल-जवाब",
      title: "जो अक्सर पूछा जाता है",
      items: [
        {
          q: "क्या मेरी फ़ोटो सेव होती है?",
          a: "नहीं। फ़ोटो सिर्फ़ जवाब बनाने के लिए मेमोरी में इस्तेमाल होती है और उसके बाद छोड़ दी जाती है। हम दस्तावेज़ या उसका नतीजा सेव नहीं करते और उसकी सामग्री लॉग नहीं करते।",
        },
        {
          q: "क्या यह कानूनी या मेडिकल सलाह है?",
          a: "नहीं। यह दस्तावेज़ को समझाने वाला टूल है, सलाह देने वाला नहीं। कोई भी कदम उठाने से पहले दफ़्तर, हेल्पलाइन, वकील या डॉक्टर से पुष्टि करें।",
        },
        {
          q: "क्या मैं दवा की पट्टी या पर्चे की फ़ोटो भेज सकता हूँ?",
          a: "हाँ। हम दवा का नाम, ताकत, मात्रा, बैच, एक्सपायरी और छपे निर्देश जैसी जानकारी समझाते हैं। हम निदान नहीं बताते, नतीजों का मतलब नहीं निकालते और दवा या इलाज की सलाह नहीं देते — उसके लिए डॉक्टर या फ़ार्मासिस्ट से पूछें।",
        },
        {
          q: "कौन से दस्तावेज़ समर्थित हैं?",
          a: "सरकारी नोटिस, योजना और आवेदन फ़ॉर्म, बिजली/पानी/फ़ोन बिल, और मेडिकल दस्तावेज़ जैसे दवा की पट्टी, पर्चा, लैब रिपोर्ट और मेडिकल बिल। कानूनी दस्तावेज़ों को हम व्याख्या नहीं करते।",
        },
        {
          q: "जवाब गलत या अधूरा लगे तो?",
          a: "जो बात फ़ोटो में साफ़ नहीं दिखती, उसे “क्या पक्का नहीं है” में बताया जाता है। फिर भी किसी राशि, तारीख़ या नंबर पर भरोसा करने से पहले दस्तावेज़ पर छपे दफ़्तर या हेल्पलाइन पर जाँच करें।",
        },
        {
          q: "भाषा कैसे बदलूँ?",
          a: "ऊपर दाईं ओर भाषा बटन से हिंदी और English के बीच कभी भी बदलिए। अगर कोई दस्तावेज़ खुला है, तो वही नतीजा नई भाषा में दोबारा बन जाता है।",
        },
      ],
    },
    finalCta: {
      title: "अगला कागज़, अब आसान भाषा में।",
      body: "एक फ़ोटो भेजिए और देखिए कि पूरी बात कितनी आसानी से समझ आ सकती है।",
      primary: "दस्तावेज़ आज़माइए",
      secondary: "सवाल-जवाब देखिए",
    },
    contact: {
      kicker: "सुझाव या सहायता",
      title: "कोई दस्तावेज़ समझ न आए?",
      body: "ऐसे दस्तावेज़ के बारे में बताइए जिसे आप समझाना चाहते हैं, ताकि हम अनुभव और बेहतर बना सकें।",
      button: "फ़ीडबैक भेजिए",
    },
    tryPage: {
      kicker: "Try KaagazSaathi",
      title: "अपना दस्तावेज़ समझिए",
      subtitle:
        "फ़ोटो भेजिए और कुछ ही सेकंड में आसान भाषा में जवाब पाइए। फ़ोटो सेव नहीं होती।",
      back: "होम पर वापस",
      privacyStrong: "अपलोड करने से पहले:",
      privacyBody:
        "आधार नंबर, फ़ोन नंबर और बैंक खाता संख्या ढक दें। हम आपका दस्तावेज़ सेव नहीं करते।",
    },
    footer: {
      tagline:
        "सरकारी कागज़ात, योजना फ़ॉर्म, बिल और मेडिकल दस्तावेज़ — आसान हिंदी और English में समझिए।",
      columns: [
        {
          title: "उत्पाद",
          links: ["होम", "सुविधाएँ", "यह कैसे काम करता है", "दस्तावेज़ आज़माइए"],
        },
        {
          title: "दस्तावेज़",
          links: ["सरकारी नोटिस", "योजना फ़ॉर्म", "बिजली और पानी बिल", "दवा की पट्टी और पर्चा"],
        },
        {
          title: "भरोसा",
          links: ["निजता", "सवाल-जवाब", "क्या पक्का नहीं है", "जाँच कहाँ करें"],
        },
      ],
      legalNote:
        "KaagazSaathi एक समझाने वाला टूल है, कानूनी या मेडिकल सलाह नहीं। कोई भी कदम उठाने से पहले संबंधित दफ़्तर, हेल्पलाइन, वकील या डॉक्टर से पुष्टि करें।",
      copyright: "© KaagazSaathi 2026",
    },
    disclaimer:
      "यह जानकारी समझाने के लिए है, सलाह नहीं। कोई भी कदम उठाने से पहले दफ़्तर या हेल्पलाइन पर पुष्टि करें।",
  },
  en: {
    title: "KaagazSaathi — Your documents, in plain language",
    brand: "KaagazSaathi",
    nav: {
      home: "Home",
      features: "Features",
      how: "How it works",
      docs: "Documents",
      privacy: "Privacy",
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
          nativelabel: "हिंदी में समझिए",
          body: "हर दस्तावेज़ की बात आसान हिंदी में पढ़िए और सुनिए।",
        },
        en: {
          label: "English",
          nativelabel: "Understand in English",
          body: "Read every document's key points in simple, everyday English.",
        },
      },
      note: "You can switch language later at any time.",
    },
    hero: {
      badge: "New · Medicine strips and prescriptions in plain language",
      headline: "Leave the paperwork jargon behind.",
      emphasis: "Get the point, simply.",
      intro:
        "Send one photo of a government notice, scheme form, utility bill, or medicine strip. KaagazSaathi tells you what the document is, what it says, what you may need to do, and where to verify it.",
      primaryCta: "Try a document",
      secondaryCta: "See how it works",
      trust: ["No account", "Documents are not stored", "Hindi & English"],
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
        "The bill shows ₹1,240 due.",
        "The due date is 20 December 2026.",
      ],
      facts: [
        { label: "Amount", value: "₹1,240" },
        { label: "Due date", value: "20 December 2026" },
      ],
      step: "You may need to pay by 20 December 2026.",
      followUpLabel: "Ask about this document",
      followUpQuestion: "What is the due date?",
    },
    modes: {
      kicker: "One app, three ways to help",
      title: "Send a photo. We'll make sense of the rest.",
      subtitle:
        "Every answer comes only from what is visible in the document. No guesses, no invented dates, amounts, or helplines.",
      items: [
        {
          tab: "Understand",
          title: "The whole point of the document, in plain words",
          body: "Turn dense official language into short, everyday sentences. We explain only what is shown.",
          bullets: [
            "What this document is and what it is about",
            "Amounts, dates, and reference numbers copied exactly as printed",
            "What you may need to do and where to verify",
          ],
        },
        {
          tab: "Ask",
          title: "Ask directly about anything that is not clear",
          body: "Keep asking questions about the same document. Answers stay short and plain, and anything not visible is called out clearly.",
          bullets: [
            "Questions like “What is the last date?”",
            "“Which field on this form do I need to fill?”",
            "Anything unclear in the photo goes under “What I am not sure about”",
          ],
        },
        {
          tab: "Verify",
          title: "Move ahead with confidence, not guesswork",
          body: "Every result points you to where you can confirm it. An office or helpline is shown only when it is printed on the document itself.",
          bullets: [
            "Office, helpline, or portal printed on the document",
            "Blurry or cut-off parts listed separately",
            "This is an explanation, not advice",
          ],
        },
      ],
    },
    features: {
      kicker: "Features",
      title: "Only what matters, made clear",
      subtitle:
        "No heavy jargon and no confusion — everything you need to understand a document in one place.",
      items: [
        {
          icon: "01",
          title: "Plain-language explanation",
          body: "The main points of every document in short sentences, so the meaning lands on the first read.",
        },
        {
          icon: "02",
          title: "Clear next steps",
          body: "What you may need to do is drawn only from what the document itself says.",
        },
        {
          icon: "03",
          title: "Uncertainty, stated plainly",
          body: "Blurry, cut-off, or incomplete details are listed under “What I am not sure about” — never guessed.",
        },
        {
          icon: "04",
          title: "Medicine strips & prescriptions",
          body: "Understand printed details — name, strength, quantity, dates, and instructions. Never a diagnosis or medicine advice.",
        },
        {
          icon: "05",
          title: "Language in one click",
          body: "Switch between Hindi and English anytime. Get the same result in the other language without re-uploading.",
        },
        {
          icon: "06",
          title: "Follow-up questions",
          body: "After the result, ask more about the same document — answers come only from the photo and context.",
        },
      ],
    },
    steps: {
      kicker: "How it works",
      title: "Three simple steps",
      subtitle: "No forms, no account, no stored files.",
      items: [
        {
          title: "Send a photo",
          body: "Take a straight, well-lit photo or choose one from your gallery. JPEG, PNG, or WebP — up to 5 MB.",
        },
        {
          title: "We read and explain",
          body: "In a few seconds you get what it is, what it says, key facts, and possible next steps.",
        },
        {
          title: "Verify and act",
          body: "Confirm at the office or helpline printed on the document. Ask more questions about the same document if needed.",
        },
      ],
    },
    docs: {
      kicker: "What it handles",
      title: "The papers that matter in daily life",
      subtitle:
        "Built for common official and everyday documents — every answer grounded in what is visible in the photo.",
      items: [
        {
          icon: "📄",
          title: "Government notices",
          body: "Letters, announcements, and official orders from departments — in plain language.",
        },
        {
          icon: "📝",
          title: "Scheme & application forms",
          body: "What a form says, what details it asks for, and what may come next.",
        },
        {
          icon: "💡",
          title: "Electricity, water & phone bills",
          body: "Amounts, due dates, consumer numbers, and payment details.",
        },
        {
          icon: "💊",
          title: "Medicine strips & prescriptions",
          body: "Medicine name, strength, quantity, batch, expiry, and printed instructions — with no diagnosis or advice.",
        },
        {
          icon: "🧪",
          title: "Lab reports & medical bills",
          body: "Understand the printed details; ask a doctor what the results mean for you.",
        },
        {
          icon: "⚖️",
          title: "Not for legal documents",
          body: "We do not interpret court orders, contracts, or legal notices — talk to a lawyer or legal aid.",
        },
      ],
      note:
        "For medical documents we explain only what is printed — no diagnosis, medicine, or treatment advice.",
    },
    privacy: {
      kicker: "Privacy & trust",
      title: "Your document stays with you",
      body:
        "KaagazSaathi does not store your photo. The document is used in memory only to generate the explanation and is then discarded.",
      points: [
        {
          title: "Not stored",
          body: "The photo and its result are not kept in any database, server file, or backup.",
        },
        {
          title: "No account",
          body: "No login, email, or phone number needed. Ask what you need to, without sharing who you are.",
        },
        {
          title: "Cover sensitive details first",
          body: "Before uploading, cover Aadhaar numbers, phone numbers, and bank account numbers.",
        },
      ],
    },
    faq: {
      kicker: "FAQ",
      title: "Questions people often ask",
      items: [
        {
          q: "Is my photo stored?",
          a: "No. The photo is used in memory only to generate the explanation and is then discarded. We do not store the document or its result, and we do not log its contents.",
        },
        {
          q: "Is this legal or medical advice?",
          a: "No. This is a tool that explains documents; it does not give advice. Confirm at the office, helpline, with a lawyer, or with a doctor before acting on anything.",
        },
        {
          q: "Can I send a photo of a medicine strip or prescription?",
          a: "Yes. We explain printed details such as the medicine name, strength, quantity, batch, expiry, and printed instructions. We do not diagnose, interpret results, or recommend medicine or treatment — ask a doctor or pharmacist for that.",
        },
        {
          q: "Which documents are supported?",
          a: "Government notices, scheme and application forms, electricity/water/phone bills, and medical documents such as medicine strips, prescriptions, lab reports, and medical bills. We do not interpret legal documents.",
        },
        {
          q: "What if an answer looks wrong or incomplete?",
          a: "Anything that is not clear in the photo is listed under “What I am not sure about”. Even so, verify any amount, date, or number at the office or helpline printed on the document before relying on it.",
        },
        {
          q: "How do I change the language?",
          a: "Use the language button at the top right to switch between Hindi and English at any time. If a document is already open, the same result is generated again in the new language.",
        },
      ],
    },
    finalCta: {
      title: "Your next document, now in plain language.",
      body: "Send one photo and see how easy the whole thing can be to understand.",
      primary: "Try a document",
      secondary: "Read the FAQ",
    },
    contact: {
      kicker: "Feedback & support",
      title: "Have a document that is hard to understand?",
      body: "Tell us about the kind of document you want explained so we can keep making the experience better.",
      button: "Send feedback",
    },
    tryPage: {
      kicker: "Try KaagazSaathi",
      title: "Understand your document",
      subtitle:
        "Send a photo and get a plain-language explanation in seconds. Your photo is not stored.",
      back: "Back to home",
      privacyStrong: "Before uploading:",
      privacyBody:
        "Cover Aadhaar numbers, phone numbers, and bank account numbers. We do not store your document.",
    },
    footer: {
      tagline:
        "Government papers, scheme forms, bills, and medical documents — explained in plain Hindi and English.",
      columns: [
        {
          title: "Product",
          links: ["Home", "Features", "How it works", "Try a document"],
        },
        {
          title: "Documents",
          links: ["Government notices", "Scheme forms", "Utility bills", "Medicine strips & prescriptions"],
        },
        {
          title: "Trust",
          links: ["Privacy", "FAQ", "What is not clear", "Where to verify"],
        },
      ],
      legalNote:
        "KaagazSaathi is an explanation tool, not legal or medical advice. Confirm at the relevant office, helpline, with a lawyer, or with a doctor before acting.",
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
      medical: "मेडिकल दस्तावेज़",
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
      "Cover Aadhaar numbers, phone numbers and bank account numbers. We do not store your document.",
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
      medical: "Medical document",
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

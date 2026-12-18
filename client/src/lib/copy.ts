import type { Language } from "@shared/schema";

export interface LandingCopy {
  title: string;
  brand: string;
  nav: {
    home: string;
    docs: string;
    features: string;
    how: string;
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
  faq: {
    kicker: string;
    title: string;
    items: { q: string; a: string }[];
  };
  tryPage: {
    kicker: string;
    title: string;
    subtitle: string;
    back: string;
    privacyStrong: string;
    privacyBody: string;
    trust: string[];
  };
  disclaimer: string;
}

export const LANDING_COPY: Record<Language, LandingCopy> = {
  hi: {
    title: "KaagazSaathi — सरकारी कागज़ात, योजना फ़ॉर्म और बिल आसान भाषा में",
    brand: "KaagazSaathi",
    nav: {
      home: "होम",
      docs: "दस्तावेज़",
      features: "सुविधाएँ",
      how: "कैसे काम करता है",
      faq: "सवाल-जवाब",
      try: "दस्तावेज़ समझें",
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
          body: "सरकारी नोटिस, योजना फ़ॉर्म, बिल और दवा के पर्चे आसान हिंदी में पढ़िए।",
        },
        en: {
          label: "English",
          nativelabel: "Understand in simple English",
          body: "Read what official notices, scheme forms, bills, and medicine strips say in plain English.",
        },
      },
      note: "आप ऊपर दिए बटन से कभी भी भाषा बदल सकते हैं।",
    },
    faq: {
      kicker: "सवाल-जवाब",
      title: "अक्सर पूछे जाने वाले सवाल",
      items: [
        {
          q: "क्या मेरी फ़ोटो या दस्तावेज़ सेव होता है?",
          a: "नहीं। फ़ोटो सिर्फ़ व्याख्या बनाने के लिए सुरक्षित रूप से पढ़ी जाती है और तुरंत छोड़ दी जाती है। न इमेज सेव होती है और न दस्तावेज़ की सामग्री लॉग होती है।",
        },
        {
          q: "यह सामान्य अनुवाद (Translate) ऐप से अलग कैसे है?",
          a: "अनुवाद टूल केवल शब्दों को दूसरी भाषा में बदलते हैं, जिससे सरकारी भाषा का मतलब और अगला कदम फिर भी अस्पष्ट रहता है। KaagazSaathi सीधे बताता है कि दस्तावेज़ क्या है, मुख्य तारीख़ व राशि क्या है, और आपको क्या करना पड़ सकता है।",
        },
        {
          q: "कौन से दस्तावेज़ दायरे में हैं और कौन से नहीं?",
          a: "दायरे में: बिजली/पानी/फ़ोन बिल, सरकारी नोटिस, योजना व आवेदन फ़ॉर्म, और दवा की पट्टी, डॉक्टर का पर्चा या लैब रिपोर्ट (केवल छपा विवरण)। दायरे से बाहर: कोर्ट ऑर्डर, कानूनी विवाद, तथा मेडिकल निदान या इलाज की सलाह।",
        },
        {
          q: "इसकी मुख्य सीमाएँ क्या हैं?",
          a: "इसके लिए स्मार्टफोन और हिंदी या English पढ़ने की समझ ज़रूरी है — अन्य क्षेत्रीय भाषाएँ अभी समर्थित नहीं हैं। बहुत धुंधली फ़ोटो, अस्पष्ट हस्तलेखन या असामान्य लेआउट में यह ग़लती कर सकता है।",
        },
        {
          q: "अगर कागज़ का कोई हिस्सा धुंधला या कटा हो तो क्या होगा?",
          a: "KaagazSaathi कोई राशि, तारीख़ या हेल्पलाइन अपनी तरफ़ से नहीं जोड़ता। जो हिस्सा साफ़ नहीं दिखता, उसे अलग से “क्या पक्का नहीं है” में दिखा दिया जाता है।",
        },
        {
          q: "क्या यह धीमे मोबाइल इंटरनेट पर काम करता है?",
          a: "हाँ। अपलोड से पहले ही आपके ब्राउज़र में फ़ोटो का आकार छोटा किया जाता है, ताकि कम डेटा और सामान्य मोबाइल नेटवर्क पर भी नतीजा जल्दी मिले।",
        },
      ],
    },
    tryPage: {
      kicker: "दस्तावेज़ रीडर",
      title: "अपना दस्तावेज़ समझें",
      subtitle:
        "सरकारी नोटिस, योजना फ़ॉर्म, बिल या दवा पट्टी की फ़ोटो दें और कुछ सेकंड में सरल भाषा में पूरा सार पढ़ें।",
      back: "होम पर वापस",
      privacyStrong: "फ़ोटो लेने से पहले:",
      privacyBody: "आधार, फ़ोन और बैंक खाता संख्या ढक लें।",
      trust: [
        "साफ़ रोशनी में सीधी फ़ोटो लें (JPEG, PNG या WebP · अधिकतम 5 MB)",
        "आधार, फ़ोन व खाता नंबर ढक कर अपलोड करें",
        "बिना लॉगिन · फ़ोटो कभी सेव नहीं होती",
      ],
    },
    disclaimer:
      "यह जानकारी समझाने के लिए है, सलाह नहीं। कोई भी कदम उठाने से पहले दफ़्तर या हेल्पलाइन पर पुष्टि करें।",
  },
  en: {
    title: "KaagazSaathi — Government notices, scheme forms, and bills in plain language",
    brand: "KaagazSaathi",
    nav: {
      home: "Home",
      docs: "Documents",
      features: "Features",
      how: "How It Works",
      faq: "FAQ",
      try: "Explain a document",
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
          body: "सरकारी नोटिस, योजना फ़ॉर्म, बिल और दवा के पर्चे आसान हिंदी में पढ़िए।",
        },
        en: {
          label: "English",
          nativelabel: "Understand in simple English",
          body: "Read what official notices, scheme forms, bills, and medicine strips say in plain English.",
        },
      },
      note: "You can switch language later at any time.",
    },
    faq: {
      kicker: "FAQ & honest limits",
      title: "Frequently asked questions",
      items: [
        {
          q: "Is my photo stored or logged?",
          a: "No. Your photo is sent securely only to generate the explanation and is immediately discarded. Neither the image nor its contents are stored or logged by KaagazSaathi.",
        },
        {
          q: "How is this different from a translation app?",
          a: "Translation tools give literal words, leaving official jargon and next steps confusing. KaagazSaathi explains what the document means, extracts exact key facts, and outlines what you may need to do next.",
        },
        {
          q: "Which documents are supported vs. refused?",
          a: "In scope: electricity, water, and phone bills; government notices and scheme/application forms; and medicine strips, prescriptions, or lab reports (printed text only). Out of scope: court orders, legal disputes, and any medical diagnosis or treatment advice.",
        },
        {
          q: "What are the main limitations?",
          a: "It requires a smartphone and reading ability in Hindi or English — other regional languages are not yet supported. Heavy blur, poor handwriting, or unusual layouts can also cause errors.",
        },
        {
          q: "What if something on the document is blurry or missing?",
          a: "KaagazSaathi never invents dates, amounts, or helplines. Unreadable or cut-off parts are listed openly under “What I am not sure about”.",
        },
        {
          q: "Does it work on slow mobile connections?",
          a: "Yes. Images are resized on your device before upload so requests stay lightweight even on a weak mobile connection.",
        },
      ],
    },
    tryPage: {
      kicker: "Document Reader",
      title: "Understand your document",
      subtitle:
        "Share a clear photo of a government notice, scheme form, bill, or medicine strip to get a structured explanation in seconds.",
      back: "Back to home",
      privacyStrong: "Mask private digits:",
      privacyBody: "Cover Aadhaar, phone, or bank account numbers before taking the photo.",
      trust: [
        "Flat, well-lit photo (JPEG, PNG or WebP · max 5 MB)",
        "Cover Aadhaar, phone & bank account numbers",
        "No login · Never stored after reading",
      ],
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
  refusalLabel: {
    medical: string;
    legal: string;
    unsupported: string;
  };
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
  hi: LANDING_COPY.hi.disclaimer,
  en: LANDING_COPY.en.disclaimer,
};

export const FLOW_COPY: Record<Language, FlowCopy> = {
  hi: {
    uploadTitle: "फ़ोटो चुनें या यहाँ छोड़ें",
    uploadHint: "JPEG, PNG या WebP — अधिकतम 5 MB",
    takePhoto: "कैमरे से फ़ोटो लें",
    chooseGallery: "गैलरी / फ़ाइल से चुनें",
    privacyStrong: "ध्यान दें:",
    privacyBody: "आधार, फ़ोन और बैंक खाता संख्या ढक लें।",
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
    uploadTitle: "Drop your document photo here",
    uploadHint: "JPEG, PNG or WebP — up to 5 MB",
    takePhoto: "Take photo",
    chooseGallery: "Choose file",
    privacyStrong: "Before uploading:",
    privacyBody: "Cover Aadhaar, phone, or account numbers before taking a photo.",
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

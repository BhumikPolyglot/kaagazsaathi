import type { Language } from "@shared/schema";

export interface LandingCopy {
  title: string;
  brand: string;
  eyebrow: string;
  heroLead: string;
  heroEmphasis: string;
  intro: string;
  cta: string;
  hint: string;
  privacyStrong: string;
  privacyBody: string;
  features: { title: string; body: string }[];
  disclaimer: string;
  footerTagline: string;
  toggleLabel: string;
  toggleAria: string;
}

export const LANDING_COPY: Record<Language, LandingCopy> = {
  hi: {
    title: "KaagazSaathi — आपके कागज़ात, आसान भाषा में",
    brand: "KaagazSaathi",
    eyebrow: "आपके कागज़ात, आसान भाषा में",
    heroLead: "सरकारी नोटिस, फ़ॉर्म और बिल —",
    heroEmphasis: "पूरी बात सीधे शब्दों में।",
    intro:
      "एक फ़ोटो अपलोड कीजिए। KaagazSaathi आपको बताएगा कि दस्तावेज़ क्या है, उसमें क्या लिखा है, आपको क्या करना पड़ सकता है, और कहाँ जाकर जाँच करनी चाहिए — हिंदी या अंग्रेज़ी में।",
    cta: "फ़ोटो अपलोड कीजिए — जल्द आ रहा है",
    hint: "अभी केवल पहला पन्ना तैयार है।",
    privacyStrong: "आपकी निजता पहले:",
    privacyBody:
      "अपलोड करने से पहले आधार नंबर, फ़ोन नंबर और बैंक खाता संख्या ढक दें। हम आपका दस्तावेज़ सेव नहीं करते।",
    features: [
      { title: "क्या लिखा है", body: "दस्तावेज़ की मुख्य बातें छोटे, आसान वाक्यों में।" },
      {
        title: "क्या करें",
        body: "अगले कदम और जाँचने की जगह — केवल दस्तावेज़ में लिखी जानकारी।",
      },
      {
        title: "क्या पक्का नहीं",
        body: "धुंधली या अधूरी बातें साफ़-साफ़ बताई जाती हैं, अंदाज़ा नहीं लगाया जाता।",
      },
    ],
    disclaimer:
      "यह जानकारी समझाने के लिए है, सलाह नहीं। कोई भी कदम उठाने से पहले दफ़्तर या हेल्पलाइन पर पुष्टि करें।",
    footerTagline: "दस्तावेज़ सेव नहीं होते · कोई खाता नहीं",
    toggleLabel: "English",
    toggleAria: "Switch to English",
  },
  en: {
    title: "KaagazSaathi — Your documents, in plain language",
    brand: "KaagazSaathi",
    eyebrow: "Your documents, in plain language",
    heroLead: "Government notices, forms and bills —",
    heroEmphasis: "the whole point, in simple words.",
    intro:
      "Upload one photo. KaagazSaathi tells you what the document is, what it says, what you may need to do, and where to verify — in Hindi or English.",
    cta: "Upload a photo — coming soon",
    hint: "Only the first page is ready right now.",
    privacyStrong: "Your privacy first:",
    privacyBody:
      "Cover Aadhaar numbers, phone numbers and bank account numbers before uploading. We do not store your document.",
    features: [
      { title: "What it says", body: "The main points of the document in short, simple sentences." },
      {
        title: "What you may need to do",
        body: "Next steps and where to verify — using only what is written on the document.",
      },
      {
        title: "What is not clear",
        body: "Blurry or cut-off parts are stated plainly, never guessed.",
      },
    ],
    disclaimer:
      "This is an explanation, not advice. Confirm at the office or helpline before acting.",
    footerTagline: "Documents are not stored · No accounts",
    toggleLabel: "हिंदी",
    toggleAria: "हिंदी में बदलें",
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

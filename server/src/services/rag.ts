import type { Language } from "@shared/schema";

export interface RagDocumentChunk {
  id: string;
  category: string;
  keywords: readonly string[];
  guidance: string;
}

/**
 * Curated, stateless domain knowledge base for Indian official documents and
 * responsible-AI boundaries. Contains NO phone numbers, URLs, or personal data
 * so the model never invents unprinted contacts or deadlines.
 */
export const DOCUMENT_KNOWLEDGE_BASE: readonly RagDocumentChunk[] = [
  {
    id: "utility-bills",
    category: "Utility Bills (Electricity, Water, Phone)",
    keywords: [
      "bill",
      "electricity",
      "water",
      "phone",
      "mobile",
      "due",
      "amount",
      "pay",
      "payment",
      "consumer",
      "meter",
      "unit",
      "tarikh",
      "bijli",
      "paani",
      "bill",
      "रकम",
      "राशि",
      "बिजली",
      "पानी",
      "बिल",
      "भुगतान",
      "देय",
      "तिथि",
    ],
    guidance:
      "Utility bills typically show consumer/account number, billing period, total payable amount, due date, late fee note, and a printed department office or helpline. Copy the exact printed currency, digits, and date format; frame payment as 'you may need to pay by <date>' and show a helpline only if printed.",
  },
  {
    id: "government-notices",
    category: "Government Notices & Official Orders",
    keywords: [
      "notice",
      "government",
      "order",
      "letter",
      "department",
      "deadline",
      "summons",
      "verification",
      "office",
      "सरकारी",
      "नोटिस",
      "आदेश",
      "पत्र",
      "विभाग",
      "तारीख",
      "दफ़्तर",
      "कार्यालय",
    ],
    guidance:
      "Government notices often list a issuing department, reference/memo number, recipient action, and response deadline. Summarize who sent it, what action or verification is requested, and copy reference numbers and office names verbatim without guessing missing dates.",
  },
  {
    id: "scheme-forms",
    category: "Scheme & Application Forms",
    keywords: [
      "scheme",
      "form",
      "application",
      "apply",
      "yojana",
      "subsidy",
      "pension",
      "ration",
      "aadhaar",
      "document",
      "attach",
      "योजना",
      "फ़ॉर्म",
      "आवेदन",
      "पेंशन",
      "राशन",
      "दस्तावेज़",
    ],
    guidance:
      "Scheme and application forms ask for applicant details, required enclosures, and submission office/portal. Explain what the form is for, which sections or attachments are requested, and never promise eligibility or benefits not stated on the page.",
  },
  {
    id: "medical-printed-only",
    category: "Medical Strips, Prescriptions & Reports",
    keywords: [
      "medicine",
      "tablet",
      "strip",
      "capsule",
      "dose",
      "dosage",
      "prescription",
      "doctor",
      "lab",
      "report",
      "expiry",
      "batch",
      "दवा",
      "पट्टी",
      "पर्चा",
      "गोली",
      "खुराक",
      "रिपोर्ट",
      "डॉक्टर",
    ],
    guidance:
      "For medical documents, read only printed text (name, strength, quantity, batch, expiry, printed usage line, or printed test label). Strictly refuse diagnosis, condition guessing, or recommending/changing medicine or dose.",
  },
  {
    id: "legal-refusal-boundary",
    category: "Legal Boundaries",
    keywords: [
      "court",
      "legal",
      "contract",
      "agreement",
      "fir",
      "affidavit",
      "lawyer",
      "lawsuit",
      "case",
      "कोर्ट",
      "कानूनी",
      "अनुबंध",
      "वकील",
      "मुकदमा",
    ],
    guidance:
      "Explain application forms, KYC/bank/declaration forms, and routine government or tax notices normally (what the form is about and what fields/terms are printed) without giving legal advice. Reserve refusalCategory 'legal' only for court orders/judgments, lawsuits, FIRs, lawyer legal notices, or disputed legal contracts requiring legal interpretation.",
  },
  {
    id: "uncertainty-and-blur",
    category: "Unclear, Blurry or Handwritten Regions",
    keywords: [
      "blur",
      "blurry",
      "unclear",
      "handwriting",
      "cropped",
      "missing",
      "readable",
      "धुंधला",
      "अस्पष्ट",
      "कटा",
      "लिखावट",
    ],
    guidance:
      "Whenever text is blurry, cut off, dark, or handwritten beyond confident reading, never guess or interpolate digits or names — record every unreadable region plainly in notSureAbout.",
  },
];

function tokenize(text: string): string[] {
  return text
    .toLowerCase()
    .split(/[\s,.;:!?()[\]{}"'\/\\|<>-]+/)
    .map((t) => t.trim())
    .filter((t) => t.length >= 2);
}

export interface RetrieveRagOptions {
  query: string;
  language: Language;
  limit?: number;
}

/**
 * Retrieves the most relevant domain-grounding guidance chunks for a document
 * explanation or follow-up question. Runs purely in memory with zero I/O or
 * storage of user data.
 */
export function retrieveRagContext(options: RetrieveRagOptions): RagDocumentChunk[] {
  const limit = Math.max(1, Math.min(options.limit ?? 3, DOCUMENT_KNOWLEDGE_BASE.length));
  const tokens = new Set(tokenize(options.query));

  if (tokens.size === 0) {
    // Broad baseline guidance for initial image-only explain calls.
    return DOCUMENT_KNOWLEDGE_BASE.slice(0, limit);
  }

  const scored = DOCUMENT_KNOWLEDGE_BASE.map((chunk, index) => {
    let score = 0;
    for (const kw of chunk.keywords) {
      const lowerKw = kw.toLowerCase();
      if (tokens.has(lowerKw)) {
        score += 3;
      } else {
        for (const token of tokens) {
          if (token.includes(lowerKw) || lowerKw.includes(token)) {
            score += 1;
          }
        }
      }
    }
    return { chunk, score, index };
  });

  scored.sort((a, b) => b.score - a.score || a.index - b.index);
  const matched = scored.filter((item) => item.score > 0).map((item) => item.chunk);

  if (matched.length === 0) {
    return DOCUMENT_KNOWLEDGE_BASE.slice(0, limit);
  }
  return matched.slice(0, limit);
}

export function formatRagBlock(chunks: readonly RagDocumentChunk[]): string {
  const lines = chunks.map((c) => `- [${c.category}] ${c.guidance}`);
  return `RETRIEVED REFERENCE GUIDANCE (domain reading patterns only — never copy facts from here; all facts, numbers, dates and contacts must come strictly from the attached document image):\n${lines.join("\n")}`;
}

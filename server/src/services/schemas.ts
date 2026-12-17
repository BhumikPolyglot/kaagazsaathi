/** JSON schema for the raw explain model output (see ModelOutputSchema in shared). */
export const RESPONSE_JSON_SCHEMA = {
  type: "object",
  additionalProperties: false,
  required: [
    "outcome",
    "whatThisIs",
    "whatItSays",
    "keyFacts",
    "whatYouMayNeedToDo",
    "whereToVerify",
    "notSureAbout",
    "refusalCategory",
    "refusalMessage",
  ],
  properties: {
    outcome: { type: "string", enum: ["explained", "refused"] },
    whatThisIs: { type: "string" },
    whatItSays: { type: "array", items: { type: "string" } },
    keyFacts: {
      type: "array",
      items: {
        type: "object",
        additionalProperties: false,
        required: ["label", "value"],
        properties: {
          label: { type: "string" },
          value: { type: "string" },
        },
      },
    },
    whatYouMayNeedToDo: { type: "array", items: { type: "string" } },
    whereToVerify: {
      type: "array",
      items: {
        type: "object",
        additionalProperties: false,
        required: ["name", "contact"],
        properties: {
          name: { type: "string" },
          contact: { type: "string" },
        },
      },
    },
    notSureAbout: { type: "array", items: { type: "string" } },
    refusalCategory: {
      type: "string",
      enum: ["", "medical", "legal", "unsupported"],
    },
    refusalMessage: { type: "string" },
  },
} as const;

/** JSON schema for follow-up answers (see ModelFollowUpOutputSchema in shared). */
export const FOLLOW_UP_RESPONSE_JSON_SCHEMA = {
  type: "object",
  additionalProperties: false,
  required: [
    "outcome",
    "answer",
    "notSureAbout",
    "refusalCategory",
    "refusalMessage",
  ],
  properties: {
    outcome: { type: "string", enum: ["answered", "refused"] },
    answer: { type: "string" },
    notSureAbout: { type: "array", items: { type: "string" } },
    refusalCategory: {
      type: "string",
      enum: ["", "medical", "legal", "unsupported"],
    },
    refusalMessage: { type: "string" },
  },
} as const;

# KaagazSaathi — Architecture

> Product name: **KaagazSaathi**. This document is internal engineering documentation.
> It is not shipped to or rendered by the production site. `Samjhao_PRD.md` is also an
> internal document and must never be imported into UI code or bundled into `client/`.

## 1. Shape of the system

Mobile-first single-page web app plus one small server endpoint:

```text
Browser (React SPA)
  └─ POST /api/explain  (image + language)
        │
        ▼
Express server (Node, TypeScript)
  ├─ validate request (size, mime, language)
  ├─ resize/verify limits, keep image in memory only
  ├─ call Gemini vision model with strict system prompt + JSON schema
  ├─ validate model output with Zod (shared schema)
  ├─ inject fixed disclaimer (never trusted from the model)
  └─ return JSON → discarded from memory
```

Guiding constraints:

- **The API key lives only on the server.** Never in `VITE_*` env vars, never in client code.
- **No storage.** No database, no filesystem writes, no request-body logging, no analytics of document content.
- **No advice.** The model explains what is visible and marks uncertainty; the server enforces shape and fixed text.
- **Provider boundary.** All Gemini-specific code sits behind one service module and one interface, so the provider can be swapped or mocked in tests.

## 2. Repository layout

```text
kaagazsaathi/
├─ package.json                 # single root package; scripts run client + server
├─ tsconfig.base.json
├─ .env.example                 # documents required env vars; real .env is gitignored
├─ docs/
│  ├─ ARCHITECTURE.md           # this file (internal)
│  ├─ PRD.md                    # migrated from Samjhao_PRD.md (internal)
│  └─ TEST_PLAN.md              # later: 15–20 document test log (internal)
├─ shared/                      # types + schemas imported by both client and server
│  ├─ explanation.ts            # Explanation, KeyFact, VerifyContact, Refusal, ApiResponse
│  └─ schema.ts                 # Zod schemas + TypeScript types derived from them
├─ server/
│  ├─ src/
│  │  ├─ index.ts               # Express bootstrap; serves client/dist in production
│  │  ├─ app.ts                 # express app factory (testable without listening)
│  │  ├─ config.ts              # env parsing/validation at startup
│  │  ├─ logger.ts              # content-free logging (method, status, duration only)
│  │  ├─ middleware/
│  │  │  ├─ rateLimit.ts        # in-memory limiter per IP
│  │  │  └─ upload.ts           # multer memoryStorage, mime + size guard
│  │  ├─ routes/
│  │  │  └─ explain.ts          # POST /api/explain (+ GET /api/health)
│  │  └─ services/
│  │     ├─ explainer.ts        # pipeline: prompt → model → parse → validate → shape
│  │     ├─ prompt.ts           # system prompt + output schema instructions
│  │     ├─ provider.ts         # VisionProvider interface + mock provider
│  │     └─ gemini.ts           # Gemini implementation (only file importing @google/genai)
│  └─ test/
│     ├─ explain.route.test.ts  # route + validation tests with mock provider
│     └─ explainer.test.ts      # malformed JSON / refusal / timeout handling
├─ client/
│  ├─ index.html
│  ├─ vite.config.ts            # dev proxy /api → server; @shared alias
│  ├─ src/
│  │  ├─ main.tsx
│  │  ├─ App.tsx                # screen state machine
│  │  ├─ components/
│  │  │  ├─ PrivacyNotice.tsx   # shown above every upload
│  │  │  ├─ DocumentCapture.tsx # camera/gallery input, client-side resize
│  │  │  ├─ LoadingState.tsx
│  │  │  ├─ ResultCard.tsx      # section 6 structure + fixed banner
│  │  │  ├─ RefusalCard.tsx
│  │  │  └─ ErrorFallback.tsx
│  │  ├─ lib/
│  │  │  ├─ api.ts              # POST /api/explain, typed with shared types
│  │  │  ├─ image.ts            # canvas resize (max ~1280px, JPEG ~0.82, strips EXIF)
│  │  │  ├─ speech.ts           # Web Speech API read-aloud (optional, deferred)
│  │  │  └─ copy.ts             # UI strings (hi/en), disclaimers, privacy text
│  │  ├─ demo/
│  │  │  ├─ samples.ts          # 3 sample images + saved results (offline mode)
│  │  │  └─ demoToggle.ts       # hidden activation; no demo/hackathon text in prod UI
│  │  └─ styles/
│  └─ test/                     # component tests for ResultCard / refusals (later)
└─ samples/                     # public test documents (no personal data) — internal
```

Single root `package.json` (no workspace tooling) keeps the build simple:

```json
{
  "scripts": {
    "dev": "concurrently \"npm:dev:server\" \"npm:dev:client\"",
    "dev:client": "vite --config client/vite.config.ts",
    "dev:server": "tsx watch server/src/index.ts",
    "build": "tsc -b && vite build --config client/vite.config.ts",
    "start": "node server/dist/index.js",
    "test": "vitest run"
  }
}
```

Import alias `@shared/*` → `shared/*`, configured in `tsconfig.base.json`, `vite.config.ts`, and the server tsconfig.

## 3. Dependency choices

| Concern | Choice |
|---|---|
| UI | React + Vite + TypeScript, plain CSS (mobile-first, no UI framework needed) |
| Server | Node + Express + TypeScript, `tsx` for dev |
| Upload | `multer` with `memoryStorage()` — nothing touches disk |
| Model SDK | `@google/genai`, model name from `GEMINI_MODEL` env (default `gemini-3.5-flash-lite`) |
| Schema validation | `zod` in `shared/` — one source of truth for request/result/refusal |
| Rate limiting | `express-rate-limit` (in-memory) |
| Tests | Vitest; provider mocked, no network in tests |
| Read-aloud | Browser Web Speech API (`speechSynthesis`), Hindi voice fallback to English, feature-detected |

All of these names are also what goes on the project's tooling list.

## 4. Shared contract (`shared/`)

```ts
type Language = "hi" | "en";

interface KeyFact { label: string; value: string }

interface VerifyContact {
  name: string;              // office/helpline/portal named ON the document
  contact?: string;          // number/URL copied from the document only
}

interface Explanation {
  outcome: "explained";
  language: Language;
  whatThisIs: string;        // 1 line
  whatItSays: string[];      // 3–5 short bullets
  keyFacts: KeyFact[];       // amounts, dates, deadlines copied exactly
  whatYouMayNeedToDo: string[];
  whereToVerify: VerifyContact[];
  notSureAbout: string[];    // blurry/cut-off/ambiguous parts
}

interface Refusal {
  outcome: "refused";
  language: Language;
  category: "medical" | "legal" | "unsupported";
  message: string;           // plain-language explanation of what to do instead
}

type ExplainResult = Explanation | Refusal;

type ApiResponse =
  | { status: "ok"; result: ExplainResult }
  | { status: "error"; code: "INVALID_INPUT" | "TOO_LARGE" | "RATE_LIMITED"
                         | "MODEL_UNAVAILABLE" | "BAD_MODEL_OUTPUT" | "SERVER_ERROR";
      message: string };
```

The fixed disclaimer — **"This is an explanation, not advice. Confirm at the office or helpline before acting."** — is a client constant (with Hindi equivalent), not a model output field. It is always rendered under every explained result and cannot be altered or omitted by the model.

### Follow-up contract

```ts
interface FollowUpTurn { question: string; answer: string } // history capped at 6 turns

interface FollowUpAnswer {
  outcome: "answered";
  language: Language;
  answer: string;            // 1–4 short plain sentences grounded in the document
  notSureAbout: string[];    // unclear or missing details
}

type FollowUpResult = FollowUpAnswer | Refusal; // same refusal categories
```

Follow-up requests are stateless: the client re-sends the in-memory image, the
current `Explanation` context, and bounded Q&A history. The server validates
all of them and re-checks the model output with Zod.

## 5. API

### `POST /api/explain`

- `Content-Type: multipart/form-data`
- Fields: `image` (JPEG/PNG/WebP, ≤ 5 MB, magic-byte checked), `language` (`hi` default | `en`)
- Returns `200` with `ApiResponse` (`status: "ok"`) for both explained and refused outcomes.
- Error mapping:
  - `400 INVALID_INPUT` — missing/unsupported image or bad language
  - `413 TOO_LARGE` — over size limit
  - `429 RATE_LIMITED`
  - `502 BAD_MODEL_OUTPUT` — model text is not valid JSON or fails Zod; client shows safe fallback
  - `503 MODEL_UNAVAILABLE` — provider error/timeout; client suggests retry
- Request timeout on the Gemini call (~15 s server-side); client timeout ~25 s.
- No request body, image, or result is logged. Logger records `{ method, path, status, ms }` only.
- Same-origin in production (Express serves `client/dist`), so no permissive CORS; Vite dev server proxies `/api` to Express.

### `POST /api/follow-up`

- `Content-Type: multipart/form-data`
- Fields: `image`, `language`, `question`, `context` (JSON `Explanation`),
  optional `history` (JSON array of `{question, answer}`, last 6 kept)
- Same response/error mapping as `/api/explain`, with `FollowUpResult` in
  `result` (`answered` or `refused`).
- Prompt (`buildFollowUpSystemPrompt` / `buildFollowUpUserPrompt`): answers
  only from the image, current explanation and prior turns; refuses advice,
  legal/medical questions and unrelated questions; never invents facts.

## 6. Model call and safety pipeline

`server/src/services/explainer.ts`:

1. **Input guard** — mime/size validated by middleware; language validated.
2. **Prompt** (`prompt.ts`) — system prompt: explain official documents (notices, scheme forms, bills) in simple Hindi/English to a non-expert; use only what is visible; copy dates/amounts/contact numbers exactly; never invent facts or helplines; do not give legal/medical advice; refuse medicine/medical, court orders/contracts/legal disputes, and unsupported document types; list blurry or ambiguous parts under uncertainty; short everyday sentences. Request JSON matching the shared schema.
3. **Provider call** (`gemini.ts`) — sends image inline as base64 + prompt, requests JSON output (`responseMimeType: "application/json"`, response schema). Model id and key from `config.ts`.
4. **Parse + validate** — strip code fences if present, `JSON.parse`, validate with `SharedSchema` (Zod). Enforce limits (bullet counts, string lengths) in schema.
5. **Post-checks** — server-side fixed disclaimer is not part of model output; refusals must have a known category; any parse/schema failure becomes `BAD_MODEL_OUTPUT`, never a guess.
6. **Return** — JSON response; all buffers go out of scope. No caching, no storage.

Provider interface (`provider.ts`):

```ts
interface VisionProvider {
  explain(input: { imageBase64: string; mimeType: string; language: Language }): Promise<unknown>;
}
```

Tests inject a `MockProvider`; swapping to another model provider means implementing this interface and changing one factory.

## 7. Client flow

`App.tsx` is a small state machine:

```text
notice → capturing → uploading → result
                              ├─ explained  → ResultCard (+ language toggle, read-aloud)
                              ├─ refused    → RefusalCard
                              └─ error      → ErrorFallback (retry)
```

- **Privacy reminder** rendered above the capture control before every upload: cover Aadhaar/phone/account numbers; documents are not stored.
- **Resize before upload** in `lib/image.ts`: draw to canvas with max edge ~1280 px, export JPEG ~0.82. This keeps payloads small for weak networks and strips EXIF/GPS metadata.
- **ResultCard** renders the section-6 order exactly: What this is → What it says → Key facts → What you may need to do → Where to verify → What I am not sure about → fixed disclaimer banner.
- **Language toggle** re-requests `/api/explain` with the other language (image still in memory) or, for demo samples, swaps to saved outputs. No client-side translation of the model's answer.
- **Read-aloud**: optional, feature-detected, reads the visible result text with `hi-IN` voice when available.
- **Offline demo mode**: 3 pre-tested samples with saved Hindi + English outputs, stored in `client/src/demo/`. Activated by a hidden, non-visible gesture/toggle. Demo mode shows the same professional product UI — no hackathon, event, or PRD text in the interface.

## 8. Configuration

`.env.example` (server only):

```text
GEMINI_API_KEY=
GEMINI_MODEL=gemini-3.5-flash-lite
PORT=8787
```

`config.ts` fails fast at startup if `GEMINI_API_KEY` is missing (except when `NODE_ENV=test` or a mock provider is selected). Nothing is prefixed `VITE_` except non-secret values if ever needed. `.env` is gitignored.

## 9. Testing strategy

- **Unit/server** (Vitest): schema validation, refusal pass-through, malformed model JSON → `BAD_MODEL_OUTPUT`, missing image → `INVALID_INPUT`, oversized → `413`. All with mock provider, no network.
- **Manual document test pass**: `docs/TEST_PLAN.md` table from the PRD — 15–20 documents across clean, blurry, tilted, low-light, handwritten cases; record type-correct, facts-exact, no-invention, understandable-Hindi.
- **Demo readiness check**: 3 demo documents, 5 consecutive runs under 10 s each; offline demo mode and recorded video verified.

## 10. Decisions deferred to scaffolding / next pass

- Whether `Samjhao_PRD.md` is moved to `docs/PRD.md` (internal, not deployed).
- Exact Gemini model id (`flash` vs `flash-lite`) after latency/cost test on the demo set.
- Read-aloud and PDF input (both nice-to-have/optional; build only after core flow is reliable).
- Deployment target (single Node service serving built SPA is the default assumption).

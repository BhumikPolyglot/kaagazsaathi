# KaagazSaathi

KaagazSaathi explains government notices, scheme/application forms and utility
bills in plain Hindi or English. Upload a photo and get a structured
explanation: what the document is, what it says, key facts copied from the
document, possible next steps, where to verify, and what could not be read.

This is an explanation tool, not legal or medical advice.

## Stack

- **Client:** React + Vite + TypeScript (mobile-first single page)
- **Server:** Node + Express + TypeScript
- **Model:** Google Gemini vision (`@google/genai`), server-side only
- **Validation:** Zod schemas shared between client and server

See `docs/ARCHITECTURE.md` for the full architecture. `docs/PRD.md` is internal
product documentation and is not part of the deployed site.

## Setup

```bash
npm install
cp .env.example .env
# put your GEMINI_API_KEY in .env
```

For local UI work without a key, set `EXPLAINER_PROVIDER=mock` in `.env`.

## Run

```bash
npm run dev          # Express on :8787 + Vite on :5173 (proxies /api)
npm test             # Vitest (mock provider, no network)
npm run typecheck
npm run build        # builds client/dist
npm start            # production: Express serves API + client/dist
```

## API

`POST /api/explain` — `multipart/form-data` with `image` (JPEG/PNG/WebP, ≤ 5 MB)
and optional `language` (`hi` default, `en`).

Response:

```json
{ "status": "ok", "result": { "outcome": "explained", "...": "..." } }
```

or `{ "status": "ok", "result": { "outcome": "refused", "category": "medical", "message": "..." } }`,
or `{ "status": "error", "code": "INVALID_INPUT", "message": "..." }`.

Errors: `INVALID_INPUT` (400), `TOO_LARGE` (413), `RATE_LIMITED` (429),
`BAD_MODEL_OUTPUT` (502), `MODEL_UNAVAILABLE` (503), `SERVER_ERROR` (500).

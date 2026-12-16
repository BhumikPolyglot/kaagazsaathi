# KaagazSaathi — Hackathon Deliverables

**Event:** Viksit Bharat AI Competition finals — Sat 19 Dec 2026, DAIC New Delhi
**SDG:** 10 (Reduced Inequalities)
**Goal:** Working, reliable demo by night of 17 Dec; 18 Dec = rehearsal + logistics only.
**Jury slot:** 8 minutes, no venue Wi-Fi.

This document is the single checklist of what must be **delivered** for the
hackathon. It is internal — never rendered in the product UI.

---

## 1. The product (what the jury actually sees)

A mobile-first web app where a user photographs a government notice, scheme/
application form, or utility bill and gets a plain Hindi (or English) explanation:

1. **What this is** — one line.
2. **What it says** — 3–5 short bullets.
3. **Key facts** — amounts, dates, deadlines copied exactly.
4. **What you may need to do** — plain steps, "you may need to", never "you must".
5. **Where to verify** — only office/helpline/portal printed on the document.
6. **What I am not sure about** — blurry/cut-off/ambiguous parts.
7. **Fixed banner** — "This is an explanation, not advice. Confirm at the office or helpline before acting."

Non-negotiable behaviours:
- Privacy reminder shown **before every upload**.
- Nothing stored: no DB, no disk writes, no document content in logs; image processed in memory and discarded.
- API key server-side only, never in `client/` or built assets.
- Refuse medicine/medical (`medical`), court/contract/legal (`legal`), random/unsupported (`unsupported`) with a clear plain-language message.
- Never invent facts, amounts, dates, helplines or portals.
- Hindi by default, English toggle.

---

## 2. Must-have deliverables (Definition of Done)

| # | Deliverable | Done when | Current state (repo check 15 Dec) |
|---|---|---|---|
| D1 | **Working end-to-end app** (photo → structured explanation) | Real Gemini call returns valid JSON; card renders all 7 sections | Core flow present: `client/`, `server/`, `shared/`; tests exist — verify green before recording results |
| D2 | **Responsible-AI safeguards** | Privacy notice, fixed client-side disclaimer, refusals, server-side Zod validation, magic-byte image check, rate limit | Implemented in code; verify in a live run |
| D3 | **3 demo documents work reliably** | Electricity bill, scheme notice, water bill each pass **5 times in a row**, < 10 s per run | Must be measured and logged |
| D4 | **Offline demo mode** | Hidden toggle loads 3 pre-tested samples with saved Hindi + English results | **Not built yet** — `client/src/demo/` missing |
| D5 | **Test results: ≥ 15 documents** | `samples/RESULTS_LOG.md` has ≥ 15 real Gemini rows (not mock), including 5 bundled samples + ≥1 each medical/legal/unsupported refusal + blurry/tilted/low-light/handwritten cases | Log template ready; **rows not filled** |
| D6 | **Failure analysis + honest re-test** | Failures grouped by pattern, top patterns fixed, same set re-run as Run #2 (never delete Run #1) | **Pending D5** |
| D7 | **Backup screen recording** | Full demo recorded on final device; plays offline | **Not recorded** |
| D8 | **Slides (max 10)** | Name every tool/model/library/template: React, Vite, TypeScript, Express, `multer`, `zod`, `@google/genai`, Gemini model id, `express-rate-limit`, Vitest, `tsx`; include problem, demo, responsible-AI, limitations, results table, "why AI?" | **Not built** |
| D9 | **Evidence of real users** (PRD §2) | Notes from 5–8 real people (family, neighbours, shopkeeper) + one verified citable statistic with source | **Not collected** |
| D10 | **Rehearsal** | 18 Dec: both presenters explain every part, answer "why AI?" and "what could go wrong?" without notes; dry run on phone hotspot | **Scheduled** |

Nice-to-have (only after D1–D7 are solid): read-aloud via Web Speech API
(`hi-IN` voice), PDF input. Both are currently unbuilt.

---

## 3. Deliverables checklist by date

### 15 Dec (tonight)
- [ ] Skeleton page, server endpoint, one working photo-to-Hindi call (in repo)
- [ ] Start collecting test documents and user interviews
- [ ] Run `npm run typecheck` and `npm test` — confirm green
- [ ] Confirm `.env` has a real `GEMINI_API_KEY` and working `GEMINI_MODEL`

### 16 Dec
- [ ] Full result card, privacy notice, refusals, offline demo mode (D4)
- [ ] First real test pass — fill ≥ 15 rows in `samples/RESULTS_LOG.md` (D5)
- [ ] Collect the 5–8 user interviews and one sourced statistic (D9)

### 17 Dec
- [ ] Fix top failure patterns, re-test same set, add Run #2 (D6)
- [ ] 3 demo docs × 5 runs < 10 s each on final device/hotspot (D3)
- [ ] Record backup demo video (D7)
- [ ] Finish slides, max 10, with full tooling list (D8)

### 18 Dec
- [ ] Rehearse to 7:30 with both presenters
- [ ] Dry run on phone hotspot; verify offline demo mode + backup video
- [ ] Check route and travel time

### 19 Dec
- [ ] Arrive at registration; wait in assigned hall for slot

---

## 4. Explicitly out of scope (say on stage)

- Medicine strips / any medical advice
- Court orders, contracts, anything needing legal interpretation
- Accounts, payments, storing documents
- Regional languages other than Hindi/English
- Users with no smartphone or who cannot read Hindi

---

## 5. Honest limits to state

- Fails or degrades on blurry images, handwriting, unusual layouts, dialects.
- Model can misread text; schema checks shape, not truth — that is why the manual test log exists.
- Language toggle re-sends the image (fresh model call), so wording may differ slightly.
- No storage means no history; refresh loses the result.

---

## 6. Risks and mitigations

| Risk | Mitigation |
|---|---|
| Model gives wrong explanation on stage | Demo only pre-tested documents; show uncertainty openly |
| Hotspot fails | Offline demo mode (D4) + recorded video (D7) |
| API key leaked | Server-side only; rotate after event |
| Scope creep | No accounts, no storage, no new document types before 18 Dec |

---

## 7. Definition of done (from PRD §12 — final gate)

- [ ] Photo in, Hindi explanation out in < 10 s on hotspot, 3 demo docs, 5× in a row
- [ ] Test results recorded for ≥ 15 documents
- [ ] Backup video and offline demo mode both work
- [ ] Slides name all tools and datasets
- [ ] Both presenters can explain every part and answer "why AI?" / "what could go wrong?" without notes

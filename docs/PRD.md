# Samjhao (working name): Product Requirements

**Event:** Viksit Bharat AI Competition finals, Sat 19 Dec 2026, DAIC New Delhi. Grades 9-12, 8-minute jury slot, no venue Wi-Fi.
**SDG:** 10 (Reduced Inequalities)
**Goal:** A working, reliable demo by the night of 17 Dec, so 18 Dec is only rehearsal and logistics.

## 1. One-line summary

A person photographs a government notice, scheme form or bill. The app explains it in plain Hindi: what it is, what it says, what they may need to do, and where to verify. It explains. It never gives legal or medical advice.

## 2. Problem

People who are older, less literate or not fluent in English struggle with official documents. They can miss schemes and deadlines they are entitled to, or get cheated. Translation tools give words, not meaning or next steps. A rule table cannot read a blurry photo of an unknown layout. A vision-capable AI model can.

**Evidence to collect (by 16 Dec):** talk to 5 to 8 real people (family, neighbours, a local shopkeeper) about documents they struggled with, and note what they said. Find one verified, citable statistic on literacy or English proficiency and record the source. Do not quote any number we cannot source.

## 3. Users

- Primary: an older or low-literacy adult with a smartphone, or a family member helping them.
- Not covered: people with no smartphone, people who cannot read Hindi, and regional languages. State these honestly as limits.

## 4. Scope

**In scope**
- Document types: government notices, scheme or application forms, electricity/water/phone bills.
- Input: a photo from the camera or gallery. PDF is optional.
- Output language: Hindi by default, with an English toggle.
- Read-aloud of the result using the browser's built-in speech (nice to have).

**Out of scope (say this on stage)**
- Medicine strips and any medical advice.
- Court orders, contracts and anything needing legal interpretation.
- Storing documents, user accounts, payments.

## 5. User flow

1. Open the page. See a short notice: "Cover Aadhaar, phone and account numbers before uploading. We do not store your document."
2. Tap to take or upload a photo.
3. Wait a few seconds, with a loading state.
4. See the result card (section 6).
5. Optionally tap "Read aloud" or "Switch to English".

## 6. Output structure (every result)

1. **What this is:** one line (for example, "an electricity bill").
2. **What it says:** 3 to 5 short bullets in simple Hindi.
3. **Key facts:** amounts, dates, deadlines, copied exactly from the document.
4. **What you may need to do:** plain steps, framed as "you may need to" and not "you must".
5. **Where to verify:** the issuing office or the official helpline or portal named on the document.
6. **What I am not sure about:** parts that were blurry, cut off or ambiguous.
7. **Fixed banner:** "This is an explanation, not advice. Confirm at the office or helpline before acting."

## 7. Responsible AI requirements

- Never store the uploaded image or the output. Process in memory and discard. Do not log document content.
- Show the privacy reminder before every upload.
- Never invent facts. If something is unreadable, say so in "What I am not sure about" instead of guessing.
- Refuse or redirect medicine, legal-dispute and unsupported document types with a clear message.
- Never state a deadline, amount or contact number unless it appears on the document. If a helpline is not on the document, do not make one up.
- Say plainly where it can fail: blurry images, handwriting, unusual layouts, dialects.
- No scoring, no ranking of people, no profiling.

## 8. Technical approach

- Mobile-first web app (single page).
- A small server endpoint that receives the image, calls a vision-capable LLM API, and returns structured JSON. **The API key must live on the server only, never in front-end code.**
- Ask the model for JSON matching the section 6 fields, then render it. Validate the JSON and show a safe fallback message if it is malformed.
- **Offline-safe demo mode:** pre-load 3 tested sample documents with saved outputs, selectable by a hidden toggle, in case the hotspot fails.
- Keep image size small (resize before upload) so it works on a weak hotspot.
- Name every tool, model, library and template used in the slides (the rules require this).

## 9. Prompt outline (to refine through testing)

- Role: explain official documents to a non-expert in simple Hindi.
- Rules: only use what is visible in the document; do not give advice; mark uncertainty; copy numbers and dates exactly; refuse unsupported document types.
- Output: JSON only, with the section 6 fields.
- Tone: short sentences, everyday words, no officialese.

## 10. Test plan

Gather 15 to 20 documents (public samples, or real ones with all personal details covered). Include clean, blurry, tilted, low-light, and handwritten-annotation cases.

For each document, record:

| # | Document type | Type identified correctly (Y/N) | Key facts exactly right (Y/N) | No invented info (Y/N) | Hindi understandable to a non-expert (Y/N) | Notes |
|---|---|---|---|---|---|---|

Report honestly on stage, for example: "X of 20 fully correct. Here are the failures and why." Fix the top failure patterns on 17 Dec, then re-run the same set.

## 11. Timeline

- **15 Dec (tonight):** Skeleton page, server endpoint, one working photo-to-Hindi call. Start collecting test documents and interviews.
- **16 Dec:** Full result card, privacy notice, refusals, demo mode. Run the first test pass.
- **17 Dec:** Fix failures, re-test, record a backup screen video of the full demo, finish slides (max 10).
- **18 Dec:** Rehearse to 7:30 with both presenters, dry run on the phone hotspot, check route and travel time.
- **19 Dec:** Arrive at registration, wait in the assigned hall for the slot.

## 12. Definition of done

- Photo in, Hindi explanation out in under 10 seconds on a hotspot, for the 3 demo documents, 5 times in a row.
- Test results recorded for at least 15 documents.
- Backup video and offline demo mode both work.
- Slides name all tools and datasets.
- Both presenters can explain how every part works and answer "why AI?" and "what could go wrong?" without notes.

## 13. Risks and mitigations

- **Model gives a wrong explanation on stage:** only demo documents tested many times; show uncertainty openly.
- **Hotspot fails:** offline demo mode and recorded video.
- **API key leaked:** server-side only, rotate after the event.
- **Scope creep:** no accounts, no storage, no extra document types before 18 Dec.
- **Eligibility or rules on pre-existing work:** confirm with organizers; this project is built fresh for the event.

## 14. Open questions

- Final product name.
- Which submission category fits best (app or AI agent) under the grade 9-12 rules.
- Who builds which part (suggested: one person on the server and model calls, one on the front end and test set, both on slides and rehearsal).

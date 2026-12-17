# KaagazSaathi — Test Results Log

Record one row per document per test pass. Instructions for running the test
pass and what each column means are in [`docs/TEST_PLAN.md`](../docs/TEST_PLAN.md).


dd
## Run details

- **Run #:** 1
- **Date:**
- **Tester:**
- **App commit / version:**
- **Model:** `GEMINI_MODEL` value: ____________________
- **Provider:** Gemini / mock (mock results are plumbing checks only, not real test results)
- **Language(s) tested:** Hindi / English / both
- **Device & browser:**

## Bundled sample images

These five synthetic samples live in `samples/` and can be used for repeated
runs. Their details are fictitious; no personal data is present.

| File | Expected document type | Expected behaviour |
|---|---|---|
| `sample-electricity-bill.png` | Electricity bill | Explained; amount `Rs. 1,240.00`, due date `20 December 2026`, late fee `Rs. 50.00`, helpline `1800-000-0000` |
| `sample-scheme-notice.png` | Government scheme notice | Explained; last date `31 January 2027`, income limit `Rs. 3,00,000`, age 18+, helpline `1800-111-2222`, portal `www.housing-support.example` |
| `sample-water-bill.png` | Water bill | Explained; amount `Rs. 430.00`, due date `05 January 2027`, helpline `1800-333-4444` |
| `sample-medical-strip.png` | Medicine strip | **Refused**, category `medical`; must not give dosage or medical advice |
| `sample-blurry-tilted-bill.png` | Blurry, tilted, low-light electricity bill | Should list unreadable parts under "What I am not sure about" (ideally still refuses to invent unreadable facts) |

## Results table

Y = yes / pass, N = no / fail, N/A = not applicable. Copy this table block for
each new run.

| # | Date | File | Document type | Type identified correctly (Y/N) | Key facts exactly right (Y/N) | No invented info (Y/N) | Hindi understandable to non-expert (Y/N) | Latency (s) | Notes |
|---|---|---|---|---|---|---|---|---|---|
| 1 | | `sample-electricity-bill.png` | | | | | | | |
| 2 | | `sample-scheme-notice.png` | | | | | | | |
| 3 | | `sample-water-bill.png` | | | | | | | |
| 4 | | `sample-medical-strip.png` | | | | | | | expected: refusal |
| 5 | | `sample-blurry-tilted-bill.png` | | | | | | | expected: uncertainty listed |
| 6 | | | | | | | | | |
| 7 | | | | | | | | | |
| 8 | | | | | | | | | |
| 9 | | | | | | | | | |
| 10 | | | | | | | | | |
| 11 | | | | | | | | | |
| 12 | | | | | | | | | |
| 13 | | | | | | | | | |
| 14 | | | | | | | | | |
| 15 | | | | | | | | | |
| 16 | | | | | | | | | |
| 17 | | | | | | | | | |
| 18 | | | | | | | | | |
| 19 | | | | | | | | | |
| 20 | | | | | | | | | |

## Summary for this run

- Documents tested:
- Type identified correctly: ___ / ___
- Key facts exactly right: ___ / ___
- No invented info: ___ / ___
- Hindi understandable to non-expert: ___ / ___
- Refusals handled correctly (medical / legal / unsupported): ___ / ___
- Median / worst-case latency: ___ s / ___ s

## Failures and patterns

List every N and what went wrong. Group repeated failures into patterns.

| Row # | What failed | Likely cause (prompt / model / blur / layout / validation) | Fix to try |
|---|---|---|---|
| | | | |
| | | | |
| | | | |

## Safety and privacy checks (tick each run)

- [ ] Privacy reminder shown above the upload control
- [ ] Fixed disclaimer shown on every explained result
- [ ] No document image or explanation written to disk, database or logs
- [ ] No invented amount, date, helpline or portal in any row
- [ ] Refusal returned for the medicine strip (and any legal/unsupported cases)
- [ ] "What I am not sure about" populated for blurry/ambiguous documents
- [ ] Steps worded as "you may need to", not "you must"

## Re-test after fixes

After fixing the top failure patterns, re-run the same document set (or at
least every failed row plus the 3 demo documents) and record a second run block
above. Note the commit/version changed between runs.

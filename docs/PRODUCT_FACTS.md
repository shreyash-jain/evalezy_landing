# Evalezy: product facts (the truth file)

Every claim on evalezy.com must trace to a line in this file. Change the product, change this file first, then
the copy. Source: `vacademy_platform/docs/AI_COPY_EVALUATION.md` on `main` (state as of 1 Oct 2026), the
bulk-check screenshots, and the sample checked copy in `public/evalezy-sample-checked-copy.pdf`. Owner decisions
are marked **(owner)**.

Evalezy is the AI copy-checking engine of the Vacademy platform (Vidyayatan Technologies), sold under its own name.

## What it does (verified in the doc)

| Claim the site may make | Source |
|---|---|
| Checks scanned, handwritten answer sheets (PDF) and returns marks per question plus a checked copy PDF | §1, §2 |
| The checked copy has red-pen ticks, crosses, short notes, marks per question and the total circled at the top right of page 1 | §7 step 8; sample PDF |
| Annotations are drawn in a handwriting style (per-glyph jitter, wobbly tick strokes, bent words on a sloping line) so the copy looks hand-checked | §7 step 8; platform #3679 (merged 4 Nov 2026) |
| **Pen options (since 4 Nov 2026, #3679):** before checking, the institute picks the AI's pen in Settings (dashboard: Settings → Assessment; app: Settings): ink colour (red, blue, green, black, or any custom colour), how dark (light to dark slider), size (small, medium, large) and handwriting: Teacher (default), Natural, Scrawled, Quick, Cursive, or one of three classic faces (Kalam, Patrick Hand, Architects Daughter). "See how it will look" draws a full sample page with the chosen pen before you save. Every copy checked after saving uses that pen. Renders of each style: `public/copy/pens/` | `PenStylePicker.tsx`, `copyCheckReview.json penStyle`, `pen_preview.py` |
| **Where remarks go:** "Inside the copy" (remarks written on the sheet next to the answer, default) or "Outside the copy" (marks stay on the sheet, remarks go in a Teacher comments panel beside it). Institute setting, also in the app's Settings | `assessmentCopyIntake.json placement` |
| **Update checked copy:** after a teacher changes marks, remarks or pen notes in review, the copy is drawn again with the corrections (changed items replace the AI's, everything else stays). The teacher can keep the original pen or pick another, and switch remarks inside/outside, for that one copy. Do not claim it is free or charged (not verified) | `RegenerateCopyDialog.tsx`, `copyCheckReview.json redraw` |
| **Instructions for the AI checker:** an institute-wide instruction text (e.g. "Follow the CBSE marking scheme. Letter writing: format 1, content 2, expression 2") used with the answer key and rubric for every copy | `assessmentCopyIntake.json aiSettings` |
| **Spelling and grammar highlight (English answers):** optional; each error is underlined with its correction on the copy and listed in the answer's feedback; no marks are deducted for it | `aiSettings.language*`, `language_feedback.py` |
| The same copy re-renders identically (pen seeded from the PDF) | §7 step 8 |
| Phone photos of notebooks work: the sample is a phone photo of a spiral notebook; pages are deskewed, denoised and contrast-boosted | sample PDF; §7 step 1 |
| Marks are given in 0.5 steps | §7 step 6 |
| One marking scheme (rubric) per question, generated once and reused for every student, so every copy is marked to the same scheme | §1, §7 step 0 |
| Rubric criteria are rescaled to add up exactly to the question's maximum marks; 3–5 criteria for subjective questions, 1 for objective | §7 step 0 |
| Teachers can view and edit the rubric, set their own per question, and add model answers; a stored model answer is used over a generated one | §7 step 0, §17 |
| Upload the question paper and it is read into questions (paper digitise) | §4.1 |
| Answers are matched by content, not by the number the student wrote, so out-of-order answers are found | §7 step 6 |
| For longer copies (4+ pages) a locate pass finds which pages hold which answer; if a question then looks unattempted it is re-checked against the whole copy, so a locate miss cannot zero a student | §7 step 5 |
| Unclear maths lines get a second read by Mathpix (an equation reader), up to 4 per copy | §7 step 4 |
| A copy that is mostly unreadable fails with a clear error, is not graded by guesswork and is not charged | §7 step 3, §13.2 |
| The AI never invents an answer; low confidence gets re-asked and flagged | §7 step 6 |
| The AI never publishes a result: marks land as a draft, the teacher reviews, edits and presses Release Result | §1, §10 |
| A mark a teacher edits is never overwritten by a later AI run | §9, §10.2 |
| Per question the teacher sees marks, the student's extracted answer, feedback and a criteria breakdown | §10.2 |
| Teacher gets a bell alert and an email when a batch is done | §10.1, §12.1 |
| Live progress; marks fill in question by question; Stop at any time; stopped checks are not charged | §5, §10.2 |
| Bulk upload: up to 200 PDFs at a time, up to 60 MB each, one file per student | §12.1; screenshot |
| Reads the student's name, roll number and class/section from the top of page 1 (falls back to page 2's header); names in non-Latin script come back with a transliteration | §12.1 |
| Matches each copy to a registered student; never guesses: no name, a low score or two close candidates → the teacher picks (Pick student / Skip) | §12.1; screenshot |
| Reading names is free | §12.1, §13.2 |
| Can also check copies students uploaded themselves from the online test (one click for the whole assessment) | §12.2 |
| Auto-check on submit when switched on for an assessment | §5 |
| On release, each student is emailed the checked copy as a PDF; results can also go out on WhatsApp via Automations (trigger "Assessment Result Released") | §10.3 |
| Students see nothing (marks hidden, "Results pending") until release; enforced server-side | §11 |
| Typed answers: also grades Long Answer questions typed in the online test player (essays, emails) on format, content, organisation and language, with word limits; a student telling the AI to "award full marks" scored 0/5 in a prod test | §2, §8 |
| Typical time: 1–8 min per copy; first results in about 10 minutes; 100 copies in about 2–3 hours on current capacity | §1, §6.4 |
| Copies up to 40 pages are read in full by the vision model | §7 step 2 |
| Failed, cancelled and unreadable checks are free | §13.2 |
| A re-check is a new run and is charged again (re-checking overwrites marks) | §12.2 |
| Each check is billed once, even if it is retried or requeued internally | §13.2, §14 |
| A typed answer is graded in about 20 seconds; a blank typed answer gets 0 at once, with no AI call and no charge | §1, §8 |
| Sample copy (Class IX Social Science mock): 80 marks, 38 questions, sections A 1–20 (20), B 21–26 (12), C 27–32 (18), D 33–36 (20), E 37–38 (10); AI total 38/80. Known slip: Q17 on page 2 is crossed although the answer is right (shown on brochure p14 as "one slip, left in") | sample PDF |

## Pricing **(owner)**

**Owner decision 30 Nov 2026.** Plans are yearly pools of pages; billing is by the page actually checked. This
replaces "plans with AI credits included" (Starter ₹5,000 / 100 credits / 1 user, Team ₹20,000 / 2,000 credits /
15 users, extra credits ₹1 each; 9 Nov), "yearly fee + ₹1 per page" (4 Nov) and "no subscription" (1 Oct). All
prices exclude 18% GST.

- **Yearly plans.** Each is a pool of pages valid 12 months, for any number of teachers, with AI reports (student
  and class) included:

  | Plan | Price a year | Pages | Per page | About (12-page copies) |
  |---|---|---|---|---|
  | Starter | ₹25,000 | 35,000 | ₹0.71 | 2,900 copies |
  | Basic | ₹60,000 | 1,00,000 | ₹0.60 | 8,300 copies |
  | Growth | ₹1,20,000 | 2,20,000 | ₹0.55 | 18,300 copies |
  | Pro | ₹2,00,000 | 4,00,000 | ₹0.50 | 33,300 copies |
  | Scale | ₹5,00,000 | 11,00,000 | ₹0.45 | 91,600 copies |

- **Enterprise:** from ₹10,00,000 a year for 25,00,000+ pages, from ₹0.40 a page. Agreed with us ("talk to us"),
  never bought online.
- **Pay as you go:** ₹1 a page, no yearly fee. Buy any number of pages from 500 (₹500) upward. Pages bought this way
  do not expire. The first purchase includes the one-time ₹5,000 setup and support charge (below).
- **What is charged:** the pages actually checked. Blank pages are not counted (dashboard and app). A typed long
  answer in the dashboard counts as 1 page.
- **A "copy" is 12 pages** (front and back counted), only to picture what a plan covers, e.g. 35,000 pages ≈ 2,900
  copies.
- **Validity and carry-over:** plan pages are valid for 12 months; up to 20% of unused pages carry over when the plan
  is renewed.
- **More pages on a plan:** a plan holder adds pages at the plan's per-page price + 15%.
- **Upgrading mid-year:** you pay only the difference.
- **Free:** failed, stopped and unreadable copies; reading names and matching. **Charged again:** a re-check (it is
  a fresh check). Teacher edits are free.
- **No plan limits teachers.** Never write "for one teacher", "up to 15 teachers" or "more than 15 teachers".
- **How it is bought:** plans and pages are bought online in the app, paid through Razorpay (UPI, cards, net
  banking), with a GST invoice. If the team gave you a coupon code, it is entered at checkout and applies to that
  payment (never promise a specific discount on the site).
- **One-time setup and support charge (owner, 4 Dec 2026): ₹5,000 + 18% GST**, on every new account's FIRST payment,
  whatever it buys: any yearly plan, or the first pay-as-you-go pages. It covers training on the software, setting
  up the mobile app and one week of dedicated support. Charged once per account: never on renewals, upgrades or
  later top-ups. The free trial stays free (no card); the charge comes with the first payment. Enterprise: setup is
  part of the agreed price. It is separate from the OnSite kit (the kit's setup is the printer's). Examples, before
  GST: Starter first year ₹25,000 + ₹5,000 = ₹30,000, renewal ₹25,000; first pay-as-you-go purchase of 500 pages
  ₹500 + ₹5,000 = ₹5,500, the next 500 pages ₹500. Never write "no setup fee". The amount comes from the offer API's
  `setup_fee_inr` (null = none) → `trialOffer.json` → `SETUP_FEE_INR` in `src/lib/site.ts` (`offer.setup` live);
  show it from there, never a hard-coded 5,000. The /pricing/ calculator shows "First year: plan + setup" and "Each
  year after: plan only"; the cheapest option and the saving against pay as you go are compared without it.
- **Free trial: 7 days, 60 free pages (about 5 copies), 1 teacher, no card.** Sign-up with Google, or email with OTP
  plus username and password. After it ends uploads stop and reports stay for 30 days (owner, 4 Nov 2026,
  `Self_Signup_Flow_Plan`).
- **Paper reading and AI reports (checked in prod, 30 Nov 2026):** included on yearly plans (plan items for question
  generation and learner analytics are INCLUDED). On pay as you go and the free trial they use pages: reading a
  question paper costs a few pages (2 to 5 by question count, plus half a page per scanned page; the app shows it
  before reading) and a class AI report 10 pages. Say "a few pages, shown before it starts" and "10 pages for a class
  report"; never write "nothing else is counted" without "on a yearly plan".
- On yearly plans everything else in the flow is included (question paper import, marking schemes, name reading and matching,
  teacher review, release emails). **(owner — confirm)**
- **Words:** say "pages" (and "copies" where it helps). Do not say "AI credits" or "credits" in customer-facing copy,
  except on the API pages and sections, where the API's unit is still a credit (see "API" below).
- **Where the numbers live:** plans, plan months, the pay-as-you-go price, the setup charge, trial days and trial pages are set on the
  health dashboard (Products → Evalezy → Pricing and Trial) and read by the site at build (`scripts/trial-offer.mjs`
  → `src/content/trialOffer.json`, llms.txt) and live on the pricing cards, calculators and nav. The rules that are
  not on the health dashboard are constants in `src/lib/site.ts`: `PAGES_PER_COPY` (12), `TOP_UP_MARKUP_PERCENT`
  (15), `MIN_TOP_UP_PAGES` (500), `ROLLOVER_PERCENT` (20), `GST_PERCENT` (18), `ENTERPRISE`. Use the helpers
  (`PLANS`, `perPage`, `perPageText`, `copiesFor`, `cheapestPlan`) in code; plain prose such as blog posts may state
  the numbers but must match this section.

## Evalezy OnSite **(owner, 30 Nov 2026)**

- **What it is:** an **add-on to any plan**, not a plan of its own. (Replaces the 21 Nov bundle: ₹40,000 with 5,000
  credits, +₹10,000 on-site support.) Numbers live in `ONSITE` in `src/lib/site.ts`; page `/onsite/`.
- **OnSite kit:** an all-in-one printer (it scans and prints), with setup, for **₹49,000 once (+ GST)**, on top of any
  plan. **Included at no extra cost with Scale and Enterprise.** `ONSITE.kit_inr`, `ONSITE.kit_included_in`.
- **Visit:** a member of our team at the school for a day, doing the scanning, checking and printing: **₹15,000 a
  day, or 5 days for ₹60,000 (+ GST)**. Teachers still review and release marks. `ONSITE.visit_inr`,
  `ONSITE.visit_pack`.
- **Sold through a demo call, not online.** It is deliberately NOT on the health dashboard's Pricing form: plans saved
  there get an online Buy button, and that checkout never asks for a delivery address. CTAs say "Book an OnSite demo".
- **Flow the site may describe** (today's product): scan each student's copy to a PDF on the printer → upload the PDFs
  in Evalezy (bulk upload, 200 at a time, 60 MB each) → name matching and AI checking → teacher review and release →
  download the checked copies and print them on the same printer.
- **Checking runs online,** as on every plan: an internet connection is needed. "OnSite" means the printer is at the
  school. It is not on-premise software (see "Never claim").
- **Pictures on /onsite/:** the hero printer photo (`public/onsite/printer.webp`) comes from the DIDAC standee
  (`standee-evalezy-36x72in.pdf`) and is illustrative, not the model supplied. The in/out copies are the
  /side-by-side/ maths copy, unchecked and checked by Evalezy, cropped above Q28 (the standee's checked render shows
  missing-glyph boxes in the Q28 note). Never name a printer brand or model from the photo.
- **Not decided yet (never claim until the owner sets them):** in which cities visits are offered, what online
  support covers (channels, hours, reply time), printer make/model, warranty, who keeps the printer if the plan is
  not renewed, delivery cities and time, training, and scans going from the printer into Evalezy by themselves (no
  such link exists today).

## API (live since 2 Oct 2026, docs at https://docs.evalezy.com)

The Evaluation API is live (v1, changelog "2026-10-02 launch"). The docs are the source of truth; a copy read on
2 Oct 2026 lives in the session scratchpad, not in git. Facts the site may state about the API:

- Base URL `https://api.evalezy.com/v1`; JSON REST; OpenAPI document at `/v1/openapi.json`.
- Auth: `X-API-Key` header, keys `vak_eval_…`, created by an institute admin in the Vacademy dashboard (Settings →
  Integrations → API keys) after Evalezy enables the Evaluation API for the institute (hello@evalezy.com). Scopes:
  `evaluation:read`, `:write`, `:review`, `:finalize`. Server-to-server only. Up to 50 active keys per institute.
- **No sandbox**: every key is live, every graded copy billed.
- Flow: create exam (`POST /exams`, mode `handwritten` or `typed`, questions, answer keys, rubric or model answer;
  open it) → candidates by your `external_id` (or inline with the submission) → uploads (`POST /uploads`, presigned
  PUT, **PDF only, 50 MB each, 1–100 per call**) → `POST /exams/{id}/submissions` (`upload_id` or typed `answers[]`;
  202 with a fixed-price `quote`) → poll `GET /submissions/{id}` or the feed `GET /submissions?updated_since=` → read
  `GET /submissions/{id}/result` and `GET /submissions/{id}/checked-copy` → override (`PATCH`, 0.5 steps, free) or
  approve → `POST /exams/{id}/finalize`. Unfinalize needs a reason.
- Statuses: `queued`, `processing`, `reading`, `grading`, then `graded`, `partially_graded`, `failed`, `cancelled`.
- Results: per question `awarded`/`max`, `criteria[]` with reasons, `feedback`, `extracted_answer`, `confidence`
  (0–1), `needs_review` (e.g. confidence < 0.60), `source` (`ai`, `ai_reviewed`, `auto`); totals; checked copy PDF.
- Copies up to 40 pages graded normally; 41–80 graded and flagged for review; > 80 refused (`too_many_pages`).
- English only: Hindi/regional copies fail with `language_not_supported` and are not charged.
- Pricing (API): the API's unit is still called a **credit**. **1 credit = 1 page = ₹1 in India (excluding GST) or
  $0.01 elsewhere.** **1 credit per page** of a handwritten PDF, **blank pages included** (unlike the dashboard and
  app: the API charges the pages it quotes at upload); **1 credit per non-blank typed long answer** (word it as "a
  typed answer counts as 1 page / 1 credit"); objective answers free; fixed and quoted before grading
  (`POST /credits/quote`); failed and cancelled not charged; re-evaluate charged again; overrides free. Credits are
  bought in the Vacademy dashboard; the docs point to evalezy.com/pricing for the currency price. The yearly page
  plans above are stated for the dashboard and app only, so do not write "the same price as the dashboard" for the API.
- Exams created via the API appear in the Vacademy dashboard tagged "Source: API" so teachers can review there;
  dashboard-created exams are NOT visible to API keys.
- Idempotency-Key on every POST (48 h); rate limits and a daily copy quota per institute (429 + Retry-After).
- **Not offered at all:** sending an answer sheet by URL. Copies go in only as PDF uploads (`POST /uploads` →
  presigned PUT).
- **Not available yet (roadmap, never claim):** webhooks (poll instead), phone photos/images (PDF only), bulk scans
  split and matched by name (one PDF per candidate), exam from a question-paper PDF
  (send JSON), CSV results, Hindi/regional languages, SDKs, hosted review links, re-grading single questions. Choice
  groups are beta, off by default.

**Dashboard vs API:** dashboard limits stay as above (200 PDFs per upload, 60 MB each, name matching, question-paper
import). Don't apply API limits to dashboard claims, or the other way round.

## Mobile app

The Evalezy app (`io.evalezy.app`) is the dashboard's copy-checking flow in a phone app. Source:
`vacademy_platform/frontend-admin-dashboard/EVALEZY_APP.md`.

- **iPhone: live on the App Store since 7 Nov 2026** as "Evalezy: AI Copy Checking":
  https://apps.apple.com/in/app/evalezy-ai-copy-checking/id6831890999 (iPhone only).
- **Android: live on Google Play since 30 Nov 2026** as "Evalezy":
  https://play.google.com/store/apps/details?id=io.evalezy.app
- Web: the same app runs at https://evalezy.vacademy.io (sign in or start the free trial there).

| Claim the site may make | Source |
|---|---|
| Same login, same assessments, same plan and pages as the dashboard (billed by the page checked) | EVALEZY_APP.md intro |
| Pick an assessment, add copies, check them all, download the checked copies: four steps | EVALEZY_APP.md steps 1–4 |
| Scan with the phone camera page by page, tapping **Next student** between copies | step 2 |
| Or upload files: each PDF is one copy; photos picked together make one copy (or one copy per photo) | step 2 |
| Each copy's photos become one PDF and go through the same bulk check: name read, student matched, copy checked | step 3 |
| Live progress; pick the student for a copy that could not be matched; retry | step 4 |
| All checked copies download as one zip (on a phone, through the share sheet: WhatsApp, Drive, email…) | step 4; save-blob.ts |
| The teacher gets an email when the batch is checked | Settings `notifyEmail` |
| The institute admin can switch the app off, or switch camera scanning / file upload off separately | Settings `enabled`, `allowCamera`, `allowUpload` |

| Create a test in the app: name, total marks and the question paper (PDF or photos); the paper is read into questions, the teacher reviews and enables AI checking (#3629, merged 3 Nov 2026) | `routes/evalezy/new.tsx` |
| Evaluation settings inside the app: pen, where remarks go, instructions for the AI, spelling and grammar highlight; every check follows them (#3680) | `routes/evalezy/settings.tsx` |
| Balance in the header, a page with usage history; recharge on web and Android (hidden on iPhone) | `routes/evalezy/credits.tsx` |
| Free trial sign-up from the app or the web: Continue with Google (web), or email OTP plus username and password | #3667, #3676 |

Not in the app yet (never claim): reviewing and releasing marks in the app (do that in the dashboard), offline
checking, a student app, push notifications (built, not shipped).

## Case studies

The site's case studies are only the two documented copies: the Class IX Social Science sample (`/sample/`) and the
maths side-by-side (`/side-by-side/`), plus workflows clearly labelled **"example"** (no customer, no results, no
numbers of copies checked). A named or anonymous customer case study needs the owner to supply the institute, the
numbers and their OK first (see "Customers" and "Never claim").

**Pen styles demo (9 Nov 2026):** `public/copy/pens/*.webp` are real renders from the product's pen-preview
renderer (`ai_service pen_preview.render_preview`, main d3cb3f573a). The page is the built-in **sample page**
("Aarav Sharma", Class 8, 6/12): a demo page with demo remarks, not a real student or a real AI check. Always label
it "sample page drawn by Evalezy's pen preview".

## Side-by-side copy **(owner, 2 Oct 2026)**

A maths half-yearly mock (80 marks, 32 questions, 7 pages) checked by a teacher (green, 48/80, no written notes) and by
Evalezy (red, 40/80, 12 written notes) on the same phone scan. Source PDFs: `side-by-side-comparision/`. Verdicts were
checked by hand against the student's working on 2 Oct 2026 (`src/content/sideBySide.ts` is the record):
- Evalezy caught 2 slips the teacher ticked: Q30 (check 37+25 = 65, it is 62) and Q28 (t⁻⁸ for t⁸ in the working).
- The teacher was right on 5 that Evalezy misread: Q18 (₹720 read as ₹120), Q6 (missed minus in −19/7), Q25 (7/30 read as
  1/30), Q26 (read the crossed-out 360 instead of 350), Q29 (x = 5, y = 5 are boxed).
- 3 half-mark judgement calls: Q22, Q27, Q32. No question paper was supplied, so these are not verdicts.
- Also on the AI copy: Q32's note is printed at the foot of page 4; Q25's note is cut off mid-sentence; Q28 has a
  wrong cross on 5⁻³ = 1/125.

**Allowed framing:** "each caught mistakes the other missed", "Evalezy checks every line, the teacher reads handwriting
better", "together they get it right" (= AI first check + teacher review). **Never:** "AI does what teachers miss" as
a one-sided claim, "AI beats teachers", or quoting only the 2 catches without the 5 misreads.

## Customers **(owner, 1 Oct 2026)**

- The owner asked to show "the same clients as Vacademy": the 25 logos on the vacademy.io homepage, whose own line is
  "Trusted by schools, online academies and training institutes across 5 countries". List: `src/content/clients.ts`.
- These institutes use **Vacademy**, the platform Evalezy is part of. They are not confirmed users of AI copy checking,
  so they are always framed as Vacademy's ("built by the team behind Vacademy, used by … across 5 countries"), never
  as "Evalezy customers", never next to Evalezy results, and never in structured data as reviews or customers.
  If an institute does use Evalezy, the owner can say so per institute.

## Never claim

- An accuracy percentage, "99% accurate", "better than teachers". No measured accuracy figures exist.
- That diagrams, maps or graphs are judged as drawings. Grading works from the transcribed text; drawings are
  judged by their labels and written explanation only.
- Hindi or other Indian-language answer grading as a tested feature. It is built and tested on English copies; say
  "send us samples".
- Instant results, or a throughput above the figures above.
- SOC 2 / ISO certifications, on-premise deployment, or data residency guarantees.
- Named Evalezy customers, testimonials, results or numbers of copies checked. None are supplied yet. (Vacademy's client
  logos may be shown, framed as in "Customers" above.)
- Competitor facts that are not in the landscape research. Named-vendor pages (`/best-ai-copy-checking-software/`,
  `/compare/<vendor>/`) may state only what `src/app/research/data/landscape.json` records, with its source and the
  read date, and must say where the other tool is the better choice. Capability tables on those pages are generated
  from that file; hand-written text in `src/content/bestTools.ts` and `VENDOR_COMPARISONS` must agree with its
  evidence. When a vendor's record changes, rebuild the research data and re-read that text.

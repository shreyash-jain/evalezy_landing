import type { Faq } from "./types";
import {
  ENTERPRISE, EXTRA_CREDIT_INR, GST_PERCENT, MIN_TOP_UP_PAGES, ONSITE, PAGES_PER_COPY, PLANS, PLAN_MONTHS, PRICE_INR, PRICE_USD,
  ROLLOVER_PERCENT, SALES_EMAIL, SETUP_FEE_INR, TOP_UP_MARKUP_PERCENT, TRIAL_CREDITS, TRIAL_DAYS, copiesFor, perPage, perPageText, planPeriod,
} from "@/lib/site";

const num = (n: number) => n.toLocaleString("en-IN");
const inr = (n: number) => `₹${num(n)}`;
/** " Your first payment also includes …": the one-time setup charge, or nothing when there is none. */
const setupLine = SETUP_FEE_INR > 0 ? ` Your first payment also includes a one-time setup and support charge of ${inr(SETUP_FEE_INR)}, never charged on renewals.` : "";

/** The /faq/ page, grouped. HOME_FAQS is the short list on the home page. Claims: docs/PRODUCT_FACTS.md. */
export const FAQ_GROUPS: { title: string; faqs: Faq[] }[] = [
  {
    title: "How it checks",
    faqs: [
      { q: "What exactly does Evalezy do?", a: "It checks handwritten answer sheets. You upload scanned or photographed copies as PDFs; Evalezy reads the handwriting, finds each answer, marks it against a marking scheme for that question, and returns marks per question plus the student's own copy checked in red pen: ticks, crosses, short notes, marks in the margin and the total circled on page one." },
      { q: "How does it decide the marks?", a: "Every question gets a marking scheme: a few criteria whose marks add up exactly to the question's maximum. Evalezy can draft the scheme for you, or you can write your own and add a model answer. The scheme is created once per question and reused for every student, so all copies are judged the same way. Marks are given in half-mark steps." },
      { q: "How accurate is it?", a: "We do not publish an accuracy percentage, because it depends on handwriting, scan quality, subject and how good the marking scheme is. What we do instead: every mark comes with the student's answer as read and the reason for the mark, low-confidence questions are flagged for review, unreadable copies are never guessed, and nothing reaches students until a teacher releases it. Try it on your own copies in a demo." },
      { q: "Can students answer questions out of order?", a: "Yes. Answers are matched to questions by their content, not by the number the student wrote. On longer copies Evalezy first works out which pages hold which answer; if a question then looks unattempted, it re-checks the whole copy before giving zero." },
      { q: "Does it handle maths?", a: "Yes for written working and equations. Pages are read by a vision model, and maths lines it is unsure of get a second read by a dedicated equation reader." },
      { q: "What about diagrams, maps and graphs?", a: "Grading works from what is written. Diagrams are judged by their labels and the written explanation, not as drawings. For questions that are mostly a diagram, keep a teacher on the final mark." },
      { q: "Which languages does it support?", a: "Evalezy is built and tested on English answer sheets. Students' names written in other scripts are read and transliterated for matching. For Hindi-medium or other-language answers, send us sample copies and we will tell you honestly how it does." },
      { q: "How is Evalezy different from other AI copy checking tools?", a: "In our sourced research of 41 answer-sheet evaluation tools (evalezy.com/research), Evalezy documents 12 of 14 capabilities, the most of any. Three things set it apart: it reads each student's name and roll number and matches the copy to your class list; it returns the student's own copy checked in a handwriting-style red pen, not a score table; and it publishes its prices (yearly plans of pages, or ₹1 a page pay as you go) and a public Evaluation API. Others are better for Indian-language answers (Eklavvya), plagiarism checks (Turnitin) and human marking at board scale (on-screen marking providers). The buyer's guide at evalezy.com/best-ai-copy-checking-software compares eleven tools." },
      { q: "Is Evalezy a plagiarism or AI-content checker?", a: "No. In India a \"copy\" is a student's answer sheet, and copy checking means marking it. Evalezy marks students' answers and returns the checked copy; it does not check for plagiarism or AI-written text." },
      { q: "Can it check typed answers from an online test?", a: "Yes. Long-answer questions typed in an online test (essays, letters, emails) are graded on format, content, organisation and language, with word limits. A typed answer takes about 20 seconds." },
    ],
  },
  {
    title: "Uploading copies",
    faqs: [
      { q: "Do I need a scanner?", a: "No. Phone photos combined into a PDF work. The sample copy on this site is a phone photo of a spiral notebook. Pages are straightened, cleaned and contrast-boosted before reading." },
      { q: "How many copies can I upload at once?", a: "Up to 200 PDFs per upload, one file per student, up to 60 MB each. Copies up to 40 pages are read in full." },
      { q: "How does it know which copy belongs to which student?", a: "It reads the name, roll number and class or section written at the top of the first page (or the second page's header) and matches it to the students in that assessment. If there is no name, the match is weak, or two students are close, it does not guess: the copy waits for you to pick the student or skip it." },
      { q: "What if a copy is unreadable?", a: "If most pages are too blurred, dark or blank to read, the check fails with a clear message and you are not charged. Re-scan and upload it again." },
      { q: "Can students upload their own answer sheets?", a: "Yes. In an online test set to manual evaluation, students upload their answer sheet as a PDF. You can check every submitted copy with one click, or switch on auto-check so each copy is checked as soon as it is submitted." },
      { q: "How long does it take?", a: "Usually 1 to 8 minutes per copy, with several copies checked in parallel. The first results appear in about 10 minutes; 100 copies take roughly 2 to 3 hours. You get a bell alert and an email when a batch is done." },
    ],
  },
  {
    title: "Teachers, students and results",
    faqs: [
      { q: "Can we choose the handwriting and pen colour on the checked copy?", a: "Yes. Before checking, pick the AI's pen in Settings (dashboard: Settings → Assessment; app: Settings): handwriting (Teacher, Natural, Scrawled, Quick, Cursive or a classic print hand), ink (red, blue, green, black or any custom colour), how dark, and size. \"See how it will look\" draws a full sample page first. Every copy checked after you save uses that pen." },
      { q: "Can the AI highlight spelling and grammar mistakes?", a: "Yes, for answers written in English. Switch on \"Highlight spelling and grammar errors\" and each error is underlined on the copy with its correction and listed in the answer's feedback. No marks are deducted for it." },
      { q: "Can we fix the checked copy after changing marks?", a: "Yes. After you change marks, remarks or pen notes in review, press Update checked copy. The PDF is drawn again with your corrections; everything else stays where it was. You can keep the original pen or pick another for that copy." },
      { q: "Is there a mobile app?", a: "Yes. The Evalezy app is on the App Store for iPhone and on Google Play for Android. Create a test from the question paper, scan copies with the camera, check the whole class and share the checked copies as one zip." },
      { q: "Can teachers change the AI's marks?", a: "Yes, any mark on any question. The review screen shows the student's answer as read, the AI's feedback and the criteria breakdown. A mark a teacher edits is never overwritten, even if the copy is checked again." },
      { q: "When do students see their results?", a: "Only after a teacher presses Release Result. Until then students see \"Results pending\" and the marks are hidden on the server, not just in the app." },
      { q: "How do students get the checked copy?", a: "On release each student is emailed their checked copy as a PDF. If you have connected WhatsApp in Automations, you can send results there too." },
      { q: "Can I stop a check that is running?", a: "Yes. Stop it from the progress screen; it halts within seconds and a stopped check is not charged." },
    ],
  },
  {
    title: "Pricing",
    faqs: [
      { q: "How much does it cost?", a: `Plans are yearly. Each one is a pool of pages, valid for ${PLAN_MONTHS} months, that any number of teachers can use: ${PLANS.map((p) => `${p.name} ${inr(p.price_inr)} for ${num(p.credits)} pages (${perPageText(perPage(p))} a page)`).join("; ")}. AI reports for each student and each class are included in every plan. Without a plan, pay as you go at ${perPageText(EXTRA_CREDIT_INR)} a page.${setupLine} Prices exclude ${GST_PERCENT}% GST.` },
      { q: "Can we pay as we go, without a yearly plan?", a: `Yes. Pay as you go is ${perPageText(EXTRA_CREDIT_INR)} a page with no yearly fee. Buy any number of pages from ${num(MIN_TOP_UP_PAGES)} (${inr(MIN_TOP_UP_PAGES * EXTRA_CREDIT_INR)}) upward. Pages bought this way do not expire.${SETUP_FEE_INR > 0 ? ` Your first purchase also includes the one-time ${inr(SETUP_FEE_INR)} setup and support charge; later purchases are just the pages.` : ""} Prices exclude ${GST_PERCENT}% GST.` },
      ...(SETUP_FEE_INR > 0
        ? [{ q: "Is there a setup charge?", a: `Yes, once. Every new account pays a one-time setup and support charge of ${inr(SETUP_FEE_INR)} plus ${GST_PERCENT}% GST with its first payment, whatever it buys: any yearly plan, or the first pay-as-you-go pages. It covers training on the software, setting up the mobile app and one week of dedicated support. It is never charged again: not on renewals, upgrades or later top-ups. For example, ${PLANS[0].name}'s first year is ${inr(PLANS[0].price_inr)} + ${inr(SETUP_FEE_INR)} = ${inr(PLANS[0].price_inr + SETUP_FEE_INR)} and each renewal is ${inr(PLANS[0].price_inr)}; a first pay-as-you-go purchase of ${num(MIN_TOP_UP_PAGES)} pages is ${inr(MIN_TOP_UP_PAGES * EXTRA_CREDIT_INR)} + ${inr(SETUP_FEE_INR)} = ${inr(MIN_TOP_UP_PAGES * EXTRA_CREDIT_INR + SETUP_FEE_INR)}, and the next ${num(MIN_TOP_UP_PAGES)} pages are ${inr(MIN_TOP_UP_PAGES * EXTRA_CREDIT_INR)}. The free trial stays free with no card, and on Enterprise setup is part of the agreed price. Prices exclude GST.` }]
        : []),
      { q: "What is a copy, and how are pages counted?", a: `You are charged for the pages actually checked, so a 7-page copy uses 7 pages. To picture what a plan covers we show a copy as ${PAGES_PER_COPY} pages, front and back counted: ${PLANS.map((p) => `${num(p.credits)} pages is about ${num(copiesFor(p.credits))} copies`).join(", ")}. Your own copies may be shorter or longer. A long answer typed in an online test counts as 1 page.` },
      { q: "Are blank pages charged?", a: "No. In the dashboard and the app, blank pages are not counted. The Evaluation API is different: it charges the pages it quotes when the PDF is uploaded, blank pages included." },
      { q: "How long are a plan's pages valid?", a: `For ${PLAN_MONTHS} months. When you renew the plan, up to ${ROLLOVER_PERCENT}% of the pages you did not use carry over. Pages bought as pay as you go do not expire.` },
      { q: "What if we need more pages than our plan has?", a: `Add pages at your plan's own price per page plus ${TOP_UP_MARKUP_PERCENT}%. Or move up to a bigger plan and pay only the difference.` },
      { q: "Can we upgrade in the middle of the year?", a: "Yes. When you upgrade in the middle of the year you pay only the difference." },
      { q: "Is there a free trial?", a: `Yes. ${TRIAL_DAYS} days, with no card needed, for 1 teacher and ${TRIAL_CREDITS} free pages (about ${copiesFor(TRIAL_CREDITS)} copies). Sign up with Google or your email. When the trial ends, checking stops and your reports stay for 30 days.` },
      { q: "What happens when the trial ends?", a: `Checking stops when the ${TRIAL_DAYS} days end. Your tests, checked copies and reports stay in your account for 30 days; buy a plan or pages in the app within that time to carry on from where you stopped.` },
      { q: "Does my trial work carry over when I buy a plan?", a: "Yes. You buy the plan from the same account, so every test, checked copy and report from the trial stays where it is. The plan's pages are added as soon as the payment goes through." },
      { q: "What is not charged?", a: "Failed checks, stopped checks and unreadable copies are free. Blank pages are not counted. Reading names and matching copies to students is free." },
      { q: "Is a re-check charged?", a: "Yes. Re-checking a copy runs a fresh check and replaces the marks, so it is billed again. Teacher edits are free and are kept." },
      { q: "Are AI reports charged separately?", a: "Not on a yearly plan: AI reports for each student and for the class are included. On pay as you go and the free trial they use pages, for example 10 pages for a class report, and so does reading a question paper." },
      { q: "How many teachers can use a plan?", a: "Any number. A plan is a pool of pages, and no plan limits the number of teachers. The free trial is for 1 teacher." },
      { q: "Is the API priced differently?", a: `The API counts in credits: 1 credit is 1 page, and a credit costs ₹${PRICE_INR} in India (excluding GST) or $${PRICE_USD} elsewhere. A handwritten PDF is charged 1 credit per page, blank pages included, because the API charges the pages it quotes at upload. A typed answer counts as 1 page (1 credit) for each non-blank long answer, and objective answers are free. The price is fixed and quoted before grading; failed and cancelled copies are not charged, and re-evaluating a copy is charged again. Details at docs.evalezy.com/platform/pricing.` },
      { q: "How do we pay, and do we get a GST invoice?", a: `Plans and pages are bought online in the app and paid through Razorpay: UPI, cards or net banking. You get a GST invoice. If you have a coupon code from our team, enter it at checkout; it applies to that payment. Prices on this site exclude ${GST_PERCENT}% GST.` },
      { q: "Is there an Enterprise plan?", a: `Yes, for ${num(ENTERPRISE.pages)} pages a year or more: from ${inr(ENTERPRISE.from_price_inr)} a ${planPeriod()}, from ${perPageText(ENTERPRISE.from_per_page_inr)} a page. The price is agreed with us, not bought online, so talk to us before your exam window.` },
      { q: "Can we get a printer for our school, or have your team do the checking on site?", a: `Yes. ${ONSITE.name} is an add-on to any plan. The OnSite kit is an all-in-one printer that scans and prints, with setup, for ${inr(ONSITE.kit_inr)} plus GST, paid once on top of your plan. It is included at no extra cost with ${[...PLANS.filter((p) => ONSITE.kit_included_in.includes(p.key)).map((p) => p.name), "Enterprise"].join(" and ")}. Scan the copies on it, Evalezy checks them online, and you print the checked copies on the same printer. For a visit, a member of our team comes to your school for a day and does the scanning, checking and printing: ${inr(ONSITE.visit_inr)} a day, or ${ONSITE.visit_pack.days} days for ${inr(ONSITE.visit_pack.price_inr)}, plus GST. OnSite is sold through a demo call, not online: book one at evalezy.com/onsite.` },
    ],
  },
  {
    title: "API and data",
    faqs: [
      { q: "Is there an API?", a: `Yes. With the Evaluation API your own system creates an exam with its questions and rubrics, uploads each answer sheet as a PDF (or sends typed answers), and reads back question-wise marks, reasons, feedback and the checked copy. You poll for results (there are no webhooks yet), and marks stay drafts until you finalize them. We switch it on per institute: write to ${SALES_EMAIL} or request access on the demo page. Full docs at docs.evalezy.com.` },
      { q: "Who can see the answer sheets?", a: "Copies and marks live inside your institute's account. Students see their own results only after release. See the data and privacy page for details." },
      { q: "Who is behind Evalezy?", a: "Evalezy is built by the team behind Vacademy (Vidyayatan Technologies), a learning and assessment platform used by schools, online academies and training institutes across 5 countries. Evalezy is the AI checking engine of that platform, offered on its own." },
    ],
  },
];

export const ALL_FAQS: Faq[] = FAQ_GROUPS.flatMap((g) => g.faqs);

const pick = (q: string) => {
  const f = ALL_FAQS.find((x) => x.q === q);
  if (!f) throw new Error(`FAQ not found: ${q}`);
  return f;
};

export const HOME_FAQS: Faq[] = [
  pick("How is Evalezy different from other AI copy checking tools?"),
  pick("How accurate is it?"),
  pick("Can teachers change the AI's marks?"),
  pick("Do I need a scanner?"),
  pick("How does it know which copy belongs to which student?"),
  pick("What about diagrams, maps and graphs?"),
  pick("How long does it take?"),
  pick("What is not charged?"),
  pick("Is there an API?"),
];

/** Every pricing answer, in the order of the Pricing group above. */
export const PRICING_FAQS: Faq[] = FAQ_GROUPS.find((g) => g.title === "Pricing")!.faqs;

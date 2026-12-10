import trialOffer from "@/content/trialOffer.json";

/**
 * Site constants and the registry of hand-written pages. Data-driven pages
 * (audiences, comparisons, blog posts) live in src/content and are merged in
 * src/lib/routes.ts, which feeds the sitemap, footer and llms-full.txt.
 */
export const SITE = "https://evalezy.com";
export const SITE_NAME = "Evalezy";
/** Social card image for every page (a page-level openGraph replaces the layout's, so pass this explicitly). */
export const OG_IMAGES = [{ url: "/og.png", width: 1200, height: 630, alt: "An answer sheet checked by Evalezy, with ticks, crosses and the total circled" }];
export const COMPANY = "Vidyayatan Technologies LLP";
export const TAGLINE = "AI answer-sheet checking that looks like a teacher's red pen.";

/** Pay-as-you-go price per checked page, and the API's price outside India (see docs/PRODUCT_FACTS.md). */
export const PRICE_INR = 1;
export const PRICE_USD = 0.01;

export const WHATSAPP_NUMBER = "919993336616";
export const WHATSAPP_DISPLAY = "+91 99933 36616";
/** Mailbox must exist before launch (README → Before launch). */
export const SALES_EMAIL = "hello@evalezy.com";
/** Booking page for "Book a demo". Empty = every CTA goes to the /demo/ form. */
export const BOOKING_URL = "";
/** Where existing customers sign in: the Evalezy web app (same accounts as the Vacademy admin dashboard). */
export const LOGIN_URL = "https://evalezy.vacademy.io/login";
/** Self sign-up: a {TRIAL_DAYS}-day trial without a card. Runs on the same host as LOGIN_URL. */
export const SIGNUP_URL = "https://evalezy.vacademy.io/signup/start";
/** Trial days and the AI credits each new sign-up gets, as set on the health dashboard (Products → Evalezy).
 *  scripts/trial-offer.mjs refreshes the JSON before every build; useTrialOffer() updates key buttons live. */
export const TRIAL_DAYS: number = trialOffer.trial_days;
/** 1 credit checks 1 handwritten page. */
export const TRIAL_CREDITS: number = trialOffer.demo_credits;
export const OFFER_API = "https://backend-stage.vacademy.io/admin-core-service/public/product/v1/evalezy/offer";
/** Evalezy app on the App Store (iPhone, live 7 Nov 2026), listed as "Evalezy: AI Copy Checking". */
export const APP_STORE_URL = "https://apps.apple.com/in/app/evalezy-ai-copy-checking/id6831890999";
/** Evalezy app on Google Play (Android, public since 30 Nov 2026), listed as "Evalezy". */
export const PLAY_STORE_URL = "https://play.google.com/store/apps/details?id=io.evalezy.app";
export interface Plan {
  key: string;
  name: string;
  /** Price for one plan period, in rupees, before GST. */
  price_inr: number;
  /** Pages included for the plan period (1 AI credit checks 1 page). */
  credits: number;
  /** Teachers who can use it; null = any number (every page-pool plan). */
  users: number | null;
}
/** Paid plans, plan length and extra-credit price: set on the health dashboard (Products → Evalezy → Pricing). */
export const PLANS: Plan[] = trialOffer.plans;

/*
 * Pricing rules (owner, 30 Nov 2026; docs/PRODUCT_FACTS.md "Pricing"). Plans are yearly pools of
 * pages; billing is by the page actually checked. These are not on the health dashboard.
 */
/** A "copy" is shown as this many pages (front and back counted), only to picture what a plan covers. */
export const PAGES_PER_COPY = 12;
/** A plan holder adds pages at the plan's own per-page price plus this much. */
export const TOP_UP_MARKUP_PERCENT = 15;
/** Fewest pages one pay-as-you-go or top-up purchase can be. */
export const MIN_TOP_UP_PAGES = 500;
/** Up to this share of a plan's unused pages carries over when the plan is renewed. */
export const ROLLOVER_PERCENT = 20;
export const GST_PERCENT = 18;
/** Enterprise: a price agreed with us, never bought online. */
export const ENTERPRISE = { from_per_page_inr: 0.4, from_price_inr: 1000000, pages: 2500000 } as const;
/** Pages a student writes in a year, for the "how many students" estimates on /pricing/. */
export const PAGES_PER_STUDENT = { school: 250, college: 320, coaching: 320 } as const;

/** About how many 12-page copies a number of pages checks, rounded down. */
export const copiesFor = (pages: number): number => {
  const copies = Math.floor(pages / PAGES_PER_COPY);
  if (copies >= 1000) return Math.floor(copies / 100) * 100;
  if (copies >= 100) return Math.floor(copies / 10) * 10;
  return Math.max(0, copies);
};
/** A plan's price for one page, in rupees. */
export const perPage = (p: Pick<Plan, "price_inr" | "credits">): number => (p.credits > 0 ? p.price_inr / p.credits : 0);
/**
 * ₹0.71, ₹1: a per-page price, rounded half up to the paisa. Rounds on (rupees × 100) cleaned to 6 places,
 * because 0.5 × 1.15 is stored as 0.57499… and toFixed(2) would show ₹0.57 for a ₹0.575 top-up.
 */
export const perPageText = (rupees: number): string => {
  const p = Math.round(Number((rupees * 100).toFixed(6)));
  return p % 100 === 0 ? `₹${p / 100}` : `₹${(p / 100).toFixed(2)}`;
};
export const PLAN_MONTHS: number = trialOffer.plan_validity_months;
export const EXTRA_CREDIT_INR: number = trialOffer.extra_credit_price_inr;
/**
 * One-time setup and support charge (owner, 4 Dec 2026), in rupees before GST: training, mobile app setup and a
 * week of dedicated support. Charged once per account with the first payment (any yearly plan or the first
 * pay-as-you-go pages), never on renewals, upgrades or later top-ups. The free trial stays free; Enterprise has
 * it in the agreed price. From the offer API's setup_fee_inr (null there = none, 0 here); 5,000 if the key is missing.
 */
const setupFee = (trialOffer as { setup_fee_inr?: number | null }).setup_fee_inr;
export const SETUP_FEE_INR: number = setupFee === undefined ? 5000 : setupFee ?? 0;
/** "year" for 12 months, else "N months". */
export const planPeriod = (months: number = PLAN_MONTHS) => (months === 12 ? "year" : months === 1 ? "month" : `${months} months`);
export const cheapestPlan = (plans: Plan[] = PLANS) => plans.reduce((a, b) => (b.price_inr < a.price_inr ? b : a), plans[0]);
/**
 * Evalezy OnSite (owner, 30 Nov 2026): an add-on to any plan, not a plan of its own. The kit is an
 * all-in-one printer (scan + print) with setup, paid once; a visit is a member of our team at the
 * school for a day. Sold through a demo, not online (the online checkout never asks for a delivery
 * address). Facts: docs/PRODUCT_FACTS.md.
 */
export const ONSITE = {
  name: "Evalezy OnSite",
  /** The kit, once, on top of any plan. */
  kit_inr: 49000,
  /** Plans (by key) that include the kit at no extra cost; Enterprise does too. */
  kit_included_in: ["scale"] as readonly string[],
  /** One day of our team at the school: scanning, checking and printing. */
  visit_inr: 15000,
  visit_pack: { days: 5, price_inr: 60000 },
} as const;
/** source= on app links when the visit has no known source (a direct visit). */
export const DEFAULT_SOURCE = "website";
/** Free trial sign-up (plan= only tells sign-up which plan interested them; it stays a trial). */
export const signupHref = (plan?: string) =>
  `${SIGNUP_URL}?product=evalezy&source=${DEFAULT_SOURCE}${plan ? `&plan=${encodeURIComponent(plan)}` : ""}`;
/** "Buy <plan>": sign up (or log in) first, then the app opens that plan's checkout (buy=). */
/** One-screen demo: name, email and phone, no code, straight into the app. Same host as LOGIN_URL. */
export const DEMO_URL = "https://evalezy.vacademy.io/demo";
export const demoHref = (source = DEFAULT_SOURCE) => `${DEMO_URL}?product=evalezy&source=${encodeURIComponent(source)}`;
export const buyHref = (plan: string) => `${signupHref(plan)}&buy=${encodeURIComponent(plan)}`;

/** Evaluation API (live since 2 Oct 2026) and its developer docs (Mintlify). Facts: src/content/api.ts. */
export const API_BASE = "https://api.evalezy.com/v1";
export const DOCS_URL = "https://docs.evalezy.com";

export const bookHref = () => BOOKING_URL || "/demo/";
export const whatsappHref = (text = "Hi, I'd like to see Evalezy check a few of our answer sheets.") =>
  `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`;

export const PRIVACY_URL = "/privacy/";
export const TERMS_URL = "https://vacademy.io/terms-of-service";

export type PageGroup = "product" | "resource" | "company";

export interface SitePage {
  path: string;
  /** Short label for nav/footer. */
  label: string;
  /** <title> without the site suffix. */
  title: string;
  description: string;
  group: PageGroup;
}

export const PAGES: SitePage[] = [
  // Product
  { path: "/copy-checking-software/", label: "Copy checking software", group: "product", title: "Copy Checking Software: Check Answer Copies with AI", description: "AI copy checking software for schools, coaching and colleges. Upload scanned or phone-photographed copies; get each one checked in red pen. Free trial." },
  { path: "/how-it-works/", label: "How it works", group: "product", title: "How AI Answer Sheet Checking Works, Step by Step", description: "From question paper to released results: how Evalezy reads handwritten copies, matches students, marks against one scheme and returns red-pen copies." },
  { path: "/checked-copy/", label: "Red-pen checked copy", group: "product", title: "AI-Checked Answer Copies That Look Teacher-Checked", description: "Evalezy returns the student's own copy with ticks, crosses, notes, marks per question and the total circled, in a handwriting-style red pen. Not a score table." },
  { path: "/bulk-upload/", label: "Bulk upload & student matching", group: "product", title: "Bulk Answer Sheet Upload and Student Matching", description: "Upload up to 200 scanned answer sheets at once. Evalezy reads each student's name and roll number, matches the copy to your class list and never guesses." },
  { path: "/question-paper-import/", label: "Question paper import", group: "product", title: "Turn a Question Paper PDF into a Gradable Test", description: "Upload the question paper and Evalezy reads it into questions with marks, ready for AI checking. No retyping, no setting up questions one by one." },
  { path: "/marking-scheme/", label: "AI marking scheme", group: "product", title: "AI Marking Scheme Generator or Your Own Rubric", description: "Evalezy drafts a marking scheme for every question, with criteria that add up to the marks. Edit it, replace it or add a model answer. One scheme for all." },
  { path: "/teacher-review/", label: "Teacher review & release", group: "product", title: "Teacher Review: Approve AI Marks Before Release", description: "AI marks land as a draft. Teachers see each answer, the feedback and the criteria, change any mark, then release results. Edited marks are never overwritten." },
  { path: "/typed-answers/", label: "Typed essays & long answers", group: "product", title: "AI Essay Grading for Online Long-Answer Questions", description: "Evalezy also grades essays, letters and emails typed in an online test, on format, content, organisation and language, with word limits and a teacher review." },
  { path: "/app/", label: "Evalezy mobile app", group: "product", title: "Evalezy App: Check Answer Sheets on Your Phone", description: "The Evalezy app for iPhone and Android: create the test from the paper, photograph each copy, check the class with AI and share the checked copies." },
  { path: "/onsite/", label: "Evalezy OnSite", group: "product", title: "Evalezy OnSite: A Printer That Scans, AI Checks and Prints Copies", description: `Evalezy OnSite: an all-in-one printer for your school, added to any Evalezy plan for ₹${ONSITE.kit_inr.toLocaleString("en-IN")} once + GST. Scan answer sheets, Evalezy checks them, print the red-pen copies.` },
  { path: "/api/", label: "Evaluation API", group: "product", title: "Answer Sheet Evaluation API for Developers", description: "Grade handwritten copies and typed long answers from your own exam system: upload PDFs, read question-wise marks and the checked copy. Docs at docs.evalezy.com." },
  { path: "/api/sandbox/", label: "API sandbox", group: "product", title: "Evaluation API Sandbox: Try the Whole Flow in Your Browser", description: "Click through the Evalezy Evaluation API without writing code: upload a question paper, create the exam, send answer sheets, follow the checking, read marks and make AI reports. Simulated, no credits used." },
  { path: "/pricing/", label: "Pricing", group: "product", title: `Pricing: Plans From ₹${cheapestPlan().price_inr.toLocaleString("en-IN")} a ${planPeriod()[0].toUpperCase()}${planPeriod().slice(1)}, or ₹${EXTRA_CREDIT_INR} a Page`, description: `Evalezy yearly plans include a pool of pages: ${PLANS.map((p) => `${p.name} ₹${p.price_inr.toLocaleString("en-IN")} for ${p.credits.toLocaleString("en-IN")} pages`).join(", ")}. Or pay as you go at ₹${EXTRA_CREDIT_INR} a page. Free ${TRIAL_DAYS}-day trial.` },
  { path: "/side-by-side/", label: "AI vs teacher: one copy", group: "product", title: "AI vs Teacher: One Answer Copy, Checked Twice", description: "One maths copy checked by a teacher and by Evalezy, page by page. Evalezy caught 2 slips the teacher ticked; the teacher caught 5 answers it misread." },
  { path: "/sample/", label: "See a checked copy", group: "product", title: "Sample: A Real Answer Sheet Checked by Evalezy", description: "A real 7-page Class IX Social Science copy checked by Evalezy: ticks, crosses, corrections, half marks, margin notes and a circled total of 38/80." },
  { path: "/samples/", label: "Checked copies", group: "product", title: "Checked Answer Copies: CBSE, State Boards and Indian Languages", description: "Handwritten answer copies checked by Evalezy with their question papers: CBSE and state boards, in English, Hindi, Sanskrit, Kannada and Gujarati, with teacher feedback." },
  // Resources
  { path: "/for/", label: "Who it's for", group: "resource", title: "Who Uses Evalezy: Schools, Coaching, Colleges", description: "How schools, coaching institutes, UPSC answer-writing programs, colleges, exam bodies and edtech platforms use AI to check handwritten answer sheets." },
  { path: "/compare/", label: "Compare", group: "resource", title: "Evalezy vs Acadine, Eklavvya, Gradescope and More", description: "Sourced comparisons of Evalezy with Acadine, Eklavvya, Gradescope, CoGrader, CrazyGoldFish, OSM, ChatGPT and checking by hand, incl. when the other is better." },
  { path: "/tutorials/", label: "Video tutorials", group: "resource", title: "Evalezy Video Tutorials: Step-by-Step How-To Guide", description: "Short videos with voice and captions for every step in Evalezy: sign up, create a test from the question paper, scan copies, AI check, download the checked copies, set your pen." },
  { path: "/case-studies/", label: "Case studies", group: "resource", title: "Case Studies: Real Answer Copies Checked by AI", description: "Real, unedited answer copies checked by Evalezy: a maths copy checked by a teacher and by AI, and a Class IX copy shot on a phone. Every mark shown." },
  { path: "/research/", label: "Research", group: "resource", title: "Evalezy Research: Data on Answer Sheet Evaluation", description: "Sourced, downloadable research on how answer sheets are checked: AI evaluation, on-screen marking and AI grading tools, what each does and what it costs." },
  { path: "/blog/", label: "Blog", group: "resource", title: "The Evalezy Blog: Assessment and AI Checking Guides", description: "Practical guides for teachers and exam heads: faster copy checking, marking schemes, scanning answer sheets, fair marking and using AI with control." },
  { path: "/faq/", label: "FAQ", group: "resource", title: "Evalezy FAQ: AI Answer Sheet Checking Questions", description: "Straight answers on AI copy checking: accuracy and control, handwriting, maths, diagrams, languages, scanning, pricing, privacy, matching and the API." },
  { path: "/security/", label: "Data & privacy", group: "resource", title: "Data, Privacy and Control in AI Copy Checking", description: "How Evalezy handles answer sheets and marks, who sees what and when, why the AI never publishes a result, and what we do not claim." },
  // Company
  { path: "/about/", label: "About", group: "company", title: "About Evalezy: AI Copy Checking by Vacademy", description: "AI answer-sheet checking from the team behind Vacademy, built to give teachers back the hours spent checking copies, without taking away the red pen." },
  { path: "/demo/", label: "Book a demo", group: "company", title: "Book an Evalezy Demo or Request API Access", description: "See Evalezy check answer sheets like yours in a 20-minute demo, or request Evaluation API access. Tell us how many copies you check." },
  { path: "/privacy/", label: "Privacy policy", group: "company", title: "Evalezy Privacy Policy", description: "What the Evalezy app and website collect, why, who it is shared with, how long it is kept, and the choices you have." },
  { path: "/delete-account/", label: "Delete account", group: "company", title: "Delete Your Evalezy Account", description: "How to delete your Evalezy account in the app or by email, what is deleted, what is kept, and for how long." },
];

export const byGroup = (g: PageGroup) => PAGES.filter((p) => p.group === g);
export const findPage = (path: string) => PAGES.find((p) => p.path === path);

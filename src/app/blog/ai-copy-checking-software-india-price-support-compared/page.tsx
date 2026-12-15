import Link from "next/link";
import { BlogShell, postMetadata, Callout, Table, WhereEvalezyFits, Sources } from "@/components/BlogShell";
import { VENDORS } from "@/app/research/data/landscape";
import {
  ENTERPRISE,
  EXTRA_CREDIT_INR,
  GST_PERCENT,
  MIN_TOP_UP_PAGES,
  ONSITE,
  PAGES_PER_COPY,
  PAGES_PER_STUDENT,
  PLANS,
  SALES_EMAIL,
  SETUP_FEE_INR,
  TOP_UP_MARKUP_PERCENT,
  TRIAL_CREDITS,
  TRIAL_DAYS,
  WHATSAPP_DISPLAY,
  bookHref,
  whatsappHref,
  cheapestPlan,
  copiesFor,
  perPage,
  perPageText,
  type Plan,
} from "@/lib/site";

const SLUG = "ai-copy-checking-software-india-price-support-compared";
export const metadata = postMetadata(SLUG);

/** Read date of every vendor fact below (scripts/research/india-ai.json, "support" and "pricing.checked"). */
const READ = "2026-11-30";

const num = (n: number) => Math.round(n).toLocaleString("en-IN");
const inr = (n: number) => `₹${num(n)}`;
const starter = cheapestPlan();
const lowest = Math.min(...PLANS.map(perPage));
const highest = Math.max(...PLANS.map(perPage));
const payg = perPageText(EXTRA_CREDIT_INR);
const kitPlans = [...PLANS.filter((p) => ONSITE.kit_included_in.includes(p.key)).map((p) => p.name), "Enterprise"].join(" and ");

/** A plan holder's price for extra pages: the plan's per-page price + the top-up markup, never above pay as you go. */
const topUpRate = (p: Plan) => Math.min(EXTRA_CREDIT_INR, Math.round(perPage(p) * (100 + TOP_UP_MARKUP_PERCENT) * 100) / 10000);

/** Cheapest way to buy a year's pages on Evalezy: pay as you go, or a plan plus extra pages. */
function cheapestBuy(pages: number) {
  let best = { name: "pay as you go", plan: null as Plan | null, extra: pages, rate: EXTRA_CREDIT_INR, total: pages * EXTRA_CREDIT_INR };
  for (const p of PLANS) {
    const short = Math.max(0, pages - p.credits);
    const extra = short > 0 ? Math.max(short, MIN_TOP_UP_PAGES) : 0;
    const rate = topUpRate(p);
    const total = p.price_inr + extra * rate;
    if (total < best.total) best = { name: p.name, plan: p, extra, rate, total };
  }
  return best;
}

/** How a cheapest buy is made up, in words: "Starter (₹25,000 for 35,000 pages) + 2,500 pages at ₹0.82". */
function buyText(b: ReturnType<typeof cheapestBuy>) {
  if (!b.plan) return `${num(b.extra)} pages at ${payg}`;
  const base = `${b.plan.name} (${inr(b.plan.price_inr)} for ${num(b.plan.credits)} pages)`;
  return b.extra > 0 ? `${base} + ${num(b.extra)} pages at ${perPageText(b.rate)}` : base;
}

// Worked examples: EddyOwl's published licences (up to 150 and up to 1,000 students) against Evalezy at the
// pages a school student writes in a year by our /pricing/ estimate.
const PER_STUDENT = PAGES_PER_STUDENT.school;
const small = cheapestBuy(150 * PER_STUDENT);
const large = cheapestBuy(1000 * PER_STUDENT);
const hundredCopies = 100 * PAGES_PER_COPY;

/** Capabilities documented, out of 14, from the landscape research. */
const breadth = (name: string) => VENDORS.find((v) => v.name === name)?.breadth ?? 0;

export default function Page() {
  return (
    <BlogShell
      slug={SLUG}
      takeaways={[
        `Of the six AI copy-checking tools compared here, two publish prices: Evalezy (yearly page plans from ${inr(starter.price_inr)}, or ${payg} a page) and EddyOwl (from ₹5,000 a month per institution). Acadine, Eklavvya, Chanakya AI and DeepGrade quote after a demo or pilot.`,
        `Worked from published prices, 150 school students cost about ${inr(small.total / 150)} each a year on Evalezy and ₹400 on EddyOwl’s Starter licence. At 1,000 students it is ₹150 on EddyOwl’s yearly Professional licence and about ${inr(large.total / 1000)} on Evalezy.`,
        "On support, Chanakya AI documents the most hands-on pilot, Eklavvya gives Enterprise customers an account manager, and Evalezy sells an OnSite visit by its team.",
        "For Hindi or other Indian-language answers, Acadine and Eklavvya document support today. Evalezy is built and tested on English copies.",
        "No vendor here, Evalezy included, publishes support response times. Ask for them in writing before you sign.",
      ]}
      toc={[
        { id: "how", label: "How we compared" },
        { id: "price", label: "Price compared" },
        { id: "cost", label: "Cost per copy and per student" },
        { id: "support", label: "Support compared" },
        { id: "capabilities", label: "What each one checks" },
        { id: "tools", label: "Each tool, and when it is the better choice" },
        { id: "choose", label: "How to choose" },
      ]}
      faqs={[
        {
          q: "Which AI copy checking software in India publishes its price?",
          a: `Of the tools compared here, Evalezy and EddyOwl, as of 30 November 2026: Evalezy from ${inr(starter.price_inr)} a year for ${num(starter.credits)} pages or ${payg} a page (excluding GST), EddyOwl from ₹5,000 a month per institution. Acadine, Chanakya AI and DeepGrade quote; Eklavvya’s AI evaluation is in its quoted Enterprise plan.`,
        },
        {
          q: "How much does AI copy checking cost per answer sheet?",
          a: `On Evalezy, a ${PAGES_PER_COPY}-page copy costs at most ${inr(PAGES_PER_COPY * EXTRA_CREDIT_INR)} pay as you go (blank pages are not counted), or ${perPageText(highest)} to ${perPageText(lowest)} a page on a yearly plan. EddyOwl’s flat licence makes its cost per copy depend on how many tests you run. The others do not publish a price.`,
        },
        {
          q: "Which tools give a free trial or pilot?",
          a: `Evalezy: ${TRIAL_DAYS} days, ${TRIAL_CREDITS} free pages, no card. EddyOwl: 14 or 30 days (its pages differ). Eklavvya: 100 papers free for coaching institutes. Chanakya AI: a free pilot on one real test. DeepGrade: a trial button without published terms. Acadine: none published.`,
        },
        {
          q: "Can a vendor come to our school and do the scanning?",
          a: `Evalezy OnSite is a paid add-on: a printer that scans and prints (${inr(ONSITE.kit_inr)} once, included with ${kitPlans}) and our team at your school for ${inr(ONSITE.visit_inr)} a day or ${ONSITE.visit_pack.days} days for ${inr(ONSITE.visit_pack.price_inr)}, plus GST; teachers still release the marks. Chanakya AI’s Managed plan lists printing, collection and scanning as handled. The others publish no on-site help.`,
        },
        {
          q: "Do these prices include GST?",
          a: `Evalezy’s prices exclude ${GST_PERCENT}% GST and come with a GST invoice. The other vendors’ pages do not say, so ask for a quote with tax shown.`,
        },
      ]}
    >
      <p>
        Several AI tools that check handwritten answer copies for Indian schools and coaching institutes appeared or
        grew in 2025 and 2026, and their feature pages look alike. What separates them is what you pay and who helps
        when the first test goes wrong. This post compares five you are likely to shortlist with Evalezy on those two
        things, with a short note on what each checks.
      </p>

      <h2 id="how">How we compared</h2>
      <Callout title="Sources and read date" tone="info">
        <p>
          We read each vendor’s own pricing, contact and help pages on 30 November 2026 and added the facts to our{" "}
          <Link href="/research/ai-answer-sheet-evaluation-landscape-2026/">evaluation landscape research</Link>,
          which now scores {VENDORS.length} tools on the same 14 capabilities. “Not published” means we could not find
          it on the vendor’s pages, not that it does not exist. We make Evalezy, so check our claims on the{" "}
          <Link href="/pricing/">pricing page</Link> and the <Link href="/sample/">sample copy</Link>.
        </p>
      </Callout>
      <p>
        The five: <strong>Acadine</strong> (an institute suite for coaching and schools, claiming 200+ institutes),{" "}
        <strong>Eklavvya</strong> (on-screen marking with AI, with an offer for coaching institutes),{" "}
        <strong>EddyOwl</strong> (AI grading of handwritten work for Indian schools and colleges),{" "}
        <strong>Chanakya AI</strong> (launched in Delhi in July 2025) and <strong>DeepGrade</strong> by Smartail
        (which announced a partnership in February 2026 to reach over 3,000 schools and universities).
      </p>

      <h2 id="price">Price compared</h2>
      <Table
        caption="Published prices, read 30 November 2026. Evalezy figures are from evalezy.com/pricing."
        head={["Tool", "How it charges", "Published price", "Free trial or pilot", "GST"]}
        rows={[
          ["Evalezy", "Yearly pool of pages, or pay as you go by the page checked", `${inr(starter.price_inr)} a year for ${num(starter.credits)} pages (${perPageText(perPage(starter))} a page), down to ${perPageText(lowest)} a page on larger plans; ${payg} a page with no yearly fee${SETUP_FEE_INR > 0 ? `; a one-time ${inr(SETUP_FEE_INR)} setup and support charge with the first payment` : ""}`, `${TRIAL_DAYS} days, ${TRIAL_CREDITS} pages, no card`, `Excluded (${GST_PERCENT}%)`],
          ["EddyOwl", "Flat licence per institution, capped by teachers and students", "₹5,000 a month (5 instructors, 150 students); ₹15,000 a month or ₹1,50,000 a year (25 instructors, 1,000 students); Enterprise custom", "Yes: 14 days (pricing page) or 30 days (institutions page)", "Not stated"],
          ["Eklavvya", "Annual subscription in exam credits; AI evaluation is an Enterprise feature", "Not published for AI evaluation (the free plan of 25 exam credits has none)", "Pilot of 100 papers free (coaching page)", "Not stated"],
          ["Acadine", "Subscription agreed per institution", "Not published; book a demo", "Not published", "Not stated"],
          ["Chanakya AI", "Pilot, then a Platform or Managed plan", "Not published; set after the pilot", "Free pilot on one real assessment", "Not stated"],
          ["DeepGrade", "Quoted", "Not published; book a demo", "A “Start Free Trial” button, no terms published", "Not stated"],
        ]}
      />

      <h2 id="cost">Cost per copy and per student</h2>
      <p>
        Only Evalezy and EddyOwl publish enough to work out a cost: Evalezy by the page, EddyOwl by the month with a
        cap on students and teachers.
      </p>
      <h3>Per 100 copies</h3>
      <p>
        A copy here is {PAGES_PER_COPY} pages, front and back, so 100 copies = {num(hundredCopies)} pages. Evalezy pay
        as you go: {num(hundredCopies)} × {payg} = <strong>{inr(hundredCopies * EXTRA_CREDIT_INR)}</strong> at most,
        since blank pages are not counted; at the {starter.name} plan’s {perPageText(perPage(starter))} a page, about{" "}
        {inr(hundredCopies * perPage(starter))}. EddyOwl’s ₹5,000 a month equals {num(5000 / EXTRA_CREDIT_INR)} Evalezy
        pages, about {num(copiesFor(5000 / EXTRA_CREDIT_INR))} copies; above that many copies a month, within 150
        students and 5 instructors, EddyOwl’s Starter costs less than Evalezy pay as you go.
      </p>
      <h3>Per student a year</h3>
      <p>
        EddyOwl’s cost per student is at full use of its student cap. For Evalezy we use the {PER_STUDENT} pages a year
        our <Link href="/pricing/">pricing page</Link> estimates for a school student; fewer pages cost less.
      </p>
      <Table
        caption={`Before GST. Evalezy: the cheapest mix of a plan and extra pages (plan price + ${TOP_UP_MARKUP_PERCENT}%) or pay as you go.`}
        head={["Students", "EddyOwl (published licence)", "Evalezy at " + PER_STUDENT + " pages a student"]}
        rows={[
          ["150", "₹5,000 × 12 = ₹60,000 a year ÷ 150 = ₹400 a student (Starter, paid monthly)", `150 × ${PER_STUDENT} = ${num(150 * PER_STUDENT)} pages: ${buyText(small)} = ${inr(small.total)} ÷ 150 = ${inr(small.total / 150)} a student`],
          ["1,000", "₹1,50,000 a year ÷ 1,000 = ₹150 a student (Professional, yearly)", `1,000 × ${PER_STUDENT} = ${num(1000 * PER_STUDENT)} pages: ${buyText(large)} = ${inr(large.total)} ÷ 1,000 = ${inr(large.total / 1000)} a student`],
        ]}
      />
      <p>
        EddyOwl’s pages do not say whether pages or tests are limited within a licence. Evalezy plans have no teacher
        limit, and above {num(ENTERPRISE.pages)} pages a year the price is agreed with us, from{" "}
        {perPageText(ENTERPRISE.from_per_page_inr)} a page.
      </p>

      <h2 id="support">Support compared</h2>
      <Table
        caption="What each vendor documents publicly, read 30 November 2026."
        head={["Tool", "Before you buy", "Onboarding and help", "Channels", "On-site help"]}
        rows={[
          ["Evalezy", "Free trial; book a demo", "Video tutorials on the site and in the app; teachers review marks before release", `WhatsApp ${WHATSAPP_DISPLAY}; email ${SALES_EMAIL}`, `Evalezy OnSite (paid add-on): printer kit ${inr(ONSITE.kit_inr)} once; team visit ${inr(ONSITE.visit_inr)} a day`],
          ["EddyOwl", "Free trial; demo", "24-hour setup, a dedicated success manager and migration support (institutions page)", "Email; contact page says 24/7 support; email support on Starter, priority on Professional", "Not published"],
          ["Eklavvya", "30-minute demo; 100-paper pilot", "Team helps upload the first paper, set rubrics and train staff; most institutes running in 48 hours", "Phone, WhatsApp, email; technical support by email on Free and Professional, account manager on Enterprise", "Not published"],
          ["Acadine", "Demo form", "Docs at docs.acadine.ai; demo video", "Email support@acadine.ai; phone and WhatsApp support not published", "Not published"],
          ["Chanakya AI", "Free pilot", "45–60 minute training, weekly check-ins and a WhatsApp support group during the pilot", "Two phone lines, WhatsApp, email; Mon–Sat, 9 am–7 pm IST", "Managed plan lists printing, collection and scanning as handled"],
          ["DeepGrade", "Demo form", "Product demo, how-it-works and FAQ videos", "Email, phone and a support request form", "Not published"],
        ]}
      />
      <p>
        Nobody here, us included, publishes a support reply time. If it matters, ask for it in the order.
      </p>

      <h2 id="capabilities">What each one checks, in short</h2>
      <Table
        caption="From our landscape research. Score = capabilities documented out of 14 (yes 1, partial 0.5)."
        head={["Tool", "Score", "Indian-language answers", "Teacher reviews before release", "Student’s own copy marked up"]}
        rows={[
          ["Evalezy", `${breadth("Evalezy")}`, "No, English only for now", "Yes", "Yes, in red pen"],
          ["Eklavvya", `${breadth("Eklavvya")}`, "Yes, 8 languages", "Yes: accept, override, moderate", "Not described"],
          ["Chanakya AI", `${breadth("Chanakya AI")}`, "Not described (“English-medium” strengths)", "Yes", "Yes, red-pen annotation"],
          ["Acadine", `${breadth("Acadine")}`, "Yes: English, Hindi, Sanskrit", "Not described (results publish automatically)", "Not described"],
          ["EddyOwl", `${breadth("EddyOwl")}`, "Not described", "Partly: a review step", "Not described (PDF reports)"],
          ["DeepGrade", `${breadth("DeepGrade")}`, "Not described", "Partly: on-screen review by faculty", "Not described"],
        ]}
      />

      <h2 id="tools">Each tool, and when it is the better choice</h2>
      <h3>Acadine</h3>
      <p>
        An operating system for coaching institutes and schools: AI answer-sheet checking plus question papers, OMR,
        online tests, analytics and a white-label app. No published price or trial;
        support is by email and docs. <strong>Better choice when</strong> you want one vendor for the whole institute,
        or answers are in Hindi or Sanskrit.
      </p>
      <p><strong>Evalezy vs Acadine:</strong> Evalezy publishes its price and keeps marks as drafts until a teacher releases them; Acadine does more around the test. See <Link href="/compare/acadine/">the full comparison</Link>.</p>

      <h3>Eklavvya</h3>
      <p>
        On-screen marking with AI scores that examiners accept or override, built for universities; coaching
        institutes get a free 100-paper pilot and help with the first paper. AI evaluation is in the quoted
        Enterprise plan, which also lists an account manager and on-premise deployment. <strong>Better
        choice when</strong> answers are in one of its 8 Indian languages, you need blind evaluation with moderators,
        or you need on-premise software.
      </p>
      <p><strong>Evalezy vs Eklavvya:</strong> Evalezy returns the student’s own copy in red pen at a published price; Eklavvya covers more languages and university workflows. See <Link href="/compare/eklavvya/">the full comparison</Link>.</p>

      <h3>EddyOwl</h3>
      <p>
        AI grading of handwritten work with AI-drafted or uploaded rubrics and bulk grading, sold as a monthly or
        yearly licence per institution with a free trial. <strong>Better choice when</strong> you want a
        fixed monthly bill and your students write many pages, so a flat licence works out cheaper than paying by the
        page.
      </p>
      <p><strong>Evalezy vs EddyOwl:</strong> both publish prices; Evalezy charges only for pages checked and has no teacher cap, EddyOwl charges a flat fee per student band.</p>

      <h3>Chanakya AI</h3>
      <p>
        From Neurobridge Tech in Delhi: handwritten answers marked against your scheme with partial credit, red-pen
        annotation and teacher review before results go out. Prices come after a free pilot. <strong>Better choice when</strong> you want
        the most hands-on start (training, weekly check-ins, a WhatsApp group, phone lines with set hours) or want the
        vendor to run printing, collection and scanning for you.
      </p>
      <p><strong>Evalezy vs Chanakya AI:</strong> both mark against your scheme and return an annotated copy for teacher review; Evalezy publishes prices and has a self-serve trial, Chanakya AI starts with a supported pilot.</p>

      <h3>DeepGrade (Smartail)</h3>
      <p>
        AI grading of handwritten scripts alongside on-screen marking and OMR, from Smartail, with offices in
        Chennai, Bengaluru, Hyderabad and Dubai. No published price.{" "}
        <strong>Better choice when</strong> you want AI marking, faculty on-screen marking and OMR in one system, or
        you are a large group that will negotiate a contract.
      </p>
      <p><strong>Evalezy vs DeepGrade:</strong> Evalezy returns a red-pen checked copy and publishes prices; DeepGrade adds on-screen marking and OMR.</p>

      <p>Also read: <Link href="/blog/crazygoldfish-alternatives-ai-answer-evaluation-india/">CrazyGoldFish alternatives</Link> and <Link href="/blog/cograder-alternatives-ai-grading-handwritten-answer-sheets-india/">CoGrader alternatives for Indian schools</Link>.</p>
      <WhereEvalezyFits>
        <p>
          Evalezy fits schools and coaching institutes that check English handwritten copies after every test and want
          to know the cost before a sales call: <strong>{inr(starter.price_inr)} a year for {num(starter.credits)} pages,
          or {payg} a page</strong>, with failed, stopped and unreadable copies free and any number of teachers. AI does
          the first check, the teacher reviews and releases, and each student gets their own copy back in red pen.
        </p>
        <p>
          Help is on <a href={whatsappHref()}>WhatsApp</a>, by email and in
          the <Link href="/tutorials/">video tutorials</Link>; schools that want hands at the desk can add{" "}
          <Link href="/onsite/">Evalezy OnSite</Link>. Start with the {TRIAL_DAYS}-day trial ({TRIAL_CREDITS} pages,
          about {copiesFor(TRIAL_CREDITS)} copies) or <Link href={bookHref()}>book a demo</Link>.
        </p>
      </WhereEvalezyFits>

      <h2 id="choose">How to choose</h2>
      <ol>
        <li><strong>Check the language first.</strong> Hindi or regional-language copies point to Acadine or Eklavvya today; for Evalezy, send us samples before you plan on it.</li>
        <li><strong>Get every price in the same unit.</strong> Ask quoted vendors for a price per page or per copy at your yearly volume, with GST shown, and what failed or unreadable copies cost.</li>
        <li><strong>Count your pages, not just students.</strong> A flat licence suits heavy writers; paying by the page suits institutes whose volume swings between test weeks.</li>
        <li><strong>Ask who helps, how, and when.</strong> Which channel, which hours, a reply time in writing, and whether anyone will come on site.</li>
        <li><strong>Pilot on copies your teachers already marked.</strong> Run 30–50 through each tool and compare question by question. Our <Link href="/blog/ai-answer-sheet-evaluation-buyers-guide/">buyer’s guide</Link> has a checklist.</li>
      </ol>

      <Sources
        items={[
          { label: "Evalezy pricing", url: "https://evalezy.com/pricing/", checked: READ },
          { label: "EddyOwl pricing", url: "https://eddyowl.com/pricing/", checked: READ },
          { label: "EddyOwl for institutions (plans, trial, onboarding)", url: "https://eddyowl.com/products/institutions/", checked: READ },
          { label: "EddyOwl contact", url: "https://eddyowl.com/contact/", checked: READ },
          { label: "Eklavvya pricing", url: "https://www.eklavvya.com/pricing/", checked: READ },
          { label: "Eklavvya AI grading for coaching institutes (pilot, onboarding)", url: "https://www.eklavvya.com/ai-grading-coaching-institute/", checked: READ },
          { label: "Eklavvya contact", url: "https://www.eklavvya.com/contact-us/", checked: READ },
          { label: "Acadine terms (subscription pricing)", url: "https://www.acadine.ai/terms-and-conditions", checked: READ },
          { label: "Acadine documentation", url: "https://docs.acadine.ai/", checked: READ },
          { label: "Chanakya AI pricing and pilot", url: "https://aichanakya.in/pricing", checked: READ },
          { label: "Chanakya AI answer sheet checking", url: "https://aichanakya.in/product/checking", checked: READ },
          { label: "Chanakya AI contact", url: "https://aichanakya.in/contact", checked: READ },
          { label: "Chanakya AI launch press release (Tribune, 7 July 2025)", url: "https://www.tribuneindia.com/news/business/delhi-startup-launches-chanakya-ai-introducing-ai-teachers-that-analyses-answers-and-gives-smarter-feedback/", checked: READ },
          { label: "DeepGrade by Smartail", url: "https://smartail.ai/deepgrade-2/", checked: READ },
          { label: "Smartail contact", url: "https://smartail.ai/contact_us/", checked: READ },
          { label: "Smartail and Bharath Cloud partnership (Analytics India Magazine, 10 Feb 2026)", url: "https://analyticsindiamag.com/ai-news/smartail-ai-bharat-cloud-partner-to-push-ai-adoption-in-over-3000-indian-schools", checked: READ },
        ]}
      />
    </BlogShell>
  );
}

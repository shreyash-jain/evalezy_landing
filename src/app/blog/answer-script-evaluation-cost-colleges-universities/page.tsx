import { BlogShell, postMetadata, Callout, Table, WhereEvalezyFits, Sources } from "@/components/BlogShell";
import Link from "next/link";
import { ENTERPRISE, EXTRA_CREDIT_INR, GST_PERCENT, ONSITE, ROLLOVER_PERCENT, TOP_UP_MARKUP_PERCENT, perPage } from "@/lib/site";
import { POOL_PLANS, approx, buyText, cheapestWay, effectivePerPage, inr, num, paise, setupNote } from "@/lib/costGuide";

const SLUG = "answer-script-evaluation-cost-colleges-universities";
export const metadata = postMetadata(SLUG);

/*
 * Our assumptions (stated in the post): two semesters of five papers, each with one end-semester script and one
 * internal test, and the minutes a teacher spends on each by hand and in review.
 */
const SEMESTERS = 2;
const KINDS = [
  { key: "end", label: "End-semester script", perSem: 5, pages: 24, handMin: 20, reviewMin: 7 },
  { key: "internal", label: "Internal or mid-semester test", perSem: 5, pages: 8, handMin: 8, reviewMin: 3 },
];
const yearly = (k: (typeof KINDS)[number], field: "pages" | "handMin" | "reviewMin") => SEMESTERS * k.perSem * k[field];
const sum = (field: "pages" | "handMin" | "reviewMin", only?: string) => KINDS.filter((k) => !only || k.key === only).reduce((s, k) => s + yearly(k, field), 0);
const COPIES = KINDS.reduce((s, k) => s + SEMESTERS * k.perSem, 0);
const PAGES = sum("pages");
const INTERNAL_PAGES = sum("pages", "internal");
const HAND_MIN = sum("handMin");
const REVIEW_MIN = sum("reviewMin");
const END = KINDS[0];

/** Working hours in a year (our assumption) and the UGC entry pay for an Assistant Professor plus central DA. */
const HOURS_A_YEAR = 1600;
const AP_BASIC = 57700;
const DA = 0.63;
const AP_MONTHLY = AP_BASIC * (1 + DA);
const AP_HOURLY = (AP_MONTHLY * 12) / HOURS_A_YEAR;

const CASES = [
  { label: "Autonomous college, all exams", students: 3000, pages: 3000 * PAGES },
  { label: "Affiliated college, internal tests only", students: 3000, pages: 3000 * INTERNAL_PAGES },
  { label: "University, internal tests only", students: 20000, pages: 20000 * INTERNAL_PAGES },
  { label: "University, all exams", students: 20000, pages: 20000 * PAGES },
].map((c) => ({ ...c, buy: cheapestWay(c.pages) }));
const COLLEGE = CASES[0];
const AFFILIATED = CASES[1];
const UNI_INTERNAL = CASES[2];
const UNI_ALL = CASES[3];
const collegeSavedH = (3000 * (HAND_MIN - REVIEW_MIN)) / 60;
const uniSavedH = (20000 * (HAND_MIN - REVIEW_MIN)) / 60;
const scale = POOL_PLANS[POOL_PLANS.length - 1];
const kitWithCollegePlan = !!COLLEGE.buy.plan && ONSITE.kit_included_in.includes(COLLEGE.buy.plan.key);

export default function Page() {
  return (
    <BlogShell
      slug={SLUG}
      takeaways={[
        "The per-script fee is the small part of answer script evaluation. The large part is faculty time: at UGC entry pay plus DA, an Assistant Professor’s hour costs about " + inr(AP_HOURLY) + ".",
        `With our assumptions (${COPIES} copies and ${num(PAGES)} written pages per student a year), an autonomous college of 3,000 students checking every exam needs ${num(COLLEGE.pages)} pages: the ${buyText(COLLEGE.buy)}, ${inr(COLLEGE.buy.total)} a year before GST.`,
        `An affiliated college that checks only its internal tests needs ${num(AFFILIATED.pages)} pages: ${inr(AFFILIATED.buy.total)} a year.`,
        `A university of 20,000+ students checking every exam is in Enterprise territory: from ${inr(ENTERPRISE.from_price_inr)} a year for ${num(ENTERPRISE.pages)} pages, price agreed with us.`,
        "AI checking does not remove the examiner. It turns marking every answer into reviewing a marked script, which is where the hours come back.",
      ]}
      toc={[
        { id: "today", label: "What evaluation costs today" },
        { id: "pages", label: "How many pages a college checks" },
        { id: "college", label: "Cost for a college of 3,000 students" },
        { id: "university", label: "Cost for a university of 20,000+" },
        { id: "per-script", label: "Cost per script: remuneration vs AI" },
        { id: "faculty-hours", label: "Faculty hours given back" },
        { id: "fit", label: "Where AI checking fits, and where not" },
      ]}
      faqs={[
        {
          q: "How much do universities pay examiners per answer script?",
          a: "It is set by each university’s circulars and differs between universities. As reported in May 2023, Guru Nanak Dev University paid ₹18 per undergraduate and ₹21 per postgraduate answer sheet, and Panjab University ₹24 and ₹27. Check your own university’s current circular.",
        },
        {
          q: "What does AI checking cost per answer script?",
          a: `Evalezy charges by the page checked, and blank pages are not counted. A script with ${END.pages} written pages costs ${paise(END.pages * EXTRA_CREDIT_INR)} on pay as you go and ${paise(END.pages * perPage(scale))} at the ${scale.name} plan’s per-page price, before ${GST_PERCENT}% GST. Enterprise starts from ${paise(ENTERPRISE.from_per_page_inr)} a page.`,
        },
        {
          q: "Which plan fits a university of 20,000 students?",
          a: `Checking every exam for 20,000 students is about ${num(UNI_ALL.pages)} pages a year on our assumptions, above the ${num(ENTERPRISE.pages)} pages where Enterprise starts. Enterprise is agreed with us, not bought online. A university that starts with internal tests only needs about ${num(UNI_INTERNAL.pages)} pages.`,
        },
        {
          q: "Does AI checking replace the examiner?",
          a: "No. Evalezy never publishes a result. Marks land as a draft; the examiner reads the answers, changes any mark and releases the result. A mark the examiner edits is never overwritten by a later AI run.",
        },
        {
          q: "Can AI checking be used for blind evaluation?",
          a: "Evalezy matches each copy to a student by the name and roll number on the first page. If your evaluation must be blind, with masked identities, an on-screen marking platform may fit better.",
        },
      ]}
    >
      <p>
        A registrar or controller of examinations sees the cost of evaluation as a line in the budget: so many rupees per
        answer script, plus the valuation camp. That line is the small part. The large part is faculty time, which never
        appears as a bill. This guide puts both on one page for a college of 3,000 students and a university of 20,000 or
        more, and works out what AI checking would cost instead. Every assumption is written down; change it to yours.
      </p>

      <h2 id="today">What answer script evaluation costs today</h2>
      <p>
        <strong>Examiner remuneration.</strong> Universities pay evaluators a fee per script, set by circular. As reported
        in May 2023, Guru Nanak Dev University paid ₹18 per undergraduate and ₹21 per postgraduate answer sheet, and Panjab
        University ₹24 and ₹27. Your rates may differ, but the order of magnitude is tens of rupees a script.
      </p>
      <p>
        <strong>Faculty time.</strong> The fee is paid on top of salary, and the hours come out of teaching. An Assistant
        Professor starts at Academic Level 10, ₹{AP_BASIC.toLocaleString("en-IN")} a month under the 7th Pay Commission scheme
        for university teachers; with
        dearness allowance at {Math.round(DA * 100)}% of basic pay, that is about {inr(AP_MONTHLY)} a month. We assume{" "}
        {num(HOURS_A_YEAR)} working hours a year and count basic pay and DA only, without house rent or other allowances, so an hour costs at least{" "}
        <strong>{inr(AP_HOURLY)}</strong>. Pay at self-financing colleges can be lower; use your own figure.
      </p>
      <p>
        How long does a script take? CBSE asks its board examiners to evaluate 20 answer books in an 8-hour day, about 24
        minutes each. We assume {END.handMin} minutes for a {END.pages}-page university script, which puts{" "}
        {inr((END.handMin / 60) * AP_HOURLY)} of salary time into every script, against a fee of ₹18 to ₹27.
      </p>

      <h2 id="pages">How many pages a college checks in a year</h2>
      <Table
        head={["Exam", "Copies per student a year", "Written pages a copy", "Pages per student a year"]}
        rows={[
          ...KINDS.map((k) => [k.label, `${SEMESTERS} semesters × ${k.perSem} papers = ${SEMESTERS * k.perSem}`, String(k.pages), num(yearly(k, "pages"))]),
          [<strong key="t">A year</strong>, <strong key="c">{COPIES} copies</strong>, "", <strong key="p">{num(PAGES)} pages</strong>],
        ]}
        caption="Our assumed year for one student. Practicals, assignments and projects are not included."
      />
      <p>
        Only written pages count. Answer booklets often have 32 pages or more, but Evalezy does not charge for blank pages,
        so a student who writes 18 pages costs 18 pages. Prices in this guide exclude {GST_PERCENT}% GST.{setupNote}
      </p>

      <h2 id="college">AI checking cost for a college of 3,000 students</h2>
      <Table
        head={["Case", "Pages a year", "Cheapest way to buy", "Cost a year", "Per student a year", `Per ${END.pages}-page script`]}
        rows={CASES.filter((c) => !c.buy.enterprise).map((c) => [
          `${c.label} (${num(c.students)} students)`,
          num(c.pages),
          buyText(c.buy),
          inr(c.buy.total),
          inr(c.buy.total / c.students),
          paise(effectivePerPage(c.buy) * END.pages),
        ])}
        caption="Bought the cheapest way, as the pricing-page calculator does it. Excludes GST."
      />
      <p>
        An <strong>autonomous college</strong> sets and checks its own end-semester papers, so it checks everything:{" "}
        {num(COLLEGE.pages)} pages, which the {buyText(COLLEGE.buy)} covers for {inr(COLLEGE.buy.total)}
        {COLLEGE.buy.leftOver > 0 ? `, with about ${num(COLLEGE.buy.leftOver)} pages to spare (up to ${ROLLOVER_PERCENT}% of unused pages carry over on renewal)` : ""}.
        {kitWithCollegePlan ? (
          <>
            {" "}That plan also includes the <Link href="/onsite/">Evalezy OnSite</Link> kit, an all-in-one printer that
            scans copies and prints the checked ones, at no extra cost.
          </>
        ) : null}
      </p>
      <p>
        An <strong>affiliated college</strong> sends end-semester scripts to the university and checks only its internal
        tests: {num(AFFILIATED.pages)} pages, {inr(AFFILIATED.buy.total)} a year. That is often the easier place to start,
        because the college controls the paper, the marking scheme and the timetable.
      </p>

      <h2 id="university">Cost for a university of 20,000+ students</h2>
      <p>
        Checking every exam for 20,000 students is about {num(UNI_ALL.pages)} pages a year on our assumptions. From{" "}
        {num(ENTERPRISE.pages)} pages a year that is <strong>Enterprise</strong>: from {inr(ENTERPRISE.from_price_inr)} a
        year, from {paise(ENTERPRISE.from_per_page_inr)} a page, with the price and terms agreed with us rather than bought
        online. Plan the evaluation timetable with us before the exam season as well, because the volume is large.
      </p>
      <p>
        Most universities will not move everything at once. Starting with internal tests is about{" "}
        {num(UNI_INTERNAL.pages)} pages: the {buyText(UNI_INTERNAL.buy)}, {inr(UNI_INTERNAL.buy.total)} a year. A smaller
        pilot, one faculty or one programme, can run on pay as you go at ₹{EXTRA_CREDIT_INR} a page. If a plan runs short
        mid-year, add pages at the plan’s price plus {TOP_UP_MARKUP_PERCENT}% or upgrade and pay the difference.
      </p>

      <h2 id="per-script">Cost per script: examiner remuneration vs AI checking</h2>
      <Table
        head={["Per " + END.pages + "-page script", "Cash paid", "Faculty time"]}
        rows={[
          ["Examiner remuneration (GNDU, PU, 2023)", "₹18 to ₹27", `${END.handMin} min, about ${inr((END.handMin / 60) * AP_HOURLY)} of salary`],
          ["Evalezy, pay as you go", paise(END.pages * EXTRA_CREDIT_INR), `${END.reviewMin} min review, about ${inr((END.reviewMin / 60) * AP_HOURLY)}`],
          [`Evalezy, ${scale.name} plan price`, paise(END.pages * perPage(scale)), `${END.reviewMin} min review, about ${inr((END.reviewMin / 60) * AP_HOURLY)}`],
          ["Evalezy, Enterprise", `from ${paise(END.pages * ENTERPRISE.from_per_page_inr)}`, `${END.reviewMin} min review, about ${inr((END.reviewMin / 60) * AP_HOURLY)}`],
        ]}
        caption={`Faculty time at ${inr(AP_HOURLY)} an hour. Review minutes are our assumption.`}
      />
      <p>
        Read the table honestly. On cash alone, AI checking costs about the same as the examiner fee or less:{" "}
        {paise(END.pages * EXTRA_CREDIT_INR)} a script on pay as you go and {paise(END.pages * perPage(scale))} at the{" "}
        {scale.name} plan price, against ₹18 to ₹27. It does not remove the examiner: someone still reads every script,
        checks the marks and releases them. If the examiner is paid the same fee to review, the AI cost comes on top, and
        what the university buys is faculty time and faster results. Reviewing a marked script takes less of a teacher’s
        time than marking it from scratch. Whether review is paid at a different rate is a policy decision for the
        university, not something software decides.
      </p>

      <h2 id="faculty-hours">Faculty hours given back</h2>
      <p>
        By hand, our year is {num(HAND_MIN)} minutes of checking per student. With AI checking we assume{" "}
        {END.reviewMin} minutes to review an end-semester script and {KINDS[1].reviewMin} minutes for an internal test,{" "}
        {num(REVIEW_MIN)} minutes per student, about a third. Time your own first batch: if review takes longer, the
        saving is smaller.
      </p>
      <Table
        head={["Institution", "Hours by hand", "Hours of review", "Hours given back", "Value at " + inr(AP_HOURLY) + " an hour"]}
        rows={[
          ["College, 3,000 students", num((3000 * HAND_MIN) / 60), num((3000 * REVIEW_MIN) / 60), num(collegeSavedH), approx(collegeSavedH * AP_HOURLY)],
          ["University, 20,000 students", num((20000 * HAND_MIN) / 60), num((20000 * REVIEW_MIN) / 60), num(uniSavedH), approx(uniSavedH * AP_HOURLY)],
        ]}
        caption="All exams checked. Basic pay and DA only, no other allowances. Salaried hours, not cash saved."
      />
      <p>
        These hours are already paid for through salaries, so they are not money the institution gets back. They are
        weeks of faculty time that can go into teaching, research and faster results. For the same calculation for school
        teachers and coaching faculty, see{" "}
        <Link href="/blog/teacher-time-checking-answer-sheets-salary-cost/">teacher time spent checking copies and what it costs</Link>.
      </p>

      <h2 id="fit">Where AI checking fits in university evaluation, and where it does not</h2>
      <ul>
        <li>
          <strong>Good fit:</strong> internal tests, mid-semester exams, assignments written by hand and end-semester
          papers at autonomous colleges, where one marking scheme per question keeps every copy marked the same way.
        </li>
        <li>
          <strong>Blind evaluation:</strong> Evalezy matches each copy to a student by the name and roll number on page 1.
          If identities must be masked, an on-screen marking platform may fit better; see{" "}
          <Link href="/blog/on-screen-marking-vs-ai-evaluation/">on-screen marking vs AI evaluation</Link>.
        </li>
        <li>
          <strong>Languages:</strong> Evalezy is built and tested on English answers. For Hindi or regional-language
          papers, send us samples first.
        </li>
        <li>
          <strong>Diagrams and long scripts:</strong> drawings are judged by their labels and written explanation, and
          copies up to 40 pages are read in full.
        </li>
        <li>
          <strong>Your own exam system:</strong> the <Link href="/api/">Evaluation API</Link> grades copies sent from it.
          API pricing is set separately from the plans on this page.
        </li>
      </ul>
      <Callout tone="info" title="Other institutions">
        <p>
          Schools and coaching institutes buy differently: see{" "}
          <Link href="/blog/ai-copy-checking-cost-for-schools/">what AI copy checking costs a school for a year</Link> and{" "}
          <Link href="/blog/test-series-copy-checking-cost-coaching-institutes/">test series checking cost for coaching institutes</Link>.
        </p>
      </Callout>

      <p>See a real university copy checked: <Link href="/blog/case-study-university-data-science-exam-copy-ai-checked/">a Data Science exam copy checked by AI</Link>.</p>
      <WhereEvalezyFits>
        <p>
          You <Link href="/bulk-upload/">upload up to 200 PDFs at a time</Link> (60 MB each, one per student). Evalezy
          reads each name and roll number, matches the copy to your student list and asks you to pick when a match is
          unclear. The <Link href="/question-paper-import/">question paper is read into questions</Link>, and each gets{" "}
          <Link href="/marking-scheme/">one marking scheme</Link> you can edit.
        </p>
        <p>
          Marks are a draft until faculty release them in <Link href="/teacher-review/">review</Link>; each student then
          gets the checked copy by email. A copy usually takes 1–8 minutes and 100 copies about 2–3 hours on current
          capacity. Failed and unreadable copies are not charged, and plans have no limit on the number of teachers.
        </p>
      </WhereEvalezyFits>

      <Sources
        items={[
          {
            label: "The Tribune, Hike in honorarium of teachers on exam duties demanded (GNDU and Panjab University rates per answer sheet), 12 May 2023",
            url: "https://www.tribuneindia.com/news/amritsar/hike-in-honorarium-of-teachers-on-exam-duties-demanded-507101/amp",
            checked: "2026-11-30",
          },
          {
            label: "MHRD letter No. 1-7/2015-U.II(1), 2 November 2017, scheme of revision of pay of teachers in universities and colleges (Assistant Professor at Academic Level 10, entry pay ₹57,700), via UGC",
            url: "https://www.ugc.gov.in/pdfnews/7077481_Revision-of-Pay-of-teachers.pdf",
            checked: "2026-11-30",
          },
          {
            label: "ThePrint, Centre approves 3% hike in DA: dearness allowance 63% of basic pay from 1 July 2026 (28 October 2026)",
            url: "https://theprint.in/india/centre-approves-3-hike-in-da-for-48-54-lakh-central-govt-employees-68-71-lakh-pensioners/3084170/",
            checked: "2026-11-30",
          },
          {
            label: "CBSE, Marking Scheme: Home Science (064), Senior Secondary School Examination 2025, General Instructions (20 answer books in an 8-hour day)",
            url: "https://www.cbse.gov.in/cbsenew/Marking-Scheme/2025/XII/XII_064_MS_Home_Science-English_Version.pdf",
            checked: "2026-11-30",
          },
        ]}
      />
    </BlogShell>
  );
}

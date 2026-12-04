import { BlogShell, postMetadata, Callout, Table, WhereEvalezyFits, Sources } from "@/components/BlogShell";
import Link from "next/link";
import { EXTRA_CREDIT_INR, GST_PERCENT, MIN_TOP_UP_PAGES, TOP_UP_MARKUP_PERCENT, perPage } from "@/lib/site";
import { POOL_PLANS, approx, buyText, cheapestWay, inr, num, paise, setupNote } from "@/lib/costGuide";

const SLUG = "test-series-copy-checking-cost-coaching-institutes";
export const metadata = postMetadata(SLUG);

/*
 * Our assumptions (stated in the post): written pages per copy, and the minutes a faculty member spends on one
 * copy by hand and reviewing an AI-checked copy.
 */
const FORMATS = {
  daily: { label: "Daily answer-writing sheet", pages: 4, handMin: 5, reviewMin: 2 },
  weekly: { label: "Weekly subjective test", pages: 8, handMin: 8, reviewMin: 3 },
  mock: { label: "Full-length mains mock", pages: 30, handMin: 30, reviewMin: 10 },
};
/** Our assumption for a mid-level subject faculty member, and working hours in a year. */
const FACULTY_MONTHLY = 50000;
const HOURS_A_YEAR = 1600;
const FACULTY_HOURLY = (FACULTY_MONTHLY * 12) / HOURS_A_YEAR;
/** Starting package for IIT-graduate faculty at one Kota institute, as reported by PTI (lower end). */
const SENIOR_YEARLY = 2500000;
const SENIOR_HOURLY = SENIOR_YEARLY / HOURS_A_YEAR;

const EXAMPLES = [
  { key: "A", label: "A: weekly test, one centre", students: 300, tests: 40, f: FORMATS.weekly },
  { key: "B", label: "B: UPSC mains test series", students: 400, tests: 20, f: FORMATS.mock },
  { key: "C", label: "C: weekly test, several centres", students: 2000, tests: 40, f: FORMATS.weekly },
].map((e) => {
  const copies = e.students * e.tests;
  const buy = cheapestWay(copies * e.f.pages);
  return {
    ...e,
    copies,
    buy,
    perTest: buy.total / copies,
    handH: (copies * e.f.handMin) / 60,
    reviewH: (copies * e.f.reviewMin) / 60,
    savedH: (copies * (e.f.handMin - e.f.reviewMin)) / 60,
  };
});
const [A, B, C] = EXAMPLES;
const aBatchHandH = (A.students * A.f.handMin) / 60;

export default function Page() {
  return (
    <BlogShell
      slug={SLUG}
      takeaways={[
        `Checking cost is pages × price a page. An ${FORMATS.weekly.pages}-page weekly test costs ${paise(FORMATS.weekly.pages * EXTRA_CREDIT_INR)} a student on pay as you go and less on a yearly plan (prices before GST).`,
        `A centre of ${A.students} students writing ${A.tests} weekly tests a year pays about ${inr(A.buy.total)} for the year: ${paise(A.perTest)} per test per student.`,
        `A UPSC mains test series of ${B.students} aspirants and ${B.tests} full-length mocks costs about ${paise(B.perTest)} per mock per aspirant.`,
        `By hand, one ${A.students}-copy weekly test is about ${num(aBatchHandH)} hours of checking; with AI checking, faculty review instead of marking from scratch.`,
        "Turnaround matters as much as price: a test checked before the next one is written is the one students learn from.",
      ]}
      toc={[
        { id: "per-test", label: "Cost of checking a test, per student" },
        { id: "examples", label: "Three worked examples" },
        { id: "faculty", label: "Against faculty time and paid checkers" },
        { id: "turnaround", label: "Turnaround" },
        { id: "what-to-check", label: "What to check with AI, and what not" },
      ]}
      faqs={[
        {
          q: "How much does it cost to check one test per student?",
          a: `Multiply the written pages by the price a page. An ${FORMATS.weekly.pages}-page test is ${paise(FORMATS.weekly.pages * EXTRA_CREDIT_INR)} on pay as you go and ${paise(FORMATS.weekly.pages * perPage(POOL_PLANS[0]))} at the ${POOL_PLANS[0].name} plan’s price a page, before ${GST_PERCENT}% GST. Blank pages are not counted.`,
        },
        {
          q: "Is there a fee per faculty member or checker?",
          a: "No. Plans are pools of pages with no limit on the number of teachers. Every faculty member and checker can review copies; you pay only for the pages checked.",
        },
        {
          q: "How fast are copies checked?",
          a: "A copy usually takes 1 to 8 minutes and the first results appear in about 10 minutes. 100 copies take about 2 to 3 hours on current capacity, so a batch of a few hundred copies uploaded in the evening is ready to review the next morning. Faculty get a bell alert and an email when the batch is done.",
        },
        {
          q: "Can it check Hindi-medium UPSC answers?",
          a: "Evalezy is built and tested on English answers. For Hindi-medium copies, send us samples first.",
        },
        {
          q: "Should MCQ tests go through AI checking?",
          a: "Usually not. Bubble sheets belong on OMR, which reads filled bubbles directly. Use AI checking for written answers: subjective tests, board-prep papers and answer writing.",
        },
      ]}
    >
      <p>
        For a coaching institute, checking is a weekly cost, not a yearly one. Every test that goes unchecked for a week
        is a test students cannot learn from, and every copy checked by hand is faculty time not spent teaching. This
        guide works out what AI checking costs per test and per student for three kinds of institutes, and compares it
        with faculty time and paid checkers. Every assumption is written down so you can replace it with your own.
      </p>

      <h2 id="per-test">Cost of checking a test, per student</h2>
      <p>
        Evalezy charges for the pages it checks. Blank pages are not counted, and failed, stopped and unreadable copies
        are free. You can pay as you go at ₹{EXTRA_CREDIT_INR} a page, bought {num(MIN_TOP_UP_PAGES)} pages or more at a
        time with no yearly fee, or buy a yearly plan: a pool of pages for any number of teachers, at a lower price a
        page. Prices in this guide exclude {GST_PERCENT}% GST.{setupNote}
      </p>
      <Table
        head={["Copy", "Written pages", "Pay as you go", ...POOL_PLANS.map((p) => `${p.name} (${paise(perPage(p))} a page)`)]}
        rows={Object.values(FORMATS).map((f) => [f.label, String(f.pages), paise(f.pages * EXTRA_CREDIT_INR), ...POOL_PLANS.map((p) => paise(f.pages * perPage(p)))])}
        caption="Cost of checking one copy. Pages are our assumptions for each format."
      />
      <p>
        A plan’s price a page only holds if you use the pool. The examples below pick the cheapest way to buy a whole
        year of tests, as the <Link href="/pricing/">calculator on the pricing page</Link> does: a plan, a plan plus pages
        added at its price plus {TOP_UP_MARKUP_PERCENT}%, or pay as you go.
      </p>

      <h2 id="examples">Three worked examples</h2>
      <Table
        head={["Institute", "Copies a year", "Pages a year", "Cheapest way to buy", "Cost a year", "Per test per student"]}
        rows={EXAMPLES.map((e) => [
          `${e.label} (${num(e.students)} students, ${e.tests} tests, ${e.f.pages} pages)`,
          num(e.copies),
          num(e.buy.pages),
          buyText(e.buy),
          inr(e.buy.total),
          paise(e.perTest),
        ])}
        caption="Excludes GST. Change students, tests or pages in the pricing calculator."
      />
      <ul>
        <li>
          <strong>A: one centre, weekly test.</strong> {A.students} students write an {A.f.pages}-page subjective test
          every week for {A.tests} weeks: {num(A.buy.pages)} pages, the {buyText(A.buy)}, {inr(A.buy.total)} a year.
        </li>
        <li>
          <strong>B: UPSC mains test series.</strong> {B.students} aspirants write {B.tests} full-length mocks, which we
          assume run to {B.f.pages} written pages: {num(B.buy.pages)} pages, the {buyText(B.buy)}. For daily answer
          writing at scale, see <Link href="/blog/upsc-answer-writing-evaluation-at-scale/">UPSC answer writing evaluation at scale</Link>.
        </li>
        <li>
          <strong>C: several centres.</strong> {num(C.students)} students on the same weekly test: {num(C.buy.pages)}{" "}
          pages, the {buyText(C.buy)}. Larger plans cost less a page, so per test the bigger institute pays less.
        </li>
      </ul>

      <h2 id="faculty">AI checking cost vs faculty time and paid copy checkers</h2>
      <p>
        We assume {A.f.handMin} minutes to check an {A.f.pages}-page weekly test by hand and {B.f.handMin} minutes for a
        full-length mock. With AI checking, a faculty member still reviews every copy before results go out; we assume{" "}
        {A.f.reviewMin} and {B.f.reviewMin} minutes for that review, about a third. Time your own first batch; if review
        takes longer, the saving is smaller.
      </p>
      <Table
        head={["Institute", "Hours by hand", "Hours of review", "Hours given back", `Value at ${inr(FACULTY_HOURLY)} an hour`, "Evalezy a year"]}
        rows={EXAMPLES.map((e) => [e.label, num(e.handH), num(e.reviewH), num(e.savedH), approx(e.savedH * FACULTY_HOURLY), inr(e.buy.total)])}
        caption={`Faculty hour: ${inr(FACULTY_MONTHLY)} a month (our assumption) over ${num(HOURS_A_YEAR)} working hours a year.`}
      />
      <p>
        Faculty pay in coaching varies widely. We use {inr(FACULTY_MONTHLY)} a month as a mid-level figure. At the top
        end, PTI reported in 2023 that one Kota institute paid IIT graduates who joined as faculty ₹25 to ₹50 lakh a year
        after a year of training; at ₹25 lakh, an hour costs about {inr(SENIOR_HOURLY)}, and an hour of that faculty’s
        time spent checking copies is an hour not spent teaching.
      </p>
      <Callout tone="info" title="If you pay checkers per copy">
        <p>
          Many institutes pay part-time checkers by the copy. Rates are not published, so use your own: multiply your rate
          by the copies a year. For institute A that is {num(A.copies)} copies, so an illustrative ₹10 a copy would be{" "}
          {inr(A.copies * 10)} and ₹20 would be {inr(A.copies * 20)}. Someone still has to check the checkers; with AI
          checking, that review is the faculty’s job and every copy is marked to the same scheme.
        </p>
      </Callout>

      <h2 id="turnaround">Turnaround: often worth more than the price a copy</h2>
      <p>
        By hand, one {A.students}-copy weekly test is about {num(aBatchHandH)} hours of checking: a full working week for
        one faculty member, or a full day for five. Results come back when the class has moved on.
      </p>
      <p>
        With Evalezy, the first results appear in about 10 minutes and 100 copies take about 2 to 3 hours on current
        capacity, so a {A.students}-copy test uploaded in the evening is ready to review by the next morning. With thousands
        of copies a week, as at institute C, upload each centre’s copies as soon as its test ends and plan the timing with
        us. Faculty get a bell alert and an email when a batch is done. On release, each student is emailed their checked
        copy, and results can also go out on WhatsApp through Automations. Because one marking scheme per question is
        used for every copy, two batches at two centres are marked the same way.
      </p>

      <h2 id="what-to-check">What to check with AI, and what not</h2>
      <ul>
        <li>
          <strong>MCQ papers:</strong> JEE and NEET mocks are mostly objective. Bubble sheets belong on OMR; see{" "}
          <Link href="/blog/omr-vs-ai-answer-sheet-checking/">OMR vs AI answer sheet checking</Link>.
        </li>
        <li>
          <strong>Written answers:</strong> board-prep papers, subjective tests in JEE and NEET programmes, and UPSC or
          state PSC answer writing are where AI checking saves faculty time.
        </li>
        <li>
          <strong>Languages:</strong> Evalezy is built and tested on English answers. For Hindi-medium copies, send us
          samples first.
        </li>
        <li>
          <strong>Diagrams and maps:</strong> judged by their labels and written explanation, not as drawings.
        </li>
      </ul>
      <p>
        Comparing tools for UPSC answer evaluation? Read{" "}
        <Link href="/blog/upsc-ai-answer-evaluation-apps-compared/">UPSC AI answer evaluation apps compared</Link>. For the
        same cost maths for schools and colleges, see{" "}
        <Link href="/blog/ai-copy-checking-cost-for-schools/">what AI copy checking costs a school</Link> and{" "}
        <Link href="/blog/answer-script-evaluation-cost-colleges-universities/">answer script evaluation cost for colleges</Link>
        ; for the faculty-hour maths in detail,{" "}
        <Link href="/blog/teacher-time-checking-answer-sheets-salary-cost/">teacher time spent checking copies and what it costs</Link>.
      </p>

      <WhereEvalezyFits>
        <p>
          You <Link href="/bulk-upload/">upload up to 200 PDFs at a time</Link>, one per student, or photograph copies in
          the <Link href="/app/">Evalezy app</Link> (iPhone and Android). Evalezy reads each name and roll
          number, matches the copy to your batch and asks you to pick when a match is unclear.
        </p>
        <p>
          Each answer is marked against <Link href="/marking-scheme/">one marking scheme per question</Link>, in
          half-mark steps, on the student’s own copy in red pen. Marks stay a draft until faculty release them in{" "}
          <Link href="/teacher-review/">review</Link>, and a mark a teacher edits is never overwritten by a later AI run.
        </p>
      </WhereEvalezyFits>

      <Sources
        items={[
          {
            label: "ThePrint (PTI), Kota factory: a high-paying consumer of its own products (₹25 to ₹50 lakh a year for IIT-graduate faculty after training, at one Kota institute), 15 January 2023",
            url: "https://theprint.in/india/kota-factory-a-high-paying-consumer-of-its-own-products/1315672/",
            checked: "2026-11-30",
          },
        ]}
      />
    </BlogShell>
  );
}

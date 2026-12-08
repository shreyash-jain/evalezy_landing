import Link from "next/link";
import { BlogShell, postMetadata, Callout, Table, WhereEvalezyFits, Sources } from "@/components/BlogShell";
import { CHART, ChartFigure, DataTable, PairedBars, RangeBars } from "@/components/BlogCharts";
import { EXTRA_CREDIT_INR, GST_PERCENT, perPage } from "@/lib/site";
import { POOL_PLANS, inr, num, paise } from "@/lib/costGuide";

const SLUG = "teacher-salary-vs-ai-copy-checking-cost-city-wise";
export const metadata = postMetadata(SLUG);

/** TGT monthly gross, established private CBSE schools (NCFE Schools careers blog, 3 July 2026). */
const CITIES = [
  { city: "Delhi NCR", low: 38000, high: 85000 },
  { city: "Mumbai", low: 38000, high: 85000 },
  { city: "Bengaluru", low: 35000, high: 80000 },
  { city: "Hyderabad", low: 32000, high: 70000 },
  { city: "Pune", low: 32000, high: 70000 },
  { city: "Chennai", low: 30000, high: 65000 },
];
/** Median advertised monthly pay in the eight biggest metros (School Jobs India, updated December 2026). */
const POSTED = { tgt: 46375, tgtN: 32, pgt: 38292, pgtN: 30 };

/** Working hours in a teacher’s year (our assumption, as in our teacher-time post). */
const HOURS_A_YEAR = 1600;
/** CBSE board evaluation: 20 answer books in an 8-hour day. */
const HAND_MIN = (8 * 60) / 20;
/** Teacher review of an AI-checked copy (our assumption: a third of the time by hand). */
const REVIEW_MIN = HAND_MIN / 3;
/** Written pages in one 80-mark answer book (our assumption). */
const PAGES = 24;
/** A class set used for the time comparison. */
const SET = 200;

const starter = POOL_PLANS[0];
const AI_PLAN = PAGES * perPage(starter);
const AI_PAYG = PAGES * EXTRA_CREDIT_INR;

const hourly = (monthly: number) => (monthly * 12) / HOURS_A_YEAR;
const byHand = (monthly: number) => (HAND_MIN / 60) * hourly(monthly);
const withAi = (monthly: number, review = REVIEW_MIN) => AI_PLAN + (review / 60) * hourly(monthly);

const ROWS = CITIES.map((c) => {
  const mid = (c.low + c.high) / 2;
  return { ...c, mid, hand: byHand(mid), ai: withAi(mid) };
});
const [DELHI] = ROWS;
const CHENNAI = ROWS[ROWS.length - 1];
/** Review minutes at which AI checking costs the same per copy as checking by hand. */
const BREAK_EVEN = HAND_MIN - (AI_PLAN / hourly(CHENNAI.mid)) * 60;

export default function Page() {
  return (
    <BlogShell
      slug={SLUG}
      takeaways={[
        `At mid-band TGT pay, checking one 80-mark answer book by hand costs about ${inr(CHENNAI.hand)} of teacher time in Chennai and ${inr(DELHI.hand)} in Delhi NCR.`,
        `With AI checking plus an ${num(REVIEW_MIN)}-minute teacher review, the same copy costs about ${inr(CHENNAI.ai)} to ${inr(DELHI.ai)}.`,
        `For ${SET} copies, teacher time falls from ${num((SET * HAND_MIN) / 60)} hours to about ${num((SET * REVIEW_MIN) / 60)} hours.`,
        "The saving is teacher time, not salary: the school pays the same salary and gets the hours back.",
        "Salary figures are published market bands, not payroll data. Put your own pay and review time into the same sum.",
      ]}
      toc={[
        { id: "salaries", label: "Teacher pay by city" },
        { id: "cost", label: "Cost per copy" },
        { id: "time", label: "Time" },
        { id: "accuracy", label: "Accuracy" },
        { id: "review-time", label: "If review takes longer" },
        { id: "method", label: "How we worked it out" },
      ]}
      faqs={[
        {
          q: "How long does a teacher take to check one answer sheet?",
          a: `It depends on the paper. For board evaluation CBSE expects 20 answer books in an 8-hour day in main subjects, which is about ${num(HAND_MIN)} minutes for an 80-mark script.`,
        },
        {
          q: "How much does AI copy checking cost per answer sheet?",
          a: `Evalezy charges by the page checked. A ${PAGES}-page answer book costs about ${inr(AI_PLAN)} on the ${starter.name} yearly plan and ${inr(AI_PAYG)} pay as you go, before ${GST_PERCENT}% GST. Teacher review time is extra.`,
        },
        {
          q: "Does AI copy checking replace teachers?",
          a: "No. The AI does the first pass; a teacher reviews, edits and releases the marks. What changes is how many hours that takes.",
        },
      ]}
    >
      <p>
        “Is AI cheaper than our teachers?” is the wrong way round: the teachers stay. The useful question is what an hour
        of their checking costs, and how many of those hours an AI first check gives back. Here is that sum for six
        cities.
      </p>

      <h2 id="salaries">What a TGT earns, by city</h2>
      <ChartFigure
        id="salary-by-city"
        title="TGT monthly pay in established private CBSE schools"
        subtitle="Fresher to experienced, gross, 2026."
        source={<>Source: NCFE Schools careers blog (3 July 2026). One employer’s published bands; no sample size is given. Budget schools pay less and international schools more.</>}
        table={<DataTable head={["City", "From", "To", "Middle of band"]} rows={ROWS.map((r) => [r.city, inr(r.low), inr(r.high), inr(r.mid)])} />}
      >
        <RangeBars ariaLabel="TGT monthly pay bands in six cities." max={90000} format={inr} rows={ROWS.map((r) => ({ label: r.city, low: r.low, high: r.high }))} />
      </ChartFigure>
      <p>
        As a cross-check, School Jobs India puts the median <em>advertised</em> pay in the eight biggest metros at{" "}
        {inr(POSTED.tgt)} for TGT ({POSTED.tgtN} job posts) and {inr(POSTED.pgt)} for PGT ({POSTED.pgtN} posts). That is
        below the middle of most bands above, so treat the city sums as the established-school case.
      </p>

      <h2 id="cost">Cost per copy: by hand vs AI plus review</h2>
      <ChartFigure
        id="cost-per-copy"
        title="Cost of checking one 80-mark answer book"
        subtitle={`Teacher time at mid-band pay. AI route: ${PAGES} pages on the ${starter.name} plan plus ${num(REVIEW_MIN)} minutes of review.`}
        source={<>Our calculation from the sources below. AI price before {GST_PERCENT}% GST and any one-time setup charge.</>}
        table={<DataTable head={["City", "By hand", "AI + teacher review", "Difference"]} rows={ROWS.map((r) => [r.city, inr(r.hand), inr(r.ai), inr(r.hand - r.ai)])} />}
      >
        <PairedBars
          ariaLabel="Cost per copy by hand and with AI checking in six cities."
          series={[{ label: "Teacher by hand", color: CHART.blue }, { label: "Evalezy + teacher review", color: CHART.evalezy }]}
          max={DELHI.hand}
          format={inr}
          rows={ROWS.map((r) => ({ label: r.city, values: [r.hand, r.ai] }))}
        />
      </ChartFigure>
      <p>
        The AI’s own share is small: {inr(AI_PLAN)} a copy on the {starter.name} plan ({paise(perPage(starter))} a page),
        or {inr(AI_PAYG)} pay as you go. Most of the cost of the AI route is still the teacher’s review, which is how it
        should be. <Link href="/pricing/">Current prices</Link>.
      </p>

      <h2 id="time">Time for {SET} copies</h2>
      <Table
        head={["", "By hand", "AI + teacher review"]}
        rows={[
          ["Teacher hours", `${num((SET * HAND_MIN) / 60)} hours`, `about ${num((SET * REVIEW_MIN) / 60)} hours`],
          ["Working days of 8 hours", num((SET * HAND_MIN) / 480), `about ${(Math.round(((SET * REVIEW_MIN) / 480) * 2) / 2).toString()}`],
          ["Machine time, no teacher needed", "None", "About 4 to 6 hours"],
          ["Written feedback on each copy", "Depends on time left", "A reason per question"],
        ]}
      />
      <p>Evalezy usually takes 1 to 8 minutes a copy, and about 2 to 3 hours for 100 copies on current capacity, while teachers do something else.</p>

      <h2 id="accuracy">And accuracy?</h2>
      <p>
        Cost means nothing if the marks are wrong. On one maths copy we compared in full, the AI gave the same marks as
        the teacher on most questions, caught two slips the teacher had ticked and misread five answers the teacher had
        right. That is why the review minutes above are not optional. See{" "}
        <Link href="/blog/how-accurate-is-ai-copy-checking/">the question-by-question comparison</Link>.
      </p>

      <h2 id="review-time">If your review takes longer</h2>
      <p>Review time is the number that decides the saving, so here it is at mid-band Delhi NCR and Chennai pay:</p>
      <Table
        head={["Review minutes per copy", "Delhi NCR", "Chennai"]}
        rows={[
          ...[REVIEW_MIN, 12, 16].map((m) => [`${num(m)} minutes`, inr(withAi(DELHI.mid, m)), inr(withAi(CHENNAI.mid, m))]),
          [`By hand (${num(HAND_MIN)} minutes)`, inr(DELHI.hand), inr(CHENNAI.hand)],
        ]}
      />
      <p>
        The two routes cost the same only if reviewing takes about {num(BREAK_EVEN)} of the {num(HAND_MIN)} minutes it
        takes to check from scratch. Time one review in your pilot and use your own number.
      </p>

      <h2 id="method">How we worked it out</h2>
      <ul>
        <li><strong>Pay:</strong> the middle of each TGT band, over {num(HOURS_A_YEAR)} working hours a year (our assumption).</li>
        <li><strong>By hand:</strong> {num(HAND_MIN)} minutes a copy, from CBSE’s board evaluation expectation. School tests are often shorter.</li>
        <li><strong>Review:</strong> {num(REVIEW_MIN)} minutes a copy (our assumption, not a measurement).</li>
        <li><strong>Pages:</strong> {PAGES} written pages per answer book (our assumption). Blank pages are not charged in the dashboard and app.</li>
      </ul>
      <Callout title="Read this before quoting a figure" tone="warn">
        <p>Salaries are fixed, so a cheaper copy does not lower your payroll. It frees teacher hours for teaching, doubt classes and quicker results.</p>
      </Callout>

      <WhereEvalezyFits>
        <p>
          For salaries of government, college and coaching faculty and a year’s checking load, read{" "}
          <Link href="/blog/teacher-time-checking-answer-sheets-salary-cost/">how many hours teachers spend checking copies</Link>.
          To size a plan, use the <Link href="/pricing/">pricing calculator</Link>.
        </p>
      </WhereEvalezyFits>

      <Sources
        items={[
          { label: "NCFE Schools careers: Teacher salary in India by city (3 July 2026)", url: "https://careers.ncfeschools.com/blog/teacher-salary-in-india-by-city", checked: "2026-12-09" },
          { label: "School Jobs India: Teacher Salary Report 2026", url: "https://schooljobsinindia.com/insights/teacher-salary-report/2026", checked: "2026-12-09" },
          { label: "CBSE marking scheme 2025, Class X Mathematics: 20 answer books in 8 hours", url: "https://www.cbse.gov.in/cbsenew/Marking-Scheme/2025/X/Math.zip", checked: "2026-12-09" },
        ]}
      />
    </BlogShell>
  );
}

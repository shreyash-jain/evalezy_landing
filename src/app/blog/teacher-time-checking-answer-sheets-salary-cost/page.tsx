import { BlogShell, postMetadata, Callout, Steps, Table, WhereEvalezyFits, Sources } from "@/components/BlogShell";
import Link from "next/link";
import { EXTRA_CREDIT_INR, GST_PERCENT, PAGES_PER_COPY, TRIAL_CREDITS, TRIAL_DAYS, perPage } from "@/lib/site";
import { POOL_PLANS, inr, num, paise } from "@/lib/costGuide";

const SLUG = "teacher-time-checking-answer-sheets-salary-cost";
export const metadata = postMetadata(SLUG);

/** Working hours in a teacher's year: about 230 days of 7 hours (our assumption). */
const HOURS_A_YEAR = 1600;
/** Central dearness allowance from 1 July 2026, as a share of basic pay. */
const DA = 0.63;

/*
 * Our assumptions (stated in the post): a year of copies for three kinds of teacher, the written pages, the
 * minutes by hand and the minutes to review an AI-checked copy (about a third).
 */
const ROLES = [
  {
    label: "School subject teacher",
    detail: "5 sections of 40 students; 3 unit tests (6 pages, 6 min) and 2 term papers (16 pages, 15 min) each",
    batches: [
      { copies: 200 * 3, pages: 6, hand: 6, review: 2 },
      { copies: 200 * 2, pages: 16, hand: 15, review: 5 },
    ],
  },
  {
    label: "College teacher",
    detail: "3 courses of 60 students, 2 semesters; an internal test (8 pages, 8 min) and an end-semester script (24 pages, 20 min) each",
    batches: [
      { copies: 3 * 60 * 2, pages: 8, hand: 8, review: 3 },
      { copies: 3 * 60 * 2, pages: 24, hand: 20, review: 7 },
    ],
  },
  {
    label: "Coaching faculty",
    detail: "60 weekly-test copies a week (8 pages, 8 min) for 40 weeks",
    batches: [{ copies: 60 * 40, pages: 8, hand: 8, review: 3 }],
  },
].map((r) => {
  const copies = r.batches.reduce((s, b) => s + b.copies, 0);
  const pages = r.batches.reduce((s, b) => s + b.copies * b.pages, 0);
  const handH = r.batches.reduce((s, b) => s + b.copies * b.hand, 0) / 60;
  const reviewH = r.batches.reduce((s, b) => s + b.copies * b.review, 0) / 60;
  return { ...r, copies, pages, handH, reviewH, savedH: handH - reviewH, savedHalfH: handH / 2 };
});
const [SCHOOL, COLLEGE, COACHING] = ROLES;

/** Pay a month, from the sources at the end (coaching mid-level is our assumption). */
const PAY = [
  { label: "Private school teacher, all-India average (UNESCO, 2018–19 data)", monthly: 13564 },
  { label: "Secondary school teacher, average base pay (PayScale India)", monthly: 329221 / 12 },
  { label: "Kendriya Vidyalaya PRT, Level 6 entry: ₹35,400 + DA", monthly: 35400 * (1 + DA) },
  { label: "Kendriya Vidyalaya TGT, Level 7 entry: ₹44,900 + DA", monthly: 44900 * (1 + DA) },
  { label: "Kendriya Vidyalaya PGT, Level 8 entry: ₹47,600 + DA", monthly: 47600 * (1 + DA) },
  { label: "Assistant Professor, UGC Academic Level 10 entry: ₹57,700 + DA", monthly: 57700 * (1 + DA) },
  { label: "Coaching faculty, mid-level (our assumption)", monthly: 50000 },
  { label: "Coaching faculty, IIT graduate at a Kota institute (PTI, lower end)", monthly: 2500000 / 12 },
].map((p) => ({ ...p, hourly: (p.monthly * 12) / HOURS_A_YEAR }));
const [UNESCO, PAYSCALE, , KV_TGT, , ASST_PROF, COACH_MID] = PAY;

/** One guide copy: PAGES_PER_COPY written pages, 15 minutes by hand, 5 minutes to review (our assumptions). */
const COPY_HAND = 15;
const COPY_REVIEW = 5;
const starter = POOL_PLANS[0];
const AI_PLAN = PAGES_PER_COPY * perPage(starter);
const AI_PAYG = PAGES_PER_COPY * EXTRA_CREDIT_INR;
const byHand = (hourly: number) => (COPY_HAND / 60) * hourly;
const withAi = (hourly: number, ai: number, review = COPY_REVIEW) => (review / 60) * hourly + ai;
/** Review minutes below which AI checking costs less per copy than checking by hand, at this pay and AI price. */
const breakEven = (hourly: number, ai: number) => COPY_HAND - (ai / hourly) * 60;

export default function Page() {
  return (
    <BlogShell
      slug={SLUG}
      takeaways={[
        `On our assumptions, a school subject teacher spends about ${num(SCHOOL.handH)} hours a year checking copies, a college teacher about ${num(COLLEGE.handH)} and a coaching faculty member about ${num(COACHING.handH)}.`,
        `Divided over ${num(HOURS_A_YEAR)} working hours, a teacher’s hour costs from about ${inr(UNESCO.hourly)} (private-school average) to ${inr(ASST_PROF.hourly)} (Assistant Professor at UGC entry pay plus DA), and more for senior coaching faculty.`,
        `A ${COPY_HAND}-minute copy costs ${inr(byHand(PAYSCALE.hourly))} to ${inr(byHand(KV_TGT.hourly))} of teacher time at typical school pay. Evalezy checks a ${PAGES_PER_COPY}-page copy for ${paise(AI_PLAN)} to ${paise(AI_PAYG)} before GST.`,
        "Evalezy never publishes marks, so the teacher still reviews every copy. Time saved is time by hand minus review time, not all of it.",
        "Salaries do not fall when checking gets faster. The gain is hours returned to teaching, and results that come back sooner.",
      ]}
      toc={[
        { id: "hours", label: "Hours spent checking copies" },
        { id: "hourly", label: "What a teacher’s hour costs" },
        { id: "time-back", label: "How much time AI checking gives back" },
        { id: "per-copy", label: "AI cost vs teacher cost per copy" },
        { id: "honest", label: "What the numbers do not say" },
        { id: "measure", label: "Measure it with your own copies" },
      ]}
      faqs={[
        {
          q: "How long does it take a teacher to check one answer sheet?",
          a: "It depends on the paper. CBSE asks its board examiners to evaluate 20 answer books in an 8-hour day, about 24 minutes each. School tests are shorter: we assume 6 minutes for a 6-page unit test and 15 minutes for a 16-page term paper. Time ten of your own copies to get your number.",
        },
        {
          q: "How many hours a year does a teacher spend checking copies?",
          a: `On our assumptions, about ${num(SCHOOL.handH)} hours for a school subject teacher with 200 students, ${num(COLLEGE.handH)} hours for a college teacher with three courses of 60, and ${num(COACHING.handH)} hours for a coaching faculty member checking 60 copies a week.`,
        },
        {
          q: "What is a teacher’s hour worth in India?",
          a: `Divide yearly pay by working hours. At ${num(HOURS_A_YEAR)} hours a year, it ranges from about ${inr(UNESCO.hourly)} at the all-India private-school average to about ${inr(KV_TGT.hourly)} for a Kendriya Vidyalaya TGT and ${inr(ASST_PROF.hourly)} for an Assistant Professor, counting pay only.`,
        },
        {
          q: "Does AI checking save all of the checking time?",
          a: "No. Evalezy never publishes a result: marks land as a draft and the teacher reviews, edits and releases them. The time saved is the time by hand minus the review time. We assume review takes about a third of the time by hand; measure your own.",
        },
        {
          q: "Is AI checking cheaper than a teacher checking by hand?",
          a: `Per copy, usually yes once teacher time is counted: a ${PAGES_PER_COPY}-page copy costs ${paise(AI_PLAN)} to ${paise(AI_PAYG)} with Evalezy before ${GST_PERCENT}% GST, plus the teacher’s review time. But salaries are fixed, so the real return is hours given back to teaching, not a smaller pay bill.`,
        },
      ]}
    >
      <p>
        Every teacher knows checking copies takes hours. This guide puts a number on those hours and on what they cost,
        for Indian schools, colleges and coaching institutes, using published pay scales and
        salary data, and then works out honestly how much of that time AI checking gives back. Every assumption is
        stated, so you can redo the sums with your own numbers.
      </p>

      <h2 id="hours">How many hours a teacher spends checking copies</h2>
      <p>
        We could not find a national survey of checking time in India, so we build it up from copies and minutes. For scale,
        CBSE asks its board examiners to evaluate 20 answer books in an 8-hour day, about 24 minutes each. School and
        coaching copies are shorter, so we assume less.
      </p>
      <Table
        head={["Teacher", "A year of copies (our assumptions)", "Copies", "Hours checking by hand"]}
        rows={ROLES.map((r) => [r.label, r.detail, num(r.copies), <strong key="h">{num(r.handH)}</strong>])}
        caption="Exam copies only. Notebooks, homework and assignments are not included."
      />
      <p>
        {num(SCHOOL.handH)} hours is about {num(SCHOOL.handH / 7)} working days of 7 hours. Those hours
        rarely fit into the timetable; for many teachers they come out of free periods, evenings and weekends. For ways to cut them
        without software, see{" "}
        <Link href="/blog/how-to-check-answer-sheets-faster/">how to check answer sheets faster</Link>.
      </p>

      <h2 id="hourly">What an hour of a teacher’s time costs in India</h2>
      <p>
        We divide yearly pay by {num(HOURS_A_YEAR)} working hours (about 230 days of 7 hours) and count pay only: basic
        pay plus dearness allowance for government scales, without house rent and other allowances or employer
        contributions. That understates the real cost, so treat these as floors.
      </p>
      <Table
        head={["Teacher", "Pay a month", "An hour", `A ${COPY_HAND}-minute copy by hand`]}
        rows={PAY.map((p) => [p.label, inr(p.monthly), inr(p.hourly), inr(byHand(p.hourly))])}
        caption={`Government scales at entry pay with DA at ${Math.round(DA * 100)}% of basic pay (from 1 July 2026).`}
      />
      <p>
        The gap is wide. The UNESCO figure, from 2018–19 survey data, shows how little many private-school teachers are
        paid; today’s pay is likely higher. Government and university scales sit far above it, and senior coaching faculty
        above those. Use the row closest to your staff, or your own payroll.
      </p>

      <h2 id="time-back">How much time AI checking gives back</h2>
      <p>
        AI checking does not take the teacher out of the loop. Evalezy never publishes marks: they land as a draft, and
        the teacher reads the answers, changes any mark and presses Release Result. So the time saved is{" "}
        <strong>time by hand minus review time</strong>. We assume review takes about a third of the time by hand (2
        minutes for a 6-minute unit test, 5 for a 15-minute term paper). Because that is an assumption, the table also
        shows a slower review at half the time by hand.
      </p>
      <Table
        head={["Teacher", "Hours by hand", "Hours of review", "Hours given back", "If review takes half the time"]}
        rows={ROLES.map((r) => [r.label, num(r.handH), num(r.reviewH), <strong key="s">{num(r.savedH)}</strong>, num(r.savedHalfH)])}
        caption="A year of copies, from the first table."
      />
      <p>
        Review goes faster when scans are clear and the marking scheme is specific. Our guide to{" "}
        <Link href="/blog/correct-ai-checked-copy-before-release/">correcting an AI-checked copy before release</Link> shows
        how review works in practice.
      </p>

      <h2 id="per-copy">AI checking cost per copy vs the teacher’s cost per copy</h2>
      <p>
        Take one {PAGES_PER_COPY}-page copy that takes {COPY_HAND} minutes by hand and {COPY_REVIEW} minutes to review.
        Evalezy charges by the page checked: {paise(perPage(starter))} a page on the {starter.name} plan, so{" "}
        {paise(AI_PLAN)} for the copy, or {paise(AI_PAYG)} on pay as you go at ₹{EXTRA_CREDIT_INR} a page. Prices exclude{" "}
        {GST_PERCENT}% GST.
      </p>
      <Table
        head={["Teacher", "By hand", `AI + review (${starter.name} price)`, "AI + review (pay as you go)"]}
        rows={[UNESCO, PAYSCALE, KV_TGT, ASST_PROF, COACH_MID].map((p) => [p.label, inr(byHand(p.hourly)), inr(withAi(p.hourly, AI_PLAN)), inr(withAi(p.hourly, AI_PAYG))])}
        caption={`Cost of one ${PAGES_PER_COPY}-page copy: teacher time at each pay level, plus the Evalezy price where AI checks it.`}
      />
      <p>
        At the lowest pay in the table, AI checking costs less per copy only if review takes under about{" "}
        {num(breakEven(UNESCO.hourly, AI_PAYG))} minutes on pay as you go, or {num(breakEven(UNESCO.hourly, AI_PLAN))}{" "}
        minutes at the plan price. At Kendriya Vidyalaya or college pay, it costs less even with a slow review. For whole
        institutions, see the worked examples for{" "}
        <Link href="/blog/ai-copy-checking-cost-for-schools/">schools</Link>,{" "}
        <Link href="/blog/answer-script-evaluation-cost-colleges-universities/">colleges and universities</Link> and{" "}
        <Link href="/blog/test-series-copy-checking-cost-coaching-institutes/">coaching institutes</Link>.
      </p>

      <h2 id="honest">What the numbers do not say</h2>
      <ul>
        <li>
          <strong>Salaries do not fall.</strong> Teachers are paid by the month, not by the copy. The value is hours
          returned to teaching, planning and remedial classes, and results that reach students sooner.
        </li>
        <li>
          <strong>AI checking does not replace the teacher.</strong> The teacher decides every mark that goes out. See{" "}
          <Link href="/blog/reduce-teacher-workload-automated-answer-sheet-checking/">how automated checking reduces teacher workload</Link>{" "}
          for how the work changes.
        </li>
        <li>
          <strong>Some copies need more review.</strong> Maps and diagrams are judged by labels and written explanation,
          not as drawings, and Evalezy is built and tested on English answers. Those copies deserve a closer look.
        </li>
        <li>
          <strong>Your minutes are not ours.</strong> Every figure above moves with the time per copy. Measure it.
        </li>
      </ul>

      <h2 id="measure">Measure it with your own copies</h2>
      <Steps
        items={[
          { title: "Time ten copies by hand", body: "Pick one recent test and time ten copies, start to finish, including totalling." },
          { title: "Check a few copies with AI", body: `The free trial runs ${TRIAL_DAYS} days with ${TRIAL_CREDITS} pages, about ${Math.floor(TRIAL_CREDITS / PAGES_PER_COPY)} copies, with no card.` },
          { title: "Time the review", body: "Review the AI-checked copies as you would before release, and time it per copy." },
          { title: "Do the sum", body: "Minutes by hand minus review minutes, times copies a year, times your teachers’ hourly pay. Then put your pages into the pricing calculator." },
        ]}
      />

      <WhereEvalezyFits>
        <p>
          Evalezy reads scanned or phone-photographed handwritten copies, marks each answer against{" "}
          <Link href="/marking-scheme/">one marking scheme per question</Link> and returns the student’s own copy{" "}
          <Link href="/checked-copy/">checked in red pen</Link>, with marks per question and the total circled.
        </p>
        <p>
          Marks stay a draft until a teacher releases them in <Link href="/teacher-review/">teacher review</Link>; a mark
          the teacher edits is never overwritten by a later AI run. A copy usually takes 1–8 minutes and 100 copies about
          2–3 hours on current capacity. You pay by the page checked, from a yearly plan with no limit on teachers or{" "}
          <Link href="/pricing/">pay as you go</Link>.
        </p>
      </WhereEvalezyFits>

      <Sources
        items={[
          {
            label: "CBSE, Marking Scheme: Home Science (064), Senior Secondary School Examination 2025, General Instructions (20 answer books in an 8-hour day)",
            url: "https://www.cbse.gov.in/cbsenew/Marking-Scheme/2025/XII/XII_064_MS_Home_Science-English_Version.pdf",
            checked: "2026-11-30",
          },
          {
            label: "UNESCO and TISS, No Teacher, No Class: State of the Education Report for India 2021 (private school teachers average ₹13,564 a month, PLFS 2018–19 data)",
            url: "https://asercentre.org/wp-content/uploads/2022/12/379115eng.pdf",
            checked: "2026-11-30",
          },
          {
            label: "PayScale, Average Secondary School Teacher Salary in India (₹3,29,221 a year, updated 25 March 2026)",
            url: "https://www.payscale.com/research/IN/Job=Secondary_School_Teacher/Salary",
            checked: "2026-11-30",
          },
          {
            label: "KVS and NVS, Recruitment Notification 01/2025: PRT Level 6 (₹35,400), TGT Level 7 (₹44,900), PGT Level 8 (₹47,600)",
            url: "https://cdnbbsr.s3waas.gov.in/s32d2ca7eedf739ef4c3800713ec482e1a/uploads/2025/11/2025111348.pdf",
            checked: "2026-11-30",
          },
          {
            label: "ThePrint, Centre approves 3% hike in DA: dearness allowance 63% of basic pay from 1 July 2026 (28 October 2026)",
            url: "https://theprint.in/india/centre-approves-3-hike-in-da-for-48-54-lakh-central-govt-employees-68-71-lakh-pensioners/3084170/",
            checked: "2026-11-30",
          },
          {
            label: "MHRD letter No. 1-7/2015-U.II(1), 2 November 2017: Assistant Professor at Academic Level 10, entry pay ₹57,700 (via UGC)",
            url: "https://www.ugc.gov.in/pdfnews/7077481_Revision-of-Pay-of-teachers.pdf",
            checked: "2026-11-30",
          },
          {
            label: "ThePrint (PTI), Kota factory: a high-paying consumer of its own products (₹25 to ₹50 lakh a year for IIT-graduate faculty after training), 15 January 2023",
            url: "https://theprint.in/india/kota-factory-a-high-paying-consumer-of-its-own-products/1315672/",
            checked: "2026-11-30",
          },
        ]}
      />
    </BlogShell>
  );
}

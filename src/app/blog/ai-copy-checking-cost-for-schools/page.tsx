import { BlogShell, postMetadata, Callout, Steps, Table, WhereEvalezyFits, Sources } from "@/components/BlogShell";
import Link from "next/link";
import {
  EXTRA_CREDIT_INR,
  GST_PERCENT,
  MIN_TOP_UP_PAGES,
  ONSITE,
  PAGES_PER_COPY,
  ROLLOVER_PERCENT,
  SETUP_FEE_INR,
  TOP_UP_MARKUP_PERCENT,
  TRIAL_CREDITS,
  TRIAL_DAYS,
  copiesFor,
  perPage,
} from "@/lib/site";
import { POOL_PLANS, approx, buyText, cheapestWay, effectivePerPage, inr, num, paise, setupNote } from "@/lib/costGuide";

const SLUG = "ai-copy-checking-cost-for-schools";
export const metadata = postMetadata(SLUG);

/*
 * Our assumptions (stated in the post): a secondary-school exam year of five main subjects, and the minutes a
 * teacher spends on one copy by hand and in review. Not product facts; change them and every table follows.
 */
const EXAMS = [
  { label: "Unit or periodic tests", rounds: 3, subjects: 5, pages: 6, handMin: 6, reviewMin: 2 },
  { label: "Half-yearly exam", rounds: 1, subjects: 5, pages: 16, handMin: 15, reviewMin: 5 },
  { label: "Annual exam or pre-board", rounds: 1, subjects: 5, pages: 16, handMin: 15, reviewMin: 5 },
];
const COPIES = EXAMS.reduce((s, e) => s + e.rounds * e.subjects, 0);
const PAGES = EXAMS.reduce((s, e) => s + e.rounds * e.subjects * e.pages, 0);
const HAND_MIN = EXAMS.reduce((s, e) => s + e.rounds * e.subjects * e.handMin, 0);
const REVIEW_MIN = EXAMS.reduce((s, e) => s + e.rounds * e.subjects * e.reviewMin, 0);
const AVG_COPY = PAGES / COPIES;
/** Working hours in a teacher's year: about 230 days of 7 hours (our assumption). */
const HOURS_A_YEAR = 1600;
/** One subject teacher: five sections of 40, three unit tests and two term exams in their subject. */
const TEACHER_STUDENTS = 200;
const unit = EXAMS[0];
const term = EXAMS[1];
const teacherHandH = (TEACHER_STUDENTS * (3 * unit.handMin + 2 * term.handMin)) / 60;
const teacherReviewH = (TEACHER_STUDENTS * (3 * unit.reviewMin + 2 * term.reviewMin)) / 60;

const SCHOOLS = [
  { label: "Classes 9–12 only", students: 400 },
  { label: "Whole school", students: 1000 },
  { label: "Whole school", students: 1500 },
].map((s) => {
  const buy = cheapestWay(s.students * PAGES);
  return {
    ...s,
    buy,
    perStudent: buy.total / s.students,
    handH: (s.students * HAND_MIN) / 60,
    reviewH: (s.students * REVIEW_MIN) / 60,
    savedH: (s.students * (HAND_MIN - REVIEW_MIN)) / 60,
  };
});
const S1000 = SCHOOLS[1];
const S1500 = SCHOOLS[2];

/** Pay per month, from the sources at the end of the post. */
const DA = 0.63;
const PAY = [
  { label: "Private school teacher, all-India average (UNESCO, 2018–19 survey data)", monthly: 13564 },
  { label: "Secondary school teacher, average base pay (PayScale India, self-reported)", monthly: 329221 / 12 },
  { label: "Kendriya Vidyalaya TGT, entry: ₹44,900 basic + 63% DA", monthly: 44900 * (1 + DA) },
].map((p) => ({ ...p, hourly: (p.monthly * 12) / HOURS_A_YEAR }));
/** Value of the hours given back ÷ the year's cost, at a pay level: "2", "10.5". */
const ratio = (hourly: number) => String(Math.round(((S1000.savedH * hourly) / S1000.buy.total) * 10) / 10);

export default function Page() {
  return (
    <BlogShell
      slug={SLUG}
      takeaways={[
        `Evalezy charges for the pages it checks. Blank pages, failed and unreadable copies are not charged. Yearly plans are pools of pages for any number of teachers; pay as you go is ₹${EXTRA_CREDIT_INR} a page.`,
        `With our exam calendar (${COPIES} copies and ${num(PAGES)} written pages per student a year), a 1,000-student school costs about ${inr(S1000.buy.total)} a year, or ${inr(S1000.perStudent)} per student, before GST.`,
        `For a 1,500-student school the cheapest way is the ${buyText(S1500.buy)}: about ${inr(S1500.perStudent)} per student a year.`,
        `Teachers still review every copy. Even after that review, the 1,000-student school gets back about ${num(S1000.savedH)} hours of checking a year (our assumptions, shown below).`,
        `Valued at average secondary-teacher pay (${inr(PAY[1].hourly)} an hour), those hours are worth about ${approx(S1000.savedH * PAY[1].hourly)}. Teachers are salaried, so it is time returned to teaching, not cash.`,
      ]}
      toc={[
        { id: "pricing", label: "How AI copy checking is priced" },
        { id: "pages", label: "How many pages a school checks" },
        { id: "cost", label: "Cost for a 1,000 or 1,500-student school" },
        { id: "teacher-hours", label: "Teacher hours spent checking" },
        { id: "salary", label: "What those hours cost in salary" },
        { id: "budget", label: "How to budget for it" },
        { id: "not-covered", label: "What the price does not cover" },
      ]}
      faqs={[
        {
          q: "How much does AI copy checking cost per student?",
          a: `It depends on how many pages each student writes. With ${num(PAGES)} written pages per student a year, a 1,000-student school pays about ${inr(S1000.perStudent)} per student a year and a 1,500-student school about ${inr(S1500.perStudent)}, before ${GST_PERCENT}% GST. Put your own numbers into the calculator on the Evalezy pricing page.`,
        },
        {
          q: "Do we pay per teacher?",
          a: "No. Every Evalezy plan is a pool of pages with no limit on the number of teachers. Add every subject teacher; you pay only for the pages checked.",
        },
        {
          q: "What happens if we run out of pages before the year ends?",
          a: `Add pages at your plan’s own per-page price plus ${TOP_UP_MARKUP_PERCENT}%, or move to a bigger plan and pay only the difference. Pay as you go is ₹${EXTRA_CREDIT_INR} a page with no yearly fee.`,
        },
        {
          q: "Are blank pages and unreadable copies charged?",
          a: "No. Blank pages are not counted, and failed, stopped and unreadable copies are free. Reading names and matching copies to students is free, and so are teacher edits. A re-check is a fresh check and is charged again.",
        },
        {
          q: "Is GST extra?",
          a: `Yes. Prices exclude ${GST_PERCENT}% GST. You pay online through Razorpay (UPI, cards, net banking) and get a GST invoice.${SETUP_FEE_INR > 0 ? ` Your first payment also includes a one-time setup and support charge of ${inr(SETUP_FEE_INR)}, not charged on renewals.` : ""}`,
        },
        {
          q: "Does AI checking mean the school needs fewer teachers?",
          a: "No. Evalezy never publishes a result: marks land as a draft and a teacher reviews, edits and releases them. What changes is where the teacher’s time goes: less first-pass marking, more reviewing and teaching.",
        },
      ]}
    >
      <p>
        A principal asked to approve AI copy checking has two questions. What will it cost the school for a year? And what
        does the school get back? This guide works out both for a CBSE or state-board school, with every assumption written
        down so you can swap in your own numbers. For why schools use AI checking at all, read{" "}
        <Link href="/blog/ai-exam-evaluation-schools-coaching-institutes/">AI exam evaluation in schools and coaching institutes</Link>
        . Here we stick to the money.
      </p>
      <Callout tone="tip" title="The short answer">
        <p>
          For a school of 1,000 students writing about {num(PAGES)} pages each a year, Evalezy costs about{" "}
          <strong>{inr(S1000.buy.total)} a year</strong> ({inr(S1000.perStudent)} per student, or about{" "}
          {inr(S1000.perStudent / 12)} a month) before {GST_PERCENT}% GST. After reviewing every copy, teachers get back about{" "}
          <strong>{num(S1000.savedH)} hours</strong> of checking.
        </p>
      </Callout>

      <h2 id="pricing">How AI copy checking is priced for a school</h2>
      <p>
        Evalezy charges for the pages it actually checks. A blank page, such as an unused back sheet, is not counted.
        Failed, stopped and unreadable copies are free, and so are teacher edits. A re-check is a fresh check and is
        charged again.
      </p>
      <p>
        There are two ways to buy pages. A <strong>yearly plan</strong> is a pool of pages valid for 12 months, for any
        number of teachers, with AI reports for every student and class included. <strong>Pay as you go</strong> is ₹
        {EXTRA_CREDIT_INR} a page with no yearly fee, bought {num(MIN_TOP_UP_PAGES)} pages or more at a time. All prices in
        this guide exclude {GST_PERCENT}% GST.{setupNote}
      </p>
      <Table
        head={["Plan", "Price a year", "Pages", "Per page", `About (${PAGES_PER_COPY}-page copies)`]}
        rows={POOL_PLANS.map((p) => [p.name, inr(p.price_inr), num(p.credits), paise(perPage(p)), `${num(copiesFor(p.credits))} copies`])}
        caption="Evalezy yearly plans, for any number of teachers."
      />
      <p>
        If a plan runs short, you add pages at the plan’s own per-page price plus {TOP_UP_MARKUP_PERCENT}%, or move to a
        bigger plan and pay only the difference. When you renew, up to {ROLLOVER_PERCENT}% of the pages you did not use
        carry over. The <Link href="/pricing/">calculator on the pricing page</Link> picks the cheapest way for your
        numbers.
      </p>

      <h2 id="pages">How many pages a school checks in a year</h2>
      <p>
        The bill follows pages, so start with your exam calendar. We assume a common secondary pattern: five main
        subjects, three unit or periodic tests, a half-yearly exam and an annual exam (a pre-board for Classes 10 and
        12). Pages means pages a student writes on, front and back counted.
      </p>
      <Table
        head={["Exam", "Copies per student", "Written pages a copy", "Pages per student"]}
        rows={[
          ...EXAMS.map((e) => [e.label, `${e.rounds} × ${e.subjects} subjects = ${e.rounds * e.subjects}`, String(e.pages), num(e.rounds * e.subjects * e.pages)]),
          [<strong key="t">A year</strong>, <strong key="c">{COPIES} copies</strong>, `${num(AVG_COPY)} on average`, <strong key="p">{num(PAGES)} pages</strong>],
        ]}
        caption="Our assumed exam year for one student. Replace with your own calendar."
      />
      <p>
        This is generous for a whole school. Classes 1 and 2 write far less, and many schools start with Classes 6 to 12
        only. Notebook and homework checking is not included. If your copies are shorter, the cost falls page for page;
        if you add class tests, it rises by the same rule.
      </p>

      <h2 id="cost">AI copy checking cost for a school of 1,000 or 1,500 students</h2>
      <Table
        head={["School", "Pages a year", "Cheapest way to buy", "Cost a year", "Per student a year", `Per ${num(AVG_COPY)}-page copy`]}
        rows={SCHOOLS.map((s) => [
          `${s.label} (${num(s.students)} students)`,
          num(s.buy.pages),
          buyText(s.buy),
          inr(s.buy.total),
          inr(s.perStudent),
          paise(effectivePerPage(s.buy) * AVG_COPY),
        ])}
        caption={`Students × ${num(PAGES)} pages, bought the cheapest way, as the pricing-page calculator does it. Excludes ${GST_PERCENT}% GST.`}
      />
      <p>
        For the 1,000-student school, the cheapest way is the {buyText(S1000.buy)}, {inr(S1000.buy.total)} for the year.
        {S1000.buy.extraPages > 0
          ? ` The plan covers most of the year and the last ${num(S1000.buy.extraPages)} pages are added at the top-up price, which works out cheaper than buying the next plan up.`
          : ""}{" "}
        The 1,500-student school buys the {buyText(S1500.buy)} for {inr(S1500.buy.total)}
        {S1500.buy.leftOver > 0 ? `, with about ${num(S1500.buy.leftOver)} pages to spare; up to ${ROLLOVER_PERCENT}% of what is left carries over on renewal` : ""}
        . A school that starts with Classes 9 to 12 only pays {inr(SCHOOLS[0].buy.total)}.
      </p>
      <p>
        Per student, the bigger school pays a little less, because larger plans cost less a page. Either way, the
        figure is about {inr(S1000.perStudent / 12)} a student a month, and you can test the plan’s size on one exam
        before you commit.
      </p>

      <h2 id="teacher-hours">Teacher hours spent checking copies in a school</h2>
      <p>
        Now the other side. We assume a teacher takes {unit.handMin} minutes to check a {unit.pages}-page unit test by hand
        and {term.handMin} minutes for a {term.pages}-page term paper. For scale, CBSE’s 2025 instructions ask board
        examiners to evaluate 20 answer books in an 8-hour day, about 24 minutes each, so our school figures are on the
        low side.
      </p>
      <p>
        With AI checking, the teacher does not stop working on the copy. Evalezy never publishes marks: they land as a
        draft, the teacher reads the answers, changes any mark and presses Release Result. We assume that review takes{" "}
        {unit.reviewMin} minutes for a unit test and {term.reviewMin} minutes for a term paper, about a third of the time by
        hand. Time your own first batch: if review takes longer, the saving is smaller.
      </p>
      <Table
        head={["School", "Hours checking by hand", "Hours reviewing AI-checked copies", "Hours given back"]}
        rows={SCHOOLS.map((s) => [`${num(s.students)} students`, num(s.handH), num(s.reviewH), <strong key="h">{num(s.savedH)}</strong>])}
        caption={`${HAND_MIN} minutes a student a year by hand, ${REVIEW_MIN} minutes in review (our assumptions).`}
      />
      <p>
        For one subject teacher with five sections of 40, that is about {num(teacherHandH)} hours a year of checking by
        hand, against about {num(teacherReviewH)} hours of review. Our guide to{" "}
        <Link href="/blog/teacher-time-checking-answer-sheets-salary-cost/">teacher time spent checking copies and what it costs</Link>{" "}
        works this out per teacher and per copy.
      </p>

      <h2 id="salary">What those hours cost in teacher salary</h2>
      <p>
        Teachers are paid a salary, not by the copy, so these hours are not cash the school gets back. They are hours
        that return to teaching, planning and remedial classes instead of evenings of checking. To put a value on them,
        divide pay by working hours. We assume {num(HOURS_A_YEAR)} working hours a year (about 230 days of 7 hours) and
        count basic pay (plus DA on government scales) only, without house rent or other allowances or employer contributions, which understates the real cost.
      </p>
      <Table
        head={["Teacher", "Pay a month", "Cost of an hour", `Value of ${num(S1000.savedH)} hours`]}
        rows={PAY.map((p) => [p.label, inr(p.monthly), inr(p.hourly), approx(S1000.savedH * p.hourly)])}
        caption={`The 1,000-student school. Evalezy for the year: ${inr(S1000.buy.total)}.`}
      />
      <p>
        At the lowest pay in the table, the hours given back are worth about {ratio(PAY[0].hourly)} times what the year
        of checking costs; at the KV rate, about {ratio(PAY[2].hourly)} times. The UNESCO average uses 2018–19 survey data, so today’s pay is likely higher; we keep it
        as a floor. If you are weighing AI against checking by hand on more than cost, read{" "}
        <Link href="/blog/ai-vs-manual-answer-sheet-checking/">AI vs manual answer sheet checking</Link>.
      </p>

      <h2 id="budget">How to budget for AI copy checking</h2>
      <Steps
        items={[
          { title: "Try it free", body: `The free trial runs ${TRIAL_DAYS} days with ${TRIAL_CREDITS} pages, about ${Math.floor(TRIAL_CREDITS / PAGES_PER_COPY)} copies, and needs no card. Use a few real copies from your last exam.` },
          { title: "Pilot one exam on pay as you go", body: `One section of 40 writing a ${term.pages}-page term paper is ${num(40 * term.pages)} pages, ${inr(40 * term.pages * EXTRA_CREDIT_INR)} at ₹${EXTRA_CREDIT_INR} a page. Time the review per copy.` },
          { title: "Count last year’s pages", body: "List every exam, the classes that wrote it and the pages a copy. Put the totals into the pricing calculator." },
          { title: "Buy the plan that covers most of the year", body: `Top up at the plan price plus ${TOP_UP_MARKUP_PERCENT}% if you run short, or upgrade and pay the difference.` },
          { title: "Track review minutes", body: "Record the minutes per copy teachers spend in review, exam by exam. That is your real saving." },
        ]}
      />

      <h2 id="not-covered">What the price does not cover</h2>
      <ul>
        <li>
          <strong>Scanning.</strong> Copies go in as PDFs or phone photos, from a scanner or the{" "}
          <Link href="/app/">Evalezy app</Link> (iPhone and Android). For a printer that scans and prints the
          checked copies, <Link href="/onsite/">Evalezy OnSite</Link> is an add-on kit at {inr(ONSITE.kit_inr)} once
          (+ GST).
        </li>
        <li>
          <strong>Teacher review time.</strong> It is in the hours above, not in the price.
        </li>
        <li>
          <strong>Hindi and regional-language answers.</strong> Evalezy is built and tested on English copies. For other
          languages, send us samples first.
        </li>
        <li>
          <strong>Drawings.</strong> Maps and diagrams are judged by their labels and written explanation, not as
          drawings, so teachers should look at those answers closely in review.
        </li>
      </ul>
      <p>
        For colleges and coaching institutes the numbers look different: see{" "}
        <Link href="/blog/answer-script-evaluation-cost-colleges-universities/">answer script evaluation cost for colleges and universities</Link>{" "}
        and <Link href="/blog/test-series-copy-checking-cost-coaching-institutes/">test series checking cost for coaching institutes</Link>.
      </p>

      <WhereEvalezyFits>
        <p>
          Evalezy checks scanned or phone-photographed handwritten copies. You{" "}
          <Link href="/bulk-upload/">upload up to 200 PDFs at a time</Link>; it reads each student’s name and roll number
          and matches the copy to your class list, asking you to pick when a match is unclear.
        </p>
        <p>
          Every answer is marked against one <Link href="/marking-scheme/">marking scheme per question</Link>, in half-mark
          steps, and the student’s own copy comes back <Link href="/checked-copy/">checked in red pen</Link>. Marks are a
          draft until a teacher releases them in <Link href="/teacher-review/">teacher review</Link>. A copy usually takes
          1–8 minutes, and 100 copies take about 2–3 hours on current capacity.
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
            label: "UNESCO and TISS, No Teacher, No Class: State of the Education Report for India 2021, Table on teacher salaries (PLFS 2018–19 data): private school teachers average ₹13,564 a month",
            url: "https://asercentre.org/wp-content/uploads/2022/12/379115eng.pdf",
            checked: "2026-11-30",
          },
          {
            label: "PayScale, Average Secondary School Teacher Salary in India (₹3,29,221 a year, updated 25 March 2026)",
            url: "https://www.payscale.com/research/IN/Job=Secondary_School_Teacher/Salary",
            checked: "2026-11-30",
          },
          {
            label: "KVS and NVS, Recruitment Notification 01/2025: TGT at Pay Level 7 (₹44,900–1,42,400)",
            url: "https://cdnbbsr.s3waas.gov.in/s32d2ca7eedf739ef4c3800713ec482e1a/uploads/2025/11/2025111348.pdf",
            checked: "2026-11-30",
          },
          {
            label: "ThePrint, Centre approves 3% hike in DA: dearness allowance 63% of basic pay from 1 July 2026 (28 October 2026)",
            url: "https://theprint.in/india/centre-approves-3-hike-in-da-for-48-54-lakh-central-govt-employees-68-71-lakh-pensioners/3084170/",
            checked: "2026-11-30",
          },
        ]}
      />
    </BlogShell>
  );
}

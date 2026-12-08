import Link from "next/link";
import { BlogShell, postMetadata, Callout, Steps, Table, WhereEvalezyFits, Sources } from "@/components/BlogShell";
import { CHART, ChartFigure, DataTable, GapBars, SplitBar } from "@/components/BlogCharts";
import { COPY, DISAGREEMENTS, byVerdict, count, type Verdict } from "@/content/sideBySide";

const SLUG = "how-accurate-is-ai-copy-checking";
export const metadata = postMetadata(SLUG);

const SAME = COPY.questions - DISAGREEMENTS.length;
const GAP = COPY.teacherTotal - COPY.evalezyTotal;

/** Marks by which Evalezy was below the teacher on each question they disagreed on (sideBySide.ts records both). */
const GAPS: Record<number, number> = { 6: 1, 18: 1, 22: 0.5, 25: 1, 26: 2, 27: 0.5, 28: 0.5, 29: 0.5, 30: 0.5, 32: 0.5 };
const sumGaps = (v: Verdict) => byVerdict(v).reduce((s, d) => s + GAPS[d.q], 0);
/** Totals after a teacher review: the AI gets back its misreads; the teacher accepts the slips it caught. */
const AI_AFTER_REVIEW = COPY.evalezyTotal + sumGaps("teacher");
const TEACHER_AFTER_CATCHES = COPY.teacherTotal - sumGaps("evalezy");

const VERDICT: Record<Verdict, { label: string; color: string }> = {
  teacher: { label: "Teacher was right", color: CHART.blue },
  evalezy: { label: "Evalezy was right", color: CHART.evalezy },
  judgement: { label: "Judgement call", color: CHART.aqua },
};
const ORDERED = [...DISAGREEMENTS].sort((a, b) => a.q - b.q);

export default function Page() {
  return (
    <BlogShell
      slug={SLUG}
      takeaways={[
        `On one real maths copy (${COPY.marks} marks, ${COPY.questions} questions), the teacher and Evalezy gave the same marks on ${SAME} questions and different marks on ${DISAGREEMENTS.length}.`,
        `The teacher’s total was ${COPY.teacherTotal}/${COPY.marks}; Evalezy’s was ${COPY.evalezyTotal}/${COPY.marks}, a gap of ${GAP} marks before any review.`,
        `Of the ${DISAGREEMENTS.length} differences, the teacher was right on ${count("teacher")}, Evalezy on ${count("evalezy")}, and ${count("judgement")} were half-mark judgement calls.`,
        `Once a teacher fixes the ${count("teacher")} misreads, the AI total is ${AI_AFTER_REVIEW}; that is why AI marks should be reviewed before release.`,
        "One copy is not an accuracy percentage. Measure it on 20 of your own marked copies before you trust any tool.",
      ]}
      toc={[
        { id: "short-answer", label: "The short answer" },
        { id: "difference", label: "How big the difference was" },
        { id: "who-was-right", label: "Who was right" },
        { id: "human-markers", label: "Teachers differ too" },
        { id: "measure", label: "Measure it yourself" },
      ]}
      faqs={[
        {
          q: "How accurate is AI copy checking?",
          a: `It depends on the handwriting, the subject and the marking scheme, and we do not publish a single percentage because we have not measured one across enough copies. On the one maths copy we compared in full, ${SAME} of ${COPY.questions} questions got the same marks as the teacher, and the AI’s total was ${GAP} marks lower before review.`,
        },
        {
          q: "Where does AI copy checking go wrong?",
          a: `On our maths copy, all ${count("teacher")} cases where the AI was wrong were reading mistakes: a missed minus sign, a crossed-out number read as the answer, a 7 read as a 1. They were not mistakes in the mathematics.`,
        },
        {
          q: "Can AI marks be released to students without a teacher checking them?",
          a: "We advise against it, and Evalezy does not do it. AI marks are saved as a draft; the teacher reviews, edits and releases the result.",
        },
        {
          q: "Do two teachers give the same marks to the same copy?",
          a: "Not always. England’s exam regulator Ofqual found that the chance of a student getting the same grade as the senior examiner would give ranged from 0.96 in a mathematics qualification to 0.52 in an English language and literature one.",
        },
      ]}
    >
      <h2 id="short-answer">The short answer</h2>
      <p>
        Schools ask us this first, and a vendor’s “99% accurate” tells you nothing without the copies behind it. So here
        is one copy in the open. A {COPY.subject.toLowerCase()} of {COPY.pages} pages, photographed on a phone, was
        checked by a teacher and, separately, by Evalezy. No question paper was given to the AI; it drafted its own
        marking scheme.
      </p>
      <ChartFigure
        id="same-or-different"
        title={`${SAME} of ${COPY.questions} questions got the same marks`}
        subtitle="One real maths copy, teacher vs Evalezy, question by question."
        source={<>Source: <Link href="/side-by-side/">the same copy, page by page</Link>. Differences were checked by hand against the student’s working. One copy, not an accuracy figure.</>}
        table={<DataTable head={["Outcome", "Questions"]} rows={[["Same marks", SAME], ...(Object.keys(VERDICT) as Verdict[]).map((v) => [VERDICT[v].label, count(v)])]} />}
      >
        <SplitBar
          ariaLabel={`Of ${COPY.questions} questions: ${SAME} same marks, ${count("teacher")} teacher right, ${count("evalezy")} Evalezy right, ${count("judgement")} judgement calls.`}
          parts={[
            { label: "Same marks", value: SAME, color: CHART.neutral, dark: true },
            ...(Object.keys(VERDICT) as Verdict[]).map((v) => ({ ...VERDICT[v], value: count(v), dark: v === "judgement" })),
          ]}
        />
      </ChartFigure>

      <h2 id="difference">How big the difference was</h2>
      <Table
        head={["", "Teacher", "Evalezy"]}
        rows={[
          ["Total as checked", `${COPY.teacherTotal}/${COPY.marks}`, `${COPY.evalezyTotal}/${COPY.marks}`],
          ["Written notes on the copy", String(COPY.teacherNotes), String(COPY.evalezyNotes)],
          ["Total after the errors we found are fixed", `${TEACHER_AFTER_CATCHES}/${COPY.marks}`, `${AI_AFTER_REVIEW}/${COPY.marks}`],
        ]}
      />
      <p>
        On every question where the two differed, Evalezy gave fewer marks than the teacher. So on this copy it was the
        stricter checker, partly for good reason and partly because it misread.
      </p>
      <ChartFigure
        id="gap-by-question"
        title="Marks Evalezy gave below the teacher, by question"
        subtitle="Blue: the teacher was right. Red: Evalezy was right. Green: judgement call."
        source={<>Source: <Link href="/blog/case-study-ai-vs-teacher-maths-answer-copy/">the case study</Link>, which explains each question.</>}
        table={<DataTable head={["Question", "Marks below teacher", "Outcome", "What the student wrote"]} rows={ORDERED.map((d) => [`Q${d.q}`, GAPS[d.q], VERDICT[d.verdict].label, d.wrote])} />}
      >
        <GapBars
          ariaLabel="Marks Evalezy gave below the teacher on each question where they differed."
          max={2}
          rows={ORDERED.map((d) => ({ label: `Q${d.q}`, gap: GAPS[d.q], color: VERDICT[d.verdict].color, note: `${VERDICT[d.verdict].label}: ${d.wrote}` }))}
        />
      </ChartFigure>

      <h2 id="who-was-right">Who was right</h2>
      <h3>Where the teacher was right ({count("teacher")} questions)</h3>
      <ul>
        {byVerdict("teacher").map((d) => (
          <li key={d.q}><strong>Q{d.q}:</strong> {d.why}</li>
        ))}
      </ul>
      <h3>Where Evalezy was right ({count("evalezy")} questions)</h3>
      <ul>
        {byVerdict("evalezy").map((d) => (
          <li key={d.q}><strong>Q{d.q}:</strong> {d.why}</li>
        ))}
      </ul>
      <p>
        The pattern is the useful part. The AI reads every line of the working, including lines a tired teacher skims
        when the final answer is right. The teacher reads messy handwriting better. The {count("judgement")} judgement
        calls are about strictness, which your marking scheme should decide.
      </p>

      <h2 id="human-markers">Teachers differ from each other too</h2>
      <p>
        A teacher’s mark is the standard we compare against, but it is not fixed. England’s exam regulator, Ofqual,
        compared examiners’ marks with senior examiners’ marks across GCSE and A level. The chance of a student receiving
        the senior examiner’s grade ranged from <strong>0.96 in a mathematics qualification to 0.52 in an English
        language and literature qualification</strong>. It was above 0.95 for that grade or the one next to it. That is
        UK data, not Indian, but the lesson travels: written, subjective answers are harder to mark consistently.
      </p>
      <p>
        CBSE’s own marking schemes warn examiners about errors made in the past, including answers left unassessed and
        wrong totalling. So the fair question is not whether AI is perfect. It is whether an AI first check plus a
        teacher review gives fewer errors than either alone, on your papers.
      </p>

      <h2 id="measure">Measure it on your own copies</h2>
      <Steps
        items={[
          { title: "Pick 20 copies a teacher has already marked", body: "Take a spread: strong, average and weak students, neat and messy handwriting. Keep the teacher’s marks aside." },
          { title: "Give the AI the question paper and your marking scheme", body: "Without them you are testing the AI’s guess at your standard, not its checking." },
          { title: "Compare question by question", body: "Count the questions with the same marks, and note the average gap in the total per copy. A total that matches can hide errors that cancel out." },
          { title: "Judge every disagreement", body: "Open the page and decide who was right. Sort the AI’s errors into reading mistakes and marking mistakes; they have different fixes." },
          { title: "Repeat for each subject", body: "A good result in one subject says little about another. Maths, a language paper and social science behave differently." },
        ]}
      />
      <Callout title="What to write down" tone="tip">
        <p>Same-mark questions out of all questions, average gap per copy, who was right on the differences, and the minutes a teacher needed to review each copy.</p>
      </Callout>

      <WhereEvalezyFits>
        <p>
          Evalezy shows, per question, the answer as it read it, the marks, the reason and the criteria. A teacher{" "}
          <Link href="/teacher-review/">changes any mark</Link>, presses Update checked copy if needed, and releases the
          result. A mark a teacher edits is never overwritten by a later AI run.
        </p>
        <p>
          Checking CBSE or CISCE papers? See <Link href="/blog/ai-copy-checking-cbse-answer-sheets/">AI checking for CBSE</Link>{" "}
          and <Link href="/blog/ai-copy-checking-icse-isc-answer-sheets/">for ICSE and ISC</Link>.
        </p>
      </WhereEvalezyFits>

      <Sources
        items={[
          { label: "Ofqual: Marking consistency metrics, an update (2018)", url: "https://assets.publishing.service.gov.uk/media/5bfbfd70e5274a0fb775cca3/Marking_consistency_metrics_-_an_update_-_FINAL64492.pdf", checked: "2026-12-09" },
          { label: "CBSE marking scheme 2025, Class X Mathematics: general instructions to examiners", url: "https://www.cbse.gov.in/cbsenew/Marking-Scheme/2025/X/Math.zip", checked: "2026-12-09" },
        ]}
      />
    </BlogShell>
  );
}

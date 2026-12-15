import Link from "next/link";
import { BlogShell, postMetadata, Callout, Table, WhereEvalezyFits, Sources } from "@/components/BlogShell";
import { ChartFigure, DataTable } from "@/components/BlogCharts";
import { BarChart, Legend, LandscapeMap, type BarRow } from "@/components/research/charts";
import { CAP_LABELS, EVALEZY, LANDSCAPE_SLUG, OTHERS, VENDORS, landscapeMapPoints, type CapKey } from "@/app/research/data/landscape";

const SLUG = "where-evalezy-stands-ai-answer-sheet-evaluation";
export const metadata = postMetadata(SLUG);

const AI_CHECKERS = VENDORS.filter((v) => v.segment === "ai-copy-checking").sort((a, b) => b.breadth - a.breadth);
const NEXT = [...OTHERS].sort((a, b) => b.breadth - a.breadth)[0];
const nextBest = OTHERS.filter((v) => v.breadth === NEXT.breadth).map((v) => v.name);
const GAPS = (Object.keys(CAP_LABELS) as CapKey[]).filter((k) => EVALEZY.capabilities[k].value !== "yes");
const have = (k: CapKey) => OTHERS.filter((v) => v.capabilities[k].value === "yes").map((v) => v.name);
const READ_FROM = VENDORS.map((v) => v.asOf).sort()[0];
const READ_TO = VENDORS.map((v) => v.asOf).sort().at(-1)!;
const day = (d: string) => new Date(`${d}T00:00:00Z`).toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });
const READ = `${day(READ_FROM)} to ${day(READ_TO)}`;

const BARS: BarRow[] = AI_CHECKERS.map((v) => ({
  label: v.name,
  value: v.breadth,
  series: v.region,
  display: `${v.breadth} of 14`,
}));

export default function Page() {
  return (
    <BlogShell
      slug={SLUG}
      takeaways={[
        `Across ${VENDORS.length} answer-sheet evaluation tools in our research, Evalezy documents ${EVALEZY.breadth} of 14 capabilities; the next widest document ${NEXT.breadth}.`,
        `Evalezy is not the best choice for everything: it does not offer ${GAPS.map((k) => CAP_LABELS[k].toLowerCase()).join(" or ")}.`,
        "OMR is still the right tool for bubble sheets, and on-screen marking for exams where human examiners must award every mark.",
        "These scores count published capabilities. They do not measure marking accuracy; only a pilot on your copies does.",
      ]}
      toc={[
        { id: "map", label: "The map" },
        { id: "score", label: "Scorecard" },
        { id: "methods", label: "AI vs other ways of checking" },
        { id: "behind", label: "Where others do better" },
        { id: "method", label: "How we scored" },
      ]}
      faqs={[
        {
          q: "Which is the best AI answer sheet checking software?",
          a: `It depends on the exam. On breadth of published capabilities, Evalezy leads our research of ${VENDORS.length} tools. If you need Indian-language answer papers or integrity checks, other tools document those and Evalezy does not.`,
        },
        {
          q: "Is this an independent ranking?",
          a: "No. Evalezy makes one of the tools compared. The scoring uses only what each vendor publishes, and the full data with source links is on our research page so you can check it.",
        },
        {
          q: "Does a higher score mean more accurate marking?",
          a: "No. The score counts which capabilities a vendor documents. Accuracy has to be measured on your own copies.",
        },
      ]}
    >
      <Callout title="Disclosure" tone="info">
        <p>Evalezy is our product. We scored every tool, ours included, only on what is published, as read from {READ}. Check any line against the sources.</p>
      </Callout>

      <h2 id="map">Where everyone stands</h2>
      <ChartFigure
        id="position-map"
        title="Marking depth and exam workflow"
        subtitle={`${VENDORS.length} tools. Further right marks more kinds of answers; higher up handles more of the exam process.`}
        source={<>Source: <Link href={`/research/${LANDSCAPE_SLUG}/`}>Evalezy Research, answer sheet evaluation landscape</Link>, vendor documentation read {READ}.</>}
        table={<DataTable head={["Tool", "Marking depth", "Workflow coverage"]} rows={VENDORS.map((v) => [v.name, `${v.marking}%`, `${v.workflow}%`])} />}
      >
        <Legend keys={["evalezy", "india", "global"]} />
        <LandscapeMap
          ariaLabel={`Map of ${VENDORS.length} tools by marking depth and exam workflow coverage. Evalezy scores ${EVALEZY.marking}% and ${EVALEZY.workflow}%.`}
          xLabel="Marking depth"
          yLabel="Exam-workflow coverage"
          zones={["Workflow-first", "End to end", "Point tools", "Marking-first"]}
          points={landscapeMapPoints({ Eklavvya: "right", Gradescope: "above", CoGrader: "right", "TCS iON": "right", MeritTrac: "right" })}
        />
      </ChartFigure>

      <h2 id="score">Scorecard: AI copy checking tools</h2>
      <ChartFigure
        id="scorecard"
        title="Capabilities documented, out of 14"
        subtitle="Tools built for AI copy checking. A partial capability counts half."
        source={<>Source: the same research. A capability a vendor has but does not publish is not counted.</>}
        table={<DataTable head={["Tool", "Score", "Marking depth", "Workflow coverage"]} rows={AI_CHECKERS.map((v) => [v.name, v.breadth, `${v.marking}%`, `${v.workflow}%`])} />}
      >
        <Legend keys={["evalezy", "india", "global"]} />
        <BarChart rows={BARS} max={14} ariaLabel="Capabilities documented by AI copy checking tools." />
      </ChartFigure>
      <p>
        The widest after Evalezy: {nextBest.join(", ")} at {NEXT.breadth} of 14. Prices and support are compared in{" "}
        <Link href="/blog/ai-copy-checking-software-india-price-support-compared/">AI copy checking software in India</Link>.
      </p>

      <h2 id="methods">AI checking vs the other ways of checking</h2>
      <Table
        head={["", "Teacher by hand", "OMR", "On-screen marking", "Chatbot", "Evalezy"]}
        rows={[
          ["Handwritten written answers", "Yes", "No", "A human marks them on screen", "One at a time", "Yes, in bulk"],
          ["Who gives the marks", "Teacher", "Machine", "Human examiner", "The model, in a chat", "AI drafts, teacher releases"],
          ["Same scheme for every copy", "Depends on the teacher", "Yes", "Depends on examiners", "Can drift", "Yes"],
          ["Written feedback", "If time allows", "No", "Limited", "In the chat", "On the copy and per question"],
          ["Best for", "Small sets, high stakes", "Bubble sheets", "Board and university exams", "Trying one answer", "School, coaching and college tests"],
        ]}
      />
      <p>
        More on each: <Link href="/blog/ai-vs-manual-answer-sheet-checking/">AI vs manual</Link>,{" "}
        <Link href="/blog/omr-vs-ai-answer-sheet-checking/">OMR vs AI</Link>,{" "}
        <Link href="/blog/on-screen-marking-vs-ai-evaluation/">on-screen marking</Link> and{" "}
        <Link href="/blog/check-answer-sheets-with-chatgpt-vs-ai-copy-checker/">ChatGPT</Link>.
      </p>

      <h2 id="behind">Where others do better</h2>
      <ul>
        {GAPS.map((k) => (
          <li key={k}>
            <strong>{CAP_LABELS[k]}:</strong> Evalezy does not document this. {have(k).length} other tools do, including {have(k).slice(0, 4).join(", ")}.
          </li>
        ))}
        <li><strong>Examiner-marked public exams:</strong> if the rules require a human to award every mark, buy on-screen marking.</li>
        <li><strong>Objective-only tests:</strong> an OMR tool is simpler and cheaper.</li>
      </ul>

      <h2 id="method">How we scored</h2>
      <p>
        Fourteen capabilities in two groups: marking (reading handwriting, marking written answers, maths working,
        schemes, partial marks, typed answers, Indian languages) and exam workflow (bulk upload, identifying the
        student, annotated copy, teacher review, question paper import, API, integrity checks). Yes counts one, partial
        counts half. The <Link href={`/research/${LANDSCAPE_SLUG}/`}>full report</Link> has every line with its source,
        and a download of the data.
      </p>
      <p>
        What no score tells you is how well a tool marks your students’ handwriting. For that, read{" "}
        <Link href="/blog/how-accurate-is-ai-copy-checking/">how to measure AI checking accuracy</Link>.
      </p>

      <p>Also read: <Link href="/blog/cograder-alternatives-ai-grading-handwritten-answer-sheets-india/">CoGrader alternatives</Link> and <Link href="/blog/crazygoldfish-alternatives-ai-answer-evaluation-india/">CrazyGoldFish alternatives</Link>.</p>
      <WhereEvalezyFits>
        <p>
          Evalezy checks scanned handwritten copies in bulk, returns a red-pen copy and waits for a teacher to release
          the marks. <Link href="/sample/">See a checked copy</Link> and judge for yourself.
        </p>
      </WhereEvalezyFits>

      <Sources
        items={[{ label: "Evalezy Research: AI answer sheet evaluation landscape 2026, with per-vendor source links", url: `https://evalezy.com/research/${LANDSCAPE_SLUG}/`, checked: "2026-12-09" }]}
      />
    </BlogShell>
  );
}

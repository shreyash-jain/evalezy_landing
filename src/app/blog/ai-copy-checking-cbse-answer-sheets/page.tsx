import Link from "next/link";
import { BlogShell, postMetadata, Callout, Steps, Table, WhereEvalezyFits, Sources } from "@/components/BlogShell";
import { COPY, DISAGREEMENTS, count } from "@/content/sideBySide";

const SLUG = "ai-copy-checking-cbse-answer-sheets";
export const metadata = postMetadata(SLUG);

export default function Page() {
  return (
    <BlogShell
      slug={SLUG}
      takeaways={[
        "CBSE checking is scheme-driven: value points, marks per part, and credit for a correct answer in the student’s own words.",
        "Evalezy marks every copy against one scheme per question, in half-mark steps, with a written reason; you can edit the scheme and add model answers first.",
        "Some CBSE rules need your instruction or your review: no double penalty for one error, extra attempts, maps and diagrams.",
        "Use it for unit tests, half-yearlies and pre-boards. Board answer books are evaluated by CBSE.",
        "CBSE publishes top students’ answer books and marking schemes, so you can test any AI checker before you pay for it.",
      ]}
      toc={[
        { id: "how-cbse-marks", label: "How CBSE wants copies marked" },
        { id: "rules", label: "Rule by rule" },
        { id: "instructions", label: "Instructions to paste" },
        { id: "tested", label: "How well it checks" },
        { id: "pilot", label: "Test it with CBSE’s own papers" },
        { id: "limits", label: "What to check by hand" },
      ]}
      faqs={[
        {
          q: "Can AI check CBSE answer sheets?",
          a: "Yes, for school exams: AI can read handwritten answers, mark them against your marking scheme and return a checked copy for the teacher to review. It does not replace CBSE’s evaluation of board answer books.",
        },
        {
          q: "Does Evalezy follow the CBSE marking scheme?",
          a: "It follows the marking scheme you give it. Upload the question paper, add the value points or model answers for each question, and write standing instructions such as step marking rules. Without your scheme the AI drafts one, which you should check before running a class set.",
        },
        {
          q: "Can it check Hindi and Sanskrit CBSE copies?",
          a: "We do not claim it as a tested feature. Evalezy is built and tested on English answers. Send us samples of your language copies and judge the result yourself.",
        },
        {
          q: "Does it check diagrams and maps?",
          a: "Only through their labels and the written explanation. The drawing itself is not judged, so a teacher should check diagram and map marks.",
        },
      ]}
    >
      <h2 id="how-cbse-marks">How CBSE wants copies marked</h2>
      <p>
        Every CBSE marking scheme opens with the same general instructions to examiners. In short: follow the scheme and
        not your own interpretation; treat its value points as guidelines, so a correct answer in the student’s own words
        earns the marks; show marks for each part; do not penalise the same error twice; use the full range, including
        full marks; and leave nothing unassessed. For board evaluation, an examiner is expected to evaluate 20 answer
        books in an 8-hour day in main subjects, about 24 minutes a copy.
      </p>
      <p>
        These are good rules for any school exam. The question is which of them an AI checker covers by itself, which it
        follows if you ask, and which stay with the teacher.
      </p>

      <h2 id="rules">Rule by rule</h2>
      <Table
        head={["CBSE examiner rule", "With Evalezy", "Teacher still does"]}
        rows={[
          ["Mark by the scheme, not by opinion", "One scheme per question, used for every student; criteria add up to the question’s marks", "Check or write the scheme before the first copy"],
          ["Value points are guidelines; own words count", "Answers are marked against criteria, with your model answer as reference", "Review answers that take an unusual route"],
          ["Marks for each part of a question", "Marks per question with a criteria breakdown and a reason, in 0.5 steps", "Set sub-parts as separate questions where the split matters"],
          ["No double penalty for one error", "Add it to the instructions for the AI checker", "Check multi-step numericals"],
          ["Extra question attempted: keep the better one", "Do not rely on it being applied for you", "Check optional and extra attempts in review"],
          ["Nothing left unassessed", "Answers are matched by content, so out-of-order answers are found", "Open any question shown as not attempted"],
          ["No totalling errors", "The software adds the marks", "Nothing"],
          ["Maps, graphs and diagrams", "Judged by labels and written text only", "Mark the drawing"],
        ]}
      />

      <h2 id="instructions">Instructions you can paste</h2>
      <p>Evalezy has a box for standing instructions to the AI checker. A starting point for a CBSE school exam:</p>
      <Callout title="CBSE-style instructions" tone="tip">
        <p>
          Follow the marking scheme. A correct answer in the student’s own words earns full marks. Give step marks in
          numericals even if the final answer is wrong. Penalise an error only once; do not cut marks again for its
          effect on later steps. Award full marks when the answer deserves it. Letter writing: format 1, content 2,
          expression 2.
        </p>
      </Callout>
      <p>
        Change the last line to your paper’s split, and see{" "}
        <Link href="/blog/how-to-write-a-marking-scheme/">how to write a marking scheme</Link> for value-point examples.
        For maths, <Link href="/blog/maths-step-marking-partial-credit/">step marking and partial credit</Link> goes further.
      </p>

      <h2 id="tested">How well does it check?</h2>
      <p>
        We have not measured an accuracy percentage on CBSE papers, and we will not make one up. What we can show are
        real copies:
      </p>
      <ul>
        <li>
          <strong>Maths, {COPY.marks} marks:</strong> the same marks as the teacher on {COPY.questions - DISAGREEMENTS.length} of {COPY.questions} questions.
          Evalezy caught {count("evalezy")} slips the teacher had ticked and misread {count("teacher")} answers the teacher marked correctly.
          Totals: teacher {COPY.teacherTotal}, Evalezy {COPY.evalezyTotal}.{" "}
          <Link href="/blog/how-accurate-is-ai-copy-checking/">The full comparison</Link>.
        </li>
        <li>
          <strong>Class IX Social Science mock, 80 marks, 38 questions</strong>, photographed on a phone: checked end to
          end, with one wrong cross that we left visible.{" "}
          <Link href="/blog/case-study-class-9-social-science-copy-phone-photo/">See the copy</Link>.
        </li>
      </ul>
      <p>
        Both show the same thing: the AI does the long first pass well, and handwriting it misreads is why the teacher
        reviews before release.
      </p>

      <h2 id="pilot">Test it with CBSE’s own papers</h2>
      <p>
        CBSE publishes “model answers by candidates”: real answer books of high-scoring students, with the matching
        question papers and marking schemes. They make a free, neutral test for any AI copy checker.
      </p>
      <Steps
        items={[
          { title: "Download one subject", body: "The answer book, the question paper of the same set number, and its marking scheme, all from cbse.gov.in." },
          { title: "Set up the test", body: "Upload the paper, enter the value points for each question and paste your instructions." },
          { title: "Run the copy", body: "These are strong scripts, so expect full or near-full marks. Every mark cut needs a reason you agree with." },
          { title: "Then test your weak copies", body: "A top script only shows the AI does not under-mark. Average and weak copies from your own school show whether it over-marks." },
        ]}
      />

      <h2 id="limits">What to check by hand</h2>
      <ul>
        <li>Diagrams, ray diagrams, circuit drawings, graphs and map work.</li>
        <li>Choice questions and any extra attempts.</li>
        <li>Hindi, Sanskrit and regional-language papers, until your own samples satisfy you.</li>
        <li>Faint scans and heavily crossed-out working, where reading mistakes happen.</li>
      </ul>
      <p>
        From the 2026 exams, CBSE evaluates Class XII board answer books by on-screen marking, where examiners mark
        scanned scripts on a computer. That is a board process with human examiners;{" "}
        <Link href="/blog/on-screen-marking-vs-ai-evaluation/">on-screen marking and AI evaluation</Link> are different
        things. AI checking fits the exams your school sets and marks itself.
      </p>

      <p>See it on a real book: <Link href="/blog/case-study-cbse-class-12-economics-answer-book-ai-checked/">a CBSE Class 12 Economics answer book checked by AI</Link>.</p>
      <WhereEvalezyFits>
        <p>
          Upload a class set of scanned copies at once; Evalezy reads each student’s name, matches the copy, checks it
          against your scheme and returns a red-pen PDF. Teachers review, then release. See{" "}
          <Link href="/for/schools/">Evalezy for schools</Link>, or the{" "}
          <Link href="/blog/ai-copy-checking-icse-isc-answer-sheets/">ICSE and ISC guide</Link>.
        </p>
      </WhereEvalezyFits>

      <Sources
        items={[
          { label: "CBSE marking scheme 2025, Class X Mathematics: general instructions to examiners", url: "https://www.cbse.gov.in/cbsenew/Marking-Scheme/2025/X/Math.zip", checked: "2026-12-09" },
          { label: "CBSE: model answers by candidates, 2025 (Class X Science)", url: "https://www.cbse.gov.in/cbsenew/model-answer/2025/X/Science.zip", checked: "2026-12-09" },
          { label: "The Tribune: CBSE announces on-screen marking for the 2026 Class XII exams", url: "https://www.tribuneindia.com/news/india/cbse-announces-on-screen-marking-system-for-2026-class-12-exams/", checked: "2026-12-09" },
        ]}
      />
    </BlogShell>
  );
}

import { BlogShell, postMetadata, Callout, Steps, Table, WhereEvalezyFits } from "@/components/BlogShell";
import Link from "next/link";

const SLUG = "bulk-answer-sheet-checking-software";
export const metadata = postMetadata(SLUG);

export default function Page() {
  return (
    <BlogShell
      slug={SLUG}
      takeaways={[
        "Bulk checking is a pipeline problem: scanning, naming and matching copies can cost as much time as marking if they are done by hand.",
        "Bulk answer sheet checking software takes a whole class set at once, matches each copy to a student and does the first check while teachers do other work.",
        "Scan quality decides how smoothly a batch runs, so fix the scanning routine before exam week.",
        "Plan review as its own step: split copies by section or question and look first at low scores, long answers and flagged copies.",
      ]}
      toc={[
        { id: "where-time-goes", label: "Where time goes with hundreds of copies" },
        { id: "what-is-bulk", label: "What bulk checking software does" },
        { id: "how-to-run", label: "How to run a batch, step by step" },
        { id: "scanning", label: "Scanning hundreds of copies" },
        { id: "review", label: "Reviewing a large batch" },
        { id: "timetable", label: "A sample exam-week timetable" },
        { id: "checklist", label: "Buying checklist" },
      ]}
      faqs={[
        {
          q: "How many answer sheets can be checked at once?",
          a: "It depends on the tool. Evalezy accepts up to 200 PDFs in one upload, each up to 60 MB with one student per file. For more copies, upload in several batches.",
        },
        {
          q: "How long does it take to check 100 copies with AI?",
          a: "With Evalezy a copy usually takes 1 to 8 minutes and several are checked in parallel: first results appear in about 10 minutes and 100 copies take about 2 to 3 hours on current capacity. Teacher review time comes after that.",
        },
        {
          q: "Can we upload one big PDF of the whole class?",
          a: "With Evalezy each student needs a separate file, so set your scanner to save one PDF per copy. In the Evalezy mobile app you can photograph copy after copy and tap Next student between them.",
        },
        {
          q: "What happens if a name on a copy cannot be read?",
          a: "Evalezy does not guess. If there is no name, the match is weak or two students are close, the teacher picks the student or skips the copy.",
        },
        {
          q: "Is bulk AI checking only for large schools?",
          a: "No. A single teacher with four sections of 40 students already has 160 copies after one paper, which is a bulk job.",
        },
      ]}
    >
      <p>
        One half-yearly paper in a school with 600 students means 600 copies. Six subjects mean 3,600. The marking is
        hard enough, but the sorting, totalling and mark entry around it add days. <strong>Bulk answer sheet checking
        software</strong> is built for exactly this volume.
      </p>
      <p>
        This guide shows how schools can move a large set of copies from desk to released result faster, and what to
        keep in human hands.
      </p>

      <h2 id="where-time-goes">Where time goes with hundreds of copies</h2>
      <Table
        head={["Step", "By hand", "What bulk software can take over"]}
        rows={[
          ["Sorting copies by section and roll number", "Done before and again after checking", "Matching reads the name and roll number from the copy"],
          ["Reading and marking", "Copy by copy", "A first check of every copy against one scheme"],
          ["Totalling", "Added by hand, then re-checked", "Totals worked out from the question marks"],
          ["Mark entry", "Typed into a register or spreadsheet", "Marks are stored per question as they are given"],
          ["Returning copies and results", "Handed out in class", "Released to students once a teacher approves"],
        ]}
      />
      <p>
        An illustration: at 6 minutes a copy, 600 copies are 60 hours of checking for one paper. That is an example to
        show the scale, not a measurement. Time ten of your own copies to get a real number.
      </p>

      <h2 id="what-is-bulk">What bulk answer sheet checking software does</h2>
      <p>
        You set the question paper and marking scheme once. You then upload the whole set of scanned copies together. The
        software works through them in parallel: reads each handwritten copy, matches it to a student, proposes marks per
        question and flags anything it could not read. Teachers review the result and release it.
      </p>
      <p>
        The gain comes from two things: the first pass runs without anyone sitting beside it, and every copy is judged
        against the same scheme.
      </p>

      <h2 id="how-to-run">How to run a batch, step by step</h2>
      <Steps
        items={[
          { title: "Create the test once", body: "Upload the question paper, check the questions and marks, and fix the marking scheme before the first copy is checked." },
          { title: "Prepare the copies", body: "Ask students to write name, roll number and section clearly at the top of page 1. It is the cheapest improvement you can make." },
          { title: "Scan one PDF per student", body: "Keep pages in order and upright. Group files in one folder per section so a missing copy is easy to spot." },
          { title: "Upload the section", body: "Send the files together. Resolve the few copies that could not be matched by picking the student from the list." },
          { title: "Let the check run", body: "Start the batch at the end of the school day or in a free period. You do not need to watch it." },
          { title: "Review and release", body: "Teachers check the marks, edit where they disagree and release the results for the whole section together." },
        ]}
      />

      <h2 id="scanning">Scanning hundreds of copies without chaos</h2>
      <ul>
        <li><strong>Document scanner or all-in-one printer:</strong> the fastest for loose answer sheets. Unstaple first and keep each student’s pages together.</li>
        <li><strong>Phone camera:</strong> fine for notebooks and smaller sets. Use daylight, hold the phone flat above the page and fill the frame.</li>
        <li><strong>One person, one routine:</strong> one teacher or office assistant scanning a section the same way every time makes fewer mistakes than ten people scanning ten ways.</li>
        <li><strong>Count before and after:</strong> copies collected, files made and files uploaded should be the same number.</li>
      </ul>
      <p>
        Our guide to <Link href="/blog/scan-answer-sheets-with-phone/">scanning answer sheets with a phone</Link> covers
        apps, lighting and spiral notebooks. Schools that want the scanner and printer supplied can look at{" "}
        <Link href="/onsite/">Evalezy OnSite</Link>.
      </p>

      <h2 id="review">Reviewing a large batch</h2>
      <p>Faster first checking only helps if review does not become the new queue. Work in this order:</p>
      <ol>
        <li>Copies that failed or could not be matched.</li>
        <li>Very low and very high totals.</li>
        <li>Long answers, diagrams and questions where the scheme allows more than one method.</li>
        <li>Students close to a pass mark or grade boundary.</li>
        <li>A random sample of the rest.</li>
      </ol>
      <Callout tone="tip" title="Fix the scheme, not forty copies">
        <p>
          If you keep changing marks on the same question, the scheme is probably unclear. Check the scheme on the first
          ten copies before running the whole set. The <Link href="/blog/answer-sheet-moderation-checklist/">moderation checklist</Link>{" "}
          helps here.
        </p>
      </Callout>

      <h2 id="timetable">A sample exam-week timetable</h2>
      <Table
        head={["When", "What happens"]}
        rows={[
          ["Before the exam", "Question paper uploaded, marking scheme agreed by the subject teachers"],
          ["Exam day, afternoon", "Copies counted and scanned section by section"],
          ["Exam day, evening", "Batches uploaded and the AI check started"],
          ["Next day", "Teachers resolve unmatched copies and review marks in free periods"],
          ["Day after", "Subject head samples a few copies, then results are released"],
        ]}
        caption="An example plan for one paper. Your timing depends on volume and review capacity."
      />

      <h2 id="checklist">Buying checklist for schools</h2>
      <ul>
        <li>How many files go in one upload, and how large can each be?</li>
        <li>Does it match copies to students, and what does it do when unsure?</li>
        <li>Does it read handwriting from your scanner and your phones?</li>
        <li>Can a teacher stop a batch, and are stopped or failed copies charged?</li>
        <li>Can several teachers review at the same time?</li>
        <li>Do students get the checked copy, and only after release?</li>
      </ul>

      <WhereEvalezyFits>
        <p>
          Evalezy takes <Link href="/bulk-upload/">up to 200 PDFs in one upload</Link>, 60 MB each, one per student. It
          reads the name, roll number and class from the top of page 1 and matches the copy; reading names is free, and
          uncertain matches wait for a teacher.
        </p>
        <p>
          Marks fill in question by question, you can stop a batch at any time, and failed, stopped and unreadable copies
          are not charged. The teacher gets an alert and an email when the batch is done. In the{" "}
          <Link href="/app/">mobile app</Link> you can scan copy after copy and download all checked copies as one zip.
          Evalezy is built and tested on English answer sheets.
        </p>
      </WhereEvalezyFits>

      <p>
        Next, read <Link href="/blog/reduce-teacher-workload-automated-answer-sheet-checking/">how to reduce teachers’ workload</Link>{" "}
        or work out the <Link href="/blog/ai-copy-checking-cost-for-schools/">yearly cost for your school</Link>.
      </p>
    </BlogShell>
  );
}

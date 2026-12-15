import { BlogShell, postMetadata, Callout, Table, WhereEvalezyFits } from "@/components/BlogShell";
import Link from "next/link";

const SLUG = "case-study-university-data-science-exam-copy-ai-checked";
export const metadata = postMetadata(SLUG);

export default function Page() {
  return (
    <BlogShell
      slug={SLUG}
      takeaways={[
        "A real university Data Science exam copy (50 marks, 35 questions, 6 pages) from an open dataset was checked by Evalezy with no edits. The total came to 26/50.",
        "The paper mixes 20 one-mark MCQs written as letters in a grid with 15 two-mark short answers. Evalezy read the letters, marked the MCQs 10/20 and the short answers 16/30, in half marks, with a reason for every cut.",
        "Four short answers earned full marks and three earned zero. Each zero has a note saying what the student wrote and what the examiner wanted.",
        "Two things on this copy a teacher should look at before release: some notes sit away from their answer, and the lost-marks lines show fractions such as 0.66 although the awarded marks are in halves.",
        "For a department, the practical point is the split of effort: the check takes about 1 to 8 minutes a copy, and the lecturer reviews the marks and reasons instead of reading every script from scratch.",
      ]}
      toc={[
        { id: "background", label: "Background" },
        { id: "copy", label: "The copy" },
        { id: "mcq", label: "AI marking of the MCQ grid" },
        { id: "short", label: "AI marking of short answers" },
        { id: "slips", label: "What to check by hand" },
        { id: "cost", label: "What checking it costs" },
        { id: "lessons", label: "Lessons for colleges" },
      ]}
      faqs={[
        {
          q: "Can AI check a university exam with MCQs and short answers on the same sheet?",
          a: "Yes. In this copy Evalezy read the handwritten option letters in the MCQ grid, marked them against the key, and marked each short answer against a scheme of criteria that add up to the question’s marks. Every mark is a draft until the lecturer reviews and releases it.",
        },
        {
          q: "Where did this copy come from?",
          a: "The question paper and handwritten answers come from an open dataset published on Mendeley Data under the CC BY 4.0 licence (data.mendeley.com/datasets/sf3kvjwknt). The pages are anonymised. Evalezy’s marks are ours; the dataset is not a customer’s exam.",
        },
        {
          q: "Is 26/50 the right mark for this copy?",
          a: "We do not claim that. We checked the first nine MCQ marks ourselves against the paper and found them consistent, and the written reasons let a lecturer judge the rest in minutes. Evalezy does not publish an accuracy percentage; the fair test is your own copies, marked by your own teachers.",
        },
        {
          q: "Does Evalezy check college and university answer scripts?",
          a: "Yes, for English answers: upload the question paper, set or review the marking scheme per question, upload up to 200 scripts at a time, and review before release. See Evalezy for colleges and universities.",
        },
      ]}
    >
      <p>
        How well can AI check a handwritten university exam? This case study follows one real Data Science semester
        copy, with 20 MCQs and 15 short answers, through Evalezy’s AI copy checking: what it marked, how it explained
        every mark and what a lecturer should still review before results are released.
      </p>
      <Callout title="A real copy, not a customer story" tone="info">
        <p>
          This is one real handwritten exam copy from an open dataset, checked by Evalezy with no edits. It is not a
          customer result or an accuracy figure. The whole copy, with every question’s mark and reason, is on{" "}
          <Link href="/samples/data-science-semester/">its sample page</Link>. Source: Mendeley Data,{" "}
          <a href="https://data.mendeley.com/datasets/sf3kvjwknt" target="_blank" rel="noopener noreferrer">data.mendeley.com/datasets/sf3kvjwknt</a>,
          licence CC BY 4.0; pages anonymised.
        </p>
      </Callout>

      <h2 id="background">Background</h2>
      <p>
        College exams are rarely one thing. A semester paper often opens with a block of one-mark objective questions
        and then moves to short answers where marks depend on whether specific points appear. Lecturers mark the first
        part by lookup and the second by reading, and with a batch of 150 scripts both take time. The question for this
        copy was whether one tool can do both on handwritten sheets, and show its working well enough to be trusted.
      </p>

      <h2 id="copy">The copy</h2>
      <Table
        head={["", ""]}
        rows={[
          ["Subject", "Data Science, university semester exam"],
          ["Paper", "50 marks, 35 questions, 3 pages"],
          ["Part I", "Q1 to Q20: multiple choice, 1 mark each (20 marks)"],
          ["Part II", "Q21 to Q35: short answers, 2 marks each (30 marks)"],
          ["Copy", "6 handwritten pages: the answers to Q1 to Q20 as letters in a grid, then written answers"],
          ["Evalezy’s total", "26/50: MCQs 10/20, short answers 16/30"],
        ]}
      />

      <h2 id="mcq">AI marking of the MCQ grid</h2>
      <p>
        Page one is a column of numbers with a handwritten letter beside each. Evalezy read each letter, compared it
        with the key and wrote a tick or a cross beside it, with the correct option in the notes. We read Q1 to Q9
        against the question paper ourselves, and the options and keys are consistent with what Evalezy marked.
      </p>
      <figure className="my-6 space-y-2 rounded-2xl border border-line bg-white p-3">
        <img src="/samples/data-science-semester/outside-1-sm.webp" srcSet="/samples/data-science-semester/outside-1-sm.webp 600w, /samples/data-science-semester/outside-1.webp 1400w" sizes="(min-width: 768px) 720px, 92vw" alt="Page one of a handwritten Data Science exam: a grid of MCQ answer letters with red ticks and crosses, and a Teacher comments panel listing Q1 to Q17 with the correct option for each wrong answer" width={1400} height={1366} loading="lazy" className="w-full rounded-lg border border-line" />
        <figcaption className="px-1 text-sm text-slate-500">Page one with remarks set to “outside the copy”: ticks and crosses stay on the sheet, and the reasons go in a Teacher comments panel beside it, with the 26/50 total on top.</figcaption>
      </figure>
      <p>
        The pattern is striking: of the first nine answers, only Q2 is right, then Q10 to Q15 are all right. The result
        is 10 of 20. Each wrong answer carries a one-line note, such as “Student chose D (None) instead of C (Both A &amp;
        B)”, and the feedback tells the student what to revise (“Revise the distance metrics and what data type each one
        suits”).
      </p>

      <h2 id="short">AI marking of short answers, criterion by criterion</h2>
      <p>
        Each short answer is marked against a scheme of criteria that adds up to 2 marks. The same scheme would apply
        to every student in the batch, so script 1 and script 150 are judged alike. The spread on this copy:
      </p>
      <Table
        head={["Result", "Questions", "What the notes say"]}
        rows={[
          ["Full marks (2/2)", "Q24, Q25, Q28, Q32", "Q32 listed real hyperparameters; the feedback tells the student to drop “mean” and “median” as they are statistics, not hyperparameters, even though the marks stand."],
          ["Most of the marks (1.5/2)", "Q23, Q26, Q34", "Q26: structured data described well, but the semi-structured column described unstructured data."],
          ["Partial (0.5 to 1/2)", "Q21, Q22, Q27, Q31, Q35", "Q22 spotted the gap between 99% training accuracy and poor testing accuracy but never named overfitting, so 0.5 of 2."],
          ["Zero (0/2)", "Q29, Q30, Q33", "Q29: the student linked normalisation to k-NN but explained it as grouping data into classes; the examiner wanted distance-based scaling."],
        ]}
      />
      <p>
        The zeros are the part a lecturer will read first, so here is one in full. On Q29 the student wrote that
        normalisation is needed in k-NN “because we need to divide the dataset into class or group”. Evalezy marked it
        0/2 and wrote, in the margin, “Larger-scale features dominating distance not mentioned” and “Distance-based
        nature of K-NN not mentioned”. A lecturer reading the page sees the answer, the mark and the missing points in one view.
      </p>
      <figure className="my-6 space-y-2 rounded-2xl border border-line bg-white p-3">
        <img src="/samples/data-science-semester/inside-3-sm.webp" srcSet="/samples/data-science-semester/inside-3-sm.webp 566w, /samples/data-science-semester/inside-3.webp 990w" sizes="(min-width: 768px) 480px, 92vw" alt="Handwritten answers to Q27, Q28 and Q29 with red ticks and notes: Q27 marked 0.5/2 with Only a rough standard-deviation idea given, Q28 marked 2/2, Q29 marked 0/2 with Larger-scale features dominating distance not mentioned" width={990} height={1400} loading="lazy" className="mx-auto w-full max-w-md rounded-lg border border-line" />
        <figcaption className="px-1 text-sm text-slate-500">Page three with remarks written inside the copy: Q27 earns 0.5/2, Q28 earns 2/2 and Q29 earns 0/2, each with the missing points in red.</figcaption>
      </figure>

      <h2 id="slips">What a lecturer should check by hand</h2>
      <p>We are leaving these in on purpose, because they are what a lecturer’s review is for:</p>
      <ul>
        <li><strong>Notes that sit away from their answer.</strong> On page three one note for Q29 is printed at the top of the page and a note for Q27 sits beside Q28. The marks are right; the placement is not tidy.</li>
        <li><strong>Fractions that do not match half marks.</strong> Awarded marks go in half marks, but the “marks lost” lines split a 2-mark answer across three criteria, so you see −0.66 and −0.67. A few lines even list what the student covered. Read the awarded mark and the reason, not the fractions.</li>
        <li><strong>Judgement on partial credit.</strong> Q27 (0.5/2) and Q35 (0.5/2) are the kind of marks two lecturers might split differently. Evalezy’s marks are a draft, and the lecturer’s edit is never overwritten by a later AI run.</li>
        <li><strong>We did not check every answer.</strong> We read the MCQ marks for Q1 to Q9 against the paper. Every other mark is Evalezy’s, with its reason.</li>
      </ul>

      <h2 id="cost">What checking it costs</h2>
      <p>
        This copy is 6 pages. Evalezy charges by the page checked and does not count blank pages: at most ₹6 pay as you
        go (₹1 a page), or about ₹4 at the Starter plan’s rate of ₹0.71 a page, before GST. A semester batch of 150
        such copies is about 900 pages. Reading names and matching them to the class list is free, and failed or
        unreadable copies are not charged. See{" "}
        <Link href="/blog/answer-script-evaluation-cost-colleges-universities/">answer script evaluation cost for colleges and universities</Link>{" "}
        for the full working.
      </p>

      <h2 id="lessons">Lessons for colleges</h2>
      <ol>
        <li><strong>One paper, two jobs.</strong> The MCQ grid is lookup; the short answers are judgement. A tool that does only one still leaves the lecturer the other.</li>
        <li><strong>Reasons matter more than totals.</strong> A 0/2 with “distance-based nature of k-NN not mentioned” can be reviewed in seconds; a bare 0 cannot.</li>
        <li><strong>Set the scheme before the batch.</strong> The criteria for each short answer decide the marks. Review them on the first script, then run the batch.</li>
        <li><strong>Review before release, always.</strong> Marks are drafts; students see nothing until the lecturer releases results. See <Link href="/teacher-review/">teacher review</Link>.</li>
        <li><strong>Watch the language.</strong> Evalezy is built and tested on English answers; send samples if yours are in another language.</li>
      </ol>

      <WhereEvalezyFits>
        <p>
          Colleges and universities <Link href="/bulk-upload/">upload a batch of scripts at once</Link>, up to 200 PDFs,
          set the marking scheme per question, review the marks and reasons, and release results. Each student can get
          their own script back <Link href="/checked-copy/">checked in red pen</Link>, inside the copy or in a Teacher
          comments panel beside it. You pay by the page checked.
        </p>
        <p>
          Read the other case studies: <Link href="/blog/case-study-cbse-class-12-economics-answer-book-ai-checked/">a CBSE Class 12 Economics answer book</Link>,{" "}
          <Link href="/blog/case-study-ai-vs-teacher-maths-answer-copy/">one maths copy checked by a teacher and by AI</Link>.
          For the college workflow, see <Link href="/for/colleges-universities/">Evalezy for colleges and universities</Link>.
        </p>
      </WhereEvalezyFits>
    </BlogShell>
  );
}

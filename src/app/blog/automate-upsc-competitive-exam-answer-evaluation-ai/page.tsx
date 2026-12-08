import { BlogShell, postMetadata, Callout, Steps, Table, WhereEvalezyFits, Sources } from "@/components/BlogShell";
import Link from "next/link";

const SLUG = "automate-upsc-competitive-exam-answer-evaluation-ai";
export const metadata = postMetadata(SLUG);

export default function Page() {
  return (
    <BlogShell
      slug={SLUG}
      takeaways={[
        "Automate the repeatable parts (collecting copies, matching them to aspirants, the first evaluation and delivery) and keep mentors on judgement.",
        "The rubric is the program: write criteria and a model outline per question before any copy is checked.",
        "Handwritten Mains-style answers and typed descriptive tests need different intake, so set them up separately.",
        "Never auto-publish marks. A mentor should review and release every result.",
      ]}
      toc={[
        { id: "which-exams", label: "Which exam answers can be automated" },
        { id: "what-to-automate", label: "What to automate and what not to" },
        { id: "setup", label: "Set up the automated pipeline" },
        { id: "rubric", label: "Writing a rubric the AI can follow" },
        { id: "typed", label: "Typed descriptive tests" },
        { id: "measure", label: "How to know it is working" },
        { id: "mistakes", label: "Mistakes to avoid" },
      ]}
      faqs={[
        {
          q: "Can UPSC answer evaluation be fully automated?",
          a: "It should not be. Intake, matching, the first evaluation and delivery can run with little manual work, but depth of argument, current affairs accuracy and diagrams need a mentor, who should also release the marks.",
        },
        {
          q: "Which competitive exams can use AI answer evaluation?",
          a: "Any exam where answers can be judged against a written rubric: UPSC and State PSC Mains practice, judiciary and professional-course test series, and typed essay or letter-writing sections. The tool must support your answer language.",
        },
        {
          q: "Does it work for Hindi-medium aspirants?",
          a: "Evalezy is built and tested on English answer sheets today. For a Hindi-medium batch, send sample copies first and keep mentors as the primary evaluators.",
        },
        {
          q: "Can aspirants upload their own answers?",
          a: "Yes. With Evalezy, aspirants can upload their answer sheet as a PDF in an online test set to manual evaluation. You can check all submissions in one click or switch on auto-check on submit.",
        },
        {
          q: "How long can a mock answer booklet be?",
          a: "In the Evalezy dashboard, copies up to 40 pages are read in full. Design your full-length booklet to stay within that, or run a very long paper as two parts.",
        },
      ]}
    >
      <p>
        A UPSC or State PSC test series is a writing factory. Hundreds of aspirants write, and each copy needs reading,
        marks and comments before the next test. Hiring more evaluators is slow and expensive. <strong>Automating answer
        evaluation with AI</strong> removes the manual steps around the judgement, and does a first evaluation that a
        mentor can check.
      </p>
      <p>
        This guide is about the setup: what to automate, in what order, and where to stop. For rubric design and mentor
        calibration in depth, read our guide to{" "}
        <Link href="/blog/upsc-answer-writing-evaluation-at-scale/">UPSC answer evaluation at scale</Link>. If you are an
        aspirant looking for an app for your own answers, see{" "}
        <Link href="/blog/upsc-ai-answer-evaluation-apps-compared/">UPSC AI answer evaluation apps compared</Link>.
      </p>

      <h2 id="which-exams">Which exam answers can be automated</h2>
      <Table
        head={["Type of answer", "Example", "How it is checked"]}
        rows={[
          ["Objective, bubble sheet", "Prelims-style mock", "OMR or an online test. AI evaluation is not needed"],
          ["Handwritten descriptive", "UPSC and State PSC Mains practice, judiciary test series", "AI reads the copy and marks against a rubric; mentor reviews"],
          ["Typed descriptive", "Essay and letter-writing practice for computer-based papers", "AI marks the typed text on format, content, organisation and language"],
          ["Maps and diagrams", "Geography and GS answers", "A mentor judges the drawing"],
        ]}
      />
      <p>
        In the 2026 UPSC General Studies Paper I, for example, Questions 1 to 10 asked for 150 words for 10 marks and
        Questions 11 to 20 asked for 250 words for 15 marks. A fixed structure like this is what makes a rubric per
        question practical. Always check the pattern on the latest paper.
      </p>

      <h2 id="what-to-automate">What to automate, and what not to</h2>
      <Table
        head={["Task", "Automate?"]}
        rows={[
          ["Collecting answer PDFs from aspirants", "Yes"],
          ["Matching each copy to the right aspirant", "Yes, with a person picking the unclear ones"],
          ["First evaluation against the rubric", "Yes"],
          ["Margin notes and marks per question", "Yes, editable"],
          ["Final marks", "No. A mentor reviews and releases"],
          ["Rank and mentoring advice", "No. Mentors"],
          ["Sending released copies by email or WhatsApp", "Yes"],
        ]}
      />

      <h2 id="setup">Set up the automated pipeline</h2>
      <Steps
        items={[
          { title: "1. Create the test and import the paper", body: "Upload the question paper so questions and marks are read in, then check them. Add the word limit to each question or instruction." },
          { title: "2. Attach the rubric and model outline", body: "Set criteria per question with marks for each. Lock them before submissions open so every aspirant is judged the same way." },
          { title: "3. Choose the intake route", body: "Online: aspirants upload their answer PDF inside the test. Offline: your team scans the classroom batch and bulk uploads it." },
          { title: "4. Switch on auto-check", body: "For online tests, each submitted copy can be checked as it arrives, so evaluation is not waiting for the whole batch." },
          { title: "5. Review in a mentor queue", body: "Split the review by subject. Mentors open a copy, read the marks and the criteria breakdown, change what they disagree with and add a line of advice." },
          { title: "6. Release and deliver", body: "Release results so aspirants receive their checked copy by email, with WhatsApp messages through automations if you use them." },
        ]}
      />
      <p>
        Institutes with their own learning app can run the same flow through the{" "}
        <Link href="/api/">Evaluation API</Link> instead of the dashboard.
      </p>

      <h2 id="rubric">Writing a rubric the AI can follow</h2>
      <ul>
        <li>Use three to five criteria per descriptive question, each with a number of marks.</li>
        <li>Say what earns the marks: “gives two constitutional provisions”, not “good content”.</li>
        <li>Write the directive into the criterion: “examine critically” needs both sides and a judgement.</li>
        <li>Add the expected dimensions and examples in a short model outline.</li>
        <li>Use half marks, and keep presentation marks small.</li>
      </ul>
      <Callout tone="tip" title="Test the rubric on five copies first">
        <p>
          Run a strong, two average and two weak answers. Have a senior mentor mark the same five. Where the marks
          differ, tighten the wording of the criterion, then run the batch. See{" "}
          <Link href="/blog/how-to-write-a-marking-scheme/">how to write a marking scheme</Link>.
        </p>
      </Callout>

      <h2 id="typed">Typed descriptive tests</h2>
      <p>
        Where the real exam is typed on a computer, practise that way. Evalezy grades long answers typed in the online
        test player, such as essays and emails, on format, content, organisation and language, with word limits. A typed
        answer is graded in about 20 seconds. Details are on the <Link href="/typed-answers/">typed answers page</Link>.
      </p>

      <h2 id="measure">How to know it is working</h2>
      <ul>
        <li><strong>Turnaround:</strong> hours from submission to a released copy.</li>
        <li><strong>Mentor minutes per copy:</strong> this should fall over the first few tests.</li>
        <li><strong>Changes on review:</strong> which questions mentors correct most often.</li>
        <li><strong>Re-evaluation requests:</strong> how many aspirants dispute marks, and why.</li>
        <li><strong>Attempts per aspirant:</strong> faster feedback should show up as more answers written.</li>
      </ul>

      <h2 id="mistakes">Mistakes to avoid</h2>
      <ul>
        <li>Publishing AI marks directly to aspirants.</li>
        <li>Reusing one generic rubric for every question.</li>
        <li>Accepting blurred or cropped photos and blaming the marking.</li>
        <li>Assuming a language works without testing it.</li>
        <li>Telling aspirants a practice score predicts their UPSC score. It does not.</li>
      </ul>

      <WhereEvalezyFits>
        <p>
          Evalezy does the first evaluation of handwritten English answers against your{" "}
          <Link href="/marking-scheme/">rubric and model answers</Link>, in half-mark steps, and writes notes on the
          aspirant’s own copy. Intake is by <Link href="/bulk-upload/">bulk upload</Link> (200 PDFs at a time) or student
          upload in the online test, with optional auto-check on submit.
        </p>
        <p>
          Mentors <Link href="/teacher-review/">review and release</Link>; an edited mark is never overwritten by a later
          AI run. A copy typically takes 1 to 8 minutes. More on the{" "}
          <Link href="/for/upsc-answer-writing/">UPSC and PSC answer-writing page</Link>.
        </p>
      </WhereEvalezyFits>

      <Sources
        items={[
          {
            label: "UPSC, Civil Services (Main) Examination 2026, General Studies Paper I question paper (word limits and marks)",
            url: "https://www.upsc.gov.in/sites/default/files/QP-CSM-26-010926-GENERAL%20STUDIES%20PAPER%20-%20I.pdf",
            checked: "2026-10-01",
          },
        ]}
      />
    </BlogShell>
  );
}

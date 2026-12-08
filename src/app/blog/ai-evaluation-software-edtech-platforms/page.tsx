import { BlogShell, postMetadata, Callout, Steps, Table, WhereEvalezyFits } from "@/components/BlogShell";
import Link from "next/link";
import { DOCS_URL } from "@/lib/site";

const SLUG = "ai-evaluation-software-edtech-platforms";
export const metadata = postMetadata(SLUG);

export default function Page() {
  return (
    <BlogShell
      slug={SLUG}
      takeaways={[
        "Written assessment is the part of an edtech product that does not scale on its own, because each new learner adds evaluator minutes.",
        "AI-based evaluation turns a submission into question-wise marks, reasons and feedback that your product can show after human review.",
        "Integration work is mostly about states: queued, graded, partly graded, failed, needs review and finalized.",
        "Budget by the page or answer graded, and design for failures, re-checks and overrides from day one.",
      ]}
      toc={[
        { id: "bottleneck", label: "The assessment bottleneck" },
        { id: "use-cases", label: "Where AI evaluation fits in a product" },
        { id: "how-it-scales", label: "How it scales assessment" },
        { id: "integration", label: "What integration looks like" },
        { id: "quality", label: "Quality controls to build" },
        { id: "cost", label: "Working out the cost" },
        { id: "rollout", label: "A rollout plan" },
      ]}
      faqs={[
        {
          q: "How can an edtech platform add AI answer evaluation?",
          a: "Through a vendor’s API or a hosted dashboard. With an API your product creates the exam and rubric, uploads each learner’s answer, reads the result and shows it after review.",
        },
        {
          q: "Should we build our own AI grading or buy it?",
          a: "Build if evaluation is your core product and you can keep maintaining handwriting reading, rubric handling, review tools and billing. Buy if you want written assessment inside a product whose value lies elsewhere.",
        },
        {
          q: "Does the Evalezy API send webhooks?",
          a: "Not yet. You poll a single submission, or the submissions feed filtered by what changed since your last call.",
        },
        {
          q: "What does the Evalezy API accept?",
          a: "Handwritten answers as PDF uploads (up to 50 MB each) and typed long answers as text. It grades English answers only; it does not accept phone images or file links.",
        },
        {
          q: "Is there a test sandbox?",
          a: "No. Every Evalezy API key is live and every graded copy is billed, so start with a small exam of your own sample copies.",
        },
      ]}
    >
      <p>
        An edtech platform can serve another ten thousand videos or multiple-choice quizzes with little extra effort.
        Ten thousand written answers are different: someone has to read them. <strong>AI-based evaluation
        software</strong> is how platforms offer written practice without growing an evaluator team at the same rate.
      </p>
      <p>
        This guide is for founders, product managers and engineering leads. If you want the technical view of reading
        handwriting, see our <Link href="/blog/handwritten-answer-grading-api/">handwritten answer grading API guide</Link>.
      </p>

      <h2 id="bottleneck">The assessment bottleneck</h2>
      <ul>
        <li><strong>Cost grows with enrolment.</strong> More learners means more evaluator hours.</li>
        <li><strong>Turnaround stretches at peaks.</strong> Everyone submits before exam season, exactly when evaluators are busiest.</li>
        <li><strong>Standards drift.</strong> Different evaluators give different marks for similar answers.</li>
        <li><strong>Feedback gets thin.</strong> Under load, a score replaces an explanation.</li>
        <li><strong>So the format shrinks.</strong> Products fall back to multiple choice because it grades itself.</li>
      </ul>

      <h2 id="use-cases">Where AI evaluation fits in a product</h2>
      <Table
        head={["Product", "Use", "What the learner gets"]}
        rows={[
          ["Test-prep and test series", "Checking handwritten mock papers", "Marks per question and a checked copy"],
          ["K-12 learning platforms", "Chapter tests written in notebooks", "Feedback on the answers that lost marks"],
          ["Language and writing courses", "Typed essays, letters and emails", "Scores on content, organisation and language"],
          ["School ERP and LMS products", "Internal exam checking for client schools", "Marks inside the system they already use"],
          ["Upskilling and certification", "Short descriptive answers", "A first score, confirmed by an assessor"],
        ]}
      />

      <h2 id="how-it-scales">How it scales assessment</h2>
      <h3>The first pass stops being manual</h3>
      <p>
        The software reads each answer and marks it against your rubric. Your evaluators review instead of marking from
        scratch, so their time goes to the answers that need judgement.
      </p>
      <h3>One rubric holds the standard</h3>
      <p>Every learner who answers a question is marked against the same criteria, whenever they submit.</p>
      <h3>Feedback becomes data</h3>
      <p>
        Marks per question and per criterion can feed your analytics: which topics a learner is weak on, which questions
        a whole cohort misses, and which rubric lines cause the most overrides.
      </p>
      <h3>Peaks become a queue, not a hiring problem</h3>
      <p>Submissions wait their turn and are processed in the background. Show learners a clear “being checked” state.</p>

      <h2 id="integration">What integration looks like</h2>
      <p>With the Evalezy Evaluation API, a REST service with key-based authentication, the flow is:</p>
      <Steps
        items={[
          { title: "Create the exam", body: "Send the questions, marks, answer keys and a rubric or model answer. Choose handwritten or typed mode, then open the exam." },
          { title: "Identify the learner", body: "Use your own external ID for each candidate, so you do not have to keep a mapping table of ours." },
          { title: "Send the answer", body: "Upload the answer sheet PDF, or send typed answers. The response includes a fixed price quote for that submission." },
          { title: "Poll for status", body: "A submission moves from queued through reading and grading to graded, partially graded, failed or cancelled." },
          { title: "Read the result", body: "Get awarded and maximum marks, criteria with reasons, feedback, the extracted answer, a confidence score and the checked copy PDF." },
          { title: "Review and finalize", body: "Approve or override marks, then finalize the exam. Overrides are free." },
        ]}
      />
      <p>
        Retries are safe with an idempotency key on every POST. Rate limits and a daily copy quota apply, so handle a
        429 response and its retry time. The full reference is at <a href={DOCS_URL}>docs.evalezy.com</a>.
      </p>

      <h2 id="quality">Quality controls to build</h2>
      <ul>
        <li><strong>Route low confidence to people.</strong> Send flagged answers to an evaluator before the learner sees a mark.</li>
        <li><strong>Keep a review step.</strong> Decide who approves results and show learners marks only after that.</li>
        <li><strong>Handle failure honestly.</strong> If a copy cannot be read, ask for a better scan. Never show a placeholder score.</li>
        <li><strong>Offer a dispute button.</strong> A learner’s challenge should open the answer, the rubric and the reason together.</li>
        <li><strong>Sample regularly.</strong> Compare a few graded copies with an expert’s marking every week.</li>
      </ul>
      <Callout tone="warn" title="Tell learners AI is involved">
        <p>
          Say in your product that AI does a first evaluation and who reviews it. It sets fair expectations and avoids a
          trust problem later. Check what your privacy notice says about sending answer sheets to a processor.
        </p>
      </Callout>

      <h2 id="cost">Working out the cost</h2>
      <p>
        The Evalezy API counts in credits: 1 credit is 1 page, priced at ₹1 in India (excluding GST) or $0.01 elsewhere.
        A handwritten PDF costs 1 credit per page, blank pages included. A non-blank typed long answer costs 1 credit and
        objective answers are free.
      </p>
      <Table
        head={["Example month", "Pages graded", "Cost in India, before GST"]}
        rows={[
          ["500 learners, one 4-page answer each", "2,000", "₹2,000"],
          ["2,000 learners, two 8-page tests each", "32,000", "₹32,000"],
          ["5,000 learners, four typed essays each", "20,000", "₹20,000"],
        ]}
        caption="Illustrations only. Failed and cancelled submissions are not charged; a re-evaluation is charged again."
      />

      <h2 id="rollout">A rollout plan</h2>
      <ol>
        <li>Pick one course with a clear rubric and answers in English.</li>
        <li>Collect 50 real, already-marked answers with learner consent.</li>
        <li>Run them and compare marks question by question.</li>
        <li>Launch to a small cohort with every result reviewed by an evaluator.</li>
        <li>Reduce review to flagged and sampled answers only once your own data supports it.</li>
      </ol>

      <WhereEvalezyFits>
        <p>
          Evalezy offers an <Link href="/api/">Evaluation API</Link> for handwritten PDFs and typed long answers, with
          question-wise marks, reasons and a red-pen checked copy. API access is enabled per institute: write to
          hello@evalezy.com. Exams created through the API also appear in the dashboard for review.
        </p>
        <p>
          Current limits to plan around: English answers only, no webhooks yet, PDF uploads only, and copies over 80
          pages are refused (41 to 80 pages are graded and flagged for review). See the{" "}
          <Link href="/for/edtech-platforms/">edtech platforms page</Link>.
        </p>
      </WhereEvalezyFits>
    </BlogShell>
  );
}

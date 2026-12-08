import Link from "next/link";
import { BlogShell, postMetadata, Callout, Steps, Table, WhereEvalezyFits, Sources } from "@/components/BlogShell";

const SLUG = "ai-copy-checking-icse-isc-answer-sheets";
export const metadata = postMetadata(SLUG);

export default function Page() {
  return (
    <BlogShell
      slug={SLUG}
      takeaways={[
        "ICSE and ISC papers reward method, exact form and complete answers, so the marking scheme you give the AI matters more than the AI itself.",
        "CISCE publishes examiner comments every year. Turn them into criteria: rounding, required form, required method.",
        "Do not assume an “answer any four” rule is applied for you: check Section B totals in review.",
        "We have not published a test on ICSE or ISC answer books. Run a pilot on copies your teachers have already marked.",
      ]}
      toc={[
        { id: "different", label: "What is different" },
        { id: "examiners", label: "From examiner comments to criteria" },
        { id: "languages", label: "Long language answers" },
        { id: "choice", label: "Section B and choice" },
        { id: "tested", label: "What we have and have not tested" },
        { id: "pilot", label: "A two-week pilot" },
      ]}
      faqs={[
        {
          q: "Can AI check ICSE and ISC answer sheets?",
          a: "It can read handwritten answers and mark them against the scheme you provide, then return a checked copy for teacher review. How well it does on your papers should be measured in a pilot; we have not published an ICSE or ISC test.",
        },
        {
          q: "Does AI deduct marks for spelling and grammar?",
          a: "Evalezy’s spelling and grammar highlight underlines errors in English answers and lists the corrections, but deducts no marks for it. If your scheme has marks for expression, put that in the criteria.",
        },
        {
          q: "Does Evalezy handle “attempt any four” in Section B?",
          a: "Do not rely on it being applied automatically. Unattempted options can show as zero, so check the out-of total and any extra attempts before you release results.",
        },
      ]}
    >
      <h2 id="different">What is different about ICSE and ISC papers</h2>
      <p>
        Take ICSE Mathematics: Section A carries 40 marks, and Section B carries 40 marks where candidates attempt any
        four questions. Questions often ask for a specific method or form of answer. At ISC level, CISCE’s Mathematics
        marking scheme also lists alternative methods in places, so more than one route can earn the marks. A checker
        that only compares final answers is not enough.
      </p>

      <h2 id="examiners">From examiner comments to marking criteria</h2>
      <p>
        Each year CISCE publishes an <em>Analysis of Pupil Performance</em> with the questions, the marking scheme and
        the examiners’ comments on common mistakes. It is the best source for your criteria. Some examples from the
        October 2025 ICSE Mathematics analysis, and how to write each one for an AI checker:
      </p>
      <Table
        head={["What examiners reported", "Criterion or instruction to give the AI"]}
        rows={[
          ["Errors in rounding to three significant figures", "State the required accuracy in the criterion for the final answer"],
          ["Rounding in the early steps instead of at the end", "Instruction: do not accept a final value made wrong by early rounding"],
          ["Cross multiplication where properties of proportion were asked", "Name the required method as its own criterion"],
          ["A factorised answer not written in product form", "Criterion: final answer written as a product of factors"],
          ["Protractor used where a construction was needed", "Mark by hand: the AI does not judge the drawing"],
        ]}
      />
      <p>
        For ISC, do the same with the ISC subject analysis, and add the alternative methods it lists to your model
        answer so a correct second route is not marked down.
      </p>
      <Callout title="Standing instructions to start from" tone="tip">
        <p>
          Follow the marking scheme. Accept any mathematically valid method unless the question names one. Give marks for
          correct steps even when the final answer is wrong. Require the accuracy and the form the question asks for.
          Penalise an error only once.
        </p>
      </Callout>

      <h2 id="languages">Long language and literature answers</h2>
      <p>
        English and literature answers are long and judged on content, organisation and expression. Give criteria for
        each, with marks, instead of one line saying “good answer”. For English answers you can switch on the{" "}
        <Link href="/blog/grammar-spelling-highlight-english-answer-sheets/">spelling and grammar highlight</Link>: errors
        are underlined with the correction on the copy, and no marks are deducted for it. Expect more teacher review on
        literature than on maths or science; written judgement is where two human markers differ most too (see{" "}
        <Link href="/blog/how-accurate-is-ai-copy-checking/">how accurate AI checking is</Link>).
      </p>

      <h2 id="choice">Section B and choice questions</h2>
      <p>
        Choice is the part to watch. If a paper asks for any four questions out of several, do not assume the rule is
        applied for you. In review, check that:
      </p>
      <ul>
        <li>options the student did not attempt do not make the total look lower than it is;</li>
        <li>a student who answered more than four is not credited for the extra one;</li>
        <li>the “out of” total on the result matches the paper.</li>
      </ul>

      <h2 id="tested">What we have and have not tested</h2>
      <p>
        We have not published a comparison on ICSE or ISC answer books, so we do not quote a number for them. Our public
        comparisons are a <Link href="/side-by-side/">maths copy checked by a teacher and by AI</Link> and a{" "}
        <Link href="/sample/">Class IX Social Science mock</Link>. They show how the checker reads and marks, not how it
        will do on your CISCE papers. Diagrams, maps and constructions are judged only by labels and written text, and
        Indian-language papers are not a tested feature.
      </p>

      <h2 id="pilot">A two-week pilot for an ICSE school</h2>
      <Steps
        items={[
          { title: "Days 1 to 2: choose two papers", body: "One maths or science and one English or humanities, with 15 to 20 copies each that teachers have already marked." },
          { title: "Days 3 to 4: write the scheme", body: "Criteria per question from your marking scheme and the CISCE examiner comments, plus model answers." },
          { title: "Days 5 to 7: run and compare", body: "Compare marks question by question and note every difference." },
          { title: "Days 8 to 10: fix the scheme and re-run a few", body: "Many differences come from an unclear criterion. A re-check is a new run and is charged again." },
          { title: "Days 11 to 14: decide", body: "Judge on agreement with your teachers, review minutes per copy, and whether the feedback on the copy helps students." },
        ]}
      />

      <WhereEvalezyFits>
        <p>
          Evalezy takes your question paper and marking scheme, checks scanned handwritten copies in bulk, and leaves
          every mark as a draft until a teacher releases it. <Link href="/marking-scheme/">See how schemes work</Link>, or
          read the <Link href="/blog/ai-copy-checking-cbse-answer-sheets/">CBSE guide</Link>.
        </p>
      </WhereEvalezyFits>

      <Sources
        items={[
          { label: "CISCE: Analysis of Pupil Performance, ICSE Mathematics (October 2025)", url: "https://cisce.org/wp-content/uploads/2025/11/3.-ICSE-Mathematics.pdf", checked: "2026-12-09" },
          { label: "CISCE: Analysis of Pupil Performance, ISC Mathematics (October 2025)", url: "https://cisce.org/wp-content/uploads/2025/11/8.-ISC-Mathematics.pdf", checked: "2026-12-09" },
        ]}
      />
    </BlogShell>
  );
}

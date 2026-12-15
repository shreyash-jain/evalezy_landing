import { BlogShell, postMetadata, Callout, Table, WhereEvalezyFits } from "@/components/BlogShell";
import Link from "next/link";

const SLUG = "case-study-cbse-class-12-economics-answer-book-ai-checked";
export const metadata = postMetadata(SLUG);

export default function Page() {
  return (
    <BlogShell
      slug={SLUG}
      takeaways={[
        "A 26-page CBSE Class 12 Economics answer book, published by CBSE, was checked fresh by Evalezy with no edits: 78/80 across 34 questions, with the board’s own marks removed first.",
        "All 20 MCQs got full marks, including one where the student spelled the option out wrongly (“Baloned”) but the letter was clear. The 2 marks lost sit in three answers, each with a written reason.",
        "An either/or question was marked on the option the student attempted, so the unattempted option did not cost marks.",
        "Evalezy finds answers by their content, so work continued on a separate sheet is still read and marked as part of its question.",
        "One cut, “privatisation” where the scheme wanted “disinvestment”, is a terminology call a teacher may reverse. That is what review before release is for.",
      ]}
      toc={[
        { id: "background", label: "Background" },
        { id: "copy", label: "The copy" },
        { id: "result", label: "The result: 78/80" },
        { id: "cuts", label: "Where AI cut marks" },
        { id: "choice", label: "Either/or and extra sheets" },
        { id: "cost", label: "What checking it costs" },
        { id: "lessons", label: "Lessons for schools" },
      ]}
      faqs={[
        {
          q: "Can AI check a CBSE Class 12 board answer book?",
          a: "For school exams, pre-boards and practice, yes: Evalezy can read a long handwritten book, mark each answer against a scheme and return a checked copy for the teacher to review. It does not replace CBSE’s own evaluation of board answer books. This copy is a published candidate’s book used only to show how the checking looks.",
        },
        {
          q: "Is 78/80 the board’s mark?",
          a: "We do not know. The board’s own marks were removed from the pages before Evalezy checked the copy, and we have not compared the two. 78/80 is Evalezy’s draft and each cut has a written reason, so a teacher can agree or change it.",
        },
        {
          q: "How does it handle an either/or question?",
          a: "It marks the option the student attempted. On Q13 the student answered option (b) and left option (a) unattempted; Evalezy marked (b) 4/4 and noted that (a) was not attempted. Instructions such as CBSE’s rules on extra attempts can also be written as standing instructions for the AI.",
        },
        {
          q: "What if an answer continues on an extra sheet?",
          a: "Answers are matched by content, not by the number or place the student wrote. For copies of four pages or more, Evalezy first locates which pages hold which answer, and a question that looks unattempted is re-checked against the whole copy.",
        },
      ]}
    >
      <p>
        Can AI check a CBSE Class 12 Economics answer book the way a teacher would, with marks per question and a reason
        for every cut? This case study follows one real 26-page book, published by CBSE, through Evalezy’s AI copy
        checking: the 78/80 result, the three answers that lost marks and the two long-book problems, either/or
        questions and work continued on extra sheets.
      </p>
      <Callout title="A real copy, not a customer story" tone="info">
        <p>
          This is one real answer book checked by Evalezy with no edits. The book is a candidate’s answer book published
          by CBSE (2025 model answers); the board’s own marks were removed and the copy was checked fresh. It is not a
          customer result or an accuracy figure. Six of its 26 pages, with every question’s mark and reason, are on{" "}
          <Link href="/samples/cbse-class12-economics/">its sample page</Link>.
        </p>
      </Callout>

      <h2 id="background">Background</h2>
      <p>
        A Class 12 book is long: 26 pages here, with objective questions, 3-mark and 4-mark answers, numericals and
        6-mark essays across two parts. A school that wants to check its pre-boards the way the board will has two
        problems. Teachers mark slowly because every value point counts, and students want to know exactly which point
        they missed. CBSE’s own rule is to follow the marking scheme, give credit for a correct answer in the
        student’s words and not penalise the same error twice, which we cover in{" "}
        <Link href="/blog/ai-copy-checking-cbse-answer-sheets/">AI copy checking for CBSE answer sheets</Link>. This case
        study shows what that looks like on a real book.
      </p>

      <h2 id="copy">The copy</h2>
      <Table
        head={["", ""]}
        rows={[
          ["Subject", "Economics, CBSE Class 12"],
          ["Paper", "80 marks, 34 questions, 6 pages of question paper"],
          ["Structure", "Q1 to Q10 MCQ (10 marks) · Q11 to Q17 Part A (30) · Q18 to Q27 MCQ (10) · Q28 to Q34 Part B (30)"],
          ["Copy", "26-page answer book; the sample page shows 6 of the pages"],
          ["Evalezy’s total", "78/80"],
        ]}
      />

      <h2 id="result">The result: 78/80, section by section</h2>
      <Table
        head={["Section", "Marks", "What happened"]}
        rows={[
          ["MCQs (Q1 to Q10, Q18 to Q27)", "20/20", "Every option letter matched. Q10 reads “Baloned”: the letter is clear, so full marks, with a note to spell it right."],
          ["Part A (Q11 to Q17)", "29.5/30", "Q16 lost 0.5. Q13 is an either/or answer, marked 4/4."],
          ["Part B (Q28 to Q34)", "28.5/30", "Q32 lost 0.5 and Q33 lost 1."],
        ]}
      />
      <p>
        Numericals were read as working, not as final answers. On Q15 the feedback says the student found the multiplier
        K = 1/(1 − 0.8) = 5, used it to get ΔY = ₹12,000 crore, then applied MPC = ΔC/ΔY to find ΔC = ₹9,600 crore,
        and that “all three steps of the marking scheme are covered”. On Q2, a one-mark MCQ, it credited the working
        shown beside the answer.
      </p>

      <h2 id="cuts">Where AI cut marks: the three cuts</h2>
      <p>The book lost 2 marks in total. Here is each one, in Evalezy’s words:</p>
      <Table
        head={["Question", "Marks", "Evalezy’s reason"]}
        rows={[
          ["Q16 (6 marks)", "5.5/6, −0.5", "The expenditure-method working for NDP at factor cost was excellent. In part b(i) the student refuted the statement but slipped on the NFYA = 0 case: national income then equals domestic income, not less, and in a two-sector economy NFIA is always zero."],
          ["Q32 (4 marks)", "3.5/4, −0.5", "A clear stand with strong reasons (collateral gap, SHG thrift, women’s empowerment), but no concrete example or concluding remark."],
          ["Q33 (6 marks)", "5/6, −1", "The subsidy arguments were well explained. In part (ii)(1) the student named the step only as privatisation; the sale of the government’s entire stake is specifically disinvestment."],
        ]}
      />
      <p>
        The first two follow the marking pattern a teacher would recognise: a concept slip and a missing example. The
        third is a terminology call. Whether “privatisation” earns the mark depends on the scheme, and a teacher who
        accepts it would raise the book to 79/80 in review. We did not compare these three cuts with the board’s own
        marks, and we do not claim they match.
      </p>

      <h2 id="choice">Either/or questions and extra sheets in a CBSE answer book</h2>
      <p>
        Two features of long CBSE books are easy to get wrong. The first is the either/or question. On Q13 the student
        answered option (b), the money multiplier and credit creation, and left option (a) unattempted. Evalezy marked
        the option attempted, 4/4, and noted that (a) was not attempted. (One quirk: the “marks lost” list on that
        question shows a 1.33 line for the unattempted option, which is not a real deduction. The awarded mark, 4/4, is
        what counts.)
      </p>
      <p>
        The second is work that continues on another sheet. The page below is a continuation sheet: it carries the end of
        Q16, with the circled 5.5/6, and part of Q33(b). Evalezy reads answers by their content, not by where they sit
        in the book. For a copy this long it first locates which pages hold which answer, and a question that looks
        unattempted is re-checked against the whole book, so a locate miss cannot zero a student.
      </p>
      <figure className="my-6 space-y-2 rounded-2xl border border-line bg-white p-3">
        <img src="/samples/cbse-class12-economics/inside-6-sm.webp" srcSet="/samples/cbse-class12-economics/inside-6-sm.webp 600w, /samples/cbse-class12-economics/inside-6.webp 1400w" sizes="(min-width: 768px) 720px, 92vw" alt="A handwritten continuation sheet from a Class 12 Economics answer book with the end of Q16 marked 5.5/6 in a red circle and the start of an answer to question 33(b)" width={1400} height={991} loading="lazy" className="w-full rounded-lg border border-line" />
        <figcaption className="px-1 text-sm text-slate-500">Page 25 of the 26-page book: the end of Q16 with the total circled, and part of Q33(b), marked together with the rest of those answers.</figcaption>
      </figure>

      <h2 id="cost">What checking it costs</h2>
      <p>
        The book is 26 pages. Evalezy charges by the page checked and does not count blank pages: at most ₹26 pay as
        you go, or about ₹18 at the Starter plan’s rate of ₹0.71 a page, before GST. A class of 40 such books is about
        1,040 pages. A copy that fails or cannot be read is free. Plans and the setup charge are on the{" "}
        <Link href="/pricing/">pricing page</Link>.
      </p>

      <h2 id="lessons">Lessons for schools</h2>
      <ol>
        <li><strong>Long books are fine.</strong> A 26-page book was read in full and every answer found, including work continued on an extra sheet.</li>
        <li><strong>Students see which point they missed.</strong> Three cuts, three reasons: a student can fix each by name, which a bare 78 does not allow.</li>
        <li><strong>Terminology calls need a teacher.</strong> “Privatisation” versus “disinvestment” is a call your department should settle in the scheme, and you can add it to the standing instructions before the class set.</li>
        <li><strong>Read the odd lines.</strong> A stray 1.33 on an either/or answer is cosmetic, but it is why marks are a draft until released. See <Link href="/teacher-review/">teacher review</Link>.</li>
        <li><strong>Maps and diagrams.</strong> Drawings are judged by their labels and written explanation only, so check those by hand.</li>
      </ol>

      <WhereEvalezyFits>
        <p>
          Schools <Link href="/bulk-upload/">upload a class’s books at once</Link>, up to 200 PDFs, or scan them straight
          from the <Link href="/app/">Evalezy app</Link>. Every answer is marked against a scheme per question, teachers
          review the marks and release, and each student gets their own copy <Link href="/checked-copy/">checked in red pen</Link>.
          You pay by the page checked.
        </p>
        <p>
          Read the other case studies: <Link href="/blog/case-study-university-data-science-exam-copy-ai-checked/">a university Data Science exam copy</Link>,{" "}
          <Link href="/blog/case-study-class-9-social-science-copy-phone-photo/">a Class IX copy photographed on a phone</Link>.
          For schools, see <Link href="/for/schools/">Evalezy for schools</Link>.
        </p>
      </WhereEvalezyFits>
    </BlogShell>
  );
}

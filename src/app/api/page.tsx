import { ArrowRight, BookOpen, Coins, KeyRound, LayoutDashboard, MousePointerClick, RefreshCw, ShieldCheck } from "lucide-react";
import { PageShell, pageMetadata } from "@/components/PageShell";
import { ApiTabs, CodeBlock } from "@/components/Interactive";
import { ENDPOINTS, ENDPOINT_GROUPS, FAILURE_CODES, NOT_YET, SNIPPETS, STATUSES, docsUrl } from "@/content/api";
import { EndpointTable } from "@/components/EndpointTable";
import { API_BASE, DOCS_URL, PRICE_INR, PRICE_USD, SALES_EMAIL } from "@/lib/site";
import { TickList } from "@/components/Pen";

const PATH = "/api/";
export const metadata = pageMetadata(PATH);

const FLOW = [
  { t: "Create the exam from the question paper", b: "Upload the paper PDF (and its answer key) and call from-paper. AI reads the questions, marks, options and marking points into a draft exam. Check it, change what is wrong, then open it. You can also send the questions yourself with POST /exams.", code: SNIPPETS.fromPaper, label: "POST /exams/from-paper", doc: "/guides/handwritten-exams#create-the-exam-from-the-question-paper-pdf" },
  { t: "Upload the answer sheets", b: "One PDF per candidate. Ask for presigned URLs (up to 100 per call), PUT each file, then read the upload back to confirm its page count.", code: SNIPPETS.upload, label: "POST /uploads", doc: "/concepts/uploads" },
  { t: "Submit the copies, one by one or a whole class", b: "Name the candidate by your own id and pass the upload_id. Use the bulk call for up to 100 copies at once: each copy gets its own result, so one bad copy never stops the class. You get a fixed-price quote straight away.", code: SNIPPETS.bulkSubmit, label: "POST /exams/{id}/submissions/bulk", doc: "/guides/handwritten-exams#submit-a-whole-class-in-one-call" },
  { t: "Follow grading", b: "Each copy reports how many questions are checked; the exam has counts; the feed lists everything that changed since your last sync. Webhooks are on the roadmap; polling is the supported way today.", code: SNIPPETS.feed, label: "GET /submissions?updated_since=", doc: "/guides/syncing-results" },
  { t: "Read results and the checked copy", b: "Question-wise marks, criteria with reasons, feedback, the answer as read, confidence and needs_review, plus the red-pen PDF. List an exam's checked copies in one call.", code: SNIPPETS.result, label: "GET /submissions/{id}/result → 200", doc: "/concepts/results" },
  { t: "Review, then finalize", b: "Override any mark (free) or approve it, in your app or in the Vacademy dashboard. Marks are drafts until you finalize.", code: SNIPPETS.finalize, label: "POST /exams/{id}/finalize", doc: "/api-reference/review/finalize-results" },
  { t: "Make the AI reports", b: "One call starts the AI report of every graded child; one more makes the class report. Reports are made in the background: poll the status, then download the PDFs. Status and downloads are free; a report is never charged twice.", code: SNIPPETS.aiReports, label: "POST /exams/{id}/ai-reports", doc: "/guides/ai-reports" },
];

export default function Page() {
  return (
    <PageShell
      path={PATH}
      eyebrow="Evaluation API"
      h1="Answer sheet evaluation, as an API."
      lede={
        <>
          Grade handwritten answer copies and typed long answers from your own exam system. Send a question paper, a marking scheme and each candidate&apos;s PDF; get back question-wise marks, reasons, feedback and the checked copy in red pen. Marks stay drafts until you finalize them.
        </>
      }
      primary={{ href: "/api/sandbox/", label: "Try the sandbox", track: "open_sandbox" }}
      secondary={{ href: DOCS_URL, label: "Read the API docs", track: "open_docs" }}
      visual={
        <ApiTabs
          tabs={[
            { label: "cURL", code: SNIPPETS.submitCurl, file: "POST /exams/{id}/submissions" },
            { label: "Node.js", code: SNIPPETS.submitNode, file: "submit.mjs" },
            { label: "Python", code: SNIPPETS.submitPython, file: "submit.py" },
            { label: "202 Accepted", code: SNIPPETS.accepted, file: "response" },
          ]}
        />
      }
      faqs={[
        { q: "How do I get an API key?", a: `The Evaluation API is switched on per institute. Write to ${SALES_EMAIL} (or use the demo page) to get it enabled. An institute admin then creates keys in the Vacademy dashboard under Settings → Integrations → API keys, with only the scopes each system needs.` },
        { q: "Is there a sandbox?", a: "Yes, a simulated one: open /api/sandbox/ to click through the whole flow in your browser (paper, exam, copies, progress, marks, AI reports) and copy every command with your key filled in. It makes no real calls and uses no credits. The live API itself has no test mode: every key is live and every graded copy is billed, so try your first real run with a small exam of one or two short copies. Failed and cancelled copies cost nothing." },
        { q: "What happens when the AI cannot read a copy?", a: "The call that sent the copy still succeeds; checking happens afterwards. When you read the submission it has status failed and an error with a fixed code and message, for example copy_unreadable for very poor handwriting or a blurred scan. It is not charged. Rescan it and send it again with replace: true. If only some questions fail, the copy is partially_graded and a teacher marks just those questions." },
        { q: "Are there webhooks?", a: "Not yet; they are on the roadmap. Today you poll GET /submissions?updated_since= with a single worker, which the docs walk through step by step." },
        { q: "What can I upload?", a: "PDFs only, one per answer sheet, up to 50 MB each. Copies up to 40 pages are graded normally; 41 to 80 pages are graded and flagged for review; longer ones are refused before any charge. Phone photos must be combined into a PDF first." },
        { q: "How is it priced?", a: `The API counts in credits: 1 credit is 1 page, and a credit costs ₹${PRICE_INR} in India (excluding GST) or $${PRICE_USD} elsewhere. It is 1 credit per page of a handwritten PDF, blank pages included, and a typed answer counts as 1 page (1 credit) for each non-blank long answer. Objective answers are free. The price is fixed and quoted before grading; failed and cancelled copies are not charged; re-evaluating is charged again.` },
        { q: "Do teachers have to use my app to review?", a: "No. Exams you create through the API also appear in the institute's Vacademy dashboard, tagged Source: API, where teachers can review and change marks. Their changes show up in your API results." },
        { q: "Which languages are supported?", a: "English answers only for now. Copies in Hindi or another regional language fail with language_not_supported and are not charged." },
      ]}
    >
      <section className="wrap grid gap-5 py-16 sm:grid-cols-2 md:py-20 lg:grid-cols-3">
        {[
          { icon: KeyRound, t: "X-API-Key, scoped", b: `Keys look like vak_eval_… and carry scopes: read, write, review, finalize. Server to server only. Base URL ${API_BASE}` },
          { icon: Coins, t: "Fixed price, quoted first", b: "1 credit per page (handwritten) or per long answer (typed). POST /credits/quote before you submit; failed and cancelled are free." },
          { icon: RefreshCw, t: "Safe retries", b: "Idempotency-Key on every POST, plus natural keys: your external_ref per exam, external_id per candidate, one live submission each." },
          { icon: ShieldCheck, t: "Drafts until you finalize", b: "The AI never publishes marks. Override, approve, then POST /exams/{id}/finalize. Unfinalizing needs a reason." },
          { icon: LayoutDashboard, t: "Dashboard review included", b: "API exams show up in the Vacademy dashboard, tagged Source: API, so teachers can review without you building a screen." },
          { icon: BookOpen, t: "Full reference and guides", b: "Every endpoint with request, response and code, guides for term exams, typed tests and daily answer writing, and an OpenAPI document." },
        ].map((x) => (
          <div key={x.t} className="card p-6">
            <x.icon className="h-6 w-6 text-pen" />
            <p className="h-card mt-4 text-lg text-ink">{x.t}</p>
            <p className="mt-2 break-words leading-relaxed text-slate-600">{x.b}</p>
          </div>
        ))}
      </section>

      <section className="border-y border-line bg-white">
        <div className="wrap py-16 md:py-20">
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <h2 className="h-section text-ink">The flow, in seven steps</h2>
            <a href={docsUrl("/quickstart")} className="inline-flex items-center gap-1 font-semibold text-pen-700" data-track="open_docs">Ten-minute quickstart <ArrowRight className="h-4 w-4" /></a>
          </div>
          <ol className="mt-10 space-y-12">
            {FLOW.map((f, i) => (
              <li key={f.t} className="grid gap-6 lg:grid-cols-[0.8fr_1.2fr]">
                <div>
                  <p className="hand text-2xl text-pen">{i + 1}.</p>
                  <h3 className="h-card mt-1 text-2xl text-ink">{f.t}</h3>
                  <p className="mt-3 leading-relaxed text-slate-600">{f.b}</p>
                  <a href={docsUrl(f.doc)} className="mt-3 inline-flex items-center gap-1 text-sm font-semibold text-pen-700" data-track="open_docs">In the docs <ArrowRight className="h-3.5 w-3.5" /></a>
                </div>
                <CodeBlock code={f.code} label={f.label} />
              </li>
            ))}
          </ol>
          <p className="mt-10 text-sm text-slate-500">Example values come from the real sample copy on this site (Class IX Social Science, 7 pages, 38/80).</p>
        </div>
      </section>

      <section className="wrap py-16 md:py-20" id="endpoints">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <h2 className="h-section text-ink">All {ENDPOINTS.length} endpoints</h2>
          <a href={docsUrl("/api-reference/introduction")} className="inline-flex items-center gap-1 font-semibold text-pen-700" data-track="open_docs">Full API reference <ArrowRight className="h-4 w-4" /></a>
        </div>
        <p className="mt-3 text-slate-600">Base URL <code className="rounded bg-paper-2 px-1.5 py-0.5 font-mono text-sm">{API_BASE}</code>. Every call of the v1 API, by group. Each path opens its page in the reference, with the request, the response and every error.</p>
        <EndpointTable
          groups={ENDPOINT_GROUPS}
          rows={ENDPOINTS.map((e) => ({ method: e.method, path: e.path, group: e.group, summary: e.summary, href: docsUrl(e.doc) }))}
        />
      </section>

      <section className="border-t border-line bg-white" id="statuses">
        <div className="wrap grid gap-10 py-16 md:py-20 lg:grid-cols-2">
          <div>
            <h2 className="h-section text-ink">Submission statuses</h2>
            <ul className="mt-8 divide-y divide-line rounded-2xl border border-line">
              {STATUSES.map((s) => (
                <li key={s.status} className="flex gap-4 px-5 py-3.5">
                  <code className="w-32 shrink-0 font-mono text-sm font-semibold text-ink">{s.status}</code>
                  <span className="text-sm leading-relaxed text-slate-600">{s.meaning}</span>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h2 className="h-section text-ink">Not in the API yet</h2>
            <p className="mt-4 leading-relaxed text-slate-600">Planned, without dates. The docs&apos; roadmap says what to do today for each.</p>
            <TickList className="mt-6" items={NOT_YET} />
            <a href={docsUrl("/platform/roadmap")} className="mt-6 inline-flex items-center gap-1 font-semibold text-pen-700" data-track="open_docs">API roadmap <ArrowRight className="h-4 w-4" /></a>
          </div>
        </div>
      </section>

      <section className="wrap py-16 md:py-20" id="errors">
        <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr]">
          <div>
            <h2 className="h-section text-ink">When a copy cannot be checked</h2>
            <p className="mt-4 leading-relaxed text-slate-600">This is not an HTTP error. Sending the copy succeeds; checking happens afterwards. Reading the submission then shows <code className="rounded bg-paper-2 px-1.5 py-0.5 font-mono text-sm">status: &quot;failed&quot;</code> with an error code and a fixed message. A failed copy is never charged.</p>
            <CodeBlock className="mt-6" code={SNIPPETS.failedCopy} label="GET /submissions/{id} → 200" />
            <p className="mt-4 text-sm leading-relaxed text-slate-600">If the copy is read but some questions fail, it is <code className="rounded bg-paper-2 px-1 font-mono text-xs">partially_graded</code> and those questions carry their own error; a teacher marks only them. Every error code is listed in the <a href={docsUrl("/platform/errors")} className="font-semibold text-pen-700 underline" data-track="open_docs">errors reference</a>.</p>
          </div>
          <ul className="divide-y divide-line rounded-2xl border border-line bg-white">
            {FAILURE_CODES.map((f) => (
              <li key={f.code} className="px-5 py-4">
                <code className="font-mono text-sm font-semibold text-ink">{f.code}</code>
                <p className="mt-1 text-sm text-slate-600">{f.cause}</p>
                <p className="mt-1 text-sm font-medium text-ink-3">{f.todo}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="border-y border-line bg-paper-2/50">
        <div className="wrap flex flex-col items-start justify-between gap-6 py-12 md:flex-row md:items-center">
          <div className="flex items-start gap-4">
            <MousePointerClick className="mt-1 h-8 w-8 shrink-0 text-pen" />
            <div>
              <p className="h-card text-2xl text-ink">Try the whole flow before you build</p>
              <p className="mt-2 max-w-2xl text-slate-600">The sandbox is a school exam portal next to the API calls it makes. Click a button, see the request and the response, copy the command with your own key filled in. No code, no credits.</p>
            </div>
          </div>
          <a href="/api/sandbox/" className="btn btn-pen btn-lg" data-track="open_sandbox">Open the sandbox <ArrowRight className="h-4 w-4" /></a>
        </div>
      </section>

      <section className="wrap py-16">
        <div className="flex flex-col items-start justify-between gap-6 rounded-[1.75rem] border border-line bg-white p-8 md:flex-row md:items-center md:p-10">
          <div>
            <p className="h-card text-2xl text-ink">Ready to build?</p>
            <p className="mt-2 max-w-xl text-slate-600">Read the docs, then ask us to switch the Evaluation API on for your institute. Tell us what you are building and your expected monthly volume.</p>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row">
            <a href="/api/sandbox/" className="btn btn-outline btn-lg" data-track="open_sandbox">Sandbox</a>
            <a href={DOCS_URL} className="btn btn-ink btn-lg" data-track="open_docs"><BookOpen className="h-4 w-4" /> API docs</a>
            <a href="/demo/#api" className="btn btn-pen btn-lg" data-track="request_api">Request API access <ArrowRight className="h-4 w-4" /></a>
          </div>
        </div>
      </section>
    </PageShell>
  );
}

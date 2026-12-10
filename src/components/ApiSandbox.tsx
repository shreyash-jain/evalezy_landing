"use client";

/**
 * The Evaluation API sandbox on /api/sandbox/. Everything here is simulated in the browser: no request leaves
 * the page, no key is sent anywhere and no credit is used. The responses are examples in the real format of
 * https://api.evalezy.com/v1 (docs: https://docs.evalezy.com). If the API changes, change SANDBOX_* below with it.
 *
 * State lives in one mutable store (a ref) that the step functions change, and bump() re-renders. This keeps the
 * long async flows (reading a paper, grading a class, making reports) simple to follow.
 */
import { useEffect, useReducer, useRef, useState } from "react";
import { AlertTriangle, Check, Copy, Download, Eye, EyeOff, FileText, KeyRound, Loader2, RotateCcw, Upload } from "lucide-react";
import { API_BASE } from "@/lib/site";

/* ------------------------------------------------------------------ types */

type Json = unknown;
interface Call {
  id: string;
  step: number;
  method: "GET" | "POST" | "PUT" | "PATCH" | "DELETE";
  path: string;
  why: string;
  /** The curl command, with __KEY__ where the API key goes (filled in when drawn). */
  curl: string;
  pending: boolean;
  status?: number;
  resp?: Json;
  raw?: string;
  count: number;
}
interface Q { id: string; label: string; section: string; type: string; max: number; text: string; answer: string; warn: boolean }
interface QResult { question_id: string; label: string; awarded: number; max: number; confidence: number; needs_review: boolean; feedback: string }
interface Student {
  ext: string; name: string; roll: string; pages: number; blurred?: boolean; file?: string; size?: number;
  uploadId?: string; subId?: string; status?: string; done: number; total: number; queue?: number; hold?: boolean;
  result?: { awarded: number; max: number; needs_review: boolean; questions: QResult[] };
}
interface Store {
  avail: number; committed: number; maxStep: number;
  paper: { name: string; sizeKb: number; size: number; pages: number; uploadId?: string; ready?: boolean } | null;
  keyPdf: { name: string; sizeKb: number; uploadId?: string } | null;
  title: string; subject: string; board: string; cls: string; total: number;
  exam: { id: string; pct: number; ready: boolean } | null;
  qs: Q[]; qFetched: boolean; instructions: string; readQuote: number; opened: boolean;
  students: Student[]; quoteTotal: number; mode: "bulk" | "single"; blur: boolean;
  published: boolean; allDone: boolean; progressRunning: boolean;
  rep: { kids: 0 | 1 | 2; cls: 0 | 1 | 2; waiting: number | null };
  log: Call[]; cur: number; tab: "step" | "all"; confirmMsg: string; creating: boolean; uploading: boolean; sending: boolean;
}

const KEY_PLACEHOLDER = "YOUR_API_KEY";
const uid = () => (typeof crypto !== "undefined" && crypto.randomUUID ? crypto.randomUUID() : "xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g, (c) => { const r = (Math.random() * 16) | 0; return (c === "x" ? r : (r & 3) | 8).toString(16); }));
const sleep = (ms: number) => new Promise<void>((r) => setTimeout(r, ms));
const iso = (d = 0) => new Date(Date.now() + d * 1000).toISOString().replace(/\.\d+Z$/, "Z");
const fmt = (n: number) => (Math.round(n * 100) / 100).toLocaleString("en-IN");
function rng(seed: number) { let s = seed; return () => (s = (s * 16807) % 2147483647) / 2147483647; }
const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

function highlight(o: Json): string {
  const j = typeof o === "string" ? o : JSON.stringify(o, null, 2);
  return esc(j).replace(/("(?:[^"\\]|\\.)*")(\s*:)?|\b(true|false|null)\b|(-?\d+(?:\.\d+)?)/g, (_m, str, colon, bool, num) => {
    if (str) return colon ? `<span class="text-sky-300">${str}</span>${colon}` : `<span class="text-emerald-300">${str}</span>`;
    if (bool) return `<span class="text-pink-300">${bool}</span>`;
    return `<span class="text-amber-300">${num}</span>`;
  });
}

function curlOf(method: string, path: string, body?: Json, headers: string[] = []): string {
  let c = `curl${method === "GET" ? "" : ` -X ${method}`} "${API_BASE}${path}"`;
  c += ` \\\n  -H "X-API-Key: __KEY__"`;
  if (body !== undefined) c += ` \\\n  -H "Content-Type: application/json"`;
  headers.forEach((h) => { c += ` \\\n  -H "${h}"`; });
  if (body !== undefined) c += ` \\\n  -d '${JSON.stringify(body, null, 2)}'`;
  return c;
}

/* ------------------------------------------------------------------ the story: steps, errors, sample data */

const STEPS = [
  { name: "Upload paper", title: "1 · Upload the question paper", desc: "Your app sends the paper PDF to Evalezy. An upload is three small calls: ask for an address, send the file, check it is ready.",
    errors: [["rejected upload", "Not a PDF, over 50 MB, password-protected or over 80 pages.", "Fix the file and upload again."], ["429 rate_limited", "Too many calls per second.", "Wait for Retry-After, then retry."], ["401 invalid_api_key", "The key is wrong or revoked.", "Do not retry. Ask for a new key."]] },
  { name: "Create exam", title: "2 · Create the exam from the paper", desc: "One call creates a draft exam. AI reads the paper in the background and fills in questions, marks, options and answers. Your app polls until it is ready.",
    errors: [["402 insufficient_credits", "Credits do not cover the paper read. Nothing is created.", "Add credits, send the same request again."], ["409 exam_exists", "That external_ref is already used. details.exam_id is the old exam.", "Use that exam."], ["paper_read failed", "The paper could not be read. Not charged.", "Delete the draft and create it again."]] },
  { name: "Review", title: "3 · Review the questions and confirm", desc: "The exam is a draft. A teacher checks what AI read, fixes marks if needed and confirms. Opening the exam is the confirmation.",
    errors: [["422 exam_not_ready", "Marks do not add up, or a question has a problem. details.problems lists them.", "Fix the listed items, then open again."], ["422 rubric_marks_mismatch", "A rubric's points do not add up to the question's marks.", "Make them equal."], ["409 exam_open", "Questions cannot be added or removed after opening.", "Change only marks and text."]] },
  { name: "Upload copies", title: "4 · Upload the answer sheets", desc: "One PDF per child, up to 100 per call. Then the price of the whole class is quoted before anything is sent.",
    errors: [["rejected: not_a_pdf / unparseable", "Not a PDF, damaged or password-protected.", "Scan or export again."], ["too_many_pages", "A copy has more than 80 pages.", "Split or trim it."], ["quote sufficient: false", "Credits do not cover the class.", "Add credits first."]] },
  { name: "Send", title: "5 · Send the copies for checking", desc: "Use the bulk call for a class (up to 100 copies) and the single call for one copy or a retry. They behave the same; bulk reports one result per copy.",
    errors: [["402 insufficient_credits", "Credits are short. In bulk only that copy is rejected.", "Add credits, resend the rejected ones."], ["409 submission_exists", "This child already has a copy. details.submission_id has it.", "Send again with replace: true for a rescan."], ["409 exam_not_open", "The exam is still a draft.", "Open it first (step 3)."], ["429 daily_quota_exceeded", "Today's copy limit is used up.", "Send the rest after details.resets_at."]] },
  { name: "Progress", title: "6 · Follow the checking", desc: "Your app asks for progress now and then. Each copy says how many questions are checked, the class has counts, and a copy that failed says why.",
    errors: [["failed · copy_unreadable", "Handwriting or scan could not be read. Free.", "Scan again, send with replace: true. Do not re-evaluate."], ["failed · timed_out / engine_unavailable", "A temporary problem.", "Call re-evaluate."], ["partially_graded", "Some questions could not be marked. The copy is charged.", "A teacher marks only those (PATCH)."], ["graded + needs_review", "AI was unsure on some answers.", "A teacher looks only at those."]] },
  { name: "Results", title: "7 · Marks and checked copies", desc: "Once copies are graded: list them, read marks and feedback per question, download the checked PDFs, and publish.",
    errors: [["404 checked_copy_not_found", "Not graded yet, or no checked PDF.", "Wait until status is graded."], ["409 submission_finalized", "The result is already published.", "Unfinalize first to change it."], ["403 insufficient_scope", "The key cannot publish.", "Use a key with evaluation:finalize."]] },
  { name: "AI reports", title: "8 · AI reports", desc: "One report for every child in a single call, then one for the whole class. Making a report uses credits; status and download are free.",
    errors: [["402 insufficient_credits", "Credits do not cover the report. Nothing is started.", "Add credits, start again."], ["409 evaluation_in_progress", "The copy is still being checked.", "Wait until it is graded."], ["409 ai_report_not_ready", "The PDF was asked for before it was ready.", "Poll the status, download when ready."], ["422 ai_report_unavailable", "The copy failed or was cancelled.", "Rescan or re-evaluate first."]] },
] as const;

const QTEXT: [string, string, number, string][] = [
  ["mcq_single", "Which gas is released by plants during photosynthesis?", 1, "A"], ["mcq_single", "The SI unit of electric current is:", 1, "B"],
  ["mcq_single", "Which of these is a chemical change?", 1, "C"], ["mcq_single", "The pH of pure water at 25 °C is:", 1, "B"],
  ["mcq_single", "Which organ produces insulin?", 1, "D"], ["mcq_single", "A concave mirror forms a virtual image when the object is:", 1, "A"],
  ["true_false", "Sound can travel through a vacuum.", 1, "False"], ["true_false", "Ohm's law holds for a conductor at constant temperature.", 1, "True"],
  ["long_answer", "Define reflex action. Give one example.", 4, ""], ["long_answer", "State two differences between acids and bases.", 4, ""],
  ["long_answer", "Explain the process of respiration in humans with a labelled diagram.", 8, ""],
  ["long_answer", "Derive the relation between focal length and radius of curvature of a spherical mirror.", 8, ""],
  ["long_answer", "Describe the working of a series and a parallel circuit with examples and calculations.", 8, ""],
];
const sampleQuestions = (): Q[] => QTEXT.map((q, i) => ({ id: uid(), label: String(i + 1), section: i < 8 ? "A" : i < 10 ? "B" : "C", type: q[0], max: q[2], text: q[1], answer: q[3], warn: i === 10 }));
function questionJson(q: Q) {
  const b: Record<string, unknown> = { id: q.id, label: q.label, section: q.section, type: q.type, max_marks: q.max, text: q.text };
  if (q.type === "mcq_single") { b.options = [{ label: "A" }, { label: "B" }, { label: "C" }, { label: "D" }]; b.correct_options = [q.answer]; }
  if (q.type === "true_false") b.correct_options = [q.answer];
  if (q.type === "long_answer") { b.rubric = { partial_marking: true, criteria: [{ name: "Key point 1", marks: Math.ceil(q.max / 2) }, { name: "Key point 2", marks: Math.floor(q.max / 2) }] }; b.model_answer = "(model answer read from the paper)"; }
  return b;
}
const SAMPLE_STUDENTS: Student[] = [
  { ext: "STU-001", name: "Aarav Sharma", roll: "10A-01", pages: 12, done: 0, total: 0 },
  { ext: "STU-002", name: "Diya Verma", roll: "10A-02", pages: 10, done: 0, total: 0 },
  { ext: "STU-003", name: "Kabir Singh", roll: "10A-03", pages: 14, done: 0, total: 0 },
];
const BLURRED: Student = { ext: "STU-004", name: "Meera Nair", roll: "10A-04", pages: 9, blurred: true, done: 0, total: 0 };

function fresh(): Store {
  return {
    avail: 1000, committed: 0, maxStep: 0, paper: null, keyPdf: null, title: "Half-Yearly Examination: Science, Class X", subject: "Science", board: "CBSE", cls: "X", total: 40,
    exam: null, qs: [], qFetched: false, instructions: "", readQuote: 9, opened: false, students: [], quoteTotal: 0, mode: "bulk", blur: false,
    published: false, allDone: false, progressRunning: false, rep: { kids: 0, cls: 0, waiting: null }, log: [], cur: 0, tab: "step", confirmMsg: "", creating: false, uploading: false, sending: false,
  };
}

function samplePdf(lines: string[]): Blob {
  const content = "BT /F1 16 Tf 60 760 Td 18 TL\n" + lines.map((t) => `(${t.replace(/[()\\]/g, "")}) Tj T*`).join("\n") + "\nET";
  const objs = ["<< /Type /Catalog /Pages 2 0 R >>", "<< /Type /Pages /Kids [3 0 R] /Count 1 >>", "<< /Type /Page /Parent 2 0 R /MediaBox [0 0 595 842] /Contents 4 0 R /Resources << /Font << /F1 5 0 R >> >> >>", `<< /Length ${content.length} >>\nstream\n${content}\nendstream`, "<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>"];
  let pdf = "%PDF-1.4\n"; const offs: number[] = [];
  objs.forEach((o, i) => { offs.push(pdf.length); pdf += `${i + 1} 0 obj\n${o}\nendobj\n`; });
  const x = pdf.length;
  pdf += `xref\n0 ${objs.length + 1}\n0000000000 65535 f \n${offs.map((o) => `${String(o).padStart(10, "0")} 00000 n \n`).join("")}trailer\n<< /Size ${objs.length + 1} /Root 1 0 R >>\nstartxref\n${x}\n%%EOF`;
  return new Blob([pdf], { type: "application/pdf" });
}
function saveBlob(blob: Blob, name: string) { const a = document.createElement("a"); a.href = URL.createObjectURL(blob); a.download = name; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 2000); }

/* ------------------------------------------------------------------ small UI pieces */

const METHOD_CLS: Record<string, string> = { GET: "bg-emerald-300 text-ink", POST: "bg-sky-300 text-ink", PATCH: "bg-amber-300 text-ink", PUT: "bg-pink-300 text-ink", DELETE: "bg-red-300 text-ink" };

function Chip({ tone = "gray", children }: { tone?: "gray" | "ok" | "warn" | "err" | "blue"; children: React.ReactNode }) {
  const t = { gray: "bg-paper-2 text-ink-4", ok: "bg-ok-50 text-ok", warn: "bg-warn-50 text-warn", err: "bg-pen-50 text-pen-700", blue: "bg-biro-50 text-biro" }[tone];
  return <span className={`inline-block rounded-full px-2.5 py-0.5 text-xs font-semibold ${t}`}>{children}</span>;
}
function Bar({ pct, tone = "blue" }: { pct: number; tone?: "blue" | "ok" | "err" }) {
  const c = { blue: "bg-biro", ok: "bg-ok", err: "bg-pen" }[tone];
  return <div className="h-2 w-full min-w-24 overflow-hidden rounded-full bg-paper-3"><div className={`h-full rounded-full transition-all duration-500 ${c}`} style={{ width: `${pct}%` }} /></div>;
}
const BTN = "btn !px-4 !py-2.5 !text-sm disabled:cursor-not-allowed disabled:opacity-50";
const inputCls = "w-full rounded-xl border border-line bg-white px-3 py-2.5 text-sm text-ink outline-none focus:border-biro focus:ring-2 focus:ring-biro/20";

/* ------------------------------------------------------------------ the component */

export function ApiSandbox() {
  const ref = useRef<Store>(fresh());
  const [, bump] = useReducer((x: number) => x + 1, 0);
  const [apiKey, setApiKey] = useState("");
  const [showKey, setShowKey] = useState(false);
  const [toast, setToast] = useState("");
  const [modal, setModal] = useState<Student | null>(null);
  const [copied, setCopied] = useState("");
  const timers = useRef<{ poll?: ReturnType<typeof setInterval> }>({});
  const rightRef = useRef<HTMLDivElement>(null);
  const S = ref.current;
  const keyShown = apiKey.trim() || KEY_PLACEHOLDER;

  useEffect(() => () => { if (timers.current.poll) clearInterval(timers.current.poll); }, []);
  useEffect(() => { const el = rightRef.current; if (el) el.scrollTop = el.scrollHeight; }, [S.log.length]);

  const say = (t: string) => { setToast(t); setTimeout(() => setToast((x) => (x === t ? "" : x)), 2400); };
  const update = () => bump();
  const reset = () => { if (timers.current.poll) clearInterval(timers.current.poll); ref.current = fresh(); setModal(null); bump(); };
  /** A flow that started before a reset must stop touching the new store. */
  const alive = (mine: Store) => ref.current === mine;

  /** Fire a simulated call: it shows as pending, then fills in the response. */
  async function fire(o: { method: Call["method"]; path: string; why?: string; body?: Json; headers?: string[]; curl?: string; status?: number; resp?: Json; raw?: string; delay?: number }): Promise<Call | null> {
    const mine = ref.current;
    const c: Call = { id: uid(), step: mine.cur, method: o.method, path: o.path, why: o.why ?? "", curl: o.curl ?? curlOf(o.method, o.path, o.body, o.headers), pending: true, count: 1 };
    mine.log.push(c); update();
    await sleep(o.delay ?? 550);
    if (!alive(mine)) return null;
    c.pending = false; c.status = o.status ?? 200; c.resp = o.resp; c.raw = o.raw; update();
    return c;
  }
  function touch(c: Call | null, resp: Json, status?: number) { if (!c) return; c.resp = resp; c.raw = undefined; if (status) c.status = status; c.count += 1; update(); }

  const advance = (i: number) => { S.maxStep = Math.max(S.maxStep, i); S.cur = i; S.tab = "step"; update(); };
  const goStep = (i: number) => { if (i > S.maxStep) return; S.cur = i; S.tab = "step"; update(); };

  /* ---------------- step 1 */
  async function doUpload1() {
    const mine = S; if (!S.paper || S.uploading) return; S.uploading = true; update();
    const files = [{ filename: S.paper.name, content_type: "application/pdf", size_bytes: S.paper.size }];
    if (S.keyPdf) files.push({ filename: S.keyPdf.name, content_type: "application/pdf", size_bytes: S.keyPdf.sizeKb * 1024 });
    const ups = files.map((f) => ({ id: uid(), filename: f.filename, upload_url: `https://uploads.evalezy.com/v1/put/${uid().slice(0, 13)}?sig=3f9a…`, method: "PUT", headers: { "Content-Type": "application/pdf" }, expires_at: iso(3600) }));
    await fire({ method: "POST", path: "/uploads", body: { files }, headers: ["Idempotency-Key: paper-001"], why: "A. Ask for an upload address. One call can ask for up to 100 files.", resp: { uploads: ups } });
    await fire({ method: "PUT", path: "UPLOAD_URL", curl: `curl -X PUT "${ups[0].upload_url}" \\\n  -H "Content-Type: application/pdf" \\\n  --data-binary @${S.paper.name}`, why: "B. Send the file itself to that address (not to the API). Valid for one hour.", raw: "(empty body)" });
    if (!alive(mine)) return;
    S.paper.uploadId = ups[0].id; S.paper.ready = true; if (S.keyPdf) S.keyPdf.uploadId = ups[1].id;
    await fire({ method: "GET", path: `/uploads/${ups[0].id}`, why: "C. Check the file. When status is ready, pages is the page count you pay for.", resp: { id: ups[0].id, filename: S.paper.name, status: "ready", pages: S.paper.pages, reject_reason: null } });
    S.uploading = false; say("Paper uploaded"); update();
  }

  /* ---------------- step 2 */
  async function doCreate() {
    const mine = S; if (S.creating || S.exam || !S.paper) return; S.creating = true;
    S.qs = sampleQuestions();
    const pages = S.paper.pages + (S.keyPdf ? 2 : 0);
    S.readQuote = Math.round(S.paper.pages * 1.5) + (S.keyPdf ? 3 : 0);
    const body: Record<string, unknown> = { title: S.title, paper_upload_id: S.paper.uploadId, external_ref: "science-x-halfyearly", subject: S.subject, board: S.board, class: S.cls, total_marks: S.total };
    if (S.keyPdf) body.answer_key_upload_id = S.keyPdf.uploadId;
    const examId = uid(); S.exam = { id: examId, pct: 5, ready: false }; update();
    await fire({ method: "POST", path: "/exams/from-paper", body, headers: ["Idempotency-Key: science-x-paper-001"], status: 202,
      why: "Answers at once with an empty draft exam. The paper is read in the background. Keep the id: it is your EXAM_ID.",
      resp: { id: examId, status: "draft", mode: "handwritten", question_count: 0, paper_read: { status: "reading", pages, quote: { unit: "page", pages, credits: S.readQuote }, credits_charged: null, warnings: [], error: null, questions_imported: 0 } } });
    if (!alive(mine)) return;
    const reading = { id: examId, status: "draft", question_count: 0, paper_read: { status: "reading", questions_imported: 0, error: null } };
    const poll = await fire({ method: "GET", path: `/exams/${examId}`, why: "Ask again every 15 seconds until paper_read.status is not reading. (Shortened here.)", delay: 200, resp: reading });
    for (let p = 15; p < 100; p += 17) { await sleep(520); if (!alive(mine)) return; S.exam.pct = Math.min(p, 95); touch(poll, reading); }
    S.avail -= S.readQuote; S.exam.ready = true; S.exam.pct = 100; S.creating = false;
    touch(poll, { id: examId, status: "draft", mode: "handwritten", question_count: S.qs.length, paper_read: { status: "ready", pages, credits_charged: S.readQuote, questions_imported: S.qs.length, warnings: [{ code: "figure_not_imported", question: "11", message: "A figure in this question was not imported." }], error: null } });
    say("Questions read");
  }

  /* ---------------- step 3 */
  async function fetchQuestions() {
    if (S.qFetched || !S.exam) return; S.qFetched = true;
    await fire({ method: "GET", path: `/exams/${S.exam.id}/questions`, why: "Reads the questions AI created. Runs when this screen opens.", resp: { data: [...S.qs.slice(0, 3).map(questionJson), { note: `… ${S.qs.length - 3} more questions` }], next_cursor: null, has_more: false, paper_read: { status: "ready", questions_imported: S.qs.length } } });
  }
  async function editMarks(i: number, v: string) {
    const q = S.qs[i]; q.max = Number(v) || 0; S.confirmMsg = ""; update();
    await fire({ method: "PATCH", path: `/exams/${S.exam!.id}/questions/${q.id}`, body: { max_marks: q.max }, why: `A teacher changed the marks of question ${q.label}. Only the changed field is sent.`, resp: { ...questionJson(q), updated_at: iso() } });
  }
  async function doConfirm(ins: string) {
    const mine = S; if (S.opened || !S.exam) return;
    if (ins && ins !== S.instructions) { S.instructions = ins; await fire({ method: "PATCH", path: `/exams/${S.exam.id}`, body: { instructions: ins }, why: "Saves your instructions. AI uses them as context for every copy.", resp: { id: S.exam.id, status: "draft", instructions: ins } }); }
    if (!alive(mine)) return;
    const sum = S.qs.reduce((a, q) => a + q.max, 0);
    if (sum !== S.total) {
      await fire({ method: "POST", path: `/exams/${S.exam.id}/open`, body: undefined, status: 422, why: "This is what an error looks like: the marks do not add up. Fix the marks and confirm again.",
        resp: { error: { code: "exam_not_ready", message: "The exam cannot be opened yet.", request_id: `req_${uid().replace(/-/g, "").slice(0, 32)}`, details: { problems: [{ field: "questions", message: `Question marks add up to ${sum} but total_marks is ${S.total}.` }] } } } });
      S.confirmMsg = `The questions add up to ${sum}, not ${S.total}. Fix the marks, then confirm again.`; update(); return;
    }
    await fire({ method: "POST", path: `/exams/${S.exam.id}/open`, why: "The confirmation. After this the exam is locked and copies can be sent.", resp: { id: S.exam.id, status: "open", question_count: S.qs.length, total_marks: S.total, opened_at: iso() } });
    if (!alive(mine)) return;
    S.opened = true; S.confirmMsg = ""; say("Exam confirmed"); update();
  }

  /* ---------------- step 4 */
  async function doUpload4() {
    const mine = S; if (S.uploading || !S.students.length) return; S.uploading = true; update();
    const files = S.students.map((s) => ({ filename: s.file || `${s.ext}.pdf`, content_type: "application/pdf", size_bytes: s.size || s.pages * 88000 }));
    const ups = S.students.map((_s, i) => ({ id: uid(), filename: files[i].filename, upload_url: `https://uploads.evalezy.com/v1/put/${uid().slice(0, 13)}?sig=71c2…`, method: "PUT", headers: { "Content-Type": "application/pdf" }, expires_at: iso(3600) }));
    await fire({ method: "POST", path: "/uploads", body: { files }, headers: ["Idempotency-Key: copies-class-a"], why: `One call asks for the addresses of all ${files.length} files (up to 100 per call).`, resp: { uploads: ups } });
    await fire({ method: "PUT", path: "UPLOAD_URL  (once per file)", curl: `curl -X PUT "${ups[0].upload_url}" \\\n  -H "Content-Type: application/pdf" \\\n  --data-binary @${files[0].filename}\n# repeat for each of the ${files.length} files`, why: "Each PDF goes to its own address. Your app can send them in parallel.", raw: `(empty body, ${files.length} times)` });
    if (!alive(mine)) return;
    S.students.forEach((s, i) => { s.uploadId = ups[i].id; });
    await fire({ method: "GET", path: `/uploads/${ups[0].id}`, why: "Check each file. (Shown for the first.) ready means the page count is known.", resp: { id: ups[0].id, filename: files[0].filename, status: "ready", pages: S.students[0].pages, reject_reason: null } });
    S.quoteTotal = S.students.reduce((a, s) => a + s.pages, 0);
    await fire({ method: "POST", path: "/credits/quote", body: { upload_ids: S.students.map((s) => s.uploadId) }, why: "Prices the whole class before you send anything. A quote reserves and charges nothing.", resp: { unit: "page", pages: S.quoteTotal, total: S.quoteTotal, available: S.avail, sufficient: S.avail >= S.quoteTotal } });
    S.uploading = false; say("Copies uploaded"); update();
  }
  const addClass = () => { S.students = SAMPLE_STUDENTS.map((s) => ({ ...s })).concat(S.blur ? [{ ...BLURRED }] : []); S.quoteTotal = 0; update(); };
  const toggleBlur = (on: boolean) => { S.blur = on; if (S.students.length && !S.students[0].uploadId) { S.students = S.students.filter((s) => !s.blurred); if (on) S.students.push({ ...BLURRED }); } update(); };

  /* ---------------- step 5 */
  const subItem = (s: Student) => ({ candidate: { external_id: s.ext, name: s.name, roll_number: s.roll }, upload_id: s.uploadId });
  async function doSend() {
    const mine = S; if (S.sending || !S.exam) return; S.sending = true;
    S.students.forEach((s, i) => { s.subId = uid(); s.done = 0; s.total = S.qs.length; s.status = "queued"; s.queue = i + 1; });
    S.committed = S.quoteTotal; update();
    if (S.mode === "bulk") {
      await fire({ method: "POST", path: `/exams/${S.exam.id}/submissions/bulk`, body: { items: S.students.map(subItem) }, headers: ["Idempotency-Key: class-a-batch-1"], why: `One call, ${S.students.length} copies. The answer has one result per copy, in order. Always read each result.`,
        resp: { results: S.students.map((s, i) => ({ index: i, status: "accepted", submission_id: s.subId, pages: s.pages, quote: { unit: "page", pages: s.pages, credits: s.pages }, error: null })), accepted: S.students.length, rejected: 0 } });
    } else {
      for (let i = 0; i < S.students.length; i++) {
        const s = S.students[i];
        await fire({ method: "POST", path: `/exams/${S.exam.id}/submissions`, body: subItem(s), headers: [`Idempotency-Key: science-x-${s.ext}`], delay: 300, status: 202, why: i === 0 ? `One call per copy (${S.students.length} calls here, one for each).` : `Copy ${i + 1} of ${S.students.length}.`,
          resp: { id: s.subId, exam_id: S.exam.id, candidate: { external_id: s.ext }, state: "live", status: "queued", lane: "copy", pages: s.pages, needs_review: false, queue: { position: i + 1, estimated_ready_at: iso(240) }, quote: { unit: "page", pages: s.pages, credits: s.pages }, credits_charged: null, warnings: [] } });
        if (!alive(mine)) return;
      }
    }
    S.sending = false; say("Copies accepted"); update();
  }

  /* ---------------- extras: key, credits, teacher review */
  async function checkMe() {
    await fire({ method: "GET", path: "/me", delay: 350, why: "Checks your key: the institute, the scopes it carries and your daily copy quota.", resp: { key_id: uid(), name: "ERP production", institute_name: "Your school", scopes: ["evaluation:read", "evaluation:write", "evaluation:review", "evaluation:finalize"], rate_tier: "standard", daily_copy_quota: 2000, daily_copy_cap: null, quota_used_today: S.students.length, quota_resets_at: iso(3600 * 6) } });
  }
  async function checkCredits() {
    await fire({ method: "GET", path: "/credits", delay: 350, why: "Free. What you can use now (available), and what queued copies have already reserved (committed). Check it once a day.", resp: { balance: +S.avail.toFixed(1), credit_limit: 0, committed: S.committed, available: +(S.avail - S.committed).toFixed(1), rate_card: { unit: "page", credits_per_page: 1, typed_credits_per_answer: 1, fixed_price: true, rate_source: "standard" } } });
  }
  async function approve(s: Student) {
    await fire({ method: "POST", path: `/submissions/${s.subId}/approve`, why: "A teacher checked the AI's marks and accepts them unchanged. Needs the evaluation:review scope. needs_review becomes false.", resp: { id: s.subId, status: "graded", needs_review: false, review_reasons: [], finalized: false } });
    if (s.result) { s.result.needs_review = false; s.result.questions.forEach((q) => { q.needs_review = false; }); }
    say("Marks approved"); update();
  }
  async function override(s: Student, q: QResult) {
    const marks = q.max;
    await fire({ method: "PATCH", path: `/submissions/${s.subId}/questions/${q.question_id}`, body: { awarded: marks, feedback: "Checked by the teacher.", reason: "Teacher review" }, why: "A teacher overrides one question's marks (0.5 steps). Free. The question becomes source ai_reviewed and the totals are recalculated.",
      resp: { question_id: q.question_id, label: q.label, status: "graded", awarded: marks, max: q.max, source: "ai_reviewed", needs_review: false, review: { edited: true } } });
    if (s.result) { s.result.awarded += marks - q.awarded; }
    q.awarded = marks; q.needs_review = false; q.feedback = "Checked by the teacher.";
    if (s.result) s.result.needs_review = s.result.questions.some((x) => x.needs_review);
    update();
  }

  /* ---------------- step 6 */
  function tickStudents(tick: number) {
    S.students.forEach((s, i) => {
      if (s.status === "graded" || s.status === "failed" || s.hold) return;
      if (tick < i * 2 + 1) return;
      if (s.status === "queued") { s.status = "reading"; return; }
      if (s.blurred && s.done >= 3) { s.status = "failed"; S.committed = Math.max(0, S.committed - s.pages); return; }
      const r = rng(s.ext.length * 977 + tick * 31 + i * 7)();
      s.done = Math.min(s.total, s.done + 1 + Math.floor(r * 3));
      s.status = s.done >= s.total ? "graded" : s.done > 3 ? "grading" : "reading";
      if (s.status === "graded") { S.avail -= s.pages; S.committed = Math.max(0, S.committed - s.pages); }
    });
  }
  const finished = () => S.students.every((s) => s.status === "graded" || s.status === "failed");
  function makeResults() {
    S.students.forEach((s, si) => {
      if (s.status !== "graded" || s.result) return;
      const r = rng(1234 + si * 977 + s.ext.charCodeAt(5));
      let awarded = 0; const lowAt = 8 + Math.floor(r() * 5);
      const questions: QResult[] = S.qs.map((q, i) => {
        const aw = q.type === "long_answer" ? Math.round(q.max * (0.45 + r() * 0.5) * 2) / 2 : r() < 0.82 ? q.max : 0;
        awarded += aw; const low = i === lowAt;
        return { question_id: q.id, label: q.label, awarded: aw, max: q.max, confidence: low ? 0.54 : +(0.82 + r() * 0.17).toFixed(2), needs_review: low, feedback: aw === q.max ? "Correct." : aw === 0 ? "Not correct." : "Partly correct; one key point is missing." };
      });
      s.result = { awarded, max: S.total, questions, needs_review: questions.some((q) => q.needs_review) };
    });
  }
  async function startProgress() {
    advance(5);
    const mine = S; if (S.progressRunning || S.allDone) return; S.progressRunning = true;
    const counts = () => { const c = { queued: 0, processing: 0, graded: 0, partially_graded: 0, failed: 0 }; S.students.forEach((s) => { if (s.status === "queued") c.queued++; else if (s.status === "graded") c.graded++; else if (s.status === "failed") c.failed++; else c.processing++; }); return c; };
    const watched = S.students[0];
    const subResp = (s: Student) => ({ id: s.subId, status: s.status, state: "live", pages: s.pages, progress: s.status === "queued" ? null : { step: s.status, questions_done: s.done, questions_total: s.total, estimated_ready_at: iso(60) }, queue: s.status === "queued" ? { position: s.queue, estimated_ready_at: iso(180) } : null, needs_review: false, credits_charged: s.status === "graded" ? s.pages : null, error: s.status === "failed" ? { code: "copy_unreadable", message: "The answer sheet could not be read reliably. Rescan it and submit again." } : null });
    const statsResp = () => ({ id: S.exam!.id, status: "open", stats: { candidates: S.students.length, submissions: S.students.length, finalized: 0, ...counts() } });
    const feedResp = () => ({ data: S.students.map((s) => ({ id: s.subId, status: s.status, updated_at: iso() })), next_cursor: null, has_more: false });
    const c1 = await fire({ method: "GET", path: `/submissions/${watched.subId}`, why: "One copy. Look at status and progress.questions_done / questions_total. Poll every 15 to 30 seconds (faster here).", delay: 150, resp: subResp(watched) });
    const c2 = await fire({ method: "GET", path: `/exams/${S.exam!.id}?include=stats`, why: "Counts for the whole class, for a progress bar. finished = graded + partially_graded + failed.", delay: 100, resp: statsResp() });
    const c3 = await fire({ method: "GET", path: `/submissions?updated_since=${iso(-600)}&limit=100`, why: "Best for many copies: everything that changed since your last check, in one call. Follow next_cursor while has_more is true.", delay: 100, resp: feedResp() });
    if (!alive(mine)) return;
    let tick = 0;
    await new Promise<void>((done) => {
      timers.current.poll = setInterval(() => {
        if (!alive(mine)) { clearInterval(timers.current.poll); done(); return; }
        tick++; tickStudents(tick);
        touch(c1, subResp(watched)); touch(c2, statsResp()); touch(c3, feedResp());
        if (finished()) { clearInterval(timers.current.poll); done(); }
      }, 900);
    });
    if (!alive(mine)) return;
    S.progressRunning = false; S.allDone = true; makeResults(); say("All copies finished"); update();
  }
  async function rescan(ext: string) {
    const mine = S; const s = S.students.find((x) => x.ext === ext); if (!s) return;
    s.blurred = false; s.hold = true; s.status = "queued"; s.done = 0; s.queue = 1; S.committed += s.pages; S.allDone = false; update();
    const up = uid();
    await fire({ method: "POST", path: "/uploads", body: { files: [{ filename: `${s.ext}-rescan.pdf`, content_type: "application/pdf", size_bytes: s.pages * 90000 }] }, why: "Upload the better scan first (the same three calls, shortened here).", delay: 300, resp: { uploads: [{ id: up, filename: `${s.ext}-rescan.pdf`, upload_url: "https://uploads.evalezy.com/v1/put/…", method: "PUT" }] } });
    await fire({ method: "POST", path: `/exams/${S.exam!.id}/submissions`, body: { ...subItem(s), upload_id: up, replace: true }, headers: [`Idempotency-Key: science-x-${s.ext}-rescan`], status: 202, delay: 300, why: "The same call as before, with replace: true. The failed copy is replaced.", resp: { id: s.subId, state: "live", status: "queued", pages: s.pages, quote: { unit: "page", pages: s.pages, credits: s.pages }, warnings: [] } });
    if (!alive(mine)) return;
    s.hold = false;
    if (!S.progressRunning) {
      let t = 100; if (timers.current.poll) clearInterval(timers.current.poll);
      timers.current.poll = setInterval(() => {
        if (!alive(mine)) { clearInterval(timers.current.poll); return; }
        t++; tickStudents(t); update();
        if (finished()) { clearInterval(timers.current.poll); S.allDone = true; makeResults(); say("Rescanned copy graded"); update(); }
      }, 700);
    }
  }

  /* ---------------- step 7 */
  async function listChecked() {
    const done = S.students.filter((s) => s.result);
    await fire({ method: "GET", path: `/exams/${S.exam!.id}/checked-copies?limit=50`, why: "Lists the graded copies with marks and where to download each checked PDF. 20 per page by default, up to 50.",
      resp: { data: done.map((s) => ({ submission_id: s.subId, candidate: { external_id: s.ext }, status: "graded", awarded: s.result!.awarded, max: s.result!.max, finalized: S.published, needs_review: s.result!.needs_review, checked_copy: { available: true, download_path: `/v1/submissions/${s.subId}/checked-copy` } })), next_cursor: null, has_more: false } });
  }
  async function showResult(s: Student) {
    setModal(s);
    await fire({ method: "GET", path: `/submissions/${s.subId}/result`, why: "Marks, feedback and AI confidence for every question of one child.", resp: { submission_id: s.subId, candidate: { external_id: s.ext, name: s.name }, status: "graded", needs_review: s.result!.needs_review, finalized: S.published, totals: { awarded: s.result!.awarded, max: s.result!.max, percentage: +((100 * s.result!.awarded) / s.result!.max).toFixed(1), questions_graded: S.qs.length, questions_failed: 0 }, questions: [...s.result!.questions.slice(0, 3), { note: `… ${S.qs.length - 3} more questions` }] } });
  }
  async function dlCopy(s: Student) {
    await fire({ method: "GET", path: `/submissions/${s.subId}/checked-copy`, curl: `curl "${API_BASE}/submissions/${s.subId}/checked-copy" \\\n  -H "X-API-Key: __KEY__" \\\n  -o ${s.ext}-checked.pdf`, why: "Streams the checked PDF: the child's own pages with ticks, marks and comments. Keep it in your own storage. Never put your key in a browser.", raw: `HTTP/1.1 200 OK\nContent-Type: application/pdf\nContent-Disposition: attachment; filename="${s.ext}-checked.pdf"\n\n%PDF-1.4 … (binary)` });
    saveBlob(samplePdf(["Sample checked copy (demo)", `${s.name} (${s.ext})`, `Marks: ${s.result!.awarded} / ${s.result!.max}`, "Real checked copies show the child's own pages with marks and comments."]), `${s.ext}-checked-sample.pdf`);
    say("Sample PDF saved");
  }
  async function publish() {
    await fire({ method: "POST", path: `/exams/${S.exam!.id}/finalize`, body: { allow_partial: false }, why: "Publishes the marks. Needs a key with the evaluation:finalize scope. Failed copies need allow_partial or a re-send first.", resp: { exam_id: S.exam!.id, finalized: S.students.filter((s) => s.result).length, skipped: S.students.filter((s) => !s.result).map((s) => ({ candidate: s.ext, reason: "failed" })) } });
    S.published = true; say("Results published"); update();
  }

  /* ---------------- step 8 */
  async function makeKids() {
    const mine = S; const done = S.students.filter((s) => s.result); S.rep.kids = 1; S.rep.waiting = done.length; update();
    const classBody = (st: string) => ({ status: st, credits_required: 10, balance: +S.avail.toFixed(1), sufficient: S.avail >= 10, students_without_report: S.rep.waiting });
    await fire({ method: "POST", path: `/exams/${S.exam!.id}/ai-reports`, status: 202, why: "One call for the whole exam. Starts the report of every graded copy that has none, each copy once. Credits are checked first.",
      resp: { exam_id: S.exam!.id, student_reports: { graded_copies: done.length, reports_waiting: done.length, reports_ready: 0 }, class_report: { exam_id: S.exam!.id, ...classBody("not_generated") }, started: { queued: done.length, resent: 0, more_to_resend: false } } });
    const poll = await fire({ method: "GET", path: `/exams/${S.exam!.id}/ai-reports`, delay: 300, why: "Ask every 20 seconds until reports_waiting is 0 (faster here).", resp: { exam_id: S.exam!.id, student_reports: { graded_copies: done.length, reports_waiting: done.length, reports_ready: 0 }, class_report: classBody("not_generated") } });
    for (let k = done.length - 1; k >= 0; k--) {
      await sleep(900); if (!alive(mine)) return;
      S.rep.waiting = k; S.avail -= 2;
      touch(poll, { exam_id: S.exam!.id, student_reports: { graded_copies: done.length, reports_waiting: k, reports_ready: done.length - k }, class_report: classBody("not_generated") });
    }
    S.rep.kids = 2; S.rep.waiting = 0; say("All children's reports are ready"); update();
  }
  async function dlKid(s: Student) {
    await fire({ method: "GET", path: `/submissions/${s.subId}/ai-report`, delay: 300, why: "Free. Status of this child's report.", resp: { submission_id: s.subId, exam_id: S.exam!.id, status: "ready", download_path: `/submissions/${s.subId}/ai-report/pdf`, error: null, message: "The report is ready." } });
    await fire({ method: "GET", path: `/submissions/${s.subId}/ai-report/pdf`, why: "Free. The PDF. Before it is ready this answers 409 ai_report_not_ready.", curl: `curl "${API_BASE}/submissions/${s.subId}/ai-report/pdf" \\\n  -H "X-API-Key: __KEY__" \\\n  -o ${s.ext}-ai-report.pdf`, raw: `HTTP/1.1 200 OK\nContent-Type: application/pdf\n\n%PDF-1.4 … (binary)` });
    saveBlob(samplePdf(["Sample AI report (demo)", `${s.name} (${s.ext})`, `Marks: ${s.result!.awarded} / ${s.result!.max}`, "A real report explains strengths, weak topics and mistakes, with an action plan."]), `${s.ext}-ai-report-sample.pdf`);
    say("Sample AI report saved");
  }
  async function makeClass() {
    const mine = S; S.rep.cls = 1; update();
    const cls = (st: string, extra: Record<string, unknown> = {}) => ({ exam_id: S.exam!.id, status: st, generated_at: st === "ready" ? iso() : null, stale: false, credits_required: 10, balance: +S.avail.toFixed(1), sufficient: true, students_without_report: 0, error: null, ...extra });
    await fire({ method: "GET", path: `/exams/${S.exam!.id}/class-ai-report`, delay: 300, why: "Free. The price, your balance, and how many children still have no report.", resp: cls("not_generated") });
    await fire({ method: "POST", path: `/exams/${S.exam!.id}/class-ai-report`, status: 202, why: "Starts the class report. Uses credits once; later downloads are free. regenerate=true is a deliberate paid refresh.", resp: cls("generating") });
    const poll = await fire({ method: "GET", path: `/exams/${S.exam!.id}/class-ai-report`, delay: 300, why: "Ask every 20 seconds until status is ready (faster here).", resp: cls("generating") });
    await sleep(1800); if (!alive(mine)) return; touch(poll, cls("generating"));
    await sleep(1800); if (!alive(mine)) return;
    S.avail -= 10; S.rep.cls = 2; touch(poll, cls("ready", { download_path: `/exams/${S.exam!.id}/class-ai-report/pdf`, balance: +S.avail.toFixed(1) })); say("Class report ready");
  }
  async function dlClass() {
    await fire({ method: "GET", path: `/exams/${S.exam!.id}/class-ai-report/pdf`, why: "Free. The class report as a PDF.", curl: `curl "${API_BASE}/exams/${S.exam!.id}/class-ai-report/pdf" \\\n  -H "X-API-Key: __KEY__" \\\n  -o class-ai-report.pdf`, raw: "HTTP/1.1 200 OK\nContent-Type: application/pdf\n\n%PDF-1.4 … (binary)" });
    const done = S.students.filter((s) => s.result); const avg = done.reduce((a, s) => a + s.result!.awarded, 0) / Math.max(1, done.length);
    saveBlob(samplePdf(["Sample class AI report (demo)", S.title, `Children: ${done.length}, class average: ${avg.toFixed(1)} / ${S.total}`, "A real report shows weak topics, common mistakes and an action plan."]), "class-ai-report-sample.pdf");
    say("Sample class report saved");
  }

  /* ------------------------------------------------------------------ render: left (your app) */

  const sum = S.qs.reduce((a, q) => a + q.max, 0);
  useEffect(() => { if (S.cur === 2 && S.exam?.ready) void fetchQuestions(); }); // eslint-disable-line react-hooks/exhaustive-deps

  function PaperBox() {
    const p = S.paper;
    return (
      <div className={`rounded-2xl border-2 border-dashed p-6 text-center ${p ? "border-ok/40 bg-ok-50 text-ok" : "border-rule bg-paper text-slate-500"}`}>
        {p ? <><p className="flex items-center justify-center gap-2 font-semibold"><Check className="h-4 w-4" /> {p.name}</p><p className="text-sm">{p.sizeKb} KB · {p.ready ? "ready · " : ""}{p.pages} pages</p></>
          : <><FileText className="mx-auto h-6 w-6 text-slate-400" /><p className="mt-2 font-semibold text-ink">Question paper (PDF)</p><p className="text-sm">Choose a file or use the sample paper</p></>}
      </div>
    );
  }

  function Left() {
    switch (S.cur) {
      case 0: return (
        <div>
          <h3 className="h-card text-xl text-ink">Upload the question paper</h3>
          <p className="mt-1 text-sm text-slate-500">The teacher picks the paper PDF. An answer key PDF is optional.</p>
          <div className="mt-4">{PaperBox()}</div>
          <div className="mt-4 flex flex-wrap gap-2">
            <label className={`${BTN} btn-outline cursor-pointer`}>Choose PDF…<input type="file" accept="application/pdf" className="hidden" onChange={(e) => { const f = e.target.files?.[0]; if (!f) return; S.paper = { name: f.name, sizeKb: Math.max(1, Math.round(f.size / 1024)), size: f.size, pages: 6 }; update(); }} /></label>
            <button type="button" className={`${BTN} btn-outline`} onClick={() => { S.paper = { name: "Science-ClassX-HalfYearly-Paper.pdf", sizeKb: 183, size: 183422, pages: 6 }; update(); }}>Use sample paper</button>
          </div>
          <label className="mt-4 flex items-center gap-2 text-sm text-ink-3"><input type="checkbox" checked={!!S.keyPdf} onChange={(e) => { S.keyPdf = e.target.checked ? { name: "answer-key.pdf", sizeKb: 96 } : null; update(); }} /> This paper has a separate answer key PDF</label>
          <div className="mt-5 flex flex-wrap items-center gap-3">
            <button type="button" className={`${BTN} btn-pen`} disabled={!S.paper || S.uploading || !!S.paper?.ready} onClick={doUpload1}>{S.uploading ? <><Loader2 className="h-4 w-4 animate-spin" /> Uploading…</> : <><Upload className="h-4 w-4" /> Upload and check the file</>}</button>
            <button type="button" className={`${BTN} btn-outline`} onClick={checkMe}>Check my key (GET /me)</button>
            <button type="button" className={`${BTN} btn-outline`} onClick={checkCredits}>Check my credits</button>
          </div>
          {S.paper?.ready && <Done text="The file is ready." next="Next: create the exam" onNext={() => advance(1)} />}
        </div>);
      case 1: return (
        <div>
          <h3 className="h-card text-xl text-ink">Create the exam</h3>
          <p className="mt-1 text-sm text-slate-500">Name it and set the marks. Evalezy reads the questions from your paper.</p>
          <div className="mt-4 space-y-3">
            <Field label="Exam name"><input className={inputCls} value={S.title} disabled={!!S.exam} onChange={(e) => { S.title = e.target.value; update(); }} /></Field>
            <div className="grid grid-cols-2 gap-3">
              <Field label="Subject"><input className={inputCls} value={S.subject} disabled={!!S.exam} onChange={(e) => { S.subject = e.target.value; update(); }} /></Field>
              <Field label="Board"><select className={inputCls} value={S.board} disabled={!!S.exam} onChange={(e) => { S.board = e.target.value; update(); }}><option>CBSE</option><option>ICSE</option><option>State board</option></select></Field>
              <Field label="Class"><input className={inputCls} value={S.cls} disabled={!!S.exam} onChange={(e) => { S.cls = e.target.value; update(); }} /></Field>
              <Field label="Total marks"><input type="number" className={inputCls} value={S.total} disabled={!!S.exam} onChange={(e) => { S.total = Number(e.target.value) || 0; update(); }} /></Field>
            </div>
          </div>
          <p className="mt-3 rounded-xl bg-biro-50 px-3 py-2 text-sm text-biro">Paper: <b>{S.paper?.name}</b> ({S.paper?.pages} pages){S.keyPdf ? <> · answer key: <b>{S.keyPdf.name}</b></> : null}. Reading is charged per page, after the questions come back.</p>
          <div className="mt-4"><button type="button" className={`${BTN} btn-pen`} disabled={!!S.exam} onClick={doCreate}>{S.creating ? <><Loader2 className="h-4 w-4 animate-spin" /> Reading…</> : "Create the exam from the paper"}</button></div>
          {S.exam && !S.exam.ready && <div className="mt-4 rounded-xl bg-biro-50 p-3 text-sm text-biro"><p className="flex items-center gap-2"><Loader2 className="h-4 w-4 animate-spin" /> AI is reading the paper… <b>{S.exam.pct}%</b></p><div className="mt-2"><Bar pct={S.exam.pct} /></div></div>}
          {S.exam?.ready && <><div className="mt-4 rounded-xl bg-ok-50 p-3 text-sm text-ok"><b>✓ {S.qs.length} questions read</b> · cost {S.readQuote} credits<br />Check: question 11 has a figure that could not be imported (<code>figure_not_imported</code>).</div><Done text="" next="Next: review the questions" onNext={() => advance(2)} /></>}
        </div>);
      case 2: return (
        <div>
          <h3 className="h-card text-xl text-ink">Review the questions</h3>
          <p className="mt-1 text-sm text-slate-500">Check what AI read. Change marks if the paper needs it. Then confirm.</p>
          <div className="mt-4 max-h-80 overflow-auto rounded-xl border border-line">
            {S.qs.map((q, i) => (
              <div key={q.id} className="grid grid-cols-[2rem_1fr_5rem] items-start gap-2 border-b border-line px-3 py-2.5 last:border-0">
                <span className="font-bold text-pen">{q.label}</span>
                <div><p className="text-sm text-ink">{q.text}</p><p className="mt-0.5 flex flex-wrap items-center gap-1.5 text-xs text-slate-500"><Chip tone="blue">{q.type.replace("_", " ")}</Chip> section {q.section}{q.type !== "long_answer" ? ` · answer ${q.answer}` : ""}{q.warn ? <Chip tone="warn">figure not imported</Chip> : null}</p></div>
                <input type="number" step="0.5" defaultValue={q.max} disabled={S.opened} className={`${inputCls} text-right`} onBlur={(e) => { if (Number(e.target.value) !== q.max) void editMarks(i, e.target.value); }} />
              </div>))}
          </div>
          <p className="mt-2 text-sm text-slate-500">Questions add up to <b>{sum}</b> · exam total <b>{S.total}</b> {sum === S.total ? <Chip tone="ok">matches</Chip> : <Chip tone="err">does not match</Chip>}</p>
          <Field label="Instructions for AI (optional)"><textarea id="sbx-ins" rows={2} className={inputCls} defaultValue={S.instructions} disabled={S.opened} placeholder="For example: give half marks for a correct method with a wrong final number." /></Field>
          <div className="mt-4 flex flex-wrap items-center gap-3">
            <button type="button" className={`${BTN} btn-pen`} disabled={S.opened} onClick={() => doConfirm((document.getElementById("sbx-ins") as HTMLTextAreaElement | null)?.value.trim() ?? "")}>Confirm and open the exam</button>
            {S.confirmMsg && <Chip tone="err">{S.confirmMsg}</Chip>}
          </div>
          {S.opened && <Done text="The exam is open. Copies can be sent now." next="Next: upload the copies" onNext={() => advance(3)} />}
        </div>);
      case 3: return (
        <div>
          <h3 className="h-card text-xl text-ink">Upload the answer sheets</h3>
          <p className="mt-1 text-sm text-slate-500">One PDF per child. Name each child with your own student id.</p>
          <div className={`mt-4 rounded-2xl border-2 border-dashed p-6 text-center ${S.students.length ? "border-ok/40 bg-ok-50 text-ok" : "border-rule bg-paper text-slate-500"}`}>{S.students.length ? <b>{S.students.length} copies selected</b> : <><FileText className="mx-auto h-6 w-6 text-slate-400" /><p className="mt-2 font-semibold text-ink">Children&apos;s answer sheets (PDF)</p><p className="text-sm">Choose files or add the sample class</p></>}</div>
          <div className="mt-4 flex flex-wrap gap-2">
            <label className={`${BTN} btn-outline cursor-pointer`}>Choose PDFs…<input type="file" accept="application/pdf" multiple className="hidden" onChange={(e) => { const fs = Array.from(e.target.files ?? []); if (!fs.length) return; S.students = fs.map((f, i) => ({ ext: `STU-${String(i + 1).padStart(3, "0")}`, name: f.name.replace(/\.pdf$/i, "").replace(/[-_]/g, " "), roll: "", pages: 8 + (i % 5), file: f.name, size: f.size, done: 0, total: 0 })); S.quoteTotal = 0; update(); }} /></label>
            <button type="button" className={`${BTN} btn-outline`} onClick={addClass}>Add sample class (3 children)</button>
          </div>
          <label className="mt-3 flex items-center gap-2 text-sm text-ink-3"><input type="checkbox" checked={S.blur} onChange={(e) => toggleBlur(e.target.checked)} /> Also add one blurred copy, to see how a failed copy looks (optional)</label>
          {S.students.length > 0 && <table className="mt-4 w-full text-left text-sm"><thead><tr className="text-xs uppercase tracking-wider text-slate-500"><th className="py-1.5">Id</th><th>Name</th><th>Pages</th><th /></tr></thead><tbody>{S.students.map((s) => <tr key={s.ext} className="border-t border-line"><td className="py-2 font-mono text-xs">{s.ext}</td><td>{s.name}</td><td>{s.pages}</td><td>{s.uploadId ? <Chip tone="ok">ready</Chip> : <Chip>not sent</Chip>}</td></tr>)}</tbody></table>}
          <div className="mt-4"><button type="button" className={`${BTN} btn-pen`} disabled={!S.students.length || !!S.students[0]?.uploadId || S.uploading} onClick={doUpload4}>{S.uploading ? <><Loader2 className="h-4 w-4 animate-spin" /> Uploading…</> : "Upload copies and get the price"}</button></div>
          {S.quoteTotal > 0 && <Done text={`Price for the class: ${S.quoteTotal} credits (1 credit per page). You have ${fmt(S.avail)}. Enough.`} next="Next: send for checking" onNext={() => advance(4)} />}
        </div>);
      case 4: return (
        <div>
          <h3 className="h-card text-xl text-ink">Send the copies for checking</h3>
          <p className="mt-1 text-sm text-slate-500">{S.students.length} copies · {S.quoteTotal} credits</p>
          <div className="mt-4 grid grid-cols-2 gap-3">
            {([["bulk", "Whole class at once", "one bulk call, up to 100 copies"], ["single", "One by one", "one call per copy"]] as const).map(([m, t, d]) => (
              <label key={m} className={`cursor-pointer rounded-xl border p-3 text-sm ${S.mode === m ? "border-biro bg-biro-50" : "border-line bg-white"} ${S.students[0]?.subId ? "pointer-events-none opacity-60" : ""}`}><input type="radio" name="sbx-mode" className="mr-2" checked={S.mode === m} onChange={() => { S.mode = m; update(); }} /><b className="text-ink">{t}</b><br /><span className="text-xs text-slate-500">{d}</span></label>))}
          </div>
          <table className="mt-4 w-full text-left text-sm"><thead><tr className="text-xs uppercase tracking-wider text-slate-500"><th className="py-1.5">Child</th><th>Pages</th><th>Price</th><th>Status</th></tr></thead><tbody>{S.students.map((s) => <tr key={s.ext} className="border-t border-line"><td className="py-2">{s.name}<span className="block text-xs text-slate-400">{s.ext}</span></td><td>{s.pages}</td><td>{s.pages} cr</td><td>{s.subId ? <Chip tone="ok">accepted · queued</Chip> : <Chip>waiting</Chip>}</td></tr>)}</tbody></table>
          <div className="mt-4"><button type="button" className={`${BTN} btn-pen`} disabled={!!S.students[0]?.subId || S.sending} onClick={doSend}>{S.sending ? <><Loader2 className="h-4 w-4 animate-spin" /> Sending…</> : "Send for checking"}</button></div>
          {S.students[0]?.subId && !S.sending && <Done text="Every copy was accepted. Checking runs in the background." next="Next: follow the checking" onNext={startProgress} />}
        </div>);
      case 5: return (
        <div>
          <h3 className="h-card text-xl text-ink">Checking in progress</h3>
          <p className="mt-1 text-sm text-slate-500">Your app asks for progress every few seconds. {S.allDone ? "All copies finished." : <span className="inline-flex items-center gap-1"><Loader2 className="h-3.5 w-3.5 animate-spin" /> running…</span>}</p>
          <div className="mt-4 space-y-3">
            {S.students.map((s) => {
              const pct = s.status === "failed" ? 100 : s.total ? Math.round((100 * s.done) / s.total) : 0;
              const chip = ({ queued: <Chip>queued #{s.queue}</Chip>, reading: <Chip tone="blue">reading handwriting</Chip>, grading: <Chip tone="blue">grading</Chip>, graded: <Chip tone="ok">graded</Chip>, failed: <Chip tone="err">failed</Chip> } as Record<string, React.ReactNode>)[s.status ?? "queued"];
              return (
                <div key={s.ext} className="rounded-xl border border-line p-3">
                  <div className="flex items-center justify-between gap-2"><p className="text-sm font-semibold text-ink">{s.name}</p>{chip}</div>
                  <div className="mt-2"><Bar pct={pct} tone={s.status === "graded" ? "ok" : s.status === "failed" ? "err" : "blue"} /></div>
                  <p className="mt-1 text-xs text-slate-500">{s.status === "failed" ? "stopped" : `${s.done} of ${s.total} questions checked`}</p>
                  {s.status === "failed" && <div className="mt-2 rounded-lg bg-pen-50 p-3 text-sm text-pen-700"><p className="flex items-start gap-2"><AlertTriangle className="mt-0.5 h-4 w-4 shrink-0" /> <span><code>copy_unreadable</code>: the handwriting could not be read reliably. Free of charge. Scan again and send with <code>replace: true</code> (do not re-evaluate).</span></p><button type="button" className={`${BTN} btn-ink mt-2`} onClick={() => rescan(s.ext)}>Upload a better scan and resend</button></div>}
                </div>);
            })}
          </div>
          {S.allDone && <Done text="" next="Next: see the results" onNext={() => advance(6)} />}
        </div>);
      case 6: {
        const done = S.students.filter((s) => s.result);
        return (
          <div>
            <h3 className="h-card text-xl text-ink">Results and checked copies</h3>
            <p className="mt-1 text-sm text-slate-500">{done.length} graded copies.</p>
            <div className="mt-4 divide-y divide-line rounded-xl border border-line">
              {done.map((s) => <div key={s.ext} className="flex flex-wrap items-center justify-between gap-2 px-3 py-2.5"><div><p className="text-sm font-semibold text-ink">{s.name}</p><p className="text-xs text-slate-500"><b className="text-ink">{s.result!.awarded}</b> / {s.result!.max} {s.result!.needs_review ? <Chip tone="warn">needs review</Chip> : <Chip tone="ok">ok</Chip>}</p></div><div className="flex gap-2"><button type="button" className={`${BTN} btn-outline`} onClick={() => showResult(s)}>Marks per question</button><button type="button" className={`${BTN} btn-ink`} onClick={() => dlCopy(s)}><Download className="h-3.5 w-3.5" /> Checked copy</button>{s.result!.needs_review && <button type="button" className={`${BTN} btn-outline`} onClick={() => approve(s)}>Approve marks</button>}</div></div>)}
            </div>
            <div className="mt-4 flex flex-wrap gap-2"><button type="button" className={`${BTN} btn-outline`} onClick={listChecked}>List all checked copies</button><button type="button" className={`${BTN} btn-pen`} disabled={S.published} onClick={publish}>{S.published ? "Published ✓" : "Publish the results"}</button></div>
            {S.published && <Done text="Results are final." next="Next: AI reports" onNext={() => advance(7)} />}
          </div>);
      }
      default: {
        const done = S.students.filter((s) => s.result); const R = S.rep; const waiting = R.waiting ?? done.length;
        return (
          <div>
            <h3 className="h-card text-xl text-ink">AI reports</h3>
            <p className="mt-1 text-sm text-slate-500">Strengths, weak topics and mistakes: one report for each child and one for the whole class.</p>
            <p className="mt-3 rounded-xl bg-biro-50 px-3 py-2 text-sm text-biro">Making a report uses credits (about 2 per child and 10 for the class report here). Looking at the status and downloading are free.</p>
            <p className="mt-5 flex items-center gap-2 font-semibold text-ink">1 · Every child&apos;s report {R.kids === 2 ? <Chip tone="ok">all ready</Chip> : R.kids === 1 ? <Chip tone="blue">{waiting} waiting</Chip> : <Chip>not started</Chip>}</p>
            <div className="mt-2"><Bar pct={R.kids === 0 ? 0 : Math.round((100 * (done.length - waiting)) / Math.max(1, done.length))} tone={R.kids === 2 ? "ok" : "blue"} /></div>
            <div className="mt-3"><button type="button" className={`${BTN} btn-pen`} disabled={R.kids !== 0} onClick={makeKids}>Make AI reports for all children</button></div>
            {R.kids === 2 && <div className="mt-3 divide-y divide-line rounded-xl border border-line">{done.map((s) => <div key={s.ext} className="flex items-center justify-between px-3 py-2 text-sm"><span>{s.name}</span><button type="button" className={`${BTN} btn-outline`} onClick={() => dlKid(s)}><Download className="h-3.5 w-3.5" /> AI report</button></div>)}</div>}
            <p className="mt-6 flex items-center gap-2 font-semibold text-ink">2 · Class report {R.cls === 2 ? <Chip tone="ok">ready</Chip> : R.cls === 1 ? <Chip tone="blue">being made…</Chip> : <Chip>not started</Chip>}</p>
            <div className="mt-3 flex flex-wrap gap-2"><button type="button" className={`${BTN} btn-pen`} disabled={R.kids !== 2 || R.cls !== 0} onClick={makeClass}>Make the class AI report</button>{R.cls === 2 && <button type="button" className={`${BTN} btn-ink`} onClick={dlClass}><Download className="h-3.5 w-3.5" /> Class report</button>}</div>
            {R.kids !== 2 && <p className="mt-2 text-xs text-slate-500">Make the children&apos;s reports first, so the class report can use them.</p>}
            <div className="mt-8 rounded-xl bg-paper-2 p-4 text-sm text-ink-3"><p className="font-semibold text-ink">That is the whole flow.</p><p className="mt-1">Use the same calls from your own server with your real key. The reference has every field and every error code.</p><div className="mt-3 flex flex-wrap gap-2"><a className={`${BTN} btn-pen`} href="https://docs.evalezy.com/quickstart" data-track="open_docs">Open the docs</a><button type="button" className={`${BTN} btn-outline`} onClick={reset}><RotateCcw className="h-3.5 w-3.5" /> Start again</button></div></div>
          </div>);
      }
    }
  }

  /* ------------------------------------------------------------------ render: right (the API panel) */

  const st = STEPS[S.cur];
  const calls = S.tab === "step" ? S.log.filter((c) => c.step === S.cur) : S.log.slice().reverse();
  const withKey = (t: string) => t.replace(/__KEY__/g, keyShown);
  const copyCall = (c: Call) => { void navigator.clipboard?.writeText(withKey(c.curl)).then(() => { setCopied(c.id); setTimeout(() => setCopied(""), 1500); }); };

  return (
    <div className="mx-auto max-w-[88rem]">
      {/* key bar */}
      <div className="card mb-5 flex flex-col gap-4 p-5 md:flex-row md:items-center">
        <div className="flex items-start gap-3 md:w-[26rem]">
          <KeyRound className="mt-0.5 h-5 w-5 shrink-0 text-pen" />
          <div><p className="font-semibold text-ink">Put your API key here (optional)</p><p className="text-sm text-slate-500">Every command on the right is then written with your key, ready to copy. The key stays in this page. Nothing is sent anywhere.</p></div>
        </div>
        <div className="relative flex-1">
          <input type={showKey ? "text" : "password"} autoComplete="off" spellCheck={false} placeholder="vak_eval_…" value={apiKey} onChange={(e) => setApiKey(e.target.value)} className={`${inputCls} pr-11 font-mono`} aria-label="Your API key" />
          <button type="button" onClick={() => setShowKey((v) => !v)} className="absolute right-2 top-1/2 -translate-y-1/2 rounded-md p-1.5 text-slate-400 hover:text-ink" aria-label={showKey ? "Hide key" : "Show key"}>{showKey ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}</button>
        </div>
        <div className="flex items-center gap-2 text-sm text-slate-500"><Chip tone="warn">Simulated</Chip><span>no real calls, no credits used</span></div>
      </div>

      <div className="grid gap-5 lg:grid-cols-2">
        {/* left: your app */}
        <div>
          <p className="eyebrow mb-2">Your app</p>
          <div className="card overflow-hidden shadow-paper">
            <div className="flex items-center gap-3 border-b border-line bg-paper px-5 py-3.5">
              <div className="grid h-9 w-9 place-items-center rounded-xl bg-ink font-bold text-white">Y</div>
              <div><p className="text-sm font-bold text-ink">Your school&apos;s exam portal</p><p className="text-xs text-slate-500">Handwritten exams, checked with the Evalezy API</p></div>
              <div className="ml-auto text-right"><p className="text-xs text-slate-500">AI credits</p><p className="text-lg font-bold leading-none text-ink">{fmt(S.avail)}</p>{S.committed > 0 && <p className="text-[11px] text-slate-400">{fmt(S.committed)} reserved</p>}</div>
            </div>
            <div className="flex gap-1 overflow-x-auto border-b border-line px-3 py-3">
              {STEPS.map((x, i) => {
                const done = i < S.maxStep && i !== S.cur;
                return <button key={x.name} type="button" onClick={() => goStep(i)} disabled={i > S.maxStep} className={`flex min-w-[4.6rem] flex-1 flex-col items-center gap-1 rounded-xl px-1.5 py-2 text-[11px] font-semibold transition ${i === S.cur ? "bg-pen-50 text-pen-700" : "text-slate-500"} ${i > S.maxStep ? "cursor-not-allowed opacity-40" : "hover:bg-paper-2"}`}><span className={`grid h-6 w-6 place-items-center rounded-full text-xs font-bold ${i === S.cur ? "bg-pen text-white" : done ? "bg-ok text-white" : "bg-paper-3 text-ink-4"}`}>{done ? "✓" : i + 1}</span>{x.name}</button>;
              })}
            </div>
            <div className="p-5 md:p-6">{Left()}</div>
          </div>
        </div>

        {/* right: the API panel */}
        <div>
          <p className="eyebrow mb-2">What the API does</p>
          <div className="overflow-hidden rounded-[1.25rem] border border-ink-3 bg-ink text-slate-200 shadow-paper lg:sticky lg:top-20">
            <div className="border-b border-white/10 px-5 py-4">
              <p className="font-display text-lg font-bold text-white">{st.title}</p>
              <p className="mt-1 text-sm leading-relaxed text-slate-400">{st.desc}</p>
              <div className="mt-3 flex gap-1 text-sm">
                {(["step", "all"] as const).map((t) => <button key={t} type="button" onClick={() => { S.tab = t; update(); }} className={`rounded-lg px-3 py-1.5 font-semibold ${S.tab === t ? "bg-white/10 text-white" : "text-slate-400 hover:text-white"}`}>{t === "step" ? "This step" : `All calls (${S.log.length})`}</button>)}
              </div>
            </div>
            <div ref={rightRef} className="max-h-[34rem] space-y-3 overflow-auto p-4 lg:max-h-[calc(100vh-14rem)]">
              {calls.length === 0 && <p className="px-2 py-10 text-center text-sm text-slate-500">Press a button on the left. The API calls it makes appear here, with the request and the response.</p>}
              {calls.map((c) => (
                <div key={c.id} className="overflow-hidden rounded-xl border border-white/10 bg-ink-2">
                  <div className="flex flex-wrap items-center gap-2 px-3.5 py-2.5">
                    <span className={`rounded px-1.5 py-0.5 font-mono text-[11px] font-bold ${METHOD_CLS[c.method]}`}>{c.method}</span>
                    <span className="break-all font-mono text-xs text-slate-100">{c.path}</span>
                    {c.pending ? <Loader2 className="ml-auto h-4 w-4 animate-spin text-slate-400" /> : <span className={`ml-auto rounded px-1.5 py-0.5 font-mono text-[11px] font-bold ${(c.status ?? 200) < 400 ? "bg-emerald-500/15 text-emerald-300" : "bg-red-500/15 text-red-300"}`}>{c.status}</span>}
                  </div>
                  {c.why && <p className="px-3.5 pb-2 text-[13px] leading-relaxed text-slate-400">{c.why}</p>}
                  <div className="border-t border-white/10">
                    <div className="flex items-center justify-between px-3.5 py-1.5 text-[10px] font-bold uppercase tracking-widest text-slate-500">Request <button type="button" onClick={() => copyCall(c)} className="flex items-center gap-1 rounded px-1.5 py-0.5 normal-case tracking-normal text-slate-400 hover:bg-white/10 hover:text-white">{copied === c.id ? <Check className="h-3 w-3" /> : <Copy className="h-3 w-3" />} {copied === c.id ? "Copied" : "Copy curl"}</button></div>
                    <pre className="code max-h-56 overflow-auto whitespace-pre-wrap break-words px-3.5 pb-3 font-mono text-[12px] leading-relaxed text-slate-300">{withKey(c.curl)}</pre>
                  </div>
                  <div className="border-t border-white/10">
                    <p className="px-3.5 py-1.5 text-[10px] font-bold uppercase tracking-widest text-slate-500">Response{c.count > 1 ? ` (latest of ${c.count})` : ""}</p>
                    {c.pending ? <p className="px-3.5 pb-3 font-mono text-xs text-slate-500">waiting for the answer…</p>
                      : c.raw ? <pre className="code max-h-64 overflow-auto whitespace-pre-wrap break-words px-3.5 pb-3 font-mono text-[12px] leading-relaxed text-slate-300">{c.raw}</pre>
                        : <pre className="code max-h-64 overflow-auto whitespace-pre-wrap break-words px-3.5 pb-3 font-mono text-[12px] leading-relaxed text-slate-300" dangerouslySetInnerHTML={{ __html: highlight(c.resp) }} />}
                  </div>
                </div>))}
              {S.tab === "step" && st.errors.length > 0 && (
                <details className="rounded-xl border border-white/10 bg-ink-2 px-4 py-3 text-sm">
                  <summary className="cursor-pointer font-semibold text-amber-300">If something goes wrong in this step</summary>
                  <div className="mt-3 space-y-2.5">{st.errors.map((e) => <div key={e[0]} className="rounded-lg bg-white/5 p-2.5"><code className="font-mono text-xs text-amber-200">{e[0]}</code><p className="mt-1 text-slate-300">{e[1]}</p><p className="text-slate-400">→ {e[2]}</p></div>)}</div>
                </details>)}
            </div>
          </div>
        </div>
      </div>

      <div className="mt-4 flex justify-center"><button type="button" onClick={reset} className="inline-flex items-center gap-1.5 text-sm font-semibold text-slate-500 hover:text-ink"><RotateCcw className="h-3.5 w-3.5" /> Restart the sandbox</button></div>

      {modal?.result && (
        <div className="fixed inset-0 z-50 grid place-items-center bg-ink/50 p-4" onClick={() => setModal(null)} role="dialog" aria-modal="true">
          <div className="max-h-[85vh] w-full max-w-2xl overflow-auto rounded-2xl bg-white p-6" onClick={(e) => e.stopPropagation()}>
            <h3 className="h-card text-xl text-ink">{modal.name} · {modal.result.awarded} / {modal.result.max}</h3>
            <table className="mt-4 w-full text-left text-sm"><thead><tr className="text-xs uppercase tracking-wider text-slate-500"><th className="py-1.5">Q</th><th>Marks</th><th>Feedback</th><th>AI sure?</th></tr></thead><tbody>{modal.result.questions.map((q) => <tr key={q.question_id} className="border-t border-line"><td className="py-2">{q.label}</td><td>{q.awarded} / {q.max}</td><td>{q.feedback}</td><td>{q.needs_review ? <span className="flex items-center gap-2"><Chip tone="warn">low · {q.confidence}</Chip><button type="button" className="rounded-md border border-line px-2 py-0.5 text-xs font-semibold text-ink hover:border-ink" onClick={() => override(modal, q)}>Set full marks</button></span> : <Chip tone="ok">{q.confidence}</Chip>}</td></tr>)}</tbody></table>
            <div className="mt-4"><button type="button" className={`${BTN} btn-ink`} onClick={() => setModal(null)}>Close</button></div>
          </div>
        </div>)}
      <div aria-live="polite" className={`pointer-events-none fixed bottom-6 left-6 z-50 rounded-xl bg-ink px-4 py-2.5 text-sm text-white shadow-lg transition ${toast ? "opacity-100" : "opacity-0"}`}>{toast}</div>
    </div>
  );
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return <label className="mt-3 block"><span className="mb-1 block text-xs font-semibold text-ink-4">{label}</span>{children}</label>;
}
function Done({ text, next, onNext }: { text: string; next: string; onNext: () => void }) {
  return (
    <div className="mt-4">
      {text && <p className="rounded-xl bg-ok-50 px-3 py-2 text-sm text-ok">{text}</p>}
      <button type="button" className={`${BTN} btn-ink mt-3`} onClick={onNext}>{next} →</button>
    </div>
  );
}

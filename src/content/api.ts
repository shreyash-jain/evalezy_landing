/**
 * The Evalezy Evaluation API as shown on /api/ and /api/sandbox/. Source of truth: the live docs at https://docs.evalezy.com
 * (v1, launched 2 Oct 2026; updated 10 Dec 2026 with exams from a question-paper PDF, bulk submit, the checked-copies
 * list and AI reports). Keep this file in step with the docs' API reference and changelog: every endpoint, status and
 * limit here is copied from them. Not available yet (docs roadmap): webhooks, phone photos, bulk name matching, CSV
 * results, Hindi. Not offered at all: sending an answer sheet by URL (copies go in only as uploaded PDFs). Never claim
 * those here.
 */
import { API_BASE, DOCS_URL } from "@/lib/site";

export interface Endpoint {
  method: "GET" | "POST" | "PUT" | "PATCH" | "DELETE";
  path: string;
  summary: string;
  group: "Exams" | "Questions" | "Rubrics" | "Choice groups" | "Candidates" | "Uploads" | "Submissions" | "Results" | "Review" | "AI reports" | "Credits" | "Account";
  /** Path on docs.evalezy.com (the API reference page of the call). */
  doc: string;
}

export const ENDPOINTS: Endpoint[] = [
  { method: "GET", path: "/exams", group: "Exams", summary: "Lists the exams this institute created through the API, ordered by last change.", doc: "/api-reference/exams/list-exams" },
  { method: "POST", path: "/exams", group: "Exams", summary: "Create an exam with its questions, marks, answer keys and rubrics or model answers. Send open: true to accept submissions straight away.", doc: "/api-reference/exams/create-an-exam" },
  { method: "POST", path: "/exams/{id}/open", group: "Exams", summary: "Open a draft exam to accept copies. Rubrics must add up to max marks; questions, marks and answer keys are then fixed.", doc: "/api-reference/exams/open" },
  { method: "POST", path: "/exams/search", group: "Exams", summary: "Looks up exams by your own external_ref values (1 to 500 per call).", doc: "/api-reference/exams/search" },
  { method: "POST", path: "/exams/from-paper", group: "Exams", summary: "Create a draft exam from a question-paper PDF (and an optional answer key). AI reads the questions, marks, options and marking points; you check them, then open the exam.", doc: "/api-reference/exams/create-from-paper" },
  { method: "GET", path: "/exams/{id}", group: "Exams", summary: "Returns one exam. Use include to add questions, candidates, choice_groups, stats or rubric.", doc: "/api-reference/exams/get-an-exam" },
  { method: "DELETE", path: "/exams/{id}", group: "Exams", summary: "Deletes a draft exam, or an open exam that has no submissions.", doc: "/api-reference/exams/delete-an-exam" },
  { method: "PATCH", path: "/exams/{id}", group: "Exams", summary: "Edits exam fields. Until the exam is finalized you can change title, external_ref, conducted_on, subject, board, class, level, instructions and feedback_language.", doc: "/api-reference/exams/update-an-exam" },
  { method: "GET", path: "/exams/{id}/questions", group: "Questions", summary: "Returns {\"questions\": [...]} in paper order.", doc: "/api-reference/questions/list-questions" },
  { method: "POST", path: "/exams/{id}/questions", group: "Questions", summary: "Adds questions to a draft exam.", doc: "/api-reference/questions/add-questions" },
  { method: "DELETE", path: "/exams/{id}/questions/{qid}", group: "Questions", summary: "Removes a question from a draft exam.", doc: "/api-reference/questions/delete-a-question" },
  { method: "PATCH", path: "/exams/{id}/questions/{qid}", group: "Questions", summary: "Edits one question. In a draft exam any field can change except type and section.", doc: "/api-reference/questions/update-a-question" },
  { method: "PUT", path: "/exams/{id}/questions/{qid}/rubric", group: "Rubrics", summary: "Set one long-answer question's rubric and model answer. Without one, a rubric is generated on the first copy and reused.", doc: "/api-reference/rubrics/set-a-questions-rubric" },
  { method: "GET", path: "/exams/{id}/rubrics", group: "Rubrics", summary: "Returns the rubrics and model answers of an exam's long-answer questions, with the current rubric version.", doc: "/api-reference/rubrics/list-rubrics" },
  { method: "PATCH", path: "/exams/{id}/rubrics", group: "Rubrics", summary: "Sets or clears the rubric and/or model answer of several long-answer questions in one version bump.", doc: "/api-reference/rubrics/update-several" },
  { method: "PUT", path: "/exams/{id}/choice-groups", group: "Choice groups", summary: "**Beta, enabled on request.** Choice groups are currently switched off, so this endpoint returns 422 feature_not_available; send papers without internal choice for now, or contact hello@evalezy.com if you need them.", doc: "/api-reference/choice-groups/replace-choice-groups-beta" },
  { method: "GET", path: "/exams/{id}/candidates", group: "Candidates", summary: "Lists the candidates registered on an exam, each with their latest submission id and status.", doc: "/api-reference/candidates/list-an-exams-candidates" },
  { method: "POST", path: "/exams/{id}/candidates", group: "Candidates", summary: "Registers candidates on an exam.", doc: "/api-reference/candidates/register-candidates-on-an-exam" },
  { method: "POST", path: "/candidates", group: "Candidates", summary: "Create or update up to 2,000 candidates by your own external_id. Or skip it and send the candidate with the submission.", doc: "/api-reference/candidates/create-or-update-candidates" },
  { method: "POST", path: "/candidates/search", group: "Candidates", summary: "Looks up candidates by your external_id values (1 to 500 per call).", doc: "/api-reference/candidates/search" },
  { method: "GET", path: "/candidates/{cid}", group: "Candidates", summary: "Returns one candidate by Evalezy id.", doc: "/api-reference/candidates/get-a-candidate" },
  { method: "DELETE", path: "/exams/{id}/candidates/{cid}", group: "Candidates", summary: "Removes a candidate from an exam.", doc: "/api-reference/candidates/unregister-a-candidate" },
  { method: "POST", path: "/uploads", group: "Uploads", summary: "Get presigned URLs for 1 to 100 PDFs (50 MB each), PUT each file, then read it back to check its page count.", doc: "/api-reference/uploads/create-uploads" },
  { method: "GET", path: "/uploads/{id}", group: "Uploads", summary: "Returns an upload. The first read after your PUT checks the file (size, type, page count): the status becomes ready with pages, or rejected with a reject_reason.", doc: "/api-reference/uploads/get-an-upload" },
  { method: "POST", path: "/submissions/{id}/re-evaluate", group: "Submissions", summary: "Grades the whole copy again, for example after you change the rubric.", doc: "/api-reference/submissions/re-evaluate-a-submission" },
  { method: "POST", path: "/submissions/{id}/cancel", group: "Submissions", summary: "Cancels a queued or running evaluation.", doc: "/api-reference/submissions/cancel-an-evaluation" },
  { method: "GET", path: "/exams/{id}/submissions", group: "Submissions", summary: "Lists an exam's submissions ordered by (updated_at, id).", doc: "/api-reference/submissions/list-an-exams-submissions" },
  { method: "POST", path: "/exams/{id}/submissions", group: "Submissions", summary: "Submit one candidate's copy (upload_id) or typed answers. Returns 202 with a fixed-price quote.", doc: "/api-reference/submissions/create-a-submission" },
  { method: "POST", path: "/exams/{id}/submissions/bulk", group: "Submissions", summary: "Submit up to 100 copies in one call. Every copy is handled on its own and answered with its own result, so one bad copy does not stop the class.", doc: "/api-reference/submissions/create-bulk" },
  { method: "GET", path: "/submissions", group: "Submissions", summary: "The feed of every submission that changed, across exams. Poll it to pick up results (no webhooks yet).", doc: "/api-reference/submissions/submission-feed" },
  { method: "GET", path: "/submissions/{id}", group: "Submissions", summary: "Returns a submission's status, with queue position and estimated ready time while it is queued.", doc: "/api-reference/submissions/get-a-submission" },
  { method: "DELETE", path: "/submissions/{id}", group: "Submissions", summary: "Deletes a submission that is not finalized, for example a wrong upload.", doc: "/api-reference/submissions/delete-a-submission" },
  { method: "GET", path: "/submissions/{id}/result", group: "Results", summary: "Question-wise marks, criteria with reasons, feedback, the answer as read, confidence and needs_review.", doc: "/api-reference/results/get-result" },
  { method: "GET", path: "/submissions/{id}/checked-copy", group: "Results", summary: "Download the checked copy: the student's PDF with ticks, crosses, notes and marks.", doc: "/api-reference/results/download-the-checked-copy" },
  { method: "GET", path: "/exams/{id}/results", group: "Results", summary: "One result per live submission of the exam, in the same shape as [Get a result](/api-reference/results/get-result).", doc: "/api-reference/results/list-exam-results" },
  { method: "GET", path: "/exams/{id}/checked-copies", group: "Results", summary: "List an exam's graded copies with marks, needs_review and where to download each checked PDF.", doc: "/api-reference/results/list-checked-copies" },
  { method: "POST", path: "/submissions/{id}/unfinalize", group: "Review", summary: "Puts a finalized result back on hold so it can be reviewed or re-evaluated.", doc: "/api-reference/review/unfinalize-a-submission" },
  { method: "POST", path: "/submissions/{id}/approve", group: "Review", summary: "Marks the AI marks as reviewed without changes, which clears needs_review.", doc: "/api-reference/review/approve-a-submission" },
  { method: "POST", path: "/exams/{id}/finalize", group: "Review", summary: "Publish draft marks as final, for chosen submissions or every graded one. Nothing is final until you call it.", doc: "/api-reference/review/finalize-results" },
  { method: "PATCH", path: "/submissions/{id}/questions/{qid}", group: "Review", summary: "A teacher's override: marks (0.5 steps) and feedback for one question. Overrides are free.", doc: "/api-reference/review/override-a-questions-marks" },
  { method: "GET", path: "/submissions/{id}/ai-report", group: "AI reports", summary: "Where this child's AI report is: not_generated, generating, ready or failed.", doc: "/api-reference/ai-reports/get-one-childs-ai-report-status" },
  { method: "POST", path: "/submissions/{id}/ai-report", group: "AI reports", summary: "Starts making this child's AI report.", doc: "/api-reference/ai-reports/start-one-childs-ai-report" },
  { method: "GET", path: "/submissions/{id}/ai-report/pdf", group: "AI reports", summary: "Download one child's AI report (strengths, weak topics, mistakes). Start it with POST /submissions/{id}/ai-report; reading status and downloading are free.", doc: "/api-reference/ai-reports/download-one-childs-ai-report" },
  { method: "GET", path: "/exams/{id}/ai-reports", group: "AI reports", summary: "How many copies are graded, how many children's reports are made and how many wait, and the state of the class report.", doc: "/api-reference/ai-reports/ai-report-status-of-an-exam" },
  { method: "POST", path: "/exams/{id}/ai-reports", group: "AI reports", summary: "Start the AI report of every graded copy that has none, in one call. Uses credits, each copy once. Poll GET on the same path for progress.", doc: "/api-reference/ai-reports/start-the-ai-reports-of-every-graded-copy" },
  { method: "GET", path: "/exams/{id}/class-ai-report", group: "AI reports", summary: "State of the class report (not_generated, generating, ready, failed), what making it costs, your balance, and students_without_report (children whose own report is not made yet; the class report is better after those).", doc: "/api-reference/ai-reports/get-the-class-ai-report-status" },
  { method: "POST", path: "/exams/{id}/class-ai-report", group: "AI reports", summary: "Start the AI report of the whole class. Made once and stored; download it from /class-ai-report/pdf.", doc: "/api-reference/ai-reports/start-the-class-ai-report" },
  { method: "GET", path: "/exams/{id}/class-ai-report/pdf", group: "AI reports", summary: "The class report as a PDF.", doc: "/api-reference/ai-reports/download-the-class-ai-report" },
  { method: "POST", path: "/credits/quote", group: "Credits", summary: "Quote the fixed price before you submit, and check your balance covers it.", doc: "/api-reference/credits/quote-a-price" },
  { method: "GET", path: "/credits", group: "Credits", summary: "Returns the institute's credit balance, credits committed to queued and running evaluations, what is available, the rate card and the last 30 days' spend.", doc: "/api-reference/credits/get-credit-balance" },
  { method: "GET", path: "/me", group: "Account", summary: "Returns the key's id, name, institute, scopes, rate tier and today's copy quota.", doc: "/api-reference/account/check-your-api-key" },
];

export const STATUSES: { status: string; meaning: string }[] = [
  { status: "queued", meaning: "Waiting for a grading slot, with queue position and estimated ready time." },
  { status: "processing", meaning: "Grading has started." },
  { status: "reading", meaning: "The handwriting is being read." },
  { status: "grading", meaning: "Answers are being marked." },
  { status: "graded", meaning: "Every question was graded. Marks are drafts until you finalize." },
  { status: "partially_graded", meaning: "At least one question could not be graded; a teacher marks it." },
  { status: "failed", meaning: "The copy could not be graded, e.g. unreadable. Reason in error.code. Not charged." },
  { status: "cancelled", meaning: "You cancelled it. Not charged." },
];

/** Short, factual list of what the API does not do yet (docs roadmap), shown on /api/. */
export const NOT_YET: string[] = [
  "Webhooks: poll the submission feed for now",
  "Phone photos: send one PDF per answer sheet",
  "Bulk scans split and matched by name: one PDF per candidate",
  "CSV results and Hindi or regional-language answers",
];

/** Why a whole copy can fail (status "failed"): error.code, the fixed message and what to do. Not an HTTP error. */
export const FAILURE_CODES: { code: string; cause: string; todo: string }[] = [
  { code: "copy_unreadable", cause: "Very poor handwriting, a blurred, dark or cut scan.", todo: "Scan again and send with replace: true. Do not re-evaluate: it is charged again and reads the same." },
  { code: "language_not_supported", cause: "The answers are mostly in Hindi or another unsupported language.", todo: "Not supported yet. A teacher marks that copy." },
  { code: "file_unavailable", cause: "The answer sheet could not be fetched from storage.", todo: "Call re-evaluate." },
  { code: "timed_out", cause: "Grading took too long.", todo: "Call re-evaluate." },
  { code: "engine_unavailable", cause: "A temporary problem on our side.", todo: "Call re-evaluate." },
  { code: "insufficient_credits", cause: "Credits ran out while the copy waited in the queue.", todo: "Add credits, then re-evaluate." },
];

export const docsUrl = (path = "") => `${DOCS_URL}${path}`;

export const SNIPPETS = {
  fromPaper: `curl ${API_BASE}/exams/from-paper \\
  -H "X-API-Key: $EVALEZY_API_KEY" \\
  -H "Content-Type: application/json" \\
  -H "Idempotency-Key: sci-x-halfyearly-paper" \\
  -d '{
    "title": "Half-Yearly Examination: Science, Class X",
    "paper_upload_id": "$PAPER_UPLOAD_ID",
    "answer_key_upload_id": "$KEY_UPLOAD_ID",
    "external_ref": "sci-x-halfyearly",
    "subject": "Science", "board": "CBSE", "class": "X",
    "total_marks": 80
  }'

# 202 Accepted: a draft exam, paper_read.status "reading". Poll GET /exams/{id}
# until paper_read.status is "ready", check the questions, then POST /exams/{id}/open`,

  bulkSubmit: `curl ${API_BASE}/exams/$EXAM_ID/submissions/bulk \\
  -H "X-API-Key: $EVALEZY_API_KEY" \\
  -H "Content-Type: application/json" \\
  -H "Idempotency-Key: sci-x-class-a-batch-1" \\
  -d '{ "items": [
    { "candidate": { "external_id": "STU-001", "name": "Aarav Sharma" }, "upload_id": "$UPLOAD_ID_1" },
    { "candidate": { "external_id": "STU-002", "name": "Diya Verma" }, "upload_id": "$UPLOAD_ID_2" }
  ] }'

# 200 OK, one result per copy, in order:
# { "results": [ { "index": 0, "status": "accepted", "submission_id": "…", "quote": { "credits": 12 } },
#                { "index": 1, "status": "rejected", "error": { "code": "upload_rejected" } } ],
#   "accepted": 1, "rejected": 1 }`,

  aiReports: `# One call: the AI report of every graded copy that has none (uses credits, each copy once)
curl -X POST ${API_BASE}/exams/$EXAM_ID/ai-reports -H "X-API-Key: $EVALEZY_API_KEY"

# Poll until student_reports.reports_waiting is 0, then make the class report
curl ${API_BASE}/exams/$EXAM_ID/ai-reports -H "X-API-Key: $EVALEZY_API_KEY"
curl -X POST ${API_BASE}/exams/$EXAM_ID/class-ai-report -H "X-API-Key: $EVALEZY_API_KEY"

# Download when status is "ready" (free)
curl ${API_BASE}/submissions/$SUBMISSION_ID/ai-report/pdf -H "X-API-Key: $EVALEZY_API_KEY" -o STU-001-ai-report.pdf
curl ${API_BASE}/exams/$EXAM_ID/class-ai-report/pdf -H "X-API-Key: $EVALEZY_API_KEY" -o class-ai-report.pdf`,

  failedCopy: `{
  "id": "5a7e2c90-1b4d-4e8f-a3c2-7d9e0f1a2b3c",
  "status": "failed",
  "credits_charged": null,
  "error": {
    "code": "copy_unreadable",
    "message": "The answer sheet could not be read reliably. Rescan it and submit again."
  }
}`,

  createExam: `curl ${API_BASE}/exams \\
  -H "X-API-Key: $EVALEZY_API_KEY" \\
  -H "Content-Type: application/json" \\
  -H "Idempotency-Key: sst-ix-mock-4" \\
  -d '{
    "title": "Social Science · Half-Yearly Mock Test 4",
    "mode": "handwritten",
    "external_ref": "sst-ix-mock-4",
    "class": "9",
    "open": true,
    "questions": [{
      "label": "30",
      "type": "long_answer",
      "text": "Explain the factors affecting climate.",
      "max_marks": 3,
      "rubric": { "criteria": [
        { "name": "Names valid factors of climate", "marks": 1.5 },
        { "name": "Explains how each factor affects climate", "marks": 1 },
        { "name": "Uses a correct example", "marks": 0.5 }
      ]}
    }]
  }'`,

  upload: `# 1. Ask for a presigned upload URL (1 to 100 PDFs per call, 50 MB each)
curl ${API_BASE}/uploads \\
  -H "X-API-Key: $EVALEZY_API_KEY" \\
  -H "Content-Type: application/json" \\
  -d '{"filename": "IXB-14.pdf", "content_type": "application/pdf", "size_bytes": 8421337}'

# 2. PUT the PDF to the upload_url it returns (no API key on this call)
curl -X PUT "$UPLOAD_URL" -H "Content-Type: application/pdf" --data-binary @IXB-14.pdf`,

  submitCurl: `curl ${API_BASE}/exams/$EXAM_ID/submissions \\
  -H "X-API-Key: $EVALEZY_API_KEY" \\
  -H "Content-Type: application/json" \\
  -H "Idempotency-Key: sst-ix-mock-4-IXB-14" \\
  -d '{
    "candidate": { "external_id": "IXB-14", "name": "Aditi Sharma", "roll_number": "14" },
    "upload_id": "0d2b6c1e-6a1f-4c55-9a43-2b1f0c9e7a10"
  }'`,

  submitNode: `const res = await fetch(\`${API_BASE}/exams/\${examId}/submissions\`, {
  method: "POST",
  headers: {
    "X-API-Key": process.env.EVALEZY_API_KEY,
    "Content-Type": "application/json",
    "Idempotency-Key": \`sst-ix-mock-4-\${rollNo}\`,
  },
  body: JSON.stringify({
    candidate: { external_id: \`IXB-\${rollNo}\`, name, roll_number: rollNo },
    upload_id: uploadId,
  }),
});
const submission = await res.json(); // 202: status "queued", quote.credits = pages`,

  submitPython: `import os, requests

API = "${API_BASE}"
HEADERS = {"X-API-Key": os.environ["EVALEZY_API_KEY"]}

resp = requests.post(
    f"{API}/exams/{exam_id}/submissions",
    headers={**HEADERS, "Idempotency-Key": f"sst-ix-mock-4-{roll_no}"},
    json={
        "candidate": {"external_id": f"IXB-{roll_no}", "name": name, "roll_number": roll_no},
        "upload_id": upload_id,
    },
    timeout=60,
)
submission = resp.json()  # 202: status "queued", quote.credits = pages`,

  accepted: `{
  "id": "5a7e2c90-1b4d-4e8f-a3c2-7d9e0f1a2b3c",
  "status": "queued",
  "pages": 7,
  "queue": { "position": 3, "estimated_ready_at": "2026-10-02T10:24:00Z" },
  "quote": { "unit": "page", "pages": 7, "credits": 7, "rate_source": "standard" },
  "credits_charged": null
}`,

  result: `{
  "submission_id": "5a7e2c90-1b4d-4e8f-a3c2-7d9e0f1a2b3c",
  "status": "graded",
  "needs_review": true,
  "finalized": false,
  "totals": { "awarded": 38, "max": 80, "percentage": 47.5 },
  "questions": [
    {
      "label": "30",
      "awarded": 0.5,
      "max": 3,
      "source": "ai",
      "confidence": 0.88,
      "needs_review": false,
      "extracted_answer": "1. Temperature 2. Humidity 3. Precipitation 4. Atmospheric Pressure 5. Wind",
      "feedback": "Only weather elements listed; no factors of climate explained.",
      "criteria": [
        { "name": "Names valid factors of climate", "awarded": 0.5, "max": 1.5, "reason": "Lists weather elements, not factors." },
        { "name": "Explains how each factor affects climate", "awarded": 0, "max": 1, "reason": "No explanation." },
        { "name": "Uses a correct example", "awarded": 0, "max": 0.5, "reason": "No example." }
      ]
    }
  ],
  "checked_copy": { "available": true, "download_path": "/submissions/5a7e2c90-…/checked-copy" },
  "credits_charged": 7
}`,

  feed: `# No webhooks yet: poll the feed and follow next_cursor until has_more is false
curl "${API_BASE}/submissions?updated_since=2026-10-02T10:00:00Z" \\
  -H "X-API-Key: $EVALEZY_API_KEY"`,

  finalize: `curl -X POST ${API_BASE}/exams/$EXAM_ID/finalize \\
  -H "X-API-Key: $EVALEZY_API_KEY" \\
  -H "Content-Type: application/json" \\
  -d '{"all_graded": true}'`,
};

/** Order of the group tabs on /api/. */
export const ENDPOINT_GROUPS = ["All", "Exams", "Questions", "Rubrics", "Choice groups", "Candidates", "Uploads", "Submissions", "Results", "Review", "AI reports", "Credits", "Account"] as const;

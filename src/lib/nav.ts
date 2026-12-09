import { AUDIENCES } from "@/content/audiences";
import { COMPARISONS } from "@/content/comparisons";

export const PRODUCT_NAV = [
  { href: "/checked-copy/", label: "Red-pen checked copy", desc: "The student's own copy, checked like a teacher would." },
  { href: "/bulk-upload/", label: "Bulk upload & matching", desc: "200 copies at once, matched to students by name." },
  { href: "/question-paper-import/", label: "Question paper import", desc: "Upload the paper, get the questions." },
  { href: "/marking-scheme/", label: "AI marking scheme", desc: "Drafted for you, or bring your own." },
  { href: "/teacher-review/", label: "Teacher review & release", desc: "Nothing reaches students until you say so." },
  { href: "/typed-answers/", label: "Typed essays & long answers", desc: "Online long answers graded in seconds." },
  { href: "/app/", label: "Mobile app (iPhone & Android)", desc: "Scan copies with your phone, check the whole class." },
  { href: "/onsite/", label: "Evalezy OnSite", desc: "A printer at your school: scan copies in, print checked copies out.", badge: "New" },
];

export const DEV_NAV = [
  { href: "/api/", label: "Evaluation API", desc: "Exams, uploads, submissions, results." },
  { href: "https://docs.evalezy.com/quickstart", label: "Quickstart", desc: "Grade your first answer in ten minutes." },
  { href: "https://docs.evalezy.com/api-reference/introduction", label: "API reference", desc: "Every endpoint, with code." },
];

export const AUDIENCE_NAV = AUDIENCES.map((a) => ({ slug: a.slug, label: a.label, icon: a.icon }));
export const COMPARE_NAV = [{ slug: "acadine", label: "Evalezy vs Acadine" }, ...COMPARISONS.map((c) => ({ slug: c.slug, label: c.label }))];

export const RESOURCE_NAV = [
  { href: "/tutorials/", label: "Video tutorials" },
  { href: "/how-it-works/", label: "How it works" },
  { href: "/samples/", label: "Checked copies" },
  { href: "/sample/", label: "See a checked copy" },
  { href: "/side-by-side/", label: "AI vs teacher: one copy" },
  { href: "/case-studies/", label: "Case studies" },
  { href: "/best-ai-copy-checking-software/", label: "Best AI copy checking software" },
  { href: "/research/ai-answer-sheet-evaluation-landscape-2026/", label: "Evaluation landscape 2026" },
  { href: "/blog/", label: "Blog" },
  { href: "/faq/", label: "FAQ" },
  { href: "/security/", label: "Data & privacy" },
  { href: "/about/", label: "About" },
];

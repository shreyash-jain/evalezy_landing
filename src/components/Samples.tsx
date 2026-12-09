"use client";

import Link from "next/link";
import { useState } from "react";
import { ExternalLink } from "lucide-react";
import { pageImage, samplePath, type Sample } from "@/lib/samples";

type Card = Pick<Sample, "slug" | "title" | "category" | "subject" | "language" | "awarded" | "total" | "pages" | "totalPages">;

/** What the search looks at: the card's words, plus the short forms people type. */
const SHORT_FORMS: [RegExp, string][] = [
  [/mathematics/, "maths math"],
  [/social science/, "sst social studies"],
  [/accountancy/, "accounts accounting"],
  [/economics/, "eco"],
  [/political science/, "polity civics"],
  [/business studies/, "bst commerce"],
  [/upsc/, "ias civil services"],
];
const searchable = (s: Card) => {
  const text = `${s.title} ${s.subject} ${s.language} ${s.category}`.toLowerCase();
  return SHORT_FORMS.reduce((all, [rx, extra]) => (rx.test(text) ? `${all} ${extra}` : all), text);
};

/** The order the exam-type chips come in; anything new goes last. */
const CATEGORY_ORDER = ["Competitive exams", "CBSE Class 10", "CBSE Class 12", "State boards", "Indian languages", "Professional", "Writing"];

const chip = (on: boolean) =>
  `rounded-full border px-4 py-2 text-sm font-semibold transition ${
    on ? "border-ink bg-ink text-white" : "border-paper-3 bg-white text-slate-700 hover:border-ink"
  }`;

/** The grid of checked copies, filtered by kind of exam or language. */
export function SampleGallery({ samples }: { samples: Card[] }) {
  const present = new Set(samples.map((s) => s.category));
  const categories = ["All", ...CATEGORY_ORDER.filter((c) => present.has(c)), ...Array.from(present).filter((c) => !CATEGORY_ORDER.includes(c))];
  const counts = new Map<string, number>();
  samples.forEach((s) => counts.set(s.language, (counts.get(s.language) ?? 0) + 1));
  const languages = ["All", ...Array.from(counts.keys()).sort((a, b) => (counts.get(b)! - counts.get(a)!) || a.localeCompare(b))];
  const [category, setCategory] = useState("All");
  const [language, setLanguage] = useState("All");
  const [query, setQuery] = useState("");
  const q = query.trim().toLowerCase();
  const shown = (s: Card) =>
    (category === "All" || s.category === category) &&
    (language === "All" || s.language === language) &&
    (!q || searchable(s).includes(q));
  const count = samples.filter(shown).length;
  return (
    <>
      <div className="space-y-3">
        <div className="flex flex-wrap items-center gap-2" role="group" aria-label="Filter by kind of exam">
          <span className="w-20 text-sm font-semibold text-slate-500">Exam</span>
          {categories.map((c) => (
            <button key={c} type="button" className={chip(category === c)} aria-pressed={category === c} onClick={() => setCategory(c)}>
              {c}
            </button>
          ))}
        </div>
        <div className="flex flex-wrap items-center gap-2" role="group" aria-label="Filter by language">
          <span className="w-20 text-sm font-semibold text-slate-500">Language</span>
          {languages.map((l) => (
            <button key={l} type="button" className={chip(language === l)} aria-pressed={language === l} onClick={() => setLanguage(l)}>
              {l}
            </button>
          ))}
        </div>
        <div className="flex flex-wrap items-center gap-3">
          <label className="flex items-center gap-2">
            <span className="w-20 text-sm font-semibold text-slate-500">Search</span>
            <input type="search" value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Maths, physics, Hindi…" aria-label="Search checked copies"
              className="w-64 max-w-full rounded-full border border-paper-3 bg-white px-4 py-2 text-sm outline-none focus:border-ink" />
          </label>
          <p className="text-sm text-slate-500" aria-live="polite">{count} {count === 1 ? "copy" : "copies"}</p>
        </div>
      </div>
      {count === 0 && <p className="mt-8 text-slate-600">No copy matches. Clear a filter to see more.</p>}
      {/* Every card stays in the page for search engines; the filter only hides. */}
      <ul className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {samples.map((s) => (
          <li key={s.slug} hidden={!shown(s)}>
            <Link href={samplePath(s.slug)} className="card card-hover block overflow-hidden" data-track="view_sample">
              <img src={pageImage(s.slug, "inside", 1, true)} alt={`First page of the checked ${s.title} copy`} className="aspect-[4/3] w-full border-b border-line object-cover object-top" loading="lazy" width={600} height={450} />
              <div className="p-5">
                <p className="eyebrow">{s.category}</p>
                <h2 className="h-card mt-2 text-xl text-ink">{s.title}</h2>
                <p className="mt-2 text-sm text-slate-600">
                  {s.language} · {s.totalPages ?? s.pages} pages · <strong className="text-pen-700">{s.awarded}/{s.total}</strong>
                </p>
              </div>
            </Link>
          </li>
        ))}
      </ul>
    </>
  );
}

const VIEWS = [
  { key: "paper", label: "Question paper" },
  { key: "inside", label: "Comments inside the copy" },
  { key: "outside", label: "Comments outside the copy" },
] as const;

/** The question paper and the copy, page by page, with comments inside the copy or beside it. */
export function SampleCopy({ slug, title, pages: copyPages, paperPages, totalPages, pageNumbers, paperPageNumbers }: {
  slug: string; title: string; pages: number; paperPages: number; totalPages?: number; pageNumbers?: number[]; paperPageNumbers?: number[];
}) {
  const [layout, setLayout] = useState<(typeof VIEWS)[number]["key"]>("inside");
  const [chosen, setChosen] = useState(1);
  const pages = layout === "paper" ? paperPages : copyPages;
  const page = Math.min(chosen, pages);
  const setPage = setChosen;
  const numbers = Array.from({ length: pages }, (_, i) => i + 1);
  // A long copy shows only some of its pages: say which page each one is.
  const real = (n: number) => (layout === "paper" ? paperPageNumbers?.[n - 1] : pageNumbers?.[n - 1]) ?? n;
  const excerpt = layout !== "paper" && totalPages !== undefined && totalPages > copyPages;
  const alt = (n: number) =>
    layout === "paper"
      ? `Page ${real(n)} of the ${title} question paper`
      : `Page ${real(n)} of ${totalPages ?? pages} of the ${title} copy checked by Evalezy, comments ${layout} the copy`;
  return (
    <div>
      <div className="flex flex-wrap items-center gap-2" role="group" aria-label="What to look at">
        {VIEWS.map((v) => (
          <button key={v.key} type="button" className={chip(layout === v.key)} aria-pressed={layout === v.key}
            onClick={() => { setLayout(v.key); if ((v.key === "paper") !== (layout === "paper")) setChosen(1); }}>
            {v.label}
          </button>
        ))}
      </div>
      {excerpt && (
        <p className="mt-4 text-sm text-slate-600">
          Showing {copyPages} of the {totalPages} pages: the ones with the most marking. Evalezy checked every page, and the marks and reasons below cover every question.
        </p>
      )}
      <div className="mt-6 grid gap-6 lg:grid-cols-[5.5rem_1fr]">
        {/* Stays in view while the page is scrolled, so the next page is always one click away. */}
        <ol className="sticky top-[4.5rem] z-10 order-1 -mx-1 flex gap-2 overflow-x-auto bg-paper/95 px-1 py-2 backdrop-blur lg:top-24 lg:mx-0 lg:max-h-[calc(100vh-7rem)] lg:flex-col lg:self-start lg:overflow-x-visible lg:overflow-y-auto lg:bg-transparent lg:p-0 lg:backdrop-blur-none">
          {numbers.map((n) => (
            <li key={n} className="shrink-0">
              <button type="button" onClick={() => setPage(n)} aria-label={`Page ${n}`} aria-pressed={page === n}
                className={`block w-16 overflow-hidden rounded-md border-2 bg-white transition lg:w-full ${page === n ? "border-pen" : "border-transparent opacity-70 hover:opacity-100"}`}>
                <img src={pageImage(slug, layout, n, true)} alt="" className="aspect-[3/4] w-full object-cover object-top" loading="lazy" />
                <span className="block py-0.5 text-center text-[0.7rem] font-semibold text-slate-600">{real(n)}</span>
              </button>
            </li>
          ))}
        </ol>
        <div className="order-2">
          {/* The whole page fits on the screen; "Open this page full size" is for reading the small print. */}
          <div className="mx-auto w-fit max-w-full overflow-hidden rounded-lg bg-white shadow-paper">
            <img src={pageImage(slug, layout, page)} alt={alt(page)} className="block h-auto max-h-[78vh] w-auto max-w-full" />
          </div>
          {(excerpt || layout === "paper") && (
            <p className="mt-2 text-center text-sm text-slate-500">
              Page {real(page)}{layout === "paper" ? "" : ` of ${totalPages}`}
            </p>
          )}
          <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
            <a href={pageImage(slug, layout, page)} target="_blank" rel="noopener" className="flex items-center gap-2 text-sm text-slate-600 hover:text-ink">
              <ExternalLink className="h-4 w-4" /> Open this page full size
            </a>
            <div className="flex gap-2">
              <button type="button" className="btn btn-outline !px-3 !py-2 text-sm" onClick={() => setPage(Math.max(1, page - 1))} disabled={page === 1}>Previous</button>
              <button type="button" className="btn btn-ink !px-3 !py-2 text-sm" onClick={() => setPage(Math.min(pages, page + 1))} disabled={page === pages}>Next page</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

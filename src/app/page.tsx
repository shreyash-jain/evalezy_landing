import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, BadgeCheck, FileStack, ScanLine, Search, ShieldCheck, Sigma, Timer, UserRoundCheck } from "lucide-react";
import { DOCS_URL, ENTERPRISE, EXTRA_CREDIT_INR, GST_PERCENT, PLANS, SITE, TRIAL_CREDITS, TRIAL_DAYS, bookHref, cheapestPlan, demoHref, perPage, perPageText, planPeriod } from "@/lib/site";

import { AUDIENCES } from "@/content/audiences";
import { HOME_FAQS } from "@/content/faqs";
import { SNIPPETS } from "@/content/api";
import { JsonLd } from "@/components/JsonLd";
import { CtaBand, FaqList, Icon, SectionHeading } from "@/components/ui";
import { PenCircle, PenUnderline, TickList } from "@/components/Pen";
import { BulkCheckPanel, CheckedCopyStack, ReviewPanel, RubricCard, ScoreTableVsCopy, UploadDialog } from "@/components/Visuals";
// PlanCalculator hidden 13 Nov 2026: the yearly maths confused buyers. Bring it back with the import and the JSX below.
import { ApiTabs, CopyAnatomy } from "@/components/Interactive";
import { DemoForm } from "@/components/DemoForm";
import { COPY, count } from "@/content/sideBySide";
import { ClientMarquee } from "@/components/ClientLogos";
import { PhoneMock } from "@/components/AppMock";
import { OnsiteCard } from "@/components/Onsite";
import { StoreBadges } from "@/components/StoreBadges";

const inrStr = (n: number) => `₹${Math.round(n).toLocaleString("en-IN")}`;

export const metadata: Metadata = {
  alternates: { canonical: SITE },
};

const STEPS = [
  { n: "01", title: "Upload the question paper", body: "It is read into questions with their marks. Fix anything in a minute, no retyping." },
  { n: "02", title: "Set the marking scheme", body: "Accept the AI's draft for each question, edit it, or write your own with model answers." },
  { n: "03", title: "Upload every copy at once", body: "Up to 200 PDFs. Names and roll numbers are read from each sheet and matched to your students." },
  { n: "04", title: "Review, then release", body: "Marks fill in live. Change any mark, then release. Students get their checked copy by email." },
];

const TRUST = [
  { icon: Search, title: "Answers found by content", body: "Students answer out of order. Evalezy matches each answer to its question by what it says, not by the number written beside it." },
  { icon: Sigma, title: "Maths gets a second read", body: "Equations and working are read from the page; lines it is unsure of go to a dedicated equation reader." },
  { icon: ScanLine, title: "Never guesses an unreadable page", body: "If most of a copy cannot be read, the check stops with a clear reason. No invented marks, and no charge." },
  { icon: BadgeCheck, title: "Marks that add up", body: "Criteria always sum to the question's marks, marks come in half steps, and every deduction gets one clear note." },
  { icon: UserRoundCheck, title: "Never guesses a student", body: "No name, a weak match or two close names? The copy waits for you to pick. It is never filed under the wrong student." },
  { icon: ShieldCheck, title: "Teachers have the last word", body: "Marks are a draft until released. A teacher's edit is never overwritten, even if the copy is checked again." },
];

export default function Home() {
  return (
    <main>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "WebPage",
          name: "Evalezy: AI Copy Checking Software for Handwritten Answer Sheets",
          url: SITE,
          isPartOf: { "@id": `${SITE}/#website` },
          about: { "@id": `${SITE}/#app` },
          primaryImageOfPage: `${SITE}/copy/page-1.webp`,
        }}
      />

      {/* ------------------------------------------------------------ HERO */}
      <section className="relative overflow-hidden">
        <div className="ruled-faint pointer-events-none absolute inset-0" />
        <div className="wrap relative grid gap-12 pb-16 pt-10 md:pt-16 lg:grid-cols-[1.08fr_1fr] lg:items-center lg:gap-8 lg:pb-24">
          <div>
            <div>
            <Link href="/app/" className="inline-flex animate-lift items-center gap-2 rounded-full border border-pen/30 bg-white px-3 py-1 text-sm font-semibold text-pen-700 hover:border-pen">
              <span className="rounded-full bg-pen px-2 py-0.5 text-[0.7rem] font-bold uppercase tracking-wide text-white">New</span>
              The Evalezy app is now on iPhone and Android <ArrowRight className="h-3.5 w-3.5" />
            </Link>
            </div>
            <p className="eyebrow mt-6 animate-lift">AI copy checking software</p>
            <h1 className="h-display mt-4 animate-lift text-[2.7rem] text-ink [animation-delay:80ms] sm:text-6xl lg:text-[4.3rem]">
              Handwritten copies, checked by AI in a <PenUnderline>teacher&apos;s red pen.</PenUnderline>
            </h1>
            <p className="mt-6 max-w-xl animate-lift text-lg leading-relaxed text-slate-600 [animation-delay:160ms] md:text-xl">
              Upload a whole class&apos;s scanned answer sheets at once. Evalezy reads every student&apos;s name, marks each answer against
              one marking scheme, and hands back the student&apos;s own copy with ticks, crosses, notes and the total circled. You review and release.
            </p>
            <div className="mt-8 flex animate-lift flex-col gap-3 [animation-delay:240ms] sm:flex-row">
              <Link href={bookHref()} className="btn btn-pen btn-lg" data-track="book_demo">
                Book a demo <ArrowRight className="h-4 w-4" />
              </Link>
              <Link href="/sample/" className="btn btn-outline btn-lg" data-track="view_sample">
                See a real checked copy
              </Link>
            </div>
            <a
              href={demoHref("hero")}
              className="mt-4 inline-flex animate-lift items-center gap-1 text-sm font-semibold text-pen-700 underline underline-offset-4 [animation-delay:280ms]"
              rel="nofollow"
              data-track="cta_demo_click"
            >
              Or try an instant demo: just your name, email and phone <ArrowRight className="h-4 w-4" />
            </a>
            <Link
              href="/tutorials/"
              className="mt-3 flex w-fit animate-lift items-center gap-1 text-sm font-semibold text-ink underline underline-offset-4 [animation-delay:300ms]"
              data-track="view_tutorials"
            >
              ▶ Watch the 2-minute video tutorial <ArrowRight className="h-4 w-4" />
            </Link>
            <dl className="mt-10 grid max-w-xl grid-cols-3 gap-4 border-t border-line pt-6">
              <div>
                <dt className="text-sm text-slate-500">Free trial</dt>
                <dd className="h-card mt-1 text-2xl text-ink">{TRIAL_CREDITS} <span className="text-base font-semibold text-slate-500">pages</span></dd>
              </div>
              <div>
                <dt className="text-sm text-slate-500">One upload</dt>
                <dd className="h-card mt-1 text-2xl text-ink">200 <span className="text-base font-semibold text-slate-500">copies</span></dd>
              </div>
              <div>
                <dt className="text-sm text-slate-500">Failed checks</dt>
                <dd className="h-card mt-1 text-2xl text-ink">Free</dd>
              </div>
            </dl>
          </div>
          <CheckedCopyStack />
        </div>
      </section>

      {/* ------------------------------------------------------------ CLIENTS (Vacademy's) */}
      <section className="border-t border-line bg-white py-12 md:py-14">
        <ClientMarquee />
      </section>

      {/* ------------------------------------------------------------ PROBLEM STRIP */}
      <section className="border-y border-line bg-white">
        <div className="wrap grid gap-8 py-12 md:grid-cols-3 md:py-14">
          {[
            { k: "The pile", v: "After every exam, a teacher carries home a stack of copies and gives up evenings and weekends to check them." },
            { k: "The drift", v: "Copy 5 and copy 95 are not marked the same way. Neither are two teachers checking the same paper." },
            { k: "The number", v: "Under time pressure, students get a score and a few ticks, rarely the reason they lost marks." },
          ].map((x) => (
            <div key={x.k}>
              <p className="hand text-2xl text-pen">{x.k}</p>
              <p className="mt-2 leading-relaxed text-slate-600">{x.v}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ------------------------------------------------------------ THE COPY ITSELF */}
      <section className="wrap py-20 md:py-28">
        <SectionHeading
          eyebrow="What makes Evalezy different"
          title={<>Not a score table. <span className="marker">The copy itself,</span> checked.</>}
          lede="Most AI graders give you a number per question. Evalezy writes back onto the student's own pages, the way a teacher would, so students can see exactly where marks were won and lost."
        />
        <div className="mt-12">
          <ScoreTableVsCopy />
        </div>
        <div className="mt-20">
          <CopyAnatomy />
        </div>
        <p className="mt-8 text-center text-sm text-slate-500">
          This is a real Class IX Social Science copy checked by Evalezy, photographed on a phone.{" "}
          <Link href="/sample/" className="font-semibold text-pen-700 underline underline-offset-4">Read all 7 pages</Link>
          {" · "}
          <Link href="/copy-checking-software/" className="font-semibold text-pen-700 underline underline-offset-4">How copy checking software works</Link>
          {" · "}
          <Link href="/best-ai-copy-checking-software/" className="font-semibold text-pen-700 underline underline-offset-4">Best AI copy checking software, compared</Link>
        </p>
        <div className="mt-16 grid gap-8 rounded-3xl border border-line bg-white p-6 md:p-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
          <div>
            <p className="eyebrow">New · Your pen, your choice</p>
            <h3 className="h-section mt-3 text-3xl text-ink">Pick the handwriting and ink before checking.</h3>
            <p className="mt-4 leading-relaxed text-slate-600">
              Teacher, Natural, Cursive or a classic print hand. Red, blue, green, black or your own colour, light or dark.
              Preview a full page, save once, and every copy comes back in that pen. Remarks can sit on the copy or beside it.
            </p>
            <Link href="/blog/choose-pen-handwriting-ai-checked-copy/" className="mt-6 inline-flex items-center gap-1 font-semibold text-pen-700">See all the pens <ArrowRight className="h-4 w-4" /></Link>
          </div>
          <div className="grid grid-cols-2 gap-3">
            {[["teacher-red", "Teacher, red"], ["cursive", "Cursive"], ["teacher-green", "Teacher, green"], ["teacher-blue-dark", "Teacher, dark blue"]].map(([k, label]) => (
              <figure key={k} className="overflow-hidden rounded-xl border border-line bg-paper">
                <img src={`/copy/pens/${k}-crop.webp`} alt={`Sample answer page checked in the ${label} pen`} width={827} height={405} loading="lazy" className="block w-full" />
                <figcaption className="px-3 py-1.5 text-xs text-slate-500">{label}</figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* ------------------------------------------------------------ HOW IT WORKS */}
      <section className="border-y border-line bg-white" id="how">
        <div className="wrap py-20 md:py-28">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <SectionHeading eyebrow="How it works" title="From question paper to released results in four steps." />
            <Link href="/how-it-works/" className="inline-flex items-center gap-1 font-semibold text-pen-700">Every step in detail <ArrowRight className="h-4 w-4" /></Link>
          </div>
          <ol className="mt-12 grid gap-4 md:grid-cols-4">
            {STEPS.map((s) => (
              <li key={s.n} className="margin-line relative rounded-2xl border border-line p-6 pl-[4.25rem]">
                <span className="hand absolute left-4 top-5 text-2xl text-pen">{s.n}</span>
                <p className="h-card text-lg text-ink">{s.title}</p>
                <p className="mt-2 leading-relaxed text-slate-600">{s.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* ------------------------------------------------------------ BULK */}
      <section className="wrap grid gap-12 py-20 md:py-28 lg:grid-cols-[0.9fr_1.1fr] lg:items-start">
        <div className="lg:sticky lg:top-28">
          <p className="eyebrow">Bulk upload & student matching</p>
          <h2 className="h-section mt-3 text-ink">Drop in 200 copies. Each one finds its student.</h2>
          <p className="mt-5 text-lg leading-relaxed text-slate-600">
            Scan the whole section into one folder and upload it. Evalezy reads the name, roll number and class written at the top
            of each copy and matches it to your students. When it is not sure, it asks you instead of guessing.
          </p>
          <TickList
            className="mt-6"
            items={[
              "Phone photos or scanner PDFs, one file per student, up to 60 MB each",
              "Reading names is free; you pay only for pages checked",
              "Copies with no name or two close matches wait for you to pick",
              "Or check the copies students uploaded themselves in one click",
              "A bell alert and an email when the batch is done",
            ]}
          />
          <Link href="/bulk-upload/" className="mt-8 inline-flex items-center gap-1 font-semibold text-pen-700">How matching works <ArrowRight className="h-4 w-4" /></Link>
        </div>
        <div className="space-y-5">
          <BulkCheckPanel />
          <div className="hidden sm:block lg:hidden xl:block">
            <div className="ml-auto max-w-sm">
              <UploadDialog />
            </div>
          </div>
        </div>
      </section>

      {/* ------------------------------------------------------------ RUBRIC + REVIEW (dark) */}
      <section className="relative overflow-hidden bg-ink text-white">
        <div className="dots-dark pointer-events-none absolute inset-0" />
        <div className="wrap relative py-20 md:py-28">
          <SectionHeading
            dark
            eyebrow="Consistent marking, teacher control"
            title="One marking scheme for every student. The final word for every teacher."
            lede="Each question gets a scheme once, used for copy 1 and copy 200 alike. Then the marks land as a draft for you to review, change and release."
          />
          <div className="mt-14 grid gap-8 lg:grid-cols-2">
            <div>
              <p className="mb-4 flex items-center gap-2 text-sm font-semibold text-slate-300"><span className="hand text-xl text-pen-300">1.</span> The AI drafts the scheme; you can change every line</p>
              <RubricCard />
            </div>
            <div>
              <p className="mb-4 flex items-center gap-2 text-sm font-semibold text-slate-300"><span className="hand text-xl text-pen-300">2.</span> You review every answer, change any mark, then release</p>
              <ReviewPanel />
            </div>
          </div>
          <div className="mt-12 flex flex-wrap gap-x-8 gap-y-3 text-sm text-slate-300">
            <Link href="/marking-scheme/" className="inline-flex items-center gap-1 font-semibold text-white hover:text-pen-200">AI marking scheme <ArrowRight className="h-4 w-4" /></Link>
            <Link href="/teacher-review/" className="inline-flex items-center gap-1 font-semibold text-white hover:text-pen-200">Teacher review & release <ArrowRight className="h-4 w-4" /></Link>
            <Link href="/question-paper-import/" className="inline-flex items-center gap-1 font-semibold text-white hover:text-pen-200">Question paper import <ArrowRight className="h-4 w-4" /></Link>
          </div>
        </div>
      </section>

      {/* ------------------------------------------------------------ TRUST */}
      <section className="wrap py-20 md:py-28">
        <SectionHeading
          eyebrow="Built to be trusted with marks"
          title="Careful where it matters."
          lede="We do not publish an accuracy percentage; it depends on handwriting, scans and your scheme. Here is what Evalezy does instead to keep marks right."
        />
        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {TRUST.map((t) => (
            <div key={t.title} className="card p-6">
              <span className="grid h-10 w-10 place-items-center rounded-xl bg-pen-50 text-pen-700"><t.icon className="h-5 w-5" /></span>
              <p className="h-card mt-4 text-lg text-ink">{t.title}</p>
              <p className="mt-2 leading-relaxed text-slate-600">{t.body}</p>
            </div>
          ))}
        </div>
        <div className="mt-6 grid gap-4 rounded-2xl border border-line bg-white p-6 md:grid-cols-3">
          <p className="flex items-start gap-3 text-slate-600"><Timer className="mt-0.5 h-5 w-5 shrink-0 text-pen" /> <span><strong className="text-ink">1–8 minutes a copy</strong>, several at once. First results in about 10 minutes.</span></p>
          <p className="flex items-start gap-3 text-slate-600"><FileStack className="mt-0.5 h-5 w-5 shrink-0 text-pen" /> <span><strong className="text-ink">100 copies in about 2–3 hours.</strong> Upload in the evening, review in the morning.</span></p>
          <p className="flex items-start gap-3 text-slate-600"><ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-pen" /> <span><strong className="text-ink">Diagrams</strong> are judged by labels and explanation only; keep a teacher on those.</span></p>
        </div>
      </section>

      {/* ------------------------------------------------------------ AI VS TEACHER */}
      <section className="border-t border-line bg-white">
        <div className="wrap grid gap-12 py-20 md:py-28 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
          <div>
            <p className="eyebrow">One copy, checked twice</p>
            <h2 className="h-section mt-3 text-ink">We gave Evalezy a copy a teacher had already checked.</h2>
            <p className="mt-5 text-lg leading-relaxed text-slate-600">
              Same {COPY.subject.toLowerCase()}, same scan. Evalezy caught {count("evalezy")} slips the teacher had ticked.
              The teacher read {count("teacher")} answers correctly that Evalezy misread. Each caught what the other missed,
              which is why Evalezy&apos;s marks always wait for a teacher.
            </p>
            <div className="mt-6 grid max-w-md grid-cols-2 gap-3">
              <div className="rounded-2xl bg-[#eef7f0] p-4">
                <p className="text-xs font-bold uppercase tracking-wider text-[#1f7a35]">Teacher</p>
                <p className="h-card mt-1 text-3xl text-ink">{COPY.teacherTotal}<span className="text-lg text-slate-600">/{COPY.marks}</span></p>
                <p className="text-sm text-slate-600">{COPY.teacherNotes} written notes</p>
              </div>
              <div className="rounded-2xl bg-pen-50 p-4">
                <p className="text-xs font-bold uppercase tracking-wider text-pen-700">Evalezy</p>
                <p className="h-card mt-1 text-3xl text-ink">{COPY.evalezyTotal}<span className="text-lg text-slate-600">/{COPY.marks}</span></p>
                <p className="text-sm text-slate-600">{COPY.evalezyNotes} written notes</p>
              </div>
            </div>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link href="/side-by-side/" className="btn btn-ink">Compare every page <ArrowRight className="h-4 w-4" /></Link>
              <Link href="/case-studies/" className="btn btn-outline">Read the case studies</Link>
            </div>
          </div>
          <figure className="overflow-hidden rounded-2xl border border-line bg-paper">
            <figcaption className="flex items-center justify-between border-b border-line px-5 py-3 text-sm">
              <span className="font-semibold text-ink">Q30 · the student&apos;s check: 37 + 25 = 65</span>
              <span className="rounded-full bg-pen px-2.5 py-0.5 text-xs font-bold text-white">Evalezy caught it</span>
            </figcaption>
            <div className="grid gap-px bg-line sm:grid-cols-2">
              <div className="bg-white p-3">
                <p className="mb-2 text-xs font-bold uppercase tracking-wider text-[#1f7a35]">Teacher: ticked</p>
                <img src="/side-by-side/q30-teacher.jpg" alt="The teacher's copy: the wrong check 37 + 25 = 65 is ticked" width={1100} height={370} loading="lazy" className="w-full rounded-md border border-line" />
              </div>
              <div className="bg-white p-3">
                <p className="mb-2 text-xs font-bold uppercase tracking-wider text-pen-700">Evalezy: “= 62, not 65”</p>
                <img src="/side-by-side/q30-ai.jpg" alt="Evalezy's copy: the check is crossed with the note Check wrong: 37+25 = 62, not 65" width={1100} height={370} loading="lazy" className="w-full rounded-md border border-line" />
              </div>
            </div>
          </figure>
        </div>
      </section>

      {/* ------------------------------------------------------------ AUDIENCES */}
      <section className="border-y border-line bg-white">
        <div className="wrap py-20 md:py-28">
          <SectionHeading eyebrow="Who it's for" title="Anyone who checks handwritten answers at scale." />
          <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {AUDIENCES.map((a) => (
              <Link key={a.slug} href={`/for/${a.slug}/`} className="card card-hover group flex flex-col p-6">
                <span className="grid h-10 w-10 place-items-center rounded-xl bg-paper-2 text-ink"><Icon name={a.icon} className="h-5 w-5" /></span>
                <p className="h-card mt-4 text-lg text-ink">{a.label}</p>
                <p className="mt-2 flex-1 leading-relaxed text-slate-600">{a.h1}</p>
                <span className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-pen-700">See how <ArrowRight className="h-4 w-4 transition group-hover:translate-x-0.5" /></span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ------------------------------------------------------------ COMPARE */}
      <section className="wrap py-20 md:py-28">
        <SectionHeading
          eyebrow="How Evalezy compares"
          title={<>Other tools stop at a score. <span className="marker">Evalezy hands back the copy.</span></>}
          lede="Sourced from each tool's public pages, October 2026. Where the other option is better, we say so."
        />
        <div className="mt-12 overflow-x-auto rounded-2xl border border-line bg-white">
          <table className="w-full min-w-[44rem] text-left">
            <thead>
              <tr className="bg-paper-2 text-sm text-ink">
                <th className="w-[30%] px-5 py-3.5 font-semibold"> </th>
                <th className="px-5 py-3.5 font-semibold text-pen-700">Evalezy</th>
                <th className="px-5 py-3.5 font-semibold">Acadine</th>
                <th className="px-5 py-3.5 font-semibold">Checking by hand</th>
              </tr>
            </thead>
            <tbody>
              {[
                ["Teacher reviews every mark before students see it", "Yes: AI marks are drafts", "Results publish automatically", "Yes"],
                ["Student gets their own copy back, checked", "Yes, in red pen, total circled", "Not described: scorecards and feedback", "Depends on the teacher's time"],
                ["Copies matched to students by name and roll number", "Yes, never guessed", "Not described", "By hand"],
                ["Same marking scheme for every copy", "Yes, one per question", "Yes, standard rubrics", "Drifts with fatigue"],
                ["Published price", "Yes: yearly plans of pages, or ₹1 a page; failed copies free", "No, book a demo", "Teacher hours"],
                ["Public grading API", "Yes, docs.evalezy.com", "Not documented", "—"],
                ["Hindi and regional-language answers", "Not yet: English only", "Yes: English, Hindi, Sanskrit", "Yes"],
                ["Question papers, OMR, LMS and analytics in one suite", "No: Evalezy focuses on checking (part of Vacademy)", "Yes", "—"],
              ].map(([k, a, b, c]) => (
                <tr key={k} className="border-t border-line align-top">
                  <th scope="row" className="px-5 py-3.5 text-sm font-semibold text-ink">{k}</th>
                  <td className="px-5 py-3.5 text-sm leading-relaxed text-slate-700">{a}</td>
                  <td className="px-5 py-3.5 text-sm leading-relaxed text-slate-600">{b}</td>
                  <td className="px-5 py-3.5 text-sm leading-relaxed text-slate-600">{c}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="mt-6 flex flex-wrap gap-2">
          <Link href="/compare/acadine/" className="rounded-full border border-pen/40 bg-white px-4 py-2 text-sm font-semibold text-pen-700 hover:border-pen">Evalezy vs Acadine, in full</Link>
          <Link href="/best-ai-copy-checking-software/" className="rounded-full border border-line bg-white px-4 py-2 text-sm font-semibold text-slate-700 hover:border-ink hover:text-ink">Best AI copy checking software 2026</Link>
          <Link href="/compare/" className="rounded-full border border-line bg-white px-4 py-2 text-sm font-semibold text-slate-700 hover:border-ink hover:text-ink">All comparisons</Link>
        </div>
      </section>

      {/* ------------------------------------------------------------ MOBILE APP */}
      <section className="relative overflow-hidden border-y border-line bg-white">
        <div className="wrap grid gap-12 py-20 md:py-28 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
          <div>
            <p className="eyebrow">Evalezy app · iPhone and Android</p>
            <h2 className="h-section mt-3 text-ink">No scanner? Check the whole class from your phone.</h2>
            <p className="mt-5 text-lg leading-relaxed text-slate-600">
              Photograph each student&apos;s copy, tap Next student, and send the class for checking. Every copy is matched
              to its student and comes back checked in red pen, ready to share as one zip. Same login, same plan and pages.
            </p>
            <ol className="mt-8 grid gap-3 sm:grid-cols-2">
              {[
                ["Create the test", "Add the question paper, PDF or photos"],
                ["Scan each copy", "Camera, or pick PDFs"],
                ["Check them all", "Names read, students matched"],
                ["Share checked copies", "One zip to WhatsApp, Drive or email"],
              ].map(([t, b], i) => (
                <li key={t} className="flex gap-3 rounded-2xl border border-line bg-paper p-4">
                  <span className="hand text-2xl leading-6 text-pen">{i + 1}</span>
                  <span>
                    <span className="block font-semibold text-ink">{t}</span>
                    <span className="text-sm text-slate-600">{b}</span>
                  </span>
                </li>
              ))}
            </ol>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link href="/app/" className="btn btn-ink">See the app <ArrowRight className="h-4 w-4" /></Link>
              <Link href="/blog/evalezy-app-check-answer-sheets-on-phone/" className="btn btn-outline">Use cases</Link>
            </div>
            <StoreBadges className="mt-5" />
          </div>
          <PhoneMock />
        </div>
      </section>

      {/* ------------------------------------------------------------ API */}
      <section className="wrap grid gap-12 py-20 md:py-28 lg:grid-cols-[0.85fr_1.15fr] lg:items-center">
        <div>
          <p className="eyebrow">Evaluation API</p>
          <h2 className="h-section mt-3 text-ink">Building an edtech product? Put a red pen in it.</h2>
          <p className="mt-5 text-lg leading-relaxed text-slate-600">
            Grade handwritten copies and typed long answers from your own exam system. Create an exam, upload each
            candidate&apos;s PDF, and read question-wise marks, reasons, feedback and the checked copy. Marks stay drafts until
            you finalize them, and the exams also show up in the Vacademy dashboard for teacher review.
          </p>
          <ul className="mt-6 space-y-2 font-mono text-sm">
            {[["POST", "/exams"], ["POST", "/uploads"], ["POST", "/exams/{id}/submissions"], ["GET", "/submissions/{id}/result"], ["POST", "/exams/{id}/finalize"]].map(([m, p]) => (
              <li key={p} className="flex items-center gap-3">
                <span className={`w-12 rounded-md px-1.5 py-0.5 text-center text-xs font-bold ${m === "GET" ? "bg-ok-50 text-ok" : "bg-biro-50 text-biro"}`}>{m}</span>
                <span className="text-ink">{p}</span>
              </li>
            ))}
          </ul>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <a href={DOCS_URL} className="btn btn-ink" data-track="open_docs">Read the API docs <ArrowRight className="h-4 w-4" /></a>
            <Link href="/api/" className="btn btn-outline">How the API works</Link>
          </div>
        </div>
        <ApiTabs
          tabs={[
            { label: "cURL", code: SNIPPETS.submitCurl, file: "POST /exams/{id}/submissions" },
            { label: "Node.js", code: SNIPPETS.submitNode, file: "submit.mjs" },
            { label: "Python", code: SNIPPETS.submitPython, file: "submit.py" },
            { label: "Result", code: SNIPPETS.result, file: "GET /submissions/{id}/result → 200" },
          ]}
        />
      </section>

      {/* ------------------------------------------------------------ PRICING */}
      <section className="border-y border-line bg-white" id="pricing">
        <div className="wrap py-20 md:py-28">
          <div className="max-w-3xl">
            <p className="eyebrow">Pricing</p>
            <h2 className="h-section mt-3 text-ink">
              Plans from {inrStr(cheapestPlan().price_inr)} a {planPeriod()}, or pay as you go at <PenCircle>{perPageText(EXTRA_CREDIT_INR)}</PenCircle> a page.
            </h2>
            <p className="mt-5 text-lg leading-relaxed text-slate-600">
              Each plan is a pool of pages for the {planPeriod()}, for any number of teachers, with AI reports included.{" "}
              {PLANS.map((p) => `${p.name}: ${inrStr(p.price_inr)} for ${p.credits.toLocaleString("en-IN")} pages (${perPageText(perPage(p))} a page)`).join(". ")}. You are charged for the pages actually checked, and blank pages are not counted. Try it free for {TRIAL_DAYS} days with {TRIAL_CREDITS} free pages, no card needed. Prices exclude {GST_PERCENT}% GST.
            </p>
            <TickList
              className="mt-6"
              items={[
                "Question paper import, marking schemes, name matching and teacher review included",
                "Failed, stopped and unreadable copies are not charged",
                "A 7-page copy uses 7 pages; blank pages are not counted",
                `Enterprise for ${ENTERPRISE.pages.toLocaleString("en-IN")}+ pages a ${planPeriod()}, from ${perPageText(ENTERPRISE.from_per_page_inr)} a page: talk to us`,
              ]}
            />
            <Link href="/pricing/" className="mt-8 inline-flex items-center gap-1 font-semibold text-pen-700">Full pricing <ArrowRight className="h-4 w-4" /></Link>
          </div>
          {/* <PlanCalculator /> hidden: see the import note at the top */}
          <OnsiteCard as="h3" className="mt-12" />
        </div>
      </section>

      {/* ------------------------------------------------------------ FAQ */}
      <section className="wrap py-20 md:py-28">
        <div className="grid gap-10 lg:grid-cols-[0.7fr_1.3fr]">
          <div>
            <h2 className="h-section text-ink">Questions teachers ask us</h2>
            <p className="mt-4 text-slate-600">
              More in the <Link href="/faq/" className="font-semibold text-pen-700 underline underline-offset-4">full FAQ</Link>.
            </p>
          </div>
          <FaqList faqs={HOME_FAQS} />
        </div>
      </section>

      {/* ------------------------------------------------------------ DEMO */}
      <section className="relative overflow-hidden border-t border-line" id="demo">
        <div className="ruled-faint pointer-events-none absolute inset-0" />
        <div className="wrap relative grid gap-12 py-20 md:py-28 lg:grid-cols-[0.9fr_1.1fr]">
          <div>
            <p className="eyebrow">Book a demo</p>
            <h2 className="h-section mt-3 text-ink">Bring your own copies. Watch them get checked.</h2>
            <p className="mt-5 text-lg leading-relaxed text-slate-600">
              In 20 minutes we upload a question paper and a few of your scanned answer sheets, and you see them checked in red pen, matched to students and ready to review.
            </p>
            <TickList
              className="mt-6"
              items={["See the checked copy on your own handwriting", "Set up your marking scheme together", "Get a cost estimate for your volume"]}
            />
          </div>
          <DemoForm origin="home" />
        </div>
      </section>

      <CtaBand title="Give your teachers their evenings back." body="Upload tonight's pile, review it tomorrow. Nothing reaches students until a teacher says so." />
    </main>
  );
}

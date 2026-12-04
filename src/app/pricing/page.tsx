import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { PageShell, pageMetadata } from "@/components/PageShell";
import { BuySteps, PlanCalculator, PlanCards } from "@/components/Interactive";
import { OnsiteCard } from "@/components/Onsite";
import { PenCircle, TickList } from "@/components/Pen";
import { JsonLd } from "@/components/JsonLd";
import { PRICING_FAQS } from "@/content/faqs";
import {
  ENTERPRISE,
  EXTRA_CREDIT_INR,
  GST_PERCENT,
  MIN_TOP_UP_PAGES,
  ONSITE,
  PAGES_PER_COPY,
  PAGES_PER_STUDENT,
  PLANS,
  ROLLOVER_PERCENT,
  SETUP_FEE_INR,
  SITE,
  TOP_UP_MARKUP_PERCENT,
  TRIAL_CREDITS,
  TRIAL_DAYS,
  cheapestPlan,
  copiesFor,
  perPage,
  perPageText,
  planPeriod,
} from "@/lib/site";
import { docsUrl } from "@/content/api";

const PATH = "/pricing/";
export const metadata = pageMetadata(PATH);

const inr = (n: number) => `₹${Math.round(n).toLocaleString("en-IN")}`;
const num = (n: number) => Math.round(n).toLocaleString("en-IN");
const paise = (n: number) => perPageText(n);
/** "~140", "~3,400": students a plan covers, to the nearest ten (rounded down to fifty from a thousand up). */
const students = (pages: number, perStudent: number) => {
  const n = pages / perStudent;
  return `~${num(n >= 1000 ? Math.floor(n / 50) * 50 : Math.round(n / 10) * 10)}`;
};
const lowestPerPage = Math.min(...PLANS.map(perPage));
const payg = `₹${EXTRA_CREDIT_INR}`;
const setup = inr(SETUP_FEE_INR);

const RULES: [string, string][] = [
  ["You pay for pages checked", "A plan is a pool of pages. Each page of a copy that Evalezy checks takes one page from it; on a yearly plan nothing else is counted. On pay as you go and the free trial, reading a question paper (a few pages, shown before it starts) and AI reports (10 pages for a class report) also use pages."],
  ["Blank pages are not counted", "A page with no writing on it, such as an empty back or an unused sheet, is not charged."],
  [`A copy is ${PAGES_PER_COPY} pages, only as a guide`, `We show plans in copies of ${PAGES_PER_COPY} pages (front and back counted) so you can picture them. A 6-page copy uses 6 pages; a 20-page copy uses 20.`],
  ["Pages last 12 months", `A plan's pages are valid for a ${planPeriod()} from the day you pay. When you renew, up to ${ROLLOVER_PERCENT}% of the pages you did not use carry over.`],
  ["Need more pages mid-year?", `Add any number, from ${num(MIN_TOP_UP_PAGES)}, at your plan's own per-page price plus ${TOP_UP_MARKUP_PERCENT}%. Pages you add do not expire.`],
  ["Upgrade any time", "Move to a bigger plan during the year and pay only the difference."],
  ...(SETUP_FEE_INR > 0
    ? ([[
        "One-time setup and support",
        `Your first payment, whether a yearly plan or your first pay-as-you-go pages, includes ${setup} plus GST for training on the software, setting up the mobile app and a week of dedicated support. It is charged once per account, never on renewals, upgrades or later top-ups. The free trial stays free, and on Enterprise it is part of the agreed price.`,
      ]] as [string, string][])
    : []),
  ["GST and invoices", `Prices exclude ${GST_PERCENT}% GST. You pay online through Razorpay (UPI, cards, net banking) and get a GST invoice by email.`],
];

const INCLUDED = [
  "Any number of teachers",
  "AI reports for every student and for the class",
  "Question paper import and AI-drafted marking schemes",
  "Reading names and matching copies to students",
  "The red-pen checked copy PDF",
  "Teacher review, edits and release",
  "Result emails to students with the checked copy",
  "The phone app for scanning copies",
];

const FREE = ["Blank pages", "Failed checks", "Stopped or cancelled checks", "Copies too blurred to read", "Reading names in bulk uploads", "Teacher edits"];

export default function Page() {
  const cheapest = cheapestPlan();
  return (
    <PageShell
      path={PATH}
      eyebrow="Pricing"
      h1={<>Yearly plans from <PenCircle>{paise(lowestPerPage)}</PenCircle> a page. Or pay as you go at {payg}.</>}
      lede={`Plans start at ${inr(cheapest.price_inr)} a ${planPeriod()} for ${num(cheapest.credits)} pages, about ${num(copiesFor(cheapest.credits))} copies. Every plan has any number of teachers and AI reports included. No plan? Pay ${payg} a page, with no yearly fee.${SETUP_FEE_INR > 0 ? ` Your first payment includes a one-time ${setup} setup and support charge.` : ""} Try it free for ${TRIAL_DAYS} days with ${TRIAL_CREDITS} pages, no card needed. Prices exclude ${GST_PERCENT}% GST.`}
      secondary={null}
      visual={
        <div className="ruled mx-auto flex max-w-md items-center gap-6 rounded-[1.75rem] border border-line p-6 pl-16 shadow-paper">
          <img src="/copy/page-1-sm.webp" alt="The 7-page sample copy" className="w-28 shrink-0 -rotate-3 rounded shadow-paper" width={560} height={746} />
          <div>
            <p className="text-sm text-slate-500">The sample copy on this site</p>
            <p className="mt-1 font-mono text-sm text-slate-600">7 pages checked = 7 pages used</p>
            <p className="h-display mt-1 text-5xl text-pen">7</p>
            <p className="mt-2 text-sm text-slate-500">38 questions marked, every page annotated.</p>
          </div>
        </div>
      }
      faqs={PRICING_FAQS}
      faqTitle="Pricing questions"
    >
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Product",
          name: "Evalezy AI answer sheet checking",
          description: "AI checking of handwritten answer sheets with a red-pen checked copy: yearly plans that include a pool of pages, or pay as you go by the page.",
          brand: { "@type": "Brand", name: "Evalezy" },
          url: `${SITE}${PATH}`,
          image: `${SITE}/og.png`,
          offers: [
            ...PLANS.map((p) => ({
              "@type": "Offer",
              name: `${p.name} (${planPeriod()})`,
              price: String(p.price_inr),
              priceCurrency: "INR",
              url: `${SITE}${PATH}`,
              availability: "https://schema.org/InStock",
              description: `${num(p.credits)} pages checked in a ${planPeriod()} (${paise(perPage(p))} a page), any number of teachers, AI reports included. Excludes GST.`,
            })),
            {
              "@type": "Offer",
              name: "Pay as you go",
              price: String(EXTRA_CREDIT_INR),
              priceCurrency: "INR",
              url: `${SITE}${PATH}`,
              availability: "https://schema.org/InStock",
              description: `${payg} for each page checked, bought ${num(MIN_TOP_UP_PAGES)} pages or more at a time, with no yearly fee. Excludes GST.`,
            },
            {
              "@type": "Offer",
              name: `${ONSITE.name} kit`,
              price: String(ONSITE.kit_inr),
              priceCurrency: "INR",
              url: `${SITE}/onsite/`,
              availability: "https://schema.org/InStock",
              description: "An all-in-one printer that scans and prints, with setup, added once to any plan. Excludes GST.",
            },
            ...(SETUP_FEE_INR > 0
              ? [{
                  "@type": "Offer",
                  name: "One-time setup and support",
                  price: String(SETUP_FEE_INR),
                  priceCurrency: "INR",
                  url: `${SITE}${PATH}`,
                  availability: "https://schema.org/InStock",
                  description: "Charged once per account with the first payment (any yearly plan or the first pay-as-you-go pages): training on the software, mobile app setup and a week of dedicated support. Not charged on renewals, upgrades or later top-ups. Excludes GST.",
                }]
              : []),
          ],
        }}
      />
      <section className="wrap py-16 md:py-20">
        <PlanCards />
        <div className="mt-8"><BuySteps /></div>
      </section>

      <section className="border-y border-line bg-white">
        <div className="wrap py-16 md:py-20">
          <h2 className="h-section text-ink">The plans side by side</h2>
          <p className="mt-3 max-w-3xl text-slate-600">
            Every plan does the same things. They differ only in how many pages you get, and the more pages, the less each one costs.
          </p>
          <div className="mt-8 overflow-x-auto rounded-2xl border border-line">
            <table className="w-full min-w-[46rem] text-left">
              <thead className="bg-paper-2 text-sm text-ink">
                <tr>
                  <th className="px-5 py-3 font-semibold">Plan</th>
                  <th className="px-5 py-3 font-semibold">Price a {planPeriod()}</th>
                  <th className="px-5 py-3 font-semibold">Pages</th>
                  <th className="px-5 py-3 font-semibold">A page</th>
                  <th className="px-5 py-3 font-semibold">Copies of {PAGES_PER_COPY} pages</th>
                  <th className="px-5 py-3 font-semibold">School students</th>
                  <th className="px-5 py-3 font-semibold">College or coaching students</th>
                </tr>
              </thead>
              <tbody>
                {PLANS.map((p) => (
                  <tr key={p.key} className="border-t border-line">
                    <th scope="row" className="px-5 py-3.5 font-semibold text-ink">{p.name}</th>
                    <td className="px-5 py-3.5 font-mono text-sm">{inr(p.price_inr)}</td>
                    <td className="px-5 py-3.5 font-mono text-sm">{num(p.credits)}</td>
                    <td className="px-5 py-3.5 font-mono text-sm font-semibold text-ink">{paise(perPage(p))}</td>
                    <td className="px-5 py-3.5 font-mono text-sm">{num(copiesFor(p.credits))}</td>
                    <td className="px-5 py-3.5 font-mono text-sm">{students(p.credits, PAGES_PER_STUDENT.school)}</td>
                    <td className="px-5 py-3.5 font-mono text-sm">{students(p.credits, PAGES_PER_STUDENT.college)}</td>
                  </tr>
                ))}
                <tr className="border-t border-line">
                  <th scope="row" className="px-5 py-3.5 font-semibold text-ink">Enterprise</th>
                  <td className="px-5 py-3.5 font-mono text-sm">{inr(ENTERPRISE.from_price_inr)}+</td>
                  <td className="px-5 py-3.5 font-mono text-sm">{num(ENTERPRISE.pages)}+</td>
                  <td className="px-5 py-3.5 font-mono text-sm font-semibold text-ink">from {paise(ENTERPRISE.from_per_page_inr)}</td>
                  <td className="px-5 py-3.5 font-mono text-sm">{num(copiesFor(ENTERPRISE.pages))}+</td>
                  <td className="px-5 py-3.5 font-mono text-sm">{num(ENTERPRISE.pages / PAGES_PER_STUDENT.school)}+</td>
                  <td className="px-5 py-3.5 font-mono text-sm">{num(Math.floor(ENTERPRISE.pages / PAGES_PER_STUDENT.college / 100) * 100)}+</td>
                </tr>
                <tr className="border-t border-line bg-paper-2">
                  <th scope="row" className="px-5 py-3.5 font-semibold text-ink">Pay as you go</th>
                  <td className="px-5 py-3.5 text-sm text-slate-600">No yearly fee</td>
                  <td className="px-5 py-3.5 text-sm text-slate-600">From {num(MIN_TOP_UP_PAGES)}</td>
                  <td className="px-5 py-3.5 font-mono text-sm font-semibold text-ink">{paise(EXTRA_CREDIT_INR)}</td>
                  <td className="px-5 py-3.5 text-sm text-slate-600" colSpan={3}>Buy pages when you need them</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="mt-3 text-xs text-slate-500">
            Student figures are a guide for one year: a school student writes about {PAGES_PER_STUDENT.school} pages (25 copies of 10 pages), a college student about {PAGES_PER_STUDENT.college} (16 copies of 20 pages), a coaching student about {PAGES_PER_STUDENT.coaching} (40 tests of 8 pages). Prices exclude {GST_PERCENT}% GST.
            {SETUP_FEE_INR > 0 && ` Prices in this table are for the pages only: your first payment also includes the one-time ${setup} setup and support charge (not charged on renewals; part of the agreed price on Enterprise).`}
          </p>
        </div>
      </section>

      <section className="wrap scroll-mt-24 py-16 md:py-20" id="calculator">
        <h2 className="h-section text-ink">Work out your cost</h2>
        <p className="mt-3 max-w-3xl text-slate-600">Students × copies × pages gives the pages you need in a year. We then show the cheapest way to buy them{SETUP_FEE_INR > 0 ? ", and what the first year costs with the one-time setup charge" : ""}.</p>
        <div className="mt-8"><PlanCalculator /></div>
      </section>

      <section className="border-y border-line bg-white">
        <div className="wrap py-16 md:py-20">
          <h2 className="h-section text-ink">How billing works</h2>
          <dl className="mt-8 grid gap-x-10 gap-y-7 md:grid-cols-2">
            {RULES.map(([t, b]) => (
              <div key={t}>
                <dt className="h-card text-lg text-ink">{t}</dt>
                <dd className="mt-1.5 leading-relaxed text-slate-600">{b}</dd>
              </div>
            ))}
          </dl>
          <p className="mt-8 max-w-3xl text-slate-600">
            Worked examples:{" "}
            <Link href="/blog/ai-copy-checking-price-per-page/" className="font-medium text-ink underline underline-offset-4">how page billing works and how to pick a plan</Link>, and what a year costs for a{" "}
            <Link href="/blog/ai-copy-checking-cost-for-schools/" className="font-medium text-ink underline underline-offset-4">school</Link>, a{" "}
            <Link href="/blog/answer-script-evaluation-cost-colleges-universities/" className="font-medium text-ink underline underline-offset-4">college or university</Link> and a{" "}
            <Link href="/blog/test-series-copy-checking-cost-coaching-institutes/" className="font-medium text-ink underline underline-offset-4">coaching institute</Link>.
          </p>
        </div>
      </section>

      <section className="wrap py-16 md:py-20">
        <h2 className="h-section text-ink">Add-ons</h2>
        <div className="mt-8 grid gap-6 lg:grid-cols-3">
          <div className="card flex flex-col p-7">
            <p className="eyebrow">Included</p>
            <h3 className="h-card mt-3 text-xl text-ink">AI reports</h3>
            <p className="h-display mt-3 text-4xl text-ink">₹0</p>
            <p className="mt-3 leading-relaxed text-slate-600">
              A report for every student and one for the class, written from the checked copies: where marks were lost and what to work on. Included in every yearly plan.
            </p>
          </div>
          <div className="card flex flex-col p-7">
            <p className="eyebrow">When you run short</p>
            <h3 className="h-card mt-3 text-xl text-ink">More pages</h3>
            <p className="h-display mt-3 text-4xl text-ink">Plan price <span className="text-xl text-slate-500">+ {TOP_UP_MARKUP_PERCENT}%</span></p>
            <p className="mt-3 leading-relaxed text-slate-600">
              On {cheapest.name} that is {paise(perPage(cheapest) * (1 + TOP_UP_MARKUP_PERCENT / 100))} a page. Buy {num(MIN_TOP_UP_PAGES)} pages or more from the app; they do not expire.
            </p>
          </div>
          <div className="card flex flex-col p-7">
            <p className="eyebrow">At your school</p>
            <h3 className="h-card mt-3 text-xl text-ink">{ONSITE.name}</h3>
            <p className="h-display mt-3 text-4xl text-ink">{inr(ONSITE.kit_inr)} <span className="text-xl text-slate-500">once</span></p>
            <p className="mt-3 leading-relaxed text-slate-600">
              A printer that scans the copies in and prints the checked copies out, with setup. Want us to do it? A visit is {inr(ONSITE.visit_inr)} a day.
            </p>
            <Link href="/onsite/" className="mt-4 inline-flex items-center gap-1 font-semibold text-pen-700" data-track="onsite_view">How OnSite works <ArrowRight className="h-4 w-4" /></Link>
          </div>
        </div>
        <OnsiteCard className="mt-10" />
      </section>

      <section className="border-y border-line bg-white">
        <div className="wrap grid gap-10 py-16 md:py-20 lg:grid-cols-2">
          <div>
            <h2 className="h-display text-3xl text-ink">Included in every plan</h2>
            <TickList className="mt-6" items={INCLUDED} />
          </div>
          <div>
            <h2 className="h-display text-3xl text-ink">Never charged</h2>
            <TickList className="mt-6" items={FREE} />
            <p className="mt-6 leading-relaxed text-slate-600">
              A re-check is a fresh check and uses pages again. Edits a teacher makes are free and are kept.
            </p>
            <Link href="/faq/" className="mt-6 inline-flex items-center gap-1 font-semibold text-pen-700">All questions <ArrowRight className="h-4 w-4" /></Link>
          </div>
        </div>
      </section>

      <section className="wrap py-16 md:py-20">
        <div className="mx-auto flex max-w-3xl flex-col rounded-[1.25rem] border-2 border-ink bg-ink p-7 text-white">
          <p className="eyebrow eyebrow-dark">API</p>
          <p className="h-display mt-4 text-5xl">₹1<span className="text-xl text-slate-400"> / page</span></p>
          <p className="mt-1 text-sm text-slate-400">No plan needed · $0.01 outside India · 1 credit a page</p>
          <p className="mt-5 leading-relaxed text-slate-300">For edtech platforms, ERPs and exam systems grading handwritten copies or typed long answers from their own software. For large volumes, ask us about a contract price.</p>
          <TickList
            dark
            className="mt-6 flex-1"
            items={[
              "Exams, rubrics, candidates, PDF uploads and results",
              "A fixed-price quote before grading: every page of the PDF, blank pages included",
              "Typed tests: a non-blank long answer counts as 1 page; objective answers free",
              "Failed and cancelled copies: not charged",
            ]}
          />
          <Link href="/demo/#api" className="btn btn-pen mt-8 w-full" data-track="request_api">Request API access</Link>
          <a href={docsUrl("/platform/pricing")} className="mt-4 text-center text-sm font-semibold text-slate-300 underline decoration-white/30 underline-offset-4">API pricing details</a>
        </div>
      </section>
    </PageShell>
  );
}

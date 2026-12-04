import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { BlogShell, postMetadata, Callout, Steps, Table, WhereEvalezyFits } from "@/components/BlogShell";
import {
  ENTERPRISE,
  EXTRA_CREDIT_INR,
  GST_PERCENT,
  MIN_TOP_UP_PAGES,
  ONSITE,
  PAGES_PER_COPY,
  PLANS,
  PLAN_MONTHS,
  ROLLOVER_PERCENT,
  SETUP_FEE_INR,
  TOP_UP_MARKUP_PERCENT,
  TRIAL_CREDITS,
  TRIAL_DAYS,
  cheapestPlan,
  copiesFor,
  perPage,
  perPageText,
  planPeriod,
  signupHref,
  type Plan,
} from "@/lib/site";

const SLUG = "ai-copy-checking-price-per-page";
/** The companion announcement of the 30 November 2026 pricing. */
const ANNOUNCEMENT = "/blog/evalezy-new-pricing-2026/";
export const metadata = postMetadata(SLUG);

const num = (n: number) => Math.round(n).toLocaleString("en-IN");
const inr = (n: number) => `₹${num(n)}`;
const paise = (n: number) => perPageText(n);
const year = planPeriod();
const payg = EXTRA_CREDIT_INR;
const cheapest = cheapestPlan();
/** Plans sold as a pool of pages (no user count), smallest first: the ones the /pricing/ calculator compares. */
const POOL = PLANS.filter((p) => p.users == null).sort((a, b) => a.price_inr - b.price_inr);
const lowest = Math.min(...POOL.map(perPage));
const biggest = POOL[POOL.length - 1];
const highest = Math.max(...POOL.map(perPage));
/** Pages a year at which the cheapest plan and pay as you go cost the same. */
const breakEven = cheapest.price_inr / payg;
const withGst = (n: number) => n * (1 + GST_PERCENT / 100);
const kitPlans = [...PLANS.filter((p) => ONSITE.kit_included_in.includes(p.key)).map((p) => p.name), "Enterprise"].join(" and ");

/*
 * The same sum as PlanCalculator on /pricing/ (src/components/Interactive.tsx): pages a year, then the
 * cheapest of pay as you go, or a plan plus pages added at its top-up price when the pool runs short.
 */
const topUpRate = (p: Plan) => Math.min(payg, Math.round(perPage(p) * (100 + TOP_UP_MARKUP_PERCENT) * 100) / 10000);
interface Way {
  name: string;
  plan: Plan | null;
  extraPages: number;
  extraRate: number;
  total: number;
}
function cheapestWay(need: number): Way {
  const options: Way[] = [
    { name: "Pay as you go", plan: null, extraPages: Math.max(need, need > 0 ? MIN_TOP_UP_PAGES : 0), extraRate: payg, total: 0 },
    ...POOL.map((p) => ({ name: p.name, plan: p, extraPages: Math.max(0, need - p.credits), extraRate: topUpRate(p), total: 0 })),
  ].map((o) => ({ ...o, total: (o.plan?.price_inr ?? 0) + o.extraPages * o.extraRate }));
  return options.reduce((a, b) => (b.total < a.total ? b : a));
}

/** Where each way of buying is cheapest, in steps of 100 pages, up to where Enterprise starts. */
const RANGES = (() => {
  const out: { way: Way; from: number; to: number }[] = [];
  for (let n = 100; n < ENTERPRISE.pages; n += 100) {
    const way = cheapestWay(n);
    const last = out[out.length - 1];
    if (last && last.way.name === way.name) last.to = n;
    else out.push({ way, from: last ? last.to : 0, to: n });
  }
  if (out.length) out[out.length - 1].to = ENTERPRISE.pages;
  return out;
})();

const EXAMPLES = [
  { label: "A tutor or small coaching centre", students: 60, copies: 20, pages: 6 },
  { label: "A small school", students: 150, copies: 20, pages: 10 },
  { label: "A school", students: 400, copies: 25, pages: 10 },
  { label: "A coaching institute", students: 1000, copies: 40, pages: 8 },
  { label: "A group of schools", students: 4000, copies: 25, pages: 10 },
].map((e) => {
  const need = e.students * e.copies * e.pages;
  return { ...e, need, way: cheapestWay(need) };
});
const wayText = (w: Way) => (w.plan ? (w.extraPages > 0 ? `${w.name} + ${num(w.extraPages)} added pages` : w.name) : "Pay as you go");
/** The first example that needs pages added to a plan, for the walk-through. */
const topUpExample = EXAMPLES.find((e) => e.way.plan && e.way.extraPages > 0);
const nextPlanFor = (need: number) => POOL.find((p) => p.credits >= need);

/** Upgrading pays the price difference; past this many added pages, the next plan up costs less than adding pages. */
const UPGRADES = POOL.slice(0, -1).map((p, i) => {
  const next = POOL[i + 1];
  const diff = next.price_inr - p.price_inr;
  return { plan: p, next, diff, rate: topUpRate(p), pages: Math.floor(diff / topUpRate(p) / 100) * 100 };
});

const unused = Math.round((cheapest.credits * 0.2) / 1000) * 1000;
const sampleNeed = EXAMPLES[2];

export default function Page() {
  return (
    <BlogShell
      slug={SLUG}
      takeaways={[
        `Evalezy charges by the page actually checked: ${paise(lowest)} to ${paise(highest)} a page on a yearly plan, from ${paise(ENTERPRISE.from_per_page_inr)} on Enterprise, and ${perPageText(payg)} on pay as you go, before ${GST_PERCENT}% GST.`,
        "Blank pages are not counted, a sheet written on both sides is 2 pages, and a long answer typed in an online test counts as 1 page.",
        `A ${PAGES_PER_COPY}-page copy costs ${paise(PAGES_PER_COPY * lowest)} to ${paise(PAGES_PER_COPY * payg)} to check on a plan or pay as you go. The ${PAGES_PER_COPY}-page copy is only a guide: you pay for the pages a copy really has.`,
        `Below ${num(breakEven)} pages a ${year}, pay as you go is cheapest; above that, a plan is. The calculator on the pricing page does the sum for you.`,
        `Running short? Add pages at your plan’s price + ${TOP_UP_MARKUP_PERCENT}%, or upgrade and pay only the difference. Up to ${ROLLOVER_PERCENT}% of unused plan pages carry over when you renew.`,
      ]}
      toc={[
        { id: "page", label: "What counts as a page" },
        { id: "cost-per-copy", label: "What a page and a copy cost" },
        { id: "pick", label: "How to pick a plan" },
        { id: "examples", label: "Worked examples" },
        { id: "payg-or-plan", label: "Pay as you go or a plan?" },
        { id: "top-up-or-upgrade", label: "Running short: add pages or upgrade" },
        { id: "carry-over", label: "Unused pages and renewal" },
        { id: "free", label: "What is free, what is charged again" },
      ]}
      faqs={[
        {
          q: "What is the price per page for AI copy checking on Evalezy?",
          a: `${paise(highest)} a page on ${cheapest.name}, falling to ${paise(lowest)} on ${biggest.name}, from ${paise(ENTERPRISE.from_per_page_inr)} on Enterprise, and ${perPageText(payg)} a page on pay as you go with no yearly fee. Prices exclude ${GST_PERCENT}% GST.`,
        },
        {
          q: "How much does it cost to check one answer sheet?",
          a: `It depends on its pages. A ${PAGES_PER_COPY}-page copy costs ${paise(PAGES_PER_COPY * highest)} on ${cheapest.name}, ${paise(PAGES_PER_COPY * lowest)} on ${biggest.name} and ${paise(PAGES_PER_COPY * payg)} on pay as you go, before GST. Blank pages are not counted, and failed or unreadable copies are free.`,
        },
        {
          q: "Are blank pages charged?",
          a: "No. In the dashboard and the app, blank pages are not counted, so an empty back or an unused sheet costs nothing. (The Evaluation API for developers is billed differently; see the API page.)",
        },
        {
          q: "When is pay as you go cheaper than a yearly plan?",
          a: `When you check fewer than ${num(breakEven)} pages a ${year}, about ${num(copiesFor(breakEven))} copies of ${PAGES_PER_COPY} pages. At that point ${cheapest.name} (${inr(cheapest.price_inr)}) and pay as you go cost the same; above it, the plan is cheaper. Pay-as-you-go pages do not expire.`,
        },
        {
          q: "What happens to unused pages at the end of the year?",
          a: `Plan pages are valid for ${PLAN_MONTHS} months. When you renew, up to ${ROLLOVER_PERCENT}% of the pages you did not use carry over. Pages bought as pay as you go do not expire.`,
        },
        {
          q: "Is a re-check charged?",
          a: "Yes. A re-check is a fresh check that replaces the marks, so its pages are charged again. Teacher edits are free and are kept.",
        },
      ]}
    >
      <p>
        AI copy checking can be priced by the copy, the student, the teacher or the month. Evalezy prices by the page, and since
        its <Link href={ANNOUNCEMENT}>new pricing on 30 November 2026</Link> every plan is a yearly pool of pages. This guide
        explains what counts as a page, what one answer copy costs, and how to work out which plan fits your institute. All
        prices exclude {GST_PERCENT}% GST.
        {SETUP_FEE_INR > 0 && ` Your first payment, whatever you buy, also includes a one-time setup and support charge of ₹${SETUP_FEE_INR.toLocaleString("en-IN")} (training, mobile app setup and a week of dedicated support); it is not charged on renewals, upgrades or later top-ups, and it does not change the price of a page.`}
      </p>

      <h2 id="page">What counts as a page</h2>
      <ul>
        <li><strong>Every page Evalezy checks counts once.</strong> Front and back are counted separately, so a sheet written on both sides is 2 pages.</li>
        <li><strong>Blank pages are not counted</strong> in the dashboard or the app: an empty back, or unused sheets at the end of a booklet.</li>
        <li><strong>A typed long answer is 1 page.</strong> Essays, letters and emails typed in an online test count as 1 page each. A blank typed answer gets 0 at once and costs nothing.</li>
      </ul>
      <p>
        A <strong>copy</strong> is one student’s answer sheet. To picture what a plan covers, we count a copy as {PAGES_PER_COPY}{" "}
        pages, but that is only a guide: the <Link href="/sample/">sample copy on this site</Link> has 7 pages and uses 7.
      </p>
      <Callout title="The API is billed differently">
        <p>
          The Evaluation API for developers has its own pricing: it charges every page of the PDF it quotes at upload, blank pages
          included. Everything in this guide is about the dashboard and the app. See the <Link href="/api/">API page</Link>.
        </p>
      </Callout>

      <h2 id="cost-per-copy">What a page and a copy cost</h2>
      <Table
        head={["", "A page", "8-page copy", `${PAGES_PER_COPY}-page copy`, "20-page copy"]}
        caption={`Plan prices assume you use the plan’s pages. Prices exclude ${GST_PERCENT}% GST.`}
        rows={[
          ...POOL.map((p) => [<strong key={p.key}>{p.name}</strong>, paise(perPage(p)), paise(perPage(p) * 8), paise(perPage(p) * PAGES_PER_COPY), paise(perPage(p) * 20)]),
          [<strong key="enterprise">Enterprise</strong>, `From ${paise(ENTERPRISE.from_per_page_inr)}`, `From ${paise(ENTERPRISE.from_per_page_inr * 8)}`, `From ${paise(ENTERPRISE.from_per_page_inr * PAGES_PER_COPY)}`, `From ${paise(ENTERPRISE.from_per_page_inr * 20)}`],
          [<strong key="payg">Pay as you go</strong>, perPageText(payg), paise(payg * 8), paise(payg * PAGES_PER_COPY), paise(payg * 20)],
        ]}
      />
      <p>
        A plan’s price a page only holds if you use its pages. A plan you fill halfway costs twice as much a page, which is why
        picking the right size matters more than picking the lowest price a page.
      </p>

      <h2 id="pick">How to pick a plan</h2>
      <Steps
        items={[
          { title: "Count the pages you check in a year", body: `Students × copies a student × pages a copy, leaving out blank pages. ${num(sampleNeed.students)} students writing ${sampleNeed.copies} copies of ${sampleNeed.pages} pages is ${num(sampleNeed.need)} pages.` },
          { title: "Compare every way to buy", body: "Pay as you go, each plan on its own, and each plan with pages added at its top-up price when the pool runs short. The cheapest of these is your answer." },
          { title: "Look one plan up", body: "If you are close to the top of a plan, the next plan can cost less than the pages you would add." },
        ]}
      />
      <p>
        The calculator on the <Link href="/pricing/">pricing page</Link> does exactly this from three numbers. Done for every
        volume, it gives this table:
      </p>
      <Table
        head={[`Pages you check in a ${year}`, "Cheapest way to buy", `What you pay a ${year}`]}
        caption={`Boundaries are rounded to 100 pages. Prices exclude ${GST_PERCENT}% GST.`}
        rows={[
          ...RANGES.map((r) => {
            const p = r.way.plan;
            const adds = p != null && r.to > p.credits;
            return [
              r.from === 0 ? `Up to ${num(r.to)}` : `About ${num(r.from)} to ${num(r.to)}`,
              p ? `${p.name}${adds ? `, adding pages above ${num(p.credits)}` : ""}` : "Pay as you go",
              p ? `${inr(p.price_inr)}${adds ? `, + ${paise(r.way.extraRate)} a page above ${num(p.credits)}` : ""}` : `${perPageText(payg)} a page (${num(MIN_TOP_UP_PAGES)} pages or more at a time)`,
            ];
          }),
          [`${num(ENTERPRISE.pages)} or more`, "Enterprise", `From ${paise(ENTERPRISE.from_per_page_inr)} a page, agreed with us`],
        ]}
      />

      <h2 id="examples">Worked examples</h2>
      <Table
        head={["Institute", `Pages a ${year}`, "Cheapest way", `A ${year}`, `With ${GST_PERCENT}% GST`, "A page"]}
        rows={EXAMPLES.map((e) => [
          <span key={e.label}>{e.label}<br /><span className="text-sm text-slate-500">{num(e.students)} × {e.copies} × {e.pages} pages</span></span>,
          num(e.need),
          wayText(e.way),
          inr(e.way.total),
          inr(withGst(e.way.total)),
          paise(e.way.total / e.need),
        ])}
      />
      {topUpExample && topUpExample.way.plan && (
        <p>
          Take {topUpExample.label.toLowerCase()}: {num(topUpExample.students)} students × {topUpExample.copies} tests ×{" "}
          {topUpExample.pages} pages is {num(topUpExample.need)} pages. {topUpExample.way.plan.name} covers{" "}
          {num(topUpExample.way.plan.credits)}; the other {num(topUpExample.way.extraPages)} are added at{" "}
          {paise(topUpExample.way.extraRate)} a page ({topUpExample.way.plan.name}’s price plus {TOP_UP_MARKUP_PERCENT}%), for{" "}
          {inr(topUpExample.way.total)} in all.
          {(() => {
            const next = nextPlanFor(topUpExample.need);
            return next ? ` That is less than buying ${next.name} for ${inr(next.price_inr)}.` : "";
          })()}
        </p>
      )}
      <p>
        Want a printer at the school as well? The {ONSITE.name} kit is included with {kitPlans}; on other plans it is an add-on
        for {inr(ONSITE.kit_inr)} once, plus GST. See <Link href="/onsite/">how OnSite works</Link>.
      </p>

      <h2 id="payg-or-plan">Pay as you go or a plan?</h2>
      <p>
        Pay as you go costs {perPageText(payg)} a page with no yearly fee, bought {num(MIN_TOP_UP_PAGES)} pages or more at a time,
        and those pages do not expire. {cheapest.name} costs {inr(cheapest.price_inr)} for {num(cheapest.credits)} pages. The two
        cost the same at <strong>{num(breakEven)} pages a {year}</strong>, about {num(copiesFor(breakEven))} copies of{" "}
        {PAGES_PER_COPY} pages. Below that, pay as you go is cheaper; above it, {cheapest.name} is, even with part of its pool
        unused.
      </p>
      <ul>
        <li><strong>Pay as you go suits</strong> a few tests a term, a trial run on one exam, or volumes that change a lot from year to year.</li>
        <li><strong>A plan suits</strong> regular tests through the year, many teachers sharing one pool, and anyone checking more than {num(breakEven)} pages a {year}.</li>
      </ul>

      <h2 id="top-up-or-upgrade">Running short: add pages or upgrade</h2>
      <p>
        On a plan you can add pages at the plan’s own price a page plus {TOP_UP_MARKUP_PERCENT}%, {num(MIN_TOP_UP_PAGES)} pages or
        more at a time. Or move up to a bigger plan during the {year} and pay only the difference. Which costs less depends on how
        many pages you are short:
      </p>
      <Table
        head={["Your plan", "Added pages cost", "Next plan up", "Upgrade costs", "Upgrading costs less once you need more than"]}
        caption="Upgrade cost = the difference between the two plan prices, before GST."
        rows={UPGRADES.map((u) => [u.plan.name, `${paise(u.rate)} a page`, u.next.name, inr(u.diff), `${num(u.pages)} more pages`])}
      />

      <h2 id="carry-over">Unused pages and renewal</h2>
      <p>
        Plan pages are valid for {PLAN_MONTHS} months. When you renew, up to {ROLLOVER_PERCENT}% of the pages you did not use carry
        over: finish a {year} with {num(unused)} of {cheapest.name}’s {num(cheapest.credits)} pages unused, and up to{" "}
        {num((unused * ROLLOVER_PERCENT) / 100)} move into the next {year}. Pages bought as pay as you go do not expire. So size a
        plan to the pages you are sure to check, and add pages if a heavy term comes.
      </p>

      <h2 id="free">What is free, what is charged again</h2>
      <Table
        head={["What", "Charged?"]}
        rows={[
          ["Blank pages", "No"],
          ["Failed, stopped and unreadable copies", "No"],
          ["Reading names and matching copies to students", "No"],
          ["Teacher edits to marks and remarks", "No"],
          ["A re-check of a copy", "Yes, again: it is a fresh check that replaces the marks"],
          ["Reading a question paper", "Free on a yearly plan; on pay as you go and the trial, a few pages (shown before it starts)"],
          ["AI reports for students and the class", "Free on a yearly plan; on pay as you go and the trial they use pages (10 for a class report)"],
        ]}
      />

      <div className="my-8 flex flex-col gap-3 rounded-2xl border border-pen-100 bg-pen-50/60 p-6 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="!mt-0 font-bold text-ink">Count your own pages</p>
          <p className="!mt-1 text-sm text-slate-600">Try {TRIAL_DAYS} days free with {TRIAL_CREDITS} pages, then size a plan from what you checked.</p>
        </div>
        <div className="flex shrink-0 flex-wrap gap-2">
          <Link href="/pricing/" className="btn btn-outline !no-underline">Open the calculator</Link>
          <a href={signupHref()} className="btn btn-pen !text-white !no-underline" rel="nofollow" data-track="cta_trial_click">
            Start free trial <ArrowRight className="h-4 w-4" />
          </a>
        </div>
      </div>

      <WhereEvalezyFits>
        <p>
          Evalezy reads scanned or phone-photographed answer sheets, marks each answer against one scheme per question and returns
          the student’s own <Link href="/checked-copy/">copy checked in red pen</Link>, with every mark waiting for{" "}
          <Link href="/teacher-review/">teacher review</Link>. For the full list of plans and what changed on 30 November 2026, read{" "}
          <Link href={ANNOUNCEMENT}>Evalezy’s new pricing</Link>; to see it on your own copies, <Link href="/demo/">book a demo</Link>.
        </p>
      </WhereEvalezyFits>
    </BlogShell>
  );
}

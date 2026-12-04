import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { BlogShell, postMetadata, Callout, Table, WhereEvalezyFits } from "@/components/BlogShell";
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
  buyHref,
  cheapestPlan,
  copiesFor,
  perPage,
  perPageText,
  planPeriod,
  signupHref,
} from "@/lib/site";

const SLUG = "evalezy-new-pricing-2026";
/** The companion explainer: how pages are counted and how to pick a plan. */
const EXPLAINER = "/blog/ai-copy-checking-price-per-page/";
export const metadata = postMetadata(SLUG);

const num = (n: number) => Math.round(n).toLocaleString("en-IN");
const inr = (n: number) => `₹${num(n)}`;
const paise = (n: number) => perPageText(n);
const year = planPeriod();
const cheapest = cheapestPlan();
const biggest = PLANS.reduce((a, b) => (b.price_inr > a.price_inr ? b : a), PLANS[0]);
const lowest = Math.min(...PLANS.map(perPage));
const highest = Math.max(...PLANS.map(perPage));
const payg = perPageText(EXTRA_CREDIT_INR);
/** Pages a year at which the cheapest plan and pay as you go cost the same. */
const breakEven = cheapest.price_inr / EXTRA_CREDIT_INR;
const withGst = (n: number) => n * (1 + GST_PERCENT / 100);
const kitPlans = [...PLANS.filter((p) => ONSITE.kit_included_in.includes(p.key)).map((p) => p.name), "Enterprise"].join(" and ");

function PricingCta() {
  return (
    <div className="my-8 flex flex-col gap-3 rounded-2xl border border-pen-100 bg-pen-50/60 p-6 sm:flex-row sm:items-center sm:justify-between">
      <div>
        <p className="!mt-0 font-bold text-ink">Try it on your own copies first</p>
        <p className="!mt-1 text-sm text-slate-600">{TRIAL_DAYS} days, {TRIAL_CREDITS} free pages, no card needed.</p>
      </div>
      <div className="flex shrink-0 flex-wrap gap-2">
        <Link href="/pricing/" className="btn btn-outline !no-underline">See the plans</Link>
        <a href={signupHref()} className="btn btn-pen !text-white !no-underline" rel="nofollow" data-track="cta_trial_click">
          Start free trial <ArrowRight className="h-4 w-4" />
        </a>
      </div>
    </div>
  );
}

export default function Page() {
  return (
    <BlogShell
      slug={SLUG}
      takeaways={[
        `From 30 November 2026, Evalezy’s plans are yearly pools of pages: ${PLANS.length} plans from ${inr(cheapest.price_inr)} for ${num(cheapest.credits)} pages to ${inr(biggest.price_inr)} for ${num(biggest.credits)} pages.`,
        `A page costs ${paise(lowest)} to ${paise(highest)} on a plan, from ${paise(ENTERPRISE.from_per_page_inr)} on Enterprise, and ${payg} on pay as you go, with no yearly fee.`,
        "You pay for the pages actually checked. Blank pages are not counted, and no plan limits the number of teachers.",
        `${ONSITE.name} is now an add-on to any plan: a printer kit for ${inr(ONSITE.kit_inr)} once, included with ${kitPlans}.`,
        `All prices exclude ${GST_PERCENT}% GST. You buy online through Razorpay and get a GST invoice.`,
      ]}
      toc={[
        { id: "plans", label: "The new yearly plans" },
        { id: "enterprise", label: "Enterprise" },
        { id: "pay-as-you-go", label: "Pay as you go" },
        { id: "what-you-pay-for", label: "What you pay for" },
        { id: "onsite", label: "OnSite is now an add-on" },
        { id: "what-changed", label: "What changed" },
        { id: "buy", label: "How to buy" },
      ]}
      faqs={[
        {
          q: "How much does Evalezy cost in 2026?",
          a: `Since 30 November 2026, Evalezy sells yearly plans that are pools of pages: ${PLANS.map((p) => `${p.name} ${inr(p.price_inr)} for ${num(p.credits)} pages (${paise(perPage(p))} a page)`).join("; ")}. Enterprise starts at ${inr(ENTERPRISE.from_price_inr)} a ${year} for ${num(ENTERPRISE.pages)} pages or more. Without a plan, pay as you go at ${payg} a page, from ${num(MIN_TOP_UP_PAGES)} pages. Prices exclude ${GST_PERCENT}% GST.`,
        },
        {
          q: "Is there a free plan or a free trial?",
          a: `There is no free plan, but there is a free trial: ${TRIAL_DAYS} days, ${TRIAL_CREDITS} free pages (about ${copiesFor(TRIAL_CREDITS)} copies of ${PAGES_PER_COPY} pages), 1 teacher, and no card needed. When it ends, uploads stop and your reports stay for 30 days.`,
        },
        {
          q: "What is Evalezy’s price per page?",
          a: `${paise(highest)} a page on ${cheapest.name}, falling to ${paise(lowest)} on ${biggest.name}, and from ${paise(ENTERPRISE.from_per_page_inr)} on Enterprise. Pay as you go is ${payg} a page. Pages you add to a plan cost the plan’s price a page plus ${TOP_UP_MARKUP_PERCENT}%. All before GST.`,
        },
        {
          q: "Do Evalezy’s prices include GST?",
          a: `No. Prices exclude ${GST_PERCENT}% GST, and you get a GST invoice. For example, ${cheapest.name} is ${inr(cheapest.price_inr)} + GST = ${inr(withGst(cheapest.price_inr))} for the ${year}.`,
        },
        {
          q: "How many teachers can use one plan?",
          a: "Any number. A plan is a pool of pages that the whole institute shares; no plan limits the number of teachers.",
        },
        {
          q: "Is Evalezy OnSite a separate plan?",
          a: `No. Since 30 November 2026 it is an add-on to any plan: the OnSite kit (an all-in-one printer that scans and prints, with setup) is ${inr(ONSITE.kit_inr)} once plus GST, included with ${kitPlans}. A visit from our team is ${inr(ONSITE.visit_inr)} a day, or ${ONSITE.visit_pack.days} days for ${inr(ONSITE.visit_pack.price_inr)}, plus GST. OnSite is sold through a demo call.`,
        },
      ]}
    >
      <p>
        On <strong>30 November 2026</strong> Evalezy moved to new pricing. Plans are now yearly pools of pages: you buy pages for
        the {year}, and every page of an answer sheet that Evalezy checks uses one. The bigger the plan, the less each page
        costs, from {paise(highest)} on {cheapest.name} down to {paise(lowest)} on {biggest.name}. If you would rather not commit
        to a {year}, pay as you go at {payg} a page. {ONSITE.name}, the printer kit for schools, is now an add-on to any plan.
        All prices in this post exclude {GST_PERCENT}% GST.
      </p>
      <p>
        This post lists the new prices and what changed. For how pages are counted, what one copy costs and how to pick a plan
        from your own numbers, read <Link href={EXPLAINER}>AI copy checking price per page: how to pick a plan</Link>.
      </p>
      <PricingCta />

      <h2 id="plans">The new yearly plans</h2>
      <p>
        Each plan is a pool of pages valid for {PLAN_MONTHS} months, shared by any number of teachers, with AI reports for every
        student and for the class included.
      </p>
      <Table
        head={["Plan", `Price a ${year}`, "Pages", "Price a page", `About (copies of ${PAGES_PER_COPY} pages)`]}
        caption={`Prices exclude ${GST_PERCENT}% GST. A copy is counted as ${PAGES_PER_COPY} pages, front and back, only to picture what a plan covers.`}
        rows={[
          ...PLANS.map((p) => [<strong key={p.key}>{p.name}</strong>, inr(p.price_inr), num(p.credits), paise(perPage(p)), num(copiesFor(p.credits))]),
          [<strong key="enterprise">Enterprise</strong>, `From ${inr(ENTERPRISE.from_price_inr)}`, `${num(ENTERPRISE.pages)}+`, `From ${paise(ENTERPRISE.from_per_page_inr)}`, `${num(copiesFor(ENTERPRISE.pages))}+`],
          [<strong key="payg">Pay as you go</strong>, "No yearly fee", `From ${num(MIN_TOP_UP_PAGES)}`, payg, "Buy pages when you need them"],
        ]}
      />
      <p>
        Every plan does the same things: question paper import, AI-drafted marking schemes, reading names and matching copies to
        students, the red-pen checked copy, teacher review and release, and result emails. Plans differ only in the number of
        pages. With GST, {cheapest.name} comes to {inr(withGst(cheapest.price_inr))} for the {year}.
      </p>

      <h2 id="enterprise">Enterprise: {num(ENTERPRISE.pages)} pages a {year} or more</h2>
      <p>
        For universities, exam bodies and large groups of schools. Enterprise starts at {inr(ENTERPRISE.from_price_inr)} a {year}{" "}
        for {num(ENTERPRISE.pages)} pages or more, from {paise(ENTERPRISE.from_per_page_inr)} a page, and includes the OnSite kit.
        The price and terms are agreed with us, not bought online, so <Link href="/demo/">talk to us</Link> before your exam window.
      </p>

      <h2 id="pay-as-you-go">Pay as you go: {payg} a page, no yearly fee</h2>
      <p>
        No plan? Buy pages when you need them at {payg} a page, from {num(MIN_TOP_UP_PAGES)} pages ({inr(MIN_TOP_UP_PAGES * EXTRA_CREDIT_INR)}){" "}
        upward. Pages bought this way do not expire, so pay as you go suits a tutor, a small coaching centre, or a school trying
        AI checking on one exam.
      </p>
      <p>
        Once you check more than {num(breakEven)} pages a {year}, {cheapest.name} costs less: {inr(cheapest.price_inr)} buys{" "}
        {num(cheapest.credits)} pages, where pay as you go would charge {inr(cheapest.credits * EXTRA_CREDIT_INR)} for the same
        pages. The <Link href={EXPLAINER}>price-per-page guide</Link> works through more examples.
      </p>

      <h2 id="what-you-pay-for">What you pay for</h2>
      <ul>
        <li><strong>Pages actually checked.</strong> A 7-page copy uses 7 pages. A sheet written on both sides is 2 pages.</li>
        <li><strong>Blank pages are not counted</strong>, in the dashboard and in the app.</li>
        <li><strong>A typed long answer counts as 1 page</strong> when Evalezy grades an online test in the dashboard.</li>
        <li><strong>Free:</strong> failed, stopped and unreadable copies, reading names and matching copies to students, and teacher edits.</li>
        <li><strong>Charged again:</strong> a re-check, because it is a fresh check that replaces the marks.</li>
        <li><strong>Included on a yearly plan only:</strong> reading a question paper and AI reports. On pay as you go and the free trial they use pages: a few pages to read a paper (shown before it starts) and 10 pages for a class report.</li>
      </ul>
      <p>
        Plan pages are valid for {PLAN_MONTHS} months, and up to {ROLLOVER_PERCENT}% of the pages you did not use carry over when
        you renew. If you run short, add pages at your plan’s own price a page plus {TOP_UP_MARKUP_PERCENT}% (
        {paise(perPage(cheapest) * (1 + TOP_UP_MARKUP_PERCENT / 100))} a page on {cheapest.name}), or move up to a bigger plan
        during the {year} and pay only the difference.
      </p>

      <h2 id="onsite">{ONSITE.name} is now an add-on</h2>
      <p>OnSite is no longer a plan of its own. It is an add-on to any plan, sold through a demo call rather than online:</p>
      <Table
        head={["Add-on", "Price (+ GST)", "What you get"]}
        rows={[
          ["OnSite kit", `${inr(ONSITE.kit_inr)} once`, `An all-in-one printer that scans and prints, with setup. Included at no extra cost with ${kitPlans}.`],
          ["Visit", `${inr(ONSITE.visit_inr)} a day, or ${ONSITE.visit_pack.days} days for ${inr(ONSITE.visit_pack.price_inr)}`, "A member of our team at your school for the day, scanning, checking and printing. Teachers still review and release the marks."],
        ]}
      />
      <p>
        Teachers scan each copy to a PDF on the printer, upload the PDFs to Evalezy, review and release the marks, then print the
        checked copies on the same printer. Copies scanned this way use your plan’s pages like any other copy. The checking runs
        online, as on every plan, so the school needs an internet connection. See <Link href="/onsite/">how OnSite works</Link>{" "}
        or <Link href="/onsite/#demo">book an OnSite demo</Link>.
      </p>

      <h2 id="what-changed">What changed from the old plans</h2>
      <p>
        Before 30 November, Evalezy’s pricing had three earlier versions: pay by the page with no subscription (1 October 2026),
        a yearly fee plus ₹1 a page (4 November), and plans with AI credits included (9 November). The new pricing replaces all
        three.
      </p>
      <Table
        head={["", "Before 30 November 2026", "From 30 November 2026"]}
        rows={[
          ["Plans", "Plans with credits (9 November): the old Starter, ₹5,000 with 100 credits, and Team, ₹20,000 with 2,000 credits", `${PLANS.length} yearly plans of pages, from ${inr(cheapest.price_inr)} for ${num(cheapest.credits)} pages to ${inr(biggest.price_inr)} for ${num(biggest.credits)} pages, plus Enterprise`],
          ["Unit", "Credits", "Pages, which you can count on the copy"],
          ["Teachers", "Each plan had a set number of users", "Any number of teachers on every plan"],
          ["More pages", "Extra credits at ₹1 each", `Your plan’s price a page + ${TOP_UP_MARKUP_PERCENT}%, or pay as you go at ${payg}`],
          ["OnSite", "A bundle (21 November): ₹40,000 with 5,000 credits; on-site support ₹10,000 more", `An add-on: kit ${inr(ONSITE.kit_inr)} once (included with ${kitPlans}); visits ${inr(ONSITE.visit_inr)} a day`],
        ]}
      />
      <p>Why it is simpler:</p>
      <ul>
        <li><strong>One unit you can count.</strong> Students × copies × pages gives the pages you need, so a plan is easy to size.</li>
        <li><strong>No seat counting.</strong> A department, a school or a group of centres shares one pool, with no teacher limit.</li>
        <li><strong>A printed price for every page.</strong> Each plan shows its price a page, so you can compare plans with each other and with pay as you go.</li>
        <li><strong>Pages you did not write on are not charged.</strong> Blank pages are not counted.</li>
      </ul>

      <h2 id="buy">How to buy</h2>
      <p>
        Plans and pay-as-you-go pages are bought online in the Evalezy app: choose a plan, create your account (or log in), and pay
        through Razorpay by UPI, card or net banking. You get a GST invoice.
        {SETUP_FEE_INR > 0 && ` Since 4 December 2026 your first payment also includes a one-time setup and support charge of ${inr(SETUP_FEE_INR)} plus GST: training on the software, setting up the mobile app and a week of dedicated support. It is not charged on renewals, upgrades or later top-ups.`}
      </p>
      <div className="!mt-5 flex flex-wrap gap-2">
        {PLANS.map((p) => (
          <a key={p.key} href={buyHref(p.key)} className="btn btn-outline !px-4 !py-2 text-sm !no-underline" rel="nofollow" data-track="cta_buy_click">
            Buy {p.name}
          </a>
        ))}
      </div>
      <Callout title="Not sure which plan?" tone="tip">
        <p>
          Start with the <a href={signupHref()} rel="nofollow" data-track="cta_trial_click">free trial</a>: {TRIAL_DAYS} days,{" "}
          {TRIAL_CREDITS} free pages (about {copiesFor(TRIAL_CREDITS)} copies), 1 teacher, no card. When it ends, uploads stop and
          your reports stay for 30 days. Then put your own numbers into the calculator on the <Link href="/pricing/">pricing
          page</Link>. Enterprise and OnSite are agreed on a call: <Link href="/demo/">book a demo</Link>.
        </p>
      </Callout>

      <WhereEvalezyFits>
        <p>
          Evalezy checks scanned or phone-photographed answer copies and returns each student’s own copy{" "}
          <Link href="/checked-copy/">checked in a teacher-like pen</Link>, with marks per question and every mark waiting for{" "}
          <Link href="/teacher-review/">teacher review</Link> before release. Upload a class with{" "}
          <Link href="/bulk-upload/">bulk upload</Link>, scan in the <Link href="/app/">Evalezy app</Link>, or add{" "}
          <Link href="/onsite/">OnSite</Link> for a printer at your school.
        </p>
      </WhereEvalezyFits>
    </BlogShell>
  );
}

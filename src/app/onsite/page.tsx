import Link from "next/link";
import { CloudUpload, Headset, MapPin, Printer, ScanLine, UserRoundCheck } from "lucide-react";
import { PageShell, pageMetadata } from "@/components/PageShell";
import { OnsitePhoto, PrinterVisual } from "@/components/Onsite";
import { DemoForm } from "@/components/DemoForm";
import { FaqList } from "@/components/ui";
import { PenUnderline, TickList } from "@/components/Pen";
import { JsonLd } from "@/components/JsonLd";
import { ONSITE, PLANS, SETUP_FEE_INR, SITE, cheapestPlan, copiesFor, perPage, perPageText, planPeriod } from "@/lib/site";

const PATH = "/onsite/";
export const metadata = pageMetadata(PATH);

const inr = (n: number) => `₹${n.toLocaleString("en-IN")}`;
const num = (n: number) => Math.round(n).toLocaleString("en-IN");
const kit = inr(ONSITE.kit_inr);
const visit = inr(ONSITE.visit_inr);
const visitPack = `${ONSITE.visit_pack.days} days for ${inr(ONSITE.visit_pack.price_inr)}`;
const starter = cheapestPlan();
const includedIn = PLANS.filter((p) => ONSITE.kit_included_in.includes(p.key)).map((p) => p.name);
const includedText = [...includedIn, "Enterprise"].join(" and ");
/** The account's one-time software setup and support charge: separate from the kit, paid with the first plan payment. */
const setup = inr(SETUP_FEE_INR);

const STEPS = [
  { icon: ScanLine, t: "Scan", b: "Scan each student's copy on the OnSite printer, one PDF per student." },
  { icon: CloudUpload, t: "Upload and check", b: "Upload the PDFs to Evalezy, up to 200 at a time. Each copy is matched to its student by name and roll number and checked against one marking scheme per question." },
  { icon: UserRoundCheck, t: "Review", b: "Marks land as a draft. A teacher looks through them, changes any mark and releases the results. Nothing reaches students before that." },
  { icon: Printer, t: "Print", b: "Download the checked copies and print them on the same printer: the student's own copy with ticks, crosses, notes and the total circled." },
];

/** What a school pays in its first year and after: a plan plus the kit and the account's setup charge, once. */
const FIRST_YEAR = PLANS.filter((p) => !ONSITE.kit_included_in.includes(p.key)).slice(0, 3);

const WHY = [
  { t: "One desk for the exam cell", b: "Copies are scanned and the checked copies printed on one machine in the staff room. No hunting for a scanner before results day." },
  { t: "Paper back in students' hands", b: "Hand back the checked copy on paper, the way a teacher-checked copy comes back. Students also get it by email when you release results." },
  { t: "The same Evalezy, your plan's pages", b: "The same checking, teacher review and red-pen copy as every plan. Copies scanned on the printer use your plan's pages, like any other copy. Teachers can still scan with the Evalezy phone app." },
];

const FAQS = [
  { q: "What is Evalezy OnSite?", a: `An add-on to any Evalezy plan: an all-in-one printer for your school, set up for you. Teachers scan the answer sheets on the printer, Evalezy checks them, and the checked copies are printed on the same printer. The kit costs ${kit} once, plus 18% GST, with online support. It is included with ${includedText}.` },
  { q: "Do we need a plan as well?", a: `Yes. OnSite is the printer and its setup; the checking uses the pages of your Evalezy plan. Plans start at ${inr(starter.price_inr)} a ${planPeriod()} for ${num(starter.credits)} pages, about ${num(copiesFor(starter.credits))} copies.` },
  ...(SETUP_FEE_INR > 0
    ? [{ q: "Is the kit the same as the setup and support charge?", a: `No. The kit's setup is for the printer. Every new Evalezy account also pays a one-time software setup and support charge of ${setup} plus GST with its first payment: training on the software, setting up the mobile app and a week of dedicated support. It is charged once, not on renewals, and the kit does not include or replace it.` }]
    : []),
  { q: "Does the checking happen on the printer, without internet?", a: "No. The printer scans and prints at your school; the checking runs on Evalezy online, the same as on every plan, so you need an internet connection. Evalezy is not installed on your own servers." },
  { q: "Do copies scanned on the printer cost more?", a: "No. A copy scanned on the printer uses the same pages from your plan as a copy scanned with the phone app: one page for each page checked. Blank pages are not counted, and failed, stopped and unreadable copies are not charged." },
  { q: "How do the scanned copies get into Evalezy?", a: "Scan each student's copy as its own PDF and upload the PDFs in Evalezy, up to 200 at a time and up to 60 MB each. Evalezy reads the name and roll number on page one and matches each copy to your class list; a copy it cannot match waits for you to pick the student." },
  { q: "Can teachers still use the phone app and the dashboard?", a: "Yes. It is the same Evalezy account: scan on the printer or with the phone app, and review and release results in the dashboard. Every copy uses the same pages." },
  { q: "Do marks reach students without a teacher?", a: "No. AI marks are a draft. A teacher reviews them, changes any mark and presses Release. A mark a teacher edits is never overwritten by a later AI run." },
  { q: "Can someone from your team do it for us?", a: `Yes. A member of our team comes to your school for the day and does the work: scanning the copies, running the check and printing the checked copies. A visit is ${visit} a day plus GST, or ${visitPack}. We agree the days with you on the demo call.` },
  { q: "Which printer do we get, and how does it reach us?", a: "We confirm the printer and its delivery to your school on the demo call. Book one below or WhatsApp us." },
];

export default function Page() {
  return (
    <PageShell
      path={PATH}
      eyebrow={`Add-on · ${ONSITE.name}`}
      h1={<>Scan in. <PenUnderline>Checked copies</PenUnderline> out.</>}
      lede={`${ONSITE.name} adds an all-in-one printer to your Evalezy plan. Teachers scan the answer sheets on it, Evalezy checks every copy, and the red-pen checked copies print on the same machine. The kit is ${kit} once, plus GST, with any plan. Want us to do it? Our team comes to your school for ${visit} a day.`}
      visual={<OnsitePhoto />}
      primary={{ href: "#demo", label: "Book an OnSite demo", track: "onsite_demo" }}
      hideCta
    >
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Product",
          name: ONSITE.name,
          description: "An add-on to any Evalezy plan: an all-in-one printer for the school, with setup. Scan the answer sheets, Evalezy checks them online, print the red-pen checked copies.",
          brand: { "@type": "Brand", name: "Evalezy" },
          url: `${SITE}${PATH}`,
          image: `${SITE}/og.png`,
          offers: [
            {
              "@type": "Offer",
              name: `${ONSITE.name} kit`,
              price: String(ONSITE.kit_inr),
              priceCurrency: "INR",
              url: `${SITE}${PATH}`,
              availability: "https://schema.org/InStock",
              description: "All-in-one printer with setup and online support, paid once and added to any Evalezy plan. Excludes GST.",
            },
            {
              "@type": "Offer",
              name: `${ONSITE.name} visit`,
              price: String(ONSITE.visit_inr),
              priceCurrency: "INR",
              url: `${SITE}${PATH}`,
              availability: "https://schema.org/InStock",
              description: "A member of our team at the school for a day to scan, check and print. Excludes GST.",
            },
          ],
        }}
      />

      <section className="wrap py-16 md:py-24">
        <p className="eyebrow">How it works</p>
        <h2 className="h-section mt-3 max-w-3xl text-ink">From the exam hall to a printed checked copy, in four steps.</h2>
        <div className="mt-10 grid gap-12 lg:grid-cols-[1.2fr_0.8fr] lg:items-center">
          <ol className="grid gap-4 sm:grid-cols-2">
            {STEPS.map((s, i) => (
              <li key={s.t} className="card p-6">
                <div className="flex items-center justify-between">
                  <s.icon className="h-6 w-6 text-pen" />
                  <span className="hand text-2xl text-slate-300">{i + 1}</span>
                </div>
                <p className="h-card mt-4 text-lg text-ink">{s.t}</p>
                <p className="mt-2 leading-relaxed text-slate-600">{s.b}</p>
              </li>
            ))}
          </ol>
          <PrinterVisual />
        </div>
        <p className="mt-6 text-sm text-slate-500">
          The checking runs on Evalezy online, as on every plan, so you need an internet connection to upload the scans and download the checked copies.{" "}
          <Link href="/sample/" className="font-semibold text-pen-700 underline underline-offset-4">See a real checked copy</Link>.
        </p>
      </section>

      <section className="border-y border-line bg-white">
        <div className="wrap grid gap-12 py-16 md:py-24 lg:grid-cols-[0.9fr_1.1fr] lg:items-start">
          <div>
            <p className="eyebrow">What you get</p>
            <h2 className="h-section mt-3 text-ink">A printer for your school, added to your plan.</h2>
            <TickList
              className="mt-6"
              items={[
                "An all-in-one printer that scans and prints, for your school",
                "Printer setup and online support from our team",
                "Copies scanned on it use your plan's pages: nothing extra per page",
                "Question paper import, AI marking schemes and name matching",
                "Teacher review and release, and result emails with the checked copy",
                `Included at no extra cost with ${includedText}`,
              ]}
            />
            <p className="h-display mt-8 text-5xl text-ink">{kit}<span className="text-xl text-slate-500"> once + 18% GST</span></p>
            <p className="mt-2 text-slate-600">Our team at your school: <strong className="text-ink">{visit}</strong> a day, or {visitPack}.</p>
          </div>
          <div>
            <h3 className="h-card text-2xl text-ink">What a school pays</h3>
            <div className="mt-5 overflow-x-auto rounded-2xl border border-line">
              <table className="w-full min-w-[30rem] text-left">
                <thead className="bg-paper-2 text-sm text-ink">
                  <tr>
                    <th className="px-5 py-3 font-semibold">Plan</th>
                    <th className="px-5 py-3 font-semibold">Pages a {planPeriod()}</th>
                    <th className="px-5 py-3 font-semibold">First year, with the kit{SETUP_FEE_INR > 0 ? " and setup" : ""}</th>
                    <th className="px-5 py-3 font-semibold">Each year after</th>
                  </tr>
                </thead>
                <tbody>
                  {FIRST_YEAR.map((p) => (
                    <tr key={p.key} className="border-t border-line">
                      <td className="px-5 py-3.5 text-slate-700">{p.name}</td>
                      <td className="px-5 py-3.5 font-mono text-sm">{num(p.credits)}</td>
                      <td className="px-5 py-3.5 font-mono text-sm font-semibold text-ink">{inr(p.price_inr + ONSITE.kit_inr + SETUP_FEE_INR)}</td>
                      <td className="px-5 py-3.5 font-mono text-sm">{inr(p.price_inr)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="mt-3 text-xs text-slate-500">
              Before GST. The kit is paid once; the plan renews each {planPeriod()}.
              {SETUP_FEE_INR > 0 && ` The first year also includes the account's one-time ${setup} software setup and support charge (training, mobile app setup and a week of support), which is separate from the kit.`} On {starter.name} a page costs {perPageText(perPage(starter))}.
            </p>
          </div>
        </div>
      </section>

      <section className="wrap py-16 md:py-24">
        <p className="eyebrow">Support</p>
        <h2 className="h-section mt-3 max-w-3xl text-ink">Run it yourself, or let our team run it at your school.</h2>
        <div className="mt-10 grid gap-6 md:grid-cols-2">
          <div className="card flex flex-col p-7">
            <div className="flex items-center justify-between gap-3">
              <Headset className="h-7 w-7 text-pen" />
              <span className="rounded-full bg-paper-2 px-3 py-1 text-xs font-bold text-ink ring-1 ring-line">Included</span>
            </div>
            <h3 className="h-card mt-5 text-xl text-ink">Online support</h3>
            <p className="h-display mt-2 text-4xl text-ink">{kit}<span className="text-lg text-slate-500"> once + GST</span></p>
            <p className="mt-4 leading-relaxed text-slate-600">
              Your teachers scan, check and print. Our team helps online when they get stuck: setting up a test, scanning, checking or printing.
            </p>
          </div>
          <div className="flex flex-col rounded-[1.25rem] border-2 border-pen bg-white p-7">
            <div className="flex items-center justify-between gap-3">
              <MapPin className="h-7 w-7 text-pen" />
              <span className="rounded-full bg-pen px-3 py-1 text-xs font-bold text-white">Per visit</span>
            </div>
            <h3 className="h-card mt-5 text-xl text-ink">Our team at your school</h3>
            <p className="h-display mt-2 text-4xl text-ink">{visit}<span className="text-lg text-slate-500"> a day + GST</span></p>
            <p className="mt-1 text-sm font-semibold text-pen-700">{visitPack}</p>
            <p className="mt-4 leading-relaxed text-slate-600">
              A member of our team comes to your school and does the work: scanning the copies, running the check and printing the checked copies. Your teachers review and release the marks.
            </p>
            <Link href="#demo" className="btn btn-pen mt-6 self-start" data-track="onsite_support_demo">Ask about a visit</Link>
          </div>
        </div>
      </section>

      <section className="wrap pb-16 md:pb-24">
        <p className="eyebrow">Why a printer</p>
        <h2 className="h-section mt-3 max-w-3xl text-ink">For schools that want copies scanned and printed in-house.</h2>
        <div className="mt-10 grid gap-4 md:grid-cols-3">
          {WHY.map((w) => (
            <div key={w.t} className="card p-6">
              <p className="h-card text-lg text-ink">{w.t}</p>
              <p className="mt-2 leading-relaxed text-slate-600">{w.b}</p>
            </div>
          ))}
        </div>

        <h3 className="h-card mt-16 text-2xl text-ink">OnSite with each plan</h3>
        <div className="mt-5 overflow-x-auto rounded-2xl border border-line bg-white">
          <table className="w-full min-w-[40rem] text-left">
            <thead>
              <tr className="bg-paper-2 text-sm text-ink">
                <th className="w-[26%] px-4 py-3 font-semibold"> </th>
                {PLANS.map((p) => <th key={p.key} className="px-4 py-3 font-semibold">{p.name}</th>)}
              </tr>
            </thead>
            <tbody className="text-sm">
              <tr className="border-t border-line">
                <th scope="row" className="px-4 py-3.5 font-semibold text-ink">Plan, a {planPeriod()} (before GST)</th>
                {PLANS.map((p) => <td key={p.key} className="px-4 py-3.5 text-slate-700">{inr(p.price_inr)}</td>)}
              </tr>
              <tr className="border-t border-line">
                <th scope="row" className="px-4 py-3.5 font-semibold text-ink">Pages included</th>
                {PLANS.map((p) => <td key={p.key} className="px-4 py-3.5 text-slate-700">{num(p.credits)}</td>)}
              </tr>
              <tr className="border-t border-line">
                <th scope="row" className="px-4 py-3.5 font-semibold text-ink">OnSite kit (printer and setup)</th>
                {PLANS.map((p) => (
                  <td key={p.key} className="px-4 py-3.5 font-semibold text-ink">{ONSITE.kit_included_in.includes(p.key) ? "Included" : `+${kit} once`}</td>
                ))}
              </tr>
              <tr className="border-t border-line">
                <th scope="row" className="px-4 py-3.5 font-semibold text-ink">Our team at your school</th>
                {PLANS.map((p) => <td key={p.key} className="px-4 py-3.5 text-slate-700">{visit} a day</td>)}
              </tr>
            </tbody>
          </table>
        </div>
        <p className="mt-3 text-sm text-slate-500">
          All plans: <Link href="/pricing/" className="underline underline-offset-2 hover:text-ink">pricing</Link>.
        </p>
      </section>

      <section className="border-t border-line bg-white">
        <div className="wrap grid gap-10 py-16 md:py-20 lg:grid-cols-[0.7fr_1.3fr]">
          <h2 className="h-section text-ink">OnSite questions</h2>
          <FaqList faqs={FAQS} />
        </div>
      </section>

      <section className="relative overflow-hidden border-t border-line" id="demo">
        <div className="ruled-faint pointer-events-none absolute inset-0" />
        <div className="wrap relative grid gap-12 py-16 md:py-24 lg:grid-cols-[0.9fr_1.1fr]">
          <div>
            <p className="eyebrow">Book an OnSite demo</p>
            <h2 className="h-section mt-3 text-ink">See Evalezy check copies like yours.</h2>
            <p className="mt-5 text-lg leading-relaxed text-slate-600">
              A short call: we check a few of your answer sheets in Evalezy and show you the checked copy you would print. Tell us how many copies you check, and we confirm the printer and delivery for your school.
            </p>
            <TickList
              className="mt-8"
              items={[
                "Bring a question paper and 3–4 answer sheets if you can",
                "See teacher review and how results are released",
                "Get the OnSite details for your school",
              ]}
            />
          </div>
          <div>
            <DemoForm origin="onsite-page" defaultInterest="onsite" />
          </div>
        </div>
      </section>
    </PageShell>
  );
}

// Before each build: read the free-trial offer the health dashboard set (Products → Evalezy:
// trial days, credits for each new sign-up) and write it to src/content/trialOffer.json.
// If the API cannot be reached, the file in git is kept, so a build never fails on this.
import { readFileSync, writeFileSync } from "node:fs";

const FILE = new URL("../src/content/trialOffer.json", import.meta.url);
const API = "https://backend-stage.vacademy.io";
const OFFER = `${API}/admin-core-service/public/product/v1/evalezy/offer`;
const CONFIG = `${API}/auth-service/v1/self-signup/config?product=evalezy`;

const current = JSON.parse(readFileSync(FILE, "utf8"));
const get = async (url) => {
  const res = await fetch(url, { signal: AbortSignal.timeout(8000) });
  if (!res.ok) throw new Error(`${res.status} ${url}`);
  return res.json();
};
const isCount = (n) => Number.isInteger(n) && n >= 0 && n <= 100000;
// Plan prices and pages run to lakhs; users is empty on a plan with any number of teachers.
const isAmount = (n) => Number.isInteger(n) && n >= 0 && n <= 100000000;
// OFFER_SKIP=1: build from the file in git (a preview of plans not yet on the health dashboard).
const SKIP = process.env.OFFER_SKIP === "1";

let next = { ...current };
let source = "file in git";
try {
  if (SKIP) throw new Error("OFFER_SKIP=1");
  const o = await get(OFFER);
  if (isCount(o.trial_days)) next.trial_days = o.trial_days;
  if (isCount(o.demo_credits)) next.demo_credits = o.demo_credits;
  const okPlan = (p) => p && /^[a-z0-9-]{1,30}$/.test(p.key) && typeof p.name === "string" && [p.price_inr, p.credits].every(isAmount) && (p.users == null || isCount(p.users));
  if (Array.isArray(o.plans) && o.plans.length > 0 && o.plans.every(okPlan)) {
    next.plans = o.plans.map(({ key, name, price_inr, credits, users }) => ({ key, name, price_inr, credits, users: users ?? null }));
  }
  if (isCount(o.plan_validity_months) && o.plan_validity_months > 0) next.plan_validity_months = o.plan_validity_months;
  if (typeof o.extra_credit_price_inr === "number" && o.extra_credit_price_inr >= 0) next.extra_credit_price_inr = o.extra_credit_price_inr;
  // One-time setup and support charge on the first payment: whole rupees, or null when there is none.
  // A missing key (an API from before 4 Dec 2026) keeps the file's value.
  if (o.setup_fee_inr === null || (Number.isInteger(o.setup_fee_inr) && o.setup_fee_inr >= 0 && o.setup_fee_inr <= 1000000)) next.setup_fee_inr = o.setup_fee_inr;
  source = "health dashboard (offer API)";
} catch (e) {
  // Offer API not live yet: trial days still come from the sign-up config.
  try {
    if (SKIP) throw new Error("OFFER_SKIP=1");
    const c = await get(CONFIG);
    if (isCount(c.trial_days)) next.trial_days = c.trial_days;
    source = "health dashboard (sign-up config); credits from the file in git";
  } catch (e2) {
    console.log(`trial offer: kept the file in git (${e2.message})`);
  }
}
if (JSON.stringify(next) !== JSON.stringify(current)) writeFileSync(FILE, JSON.stringify(next, null, 2) + "\n");

// llms.txt is a static file: keep its trial numbers in step.
const LLMS = new URL("../public/llms.txt", import.meta.url);
const llms = readFileSync(LLMS, "utf8");
const rs = (n) => `₹${n.toLocaleString("en-IN")}`;
const period = next.plan_validity_months === 12 ? "year" : `${next.plan_validity_months} months`;
const perPage = (p) => (p.credits > 0 ? `₹${(p.price_inr / p.credits).toFixed(2)} a page` : "");
const planText = next.plans
  .map((p) => `${p.name} ${rs(p.price_inr)} a ${period} for ${p.credits.toLocaleString("en-IN")} pages (${perPage(p)}${p.users == null ? "" : p.users === 1 ? ", 1 user" : `, ${p.users} users`})`)
  .join(", ");
const payg = `pay as you go ${rs(next.extra_credit_price_inr)} a page with no yearly fee`;
const setup = next.setup_fee_inr > 0
  ? `the first payment (any yearly plan or the first pay-as-you-go pages) also carries a one-time setup and support charge of ${rs(next.setup_fee_inr)} (training, mobile app setup and a week of dedicated support), never charged on renewals, upgrades or later top-ups`
  : "";
const priceSentence = `Price: yearly plans that include a pool of pages: ${planText}; ${payg};${setup ? ` ${setup};` : ""} you are charged for the pages actually checked, blank pages are not counted, and failed, stopped and unreadable copies are free; prices exclude 18% GST; ${next.trial_days}-day free trial without a card (1 teacher, ${next.demo_credits} free pages) at https://evalezy.vacademy.io/signup/start.`;
const fixed = llms
  .replace(/Price: [^\n]*?signup\/start\./, priceSentence)
  .replace(/^- \[Pricing\]\(https:\/\/evalezy\.com\/pricing\/\): .*$/m, `- [Pricing](https://evalezy.com/pricing/): ${planText}; ${payg};${next.setup_fee_inr > 0 ? ` one-time setup and support ${rs(next.setup_fee_inr)} + GST with the first payment;` : ""} ${next.trial_days}-day free trial`)
  .replace(/\b\d+-day (free )?trial/g, (_m, free) => `${next.trial_days}-day ${free ?? ""}trial`)
  .replace(/\b\d+ free (AI credits|pages)/g, `${next.demo_credits} free pages`);
if (fixed !== llms) writeFileSync(LLMS, fixed);
console.log(`trial offer: ${next.trial_days} days, ${next.demo_credits} credits (${source})`);

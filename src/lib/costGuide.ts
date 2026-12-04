/**
 * Worked cost examples for the blog's cost guides (schools, colleges, coaching, teacher time).
 * Mirrors PlanCalculator on /pricing/ (src/components/Interactive.tsx): the cheapest way to buy a year's
 * pages is pay as you go, or a plan plus pages added at the plan's per-page price + TOP_UP_MARKUP_PERCENT
 * when its pool runs short. From ENTERPRISE.pages up, the price is agreed with us. Every Evalezy number
 * comes from src/lib/site.ts (plans from the health dashboard), so the posts follow a price change.
 */
import { ENTERPRISE, EXTRA_CREDIT_INR, MIN_TOP_UP_PAGES, PLANS, SETUP_FEE_INR, TOP_UP_MARKUP_PERCENT, perPage, perPageText, type Plan } from "@/lib/site";

/** ₹1,38,819: rupees, rounded, Indian grouping. */
export const inr = (n: number) => `₹${Math.round(n).toLocaleString("en-IN")}`;
/** 2,50,000: a count, rounded, Indian grouping. */
export const num = (n: number) => Math.round(n).toLocaleString("en-IN");
/** ₹5.5 lakh, ₹4.2 crore: an estimate (value of teacher hours), without spurious precision. */
const oneDecimal = (n: number) => String(Math.round(n * 10) / 10);
export const approx = (n: number) =>
  n >= 1e7 ? `₹${oneDecimal(n / 1e7)} crore` : n >= 1e5 ? `₹${oneDecimal(n / 1e5)} lakh` : inr(Math.round(n / 100) * 100);
/** After "Prices exclude GST.": the yearly figures leave out the one-time setup charge (empty when there is none). */
export const setupNote =
  SETUP_FEE_INR > 0 ? ` Yearly figures leave out the one-time ${inr(SETUP_FEE_INR)} setup and support charge that comes with your first payment and is not charged on renewals.` : "";
/** ₹0.55, ₹5.45, ₹1: a price with paise. */
export const paise = (n: number) => perPageText(n);

/** What a plan holder pays for one extra page: the plan's own price plus the top-up markup, never above pay as you go. */
export const topUpRate = (p: Plan) => Math.min(EXTRA_CREDIT_INR, Math.round(perPage(p) * (100 + TOP_UP_MARKUP_PERCENT) * 100) / 10000);

/** Page-pool plans (no teacher limit), smallest first. */
export const POOL_PLANS = PLANS.filter((p) => p.users == null).sort((a, b) => a.price_inr - b.price_inr);

export interface Buy {
  /** Pages needed in the year. */
  pages: number;
  /** "Pay as you go", a plan name, or "Enterprise". */
  name: string;
  plan: Plan | null;
  enterprise: boolean;
  /** Plan price (0 for pay as you go and Enterprise). */
  base: number;
  /** Pages bought on top of the plan (or all pages, for pay as you go). */
  extraPages: number;
  extraRate: number;
  /** Rupees for the year, before GST. 0 for Enterprise: that price is agreed with us. */
  total: number;
  /** Plan pages not used in the year. */
  leftOver: number;
}

/** The cheapest way to buy `pages` in a year, as the /pricing/ calculator works it out. */
export function cheapestWay(pages: number): Buy {
  const need = Math.max(0, Math.round(pages));
  if (need >= ENTERPRISE.pages) {
    return { pages: need, name: "Enterprise", plan: null, enterprise: true, base: 0, extraPages: 0, extraRate: 0, total: 0, leftOver: 0 };
  }
  const payg: Buy = {
    pages: need,
    name: "Pay as you go",
    plan: null,
    enterprise: false,
    base: 0,
    extraPages: Math.max(need, need > 0 ? MIN_TOP_UP_PAGES : 0),
    extraRate: EXTRA_CREDIT_INR,
    total: Math.max(need, need > 0 ? MIN_TOP_UP_PAGES : 0) * EXTRA_CREDIT_INR,
    leftOver: 0,
  };
  const plans: Buy[] = POOL_PLANS.map((p) => {
    const extraPages = Math.max(0, need - p.credits);
    const extraRate = topUpRate(p);
    return { pages: need, name: p.name, plan: p, enterprise: false, base: p.price_inr, extraPages, extraRate, total: p.price_inr + extraPages * extraRate, leftOver: Math.max(0, p.credits - need) };
  });
  return [payg, ...plans].reduce((a, b) => (b.total < a.total ? b : a));
}

/** "Growth plan + 30,000 pages at ₹0.63", "Pro plan", "Pay as you go": how the year is bought. */
export const buyText = (b: Buy) => {
  if (b.enterprise) return "Enterprise (price agreed with us)";
  if (!b.plan) return `Pay as you go: ${num(b.extraPages)} pages at ${paise(b.extraRate)}`;
  return b.extraPages > 0 ? `${b.plan.name} plan + ${num(b.extraPages)} pages at ${paise(b.extraRate)}` : `${b.plan.name} plan`;
};

/** Effective price of one checked page for this way of buying. */
export const effectivePerPage = (b: Buy) => (b.pages > 0 && !b.enterprise ? b.total / b.pages : 0);

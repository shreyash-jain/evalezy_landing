import { DidacStrip, DidacStripScript } from "@/components/DidacStrip";
import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import Script from "next/script";
import "./globals.css";
import { Nav } from "@/components/Nav";
import { Footer } from "@/components/Footer";
import { Tracking } from "@/components/Tracking";
import { COMPANY, DOCS_URL, SALES_EMAIL, SITE, SITE_NAME, WHATSAPP_NUMBER, PLANS, PLAN_MONTHS, PRICE_USD, TRIAL_CREDITS, TRIAL_DAYS, EXTRA_CREDIT_INR, MIN_TOP_UP_PAGES, SETUP_FEE_INR, cheapestPlan, perPage, perPageText, planPeriod } from "@/lib/site";

/*
 * Fonts are self-hosted (src/fonts/*.woff2, latin + latin-ext + ₹ and maths symbols, cut from the Google Fonts
 * sources with fontTools). next/font/google fetches from Google at build time, and on 2 Oct 2026 Cloudflare Pages
 * got a font URL without a file extension back, which crashed the build. Local files make the build offline-safe.
 */
const bricolage = localFont({ src: "../fonts/bricolage-var.woff2", weight: "600 800", variable: "--font-bricolage", display: "swap" });
const inter = localFont({ src: "../fonts/inter-var.woff2", weight: "400 700", variable: "--font-inter", display: "swap" });
const kalam = localFont({
  src: [
    { path: "../fonts/kalam-400.woff2", weight: "400", style: "normal" },
    { path: "../fonts/kalam-700.woff2", weight: "700", style: "normal" },
  ],
  variable: "--font-kalam",
  display: "swap",
});
const mono = localFont({ src: "../fonts/jetbrains-mono-var.woff2", weight: "400 500", variable: "--font-jb", display: "swap" });

/** Same GTM container as vacademy.io, tutezy.ai and telleo.ai; configure Evalezy triggers there (README). */
const GTM_ID = "GTM-5C4DDJ6W";
/** GA4 stream read by the Vacademy admin Analytics dashboard. Loaded directly (not via GTM); shared with vacademy.io and telleo.ai. */
const GA4_ID = "G-5PTM41JPLC";

const DESCRIPTION =
  `Evalezy is AI copy checking software for handwritten answer sheets. It returns each student's copy checked in red pen: ticks, crosses, notes, marks per question and the total circled. Bulk upload, automatic student matching, teacher review. Free trial, then yearly plans of pages from ₹${cheapestPlan().price_inr.toLocaleString("en-IN")}, or pay as you go at ${perPageText(EXTRA_CREDIT_INR)} a page.`;

export const metadata: Metadata = {
  metadataBase: new URL(SITE),
  title: { default: "Evalezy: AI Copy Checking for Handwritten Answer Sheets", template: "%s | Evalezy" },
  description: "AI copy checking software for handwritten answer sheets: each student's copy back checked in red pen, matched to the right student, ready for teacher review.",
  applicationName: SITE_NAME,
  manifest: "/site.webmanifest",
  keywords: [
    "AI answer sheet checking", "AI copy checking", "answer sheet evaluation software", "handwritten answer evaluation",
    "AI exam paper checker", "automated answer sheet evaluation", "AI grading handwritten", "subjective answer evaluation AI",
    "answer sheet evaluation API", "on-screen marking alternative", "Evalezy",
    "AI copy checking software", "copy checking software", "AI copy checker for teachers", "answer sheet checking app",
    "best AI copy checking software", "AI answer sheet checker India", "UPSC answer evaluation AI", "AI marking of handwritten exams",
  ],
  openGraph: {
    type: "website",
    url: SITE,
    siteName: SITE_NAME,
    locale: "en_IN",
    title: "Evalezy: answer sheets checked by AI, in a teacher's red pen",
    description: "Upload a class's handwritten copies. Get each one back checked in red pen, matched to the right student, ready for teacher review. Start with a free trial.",
    images: [{ url: "/og.png", width: 1200, height: 630, alt: "An answer sheet checked by Evalezy, with ticks, crosses and the total circled" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Evalezy: answer sheets checked by AI, in a teacher's red pen",
    description: "Bulk upload handwritten copies, get them back checked in red pen. Free trial available.",
    images: ["/og.png"],
  },
  icons: {
    icon: [
      { url: "/favicon.svg", type: "image/svg+xml" },
      { url: "/favicon.ico", sizes: "any" },
      { url: "/icon-192.png", sizes: "192x192", type: "image/png" },
    ],
    apple: "/apple-touch-icon.png",
  },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, "max-snippet": -1, "max-image-preview": "large", "max-video-preview": -1 } },
  alternates: { canonical: SITE },
  formatDetection: { telephone: false },
};

export const viewport: Viewport = { themeColor: "#FBF9F4", width: "device-width", initialScale: 1 };

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": `${SITE}/#org`,
      name: SITE_NAME,
      legalName: COMPANY,
      url: SITE,
      logo: `${SITE}/logo.png`,
      description: DESCRIPTION,
      email: SALES_EMAIL,
      alternateName: ["Evalezy AI", "Evalezy by Vacademy"],
      knowsAbout: [
        "AI copy checking", "AI answer sheet evaluation", "handwritten answer grading", "marking schemes and rubrics",
        "on-screen marking", "UPSC answer writing evaluation", "assessment in Indian schools",
      ],
      sameAs: ["https://vacademy.io"],
      parentOrganization: { "@type": "Organization", name: "Vacademy", url: "https://vacademy.io" },
      contactPoint: [{ "@type": "ContactPoint", contactType: "sales", telephone: `+${WHATSAPP_NUMBER}`, email: SALES_EMAIL, availableLanguage: ["en", "hi"] }],
    },
    {
      "@type": "WebSite",
      "@id": `${SITE}/#website`,
      name: SITE_NAME,
      url: SITE,
      inLanguage: "en-IN",
      publisher: { "@id": `${SITE}/#org` },
    },
    {
      "@type": "SoftwareApplication",
      "@id": `${SITE}/#app`,
      name: "Evalezy",
      alternateName: "Evalezy AI copy checking",
      applicationCategory: "EducationalApplication",
      applicationSubCategory: "AI copy checking (answer sheet evaluation)",
      operatingSystem: "Web",
      url: SITE,
      description: DESCRIPTION,
      screenshot: `${SITE}/copy/page-1.webp`,
      softwareHelp: { "@type": "CreativeWork", name: "Evalezy Evaluation API docs", url: DOCS_URL },
      audience: { "@type": "EducationalAudience", educationalRole: "teacher" },
      featureList: [
        "Reads scanned or phone-photographed handwritten answer sheets",
        "Marks every answer against one marking scheme per question, in half marks with a reason",
        "Up to 200 copies per upload, matched to students by name and roll number",
        "Returns the student's own copy checked in a handwriting-style red pen, total circled",
        "Teacher review, edit and release; AI marks are drafts",
        "Question paper import and AI-drafted marking schemes",
        "Grades typed essays and long answers from online tests",
        "Evaluation API for developers",
      ],
      offers: [
        { "@type": "Offer", name: "Free trial", price: "0", priceCurrency: "INR", description: `${TRIAL_DAYS}-day free trial, no card: 1 teacher, ${TRIAL_CREDITS} free pages` },
        ...PLANS.map((p) => ({ "@type": "Offer", name: `${p.name} (${planPeriod()})`, price: String(p.price_inr), priceCurrency: "INR", description: `${p.credits.toLocaleString("en-IN")} pages checked, valid for ${PLAN_MONTHS} months (${perPageText(perPage(p))} a page); any number of teachers; AI reports included; excluding GST` })),
        { "@type": "Offer", name: "Pay as you go (per page)", price: String(EXTRA_CREDIT_INR), priceCurrency: "INR", description: `${perPageText(EXTRA_CREDIT_INR)} per answer-sheet page checked, no yearly fee; buy any number of pages from ${MIN_TOP_UP_PAGES}; these pages do not expire; excluding GST` },
        ...(SETUP_FEE_INR > 0 ? [{ "@type": "Offer", name: "One-time setup and support", price: String(SETUP_FEE_INR), priceCurrency: "INR", description: "Charged once per account with the first payment (any yearly plan or the first pay-as-you-go pages): training, mobile app setup and a week of dedicated support; not charged on renewals, upgrades or later top-ups; excluding GST" }] : []),
        { "@type": "Offer", name: "Evaluation API, outside India (per page)", price: String(PRICE_USD), priceCurrency: "USD", description: `Evaluation API price outside India: $${PRICE_USD} per credit; 1 credit is 1 answer-sheet page` },
      ],
      publisher: { "@id": `${SITE}/#org` },
    },
  ],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-IN" suppressHydrationWarning className={`${bricolage.variable} ${inter.variable} ${kalam.variable} ${mono.variable}`}>
      <head>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      </head>
      <body>
        <DidacStripScript />
        {GTM_ID && (
          <>
            <Script id="gtm" strategy="afterInteractive">
              {`(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src='https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);})(window,document,'script','dataLayer','${GTM_ID}');`}
            </Script>
            <noscript>
              <iframe src={`https://www.googletagmanager.com/ns.html?id=${GTM_ID}`} height="0" width="0" style={{ display: "none", visibility: "hidden" }} title="gtm" />
            </noscript>
          </>
        )}
        <Script id="ga4-src" src={`https://www.googletagmanager.com/gtag/js?id=${GA4_ID}`} strategy="afterInteractive" />
        <Script id="ga4-config" strategy="afterInteractive">
          {`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('js',new Date());gtag('config','${GA4_ID}');`}
        </Script>
        <Tracking />
        <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-full focus:bg-ink focus:px-4 focus:py-2 focus:text-white">
          Skip to content
        </a>
        {/* DIDAC India 2026 notice (25–27 Nov). Remove after the event. */}
        <DidacStrip />
        <Nav />
        <div id="main" className="pt-16 md:pt-[4.5rem]">{children}</div>
        <Footer />
      </body>
    </html>
  );
}

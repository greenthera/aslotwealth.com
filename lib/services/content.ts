/**
 * Services content, word for word from "Aslot Wealth website content final.docx".
 * Do not reword here: change the document first, then copy the change across.
 *
 * SERVICES lists all four services (name, URL, headline, meta description).
 * Only the ones with `built: true` have a page yet; the others are shown
 * without a link so nothing points at a page that does not exist.
 * app/sitemap.ts reads this list, so a service enters the sitemap (with its
 * `updated` date) on the next build once it is marked built.
 */

export type ServiceSummary = {
  slug: string;
  name: string;
  /** Page URL from the document. */
  href: string;
  headline: string;
  /** The document's meta description, also used as the card summary. */
  description: string;
  /** true once the page is live: the card links to it and it goes in the sitemap. */
  built: boolean;
  /**
   * Last change to the page's content (YYYY-MM-DD), used as the sitemap's
   * lastModified. Set it when a page goes live; bump it when its content changes.
   */
  updated: string | null;
};

export const SERVICES: ServiceSummary[] = [
  {
    "slug": "portfolio-curation",
    "name": "Purpose-driven portfolio curation",
    "href": "/services/portfolio-curation/",
    "headline": "Your money has a job to do. We start by finding out what it is.",
    "description": "A portfolio built around your goals, cash flows and risk appetite, with one family team you deal with directly. AMFI-registered Mutual Fund Distributor, Surat.",
    "built": true,
    "updated": "2026-12-23"
  },
  {
    "slug": "mutual-fund-screening",
    "name": "Research-driven mutual fund screening",
    "href": "/services/mutual-fund-screening/",
    "headline": "Simple investments. Serious homework.",
    "description": "Past returns alone are a weak way to choose a fund. See the 12 parameters Aslot Wealth checks before suggesting a mutual fund scheme. AMFI-registered distributor.",
    "built": false,
    "updated": null
  },
  {
    "slug": "tax-and-succession",
    "name": "Investment, tax and succession together",
    "href": "/services/tax-and-succession/",
    "headline": "Grow it, keep it and pass it on.",
    "description": "Investment and tax decided together, and succession planned early, for families and business owners.",
    "built": false,
    "updated": null
  },
  {
    "slug": "nri-and-overseas-investing",
    "name": "NRI and overseas investing",
    "href": "/services/nri-and-overseas-investing/",
    "headline": "Money across borders, with someone who answers.",
    "description": "Help for NRIs and foreign investors investing in India, and for Indians investing abroad, including ODI and EB-5. We reply within 2 hours during our working day.",
    "built": false,
    "updated": null
  }
];

/**
 * URL of the Services overview page, used by the service pages' breadcrumb.
 * null while that page does not exist: "Services" then shows as plain text
 * and is left out of the BreadcrumbList schema (Google requires a working URL
 * for every middle step). Set it, e.g. '/services', once the page is built:
 * the link and the schema step then appear on their own.
 */
export const SERVICES_HUB_PATH: string | null = null;

/** Disclosure the document places at the foot of every service page. */
export const SERVICE_DISCLOSURE = [
  "Aslot Wealth | AMFI-registered Mutual Fund Distributor | ARN-126127 Rita Aslot | LIC agents: Rita Aslot (LIC7212286F), Seema Aslot (LIC070752863)",
  "Mutual fund investments are subject to market risks, read all scheme related documents carefully. NCDs, bonds and AIFs carry credit, liquidity and market risk, and returns are not guaranteed. This page is general information, not investment, tax or legal advice, and is not an offer of any security. Tax rates are for tax year 2026-27 and may change."
];

export type Step = { title: string; text: string };
export type IconName = "calendar" | "home" | "briefcase" | "flow" | "wallet" | "gauge" | "users" | "scale" | "receipt";

export const PORTFOLIO_CURATION = {
  slug: "portfolio-curation",
  name: "Purpose-driven portfolio curation",
  path: "/services/portfolio-curation",
  pageTitle: "Purpose-Driven Portfolio Curation in Surat | Aslot Wealth",
  metaDescription: "A portfolio built around your goals, cash flows and risk appetite, with one family team you deal with directly. AMFI-registered Mutual Fund Distributor, Surat.",
  headline: "Your money has a job to do. We start by finding out what it is.",
  intro: [
  "Aslot Wealth has worked with investors since 1989. We build portfolios around what the money is for:"
],
  button: "Start with a conversation",
  understand: {
    id: "understand",
    title: "What we understand before we suggest anything",
    items: [
  "Your goals, and the date each one falls due",
  "Your lifestyle and what it costs to run",
  "Your business and its working capital needs",
  "When cash comes in, and when it goes out",
  "What you already own, and why you bought it",
  "How much loss you can afford, and how much you can tolerate"
],
    icons: ["calendar", "home", "briefcase", "flow", "wallet", "gauge"] as IconName[],
  },
  how: {
    id: "how",
    title: "How it works",
    steps: [
  {
    "title": "Conversation",
    "text": "We meet, listen and complete your risk profile."
  },
  {
    "title": "Map",
    "text": "We lay out your existing holdings against your goals and cash flows."
  },
  {
    "title": "Shortlist",
    "text": "We suggest suitable products and explain the risk, cost, lock-in and tax of each."
  },
  {
    "title": "Build in stages",
    "text": "You invest over time, as your cash flows allow."
  },
  {
    "title": "Review",
    "text": "We go through the portfolio with you every six months and whenever your life or business changes."
  }
] as Step[],
  },
  blocks: {
    id: "blocks",
    title: "What a portfolio can include",
    head: [
  "Building block",
  "What it is typically used for",
  "Know this first"
],
    rows: [
  [
    "Mutual funds",
    "Long-term growth, and parking short-term money",
    "Value moves with the market"
  ],
  [
    "Listed NCDs and bonds",
    "Scheduled income",
    "The issuer can default; early exit may be difficult"
  ],
  [
    "Private credit and private equity AIFs",
    "Diversification for larger portfolios",
    "₹1 crore minimum for most investors; money is locked in for years"
  ],
  [
    "Start-up and private equity opportunities",
    "High-risk growth capital",
    "Total loss is possible; eligibility rules apply"
  ],
  [
    "Term insurance",
    "Protecting the family if you are not there",
    "It is protection, not an investment."
  ]
],
  },
  why: {
    id: "why",
    title: "Why families choose us",
    items: [
  "You deal with the family whose name is on the door. Your contact is not reassigned every time someone changes jobs.",
  "We have no in-house fund to sell. We choose from mutual funds, NCDs, bonds and AIFs offered by other companies. Life cover is arranged through LIC, starting with how much protection your family actually needs.",
  "We tell you how we are paid. Ask us what we earn on any product before you invest."
],
    icons: ["users", "scale", "receipt"] as IconName[],
  },
  faqs: [
  {
    "q": "What is purpose-driven portfolio curation?",
    "a": "Purpose-driven portfolio curation means choosing investments according to what the money is for and when it is needed, rather than starting with a product. Money needed in one year and money needed in fifteen years should not be invested the same way. At Aslot Wealth, goals, cash flows, existing holdings and risk appetite are recorded before any product is discussed."
  },
  {
    "q": "How is Aslot Wealth different from a bank’s wealth department?",
    "a": "The main difference is who you deal with. At a bank, your relationship manager can be transferred or change jobs. At Aslot Wealth you deal directly with the Aslot family, who have run the practice in Surat since 1989. We also have no fund of our own to promote. A large bank does offer things we do not, such as lending and a national branch network."
  },
  {
    "q": "Is there a minimum amount to start?",
    "a": "There is no fixed minimum for mutual funds, and many schemes accept small monthly SIPs. Some products set their own floor. A regular Alternative Investment Fund (AIF) needs at least ₹1 crore per investor under SEBI rules, although accredited investors are exempt from that minimum."
  },
  {
    "q": "Can you review investments I already hold elsewhere?",
    "a": "Yes, if you ask us to. We look at overlap, concentration, cost, liquidity, tax and whether each holding still serves a purpose. Sometimes the right answer is to change nothing, because exit loads and tax can cost more than the switch gains."
  },
  {
    "q": "Are NCDs tax-efficient?",
    "a": "Not automatically. Interest on a Non-Convertible Debenture (NCD) is taxed at your income slab rate, like fixed deposit interest. The advantage is in capital gains: a listed NCD sold after more than 12 months is generally taxed at 12.5% on the gain, without indexation. We make sure you get buy back opportunities after 12 months of holding with same coupon rate and yield to make it tax efficient. For an investor in the 30% slab, the split between interest and gain matters. A higher coupon also usually means higher credit risk."
  },
  {
    "q": "Who can invest in private credit, private equity or start-up opportunities?",
    "a": "These suit investors who can lock money away for years and absorb a loss. Regular AIFs need ₹1 crore per investor. Angel funds, which back start-ups, can take money only from accredited investors under current SEBI rules. We check eligibility and suitability first, and share documents privately, never as a public offer. The requirement of accredited investors under current SEBI rules is on hold till 31.3.2027."
  },
  {
    "q": "Do you guarantee returns?",
    "a": "No. Mutual funds, NCDs, bonds and AIFs all carry risk, and nobody can promise what a market-linked investment will earn. Treat any promise of guaranteed high returns as a warning sign. What we can commit to is a clear explanation of the risks and regular reviews."
  },
  {
    "q": "Do you serve clients across India and abroad?",
    "a": "Yes. We work with clients across India and around the world. We also help foreign individuals and organisations invest in India, subject to the rules that apply to them. KYC and most transactions can be completed online."
  }
],
};

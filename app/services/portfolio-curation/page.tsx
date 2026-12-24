import type { Metadata } from 'next';
import Navigation from '@/components/Navigation';
import Footer from '@/components/Footer';
import PortfolioCurationPage from '@/components/services/PortfolioCurationPage';
import { PORTFOLIO_CURATION, SERVICES_HUB_PATH } from '@/lib/services/content';
import { ORGANIZATION_ID, SITE_URL, pageMetadata } from '@/lib/seo';

/* Page title, description and URL as given in the content document. */
const base = pageMetadata(PORTFOLIO_CURATION.path);

export const metadata: Metadata = {
  title: PORTFOLIO_CURATION.pageTitle,
  description: PORTFOLIO_CURATION.metaDescription,
  ...base,
  openGraph: {
    ...base.openGraph,
    title: PORTFOLIO_CURATION.pageTitle,
    description: PORTFOLIO_CURATION.metaDescription,
  },
  twitter: {
    ...base.twitter,
    title: PORTFOLIO_CURATION.pageTitle,
    description: PORTFOLIO_CURATION.metaDescription,
  },
};

/**
 * Service schema (JSON-LD). Every value matches what the page shows:
 *  - description: the first FAQ answer's opening sentence (what the service is)
 *  - areaServed:  "We work with clients across India and around the world" (FAQ)
 *  - provider:    the business entity defined once in app/layout.tsx
 * The URL carries the trailing slash, as the live canonical does.
 */
const PAGE_URL = `${SITE_URL}${PORTFOLIO_CURATION.path}/`;

const serviceJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Service',
  '@id': `${PAGE_URL}#service`,
  name: PORTFOLIO_CURATION.name,
  serviceType: 'Investment portfolio curation',
  description:
    'Purpose-driven portfolio curation means choosing investments according to what the money is for and when it is needed, rather than starting with a product.',
  url: PAGE_URL,
  provider: {
    '@type': 'FinancialService',
    '@id': ORGANIZATION_ID,
    name: 'Aslot Wealth Advisor',
    url: SITE_URL,
  },
  areaServed: [
    { '@type': 'Country', name: 'India' },
    { '@type': 'Place', name: 'Worldwide' },
  ],
};

/**
 * FAQPage schema, built from the same FAQ list the page renders
 * (PORTFOLIO_CURATION.faqs), so markup and visible text always match exactly.
 */
const faqJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  '@id': `${PAGE_URL}#faq`,
  url: PAGE_URL,
  mainEntity: PORTFOLIO_CURATION.faqs.map((f) => ({
    '@type': 'Question',
    name: f.q,
    acceptedAnswer: { '@type': 'Answer', text: f.a },
  })),
};

/**
 * BreadcrumbList schema, matching the visible breadcrumb
 * (Home / Services / Purpose-driven portfolio curation). "Services" is
 * included only once it has a page (SERVICES_HUB_PATH), because Google
 * rejects a middle step without a URL. Absolute https URLs with the
 * trailing slash the live site uses.
 */
const crumbs: { name: string; url: string }[] = [
  { name: 'Home', url: `${SITE_URL}/` },
  ...(SERVICES_HUB_PATH
    ? [{ name: 'Services', url: `${SITE_URL}${SERVICES_HUB_PATH.replace(/\/?$/, '/')}` }]
    : []),
  { name: PORTFOLIO_CURATION.name, url: PAGE_URL },
];

const breadcrumbJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  '@id': `${PAGE_URL}#breadcrumb`,
  itemListElement: crumbs.map((c, i) => ({
    '@type': 'ListItem',
    position: i + 1,
    name: c.name,
    item: c.url,
  })),
};

/** JSON for a <script> tag; "<" escaped so it can never close the tag early. */
const ldJson = (data: object) => JSON.stringify(data).replace(/</g, '\\u003c');

export default function Page() {
  return (
    <div className="min-h-screen bg-background">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: ldJson(serviceJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: ldJson(faqJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: ldJson(breadcrumbJsonLd) }} />
      <Navigation />
      <main>
        <PortfolioCurationPage />
      </main>
      <Footer />
    </div>
  );
}

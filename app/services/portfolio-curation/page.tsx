import type { Metadata } from 'next';
import Navigation from '@/components/Navigation';
import Footer from '@/components/Footer';
import PortfolioCurationPage from '@/components/services/PortfolioCurationPage';
import { PORTFOLIO_CURATION } from '@/lib/services/content';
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

export default function Page() {
  return (
    <div className="min-h-screen bg-background">
      <script
        type="application/ld+json"
        // "<" escaped so the JSON can never close the script tag early.
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceJsonLd).replace(/</g, '\\u003c') }}
      />
      <Navigation />
      <main>
        <PortfolioCurationPage />
      </main>
      <Footer />
    </div>
  );
}

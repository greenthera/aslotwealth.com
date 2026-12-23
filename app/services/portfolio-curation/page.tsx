import type { Metadata } from 'next';
import Navigation from '@/components/Navigation';
import Footer from '@/components/Footer';
import PortfolioCurationPage from '@/components/services/PortfolioCurationPage';
import { PORTFOLIO_CURATION } from '@/lib/services/content';
import { pageMetadata } from '@/lib/seo';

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

export default function Page() {
  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      <main>
        <PortfolioCurationPage />
      </main>
      <Footer />
    </div>
  );
}

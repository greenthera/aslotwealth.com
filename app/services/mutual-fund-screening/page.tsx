import Navigation from '@/components/Navigation';
import Footer from '@/components/Footer';
import MutualFundScreeningPage from '@/components/services/MutualFundScreeningPage';
import { MUTUAL_FUND_SCREENING as S } from '@/lib/services/content';
import { ServiceJsonLd, serviceMetadata } from '@/lib/services/seo';

/* Page title, description and URL as given in the content document. */
export const metadata = serviceMetadata(S);

export default function Page() {
  return (
    <div className="min-h-screen bg-background">
      <ServiceJsonLd
        {...S}
        serviceType="Mutual fund research and selection"
        // Opening of the page's second intro paragraph: what the service does.
        description="We screen every equity scheme on the same 12 parameters before we suggest it."
        // The page answers "How do I choose a good mutual fund in India?" (FAQ).
        areaServed={[{ '@type': 'Country', name: 'India' }]}
      />
      <Navigation />
      <main>
        <MutualFundScreeningPage />
      </main>
      <Footer />
    </div>
  );
}

import Navigation from '@/components/Navigation';
import Footer from '@/components/Footer';
import PortfolioCurationPage from '@/components/services/PortfolioCurationPage';
import { PORTFOLIO_CURATION as S } from '@/lib/services/content';
import { ServiceJsonLd, serviceMetadata } from '@/lib/services/seo';

/* Page title, description and URL as given in the content document. */
export const metadata = serviceMetadata(S);

export default function Page() {
  return (
    <div className="min-h-screen bg-background">
      <ServiceJsonLd
        {...S}
        serviceType="Investment portfolio curation"
        // First sentence of the first FAQ answer: what the service is.
        description="Purpose-driven portfolio curation means choosing investments according to what the money is for and when it is needed, rather than starting with a product."
        // FAQ: "We work with clients across India and around the world."
        areaServed={[
          { '@type': 'Country', name: 'India' },
          { '@type': 'Place', name: 'Worldwide' },
        ]}
      />
      <Navigation />
      <main>
        <PortfolioCurationPage />
      </main>
      <Footer />
    </div>
  );
}

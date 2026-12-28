import Navigation from '@/components/Navigation';
import Footer from '@/components/Footer';
import NriAndOverseasPage from '@/components/services/NriAndOverseasPage';
import { NRI_AND_OVERSEAS as S, NRI_AND_OVERSEAS_FAQS } from '@/lib/services/content';
import { ServiceJsonLd, serviceMetadata } from '@/lib/services/seo';

/* Page title, description and URL as given in the content document. */
export const metadata = serviceMetadata(S);

export default function Page() {
  return (
    <div className="min-h-screen bg-background">
      <ServiceJsonLd
        {...S}
        faqs={NRI_AND_OVERSEAS_FAQS}
        serviceType="NRI and cross-border investment services"
        // The page's intro paragraph, word for word: what the service covers and who does the tax and FEMA work.
        description={S.intro[0]}
        // Investors living abroad investing in India, and residents of India investing abroad.
        areaServed={[{ '@type': 'Country', name: 'India' }, { '@type': 'Place', name: 'Worldwide' }]}
      />
      <Navigation />
      <main>
        <NriAndOverseasPage />
      </main>
      <Footer />
    </div>
  );
}

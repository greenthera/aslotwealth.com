import Navigation from '@/components/Navigation';
import Footer from '@/components/Footer';
import TaxAndSuccessionPage from '@/components/services/TaxAndSuccessionPage';
import { TAX_AND_SUCCESSION as S, TAX_AND_SUCCESSION_FAQS } from '@/lib/services/content';
import { ServiceJsonLd, serviceMetadata } from '@/lib/services/seo';

/* Page title, description and URL as given in the content document. */
export const metadata = serviceMetadata(S);

export default function Page() {
  return (
    <div className="min-h-screen bg-background">
      <ServiceJsonLd
        {...S}
        faqs={TAX_AND_SUCCESSION_FAQS}
        serviceType="Tax-efficient investing and succession planning"
        // Second intro paragraph, word for word: what the service is and who gives the tax advice.
        description={S.intro[1]}
        areaServed={[{ '@type': 'Country', name: 'India' }]}
      />
      <Navigation />
      <main>
        <TaxAndSuccessionPage />
      </main>
      <Footer />
    </div>
  );
}

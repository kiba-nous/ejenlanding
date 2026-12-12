import { Navbar } from './Navbar';
import { Hero } from './Hero';
import { TrustedBy } from './TrustedBy';
import { HowItWorks } from './HowItWorks';
import { ServicesPricing } from './ServicesPricing';
import { Testimonials } from './Testimonials';
import { ProductsRow } from './ProductsRow';
import { MobileApp } from './MobileApp';
import { AskAi } from './AskAi';
import { WhyUs } from './WhyUs';
import { HomeFaq } from './HomeFaq';
import { SurveyPromo } from './SurveyPromo';
import { FinalCta } from './FinalCta';
import { Footer } from './Footer';
import { JsonLd } from './JsonLd';
import { usePageMeta } from '../hooks/usePageMeta';
import { HOME_FAQ } from '../data/faq';
import { SERVICES } from '../data/services';
import { ORG_ID, faqPage, graph } from '../data/schema';
import { useLanguage } from '../contexts/LanguageContext';

/**
 * Page order follows the visitor's questions in sequence:
 * what is this → who already trusts it → how does it work → what does it cost → who else used it →
 * what if I'm not ready (consultation, e-book, app,
 * AI chat) → why you →
 * remaining doubts → act.
 */
function Home() {
  const { language, pick } = useLanguage();
  usePageMeta({
    title: 'eCukai | Platform Pemfailan Cukai Bersama Ejen Berdaftar LHDN',
    description: pick(
      'Platform pemfailan cukai Malaysia. Kami hubungkan anda dengan profesional cukai dan rakan ejen cukai berdaftar LHDN untuk Borang BE, Borang B dan cukai syarikat.',
      'A Malaysian tax filing platform. We connect you with tax professionals and a partner LHDN-registered tax agent for Borang BE, Borang B and corporate tax.'
    ),
  });

  return (
    <>
      <JsonLd
        data={graph(
          {
            // Merges into the organisation node in index.html by @id.
            '@type': 'ProfessionalService',
            '@id': ORG_ID,
            hasOfferCatalog: {
              '@type': 'OfferCatalog',
              name: pick('Perkhidmatan cukai', 'Tax services'),
              itemListElement: SERVICES.map((service) => ({
                '@type': 'Offer',
                itemOffered: { '@type': 'Service', name: pick(service.bm, service.en) },
              })),
            },
          },
          faqPage(HOME_FAQ[language])
        )}
      />
      <Navbar />
      <main id="main">
        <Hero />
        <TrustedBy />
        <HowItWorks />
        <ServicesPricing />
        <Testimonials />
        <ProductsRow />
        <MobileApp />
        <AskAi />
        <WhyUs />
        <HomeFaq />
        <SurveyPromo />
        <FinalCta />
      </main>
      <Footer />
    </>
  );
}

export { Home };

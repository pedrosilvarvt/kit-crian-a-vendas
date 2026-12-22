import { HeroSection } from './components/HeroSection';
import { PinkBannerDivider } from './components/PinkBannerDivider';
import { ExamplesCarousel } from './components/ExamplesCarousel';
import { ModulesSection } from './components/ModulesSection';
import { HowItWorksSection } from './components/HowItWorksSection';
import { OfferSection } from './components/OfferSection';
import { GuaranteeAndSupport } from './components/GuaranteeAndSupport';
import { FooterSection } from './components/FooterSection';
import { ScrollToTopButton } from './components/ScrollToTopButton';

export default function App() {
  return (
    <div className="flex min-h-screen flex-col bg-white text-[#181818]">
      <main className="flex-1">
        <HeroSection />
        <PinkBannerDivider />
        <ExamplesCarousel />
        <ModulesSection />
        <HowItWorksSection />
        <OfferSection />
        <GuaranteeAndSupport />
      </main>
      <FooterSection />
      <ScrollToTopButton />
    </div>
  );
}

import { useEffect, useRef } from 'react';
import { HeroSection } from './components/HeroSection';
import { PinkBannerDivider } from './components/PinkBannerDivider';
import { ExamplesCarousel } from './components/ExamplesCarousel';
import { ModulesSection } from './components/ModulesSection';
import { HowItWorksSection } from './components/HowItWorksSection';
import { OfferSection } from './components/OfferSection';
import { GuaranteeAndSupport } from './components/GuaranteeAndSupport';
import { FooterSection } from './components/FooterSection';
import { ScrollToTopButton } from './components/ScrollToTopButton';
import { trackViewContent } from './lib/metaPixel';

export default function App() {
  const hasFiredViewContent = useRef(false);

  useEffect(() => {
    const checkScrollDepth = () => {
      if (hasFiredViewContent.current) {
        return;
      }
      const scrollHeight = document.documentElement.scrollHeight;
      if (scrollHeight <= 0) {
        return;
      }
      const viewedBottom = window.scrollY + window.innerHeight;
      if (viewedBottom >= scrollHeight * 0.9) {
        hasFiredViewContent.current = true;
        trackViewContent();
        window.removeEventListener('scroll', checkScrollDepth);
        window.removeEventListener('resize', checkScrollDepth);
      }
    };

    window.addEventListener('scroll', checkScrollDepth, { passive: true });
    window.addEventListener('resize', checkScrollDepth, { passive: true });
    checkScrollDepth();

    return () => {
      window.removeEventListener('scroll', checkScrollDepth);
      window.removeEventListener('resize', checkScrollDepth);
    };
  }, []);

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

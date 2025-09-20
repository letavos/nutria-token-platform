
import { ThemeProvider } from '@/contexts/ThemeContext';
import { LanguageProvider } from '@/contexts/LanguageContext';
import { PresaleProvider } from '@/contexts/PresaleContext';
import Header from '@/components/Header';
import HeroSection from '@/components/HeroSection';
import AboutSection from '@/components/AboutSection';
import BenefitsSection from '@/components/BenefitsSection';
import TokenomicsSection from '@/components/TokenomicsSection';
import NFTSection from '@/components/NFTSection';
import AirdropSection from '@/components/AirdropSection';
import GameSection from '@/components/GameSection';
import RoadmapSection from '@/components/RoadmapSection';
import FAQSection from '@/components/FAQSection';
import CommunitySection from '@/components/CommunitySection';

import Footer from '@/components/Footer';

const Index = () => {
  return (
    <ThemeProvider defaultTheme="system" storageKey="nutria-ui-theme">
      <LanguageProvider>
        <PresaleProvider>
          <div className="min-h-screen bg-background">
            <Header />
            <main>
              <HeroSection />
              <AboutSection />
              <BenefitsSection />
              <TokenomicsSection />
              <NFTSection />
              <AirdropSection />
              <GameSection />
              <RoadmapSection />
              <FAQSection />
              <CommunitySection />
            </main>
            <Footer />
          </div>
        </PresaleProvider>
      </LanguageProvider>
    </ThemeProvider>
  );
};

export default Index;

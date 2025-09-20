
import { Button } from '@/components/ui/button';
import { useLanguage } from '@/contexts/LanguageContext';
import { ArrowRight, Download, Play, Coins } from 'lucide-react';
import { useState, useEffect } from 'react';

interface HeroContent {
  title: string;
  title_en: string;
  subtitle: string;
  subtitle_en: string;
  description: string;
  description_en: string;
  cta_primary: string;
  cta_primary_en: string;
  cta_secondary: string;
  cta_secondary_en: string;
  cta_game: string;
  cta_game_en: string;
  stats_supply: string;
  stats_supply_en: string;
  stats_airdrop: string;
  stats_airdrop_en: string;
  stats_presale: string;
  stats_presale_en: string;
  active: boolean;
}

function HeroSection() {
  const { t, language } = useLanguage();
  const [heroContent, setHeroContent] = useState<HeroContent | null>(null);

  useEffect(() => {
    loadHeroContent();
    
    // Listener para mudanças no localStorage
    const handleStorageChange = () => {
      loadHeroContent();
    };
    
    window.addEventListener('localStorageChange', handleStorageChange);
    return () => window.removeEventListener('localStorageChange', handleStorageChange);
  }, []);

  const loadHeroContent = () => {
    try {
      const saved = localStorage.getItem('heroContent');
      if (saved) {
        const content = JSON.parse(saved);
        if (content.active) {
          setHeroContent(content);
        }
      }
    } catch (error) {
      console.error('Erro ao carregar conteúdo do Hero:', error);
    }
  };

  // Função para obter o texto correto baseado no idioma
  const getText = (pt: string, en: string) => {
    if (heroContent) {
      return language === 'pt' ? pt : en;
    }
    return t(pt); // Fallback para tradução padrão
  };

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="hero" className="min-h-screen bg-white dark:bg-[#0a0a0f] relative overflow-hidden flex items-center">
      {/* Background Grid Pattern */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(0,0,0,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(0,0,0,0.02)_1px,transparent_1px)] dark:bg-[linear-gradient(rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:40px_40px]"></div>
      
      {/* Colored Light Points */}
      <div className="absolute top-20 left-20 w-48 h-48 bg-green-400/10 rounded-full blur-3xl"></div>
      <div className="absolute bottom-20 left-20 w-48 h-48 bg-purple-400/10 rounded-full blur-3xl"></div>
      <div className="absolute top-20 right-20 w-48 h-48 bg-orange-400/10 rounded-full blur-3xl"></div>
      <div className="absolute bottom-20 right-20 w-48 h-48 bg-blue-400/10 rounded-full blur-3xl"></div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          
          {/* Left Column - Content */}
          <div className="text-center lg:text-left animate-fade-in">
            {/* Title */}
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight mb-6">
              <span className="bg-gradient-to-r from-nutria-green via-nutria-orange to-nutria-purple bg-clip-text text-transparent">
                {heroContent ? 
                  `${language === 'pt' ? heroContent.title : heroContent.title_en} — ${language === 'pt' ? heroContent.subtitle : heroContent.subtitle_en}` : 
                  `${t('hero.title')} — ${t('hero.subtitle')}`
                }
              </span>
            </h1>
            
            {/* Subtitle */}
            <p className="text-lg sm:text-xl text-gray-700 dark:text-muted-foreground mb-8 max-w-2xl">
              {heroContent ? 
                (language === 'pt' ? heroContent.description : heroContent.description_en) :
                t('hero.description')
              }
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
              <button 
                onClick={() => scrollToSection('airdrop')}
                className="inline-flex items-center justify-center gap-2 whitespace-nowrap text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0 bg-gradient-to-r from-nutria-green to-nutria-orange hover:from-nutria-green/90 hover:to-nutria-orange/90 text-white font-semibold px-8 py-3 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300"
              >
                <Coins className="w-5 h-5 mr-2" />
                {heroContent ? 
                  (language === 'pt' ? heroContent.cta_primary : heroContent.cta_primary_en) :
                  t('hero.cta.primary')
                }
                <ArrowRight className="w-5 h-5 ml-2" />
              </button>
              
              <button 
                className="inline-flex items-center justify-center gap-2 whitespace-nowrap text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0 bg-white dark:bg-transparent h-11 border-2 border-nutria-green text-nutria-green hover:bg-nutria-green hover:text-white font-semibold px-8 py-3 rounded-xl transition-all duration-300"
              >
                <Download className="w-5 h-5 mr-2" />
                {heroContent ? 
                  (language === 'pt' ? heroContent.cta_secondary : heroContent.cta_secondary_en) :
                  t('hero.cta.secondary')
                }
              </button>
              
              <button 
                onClick={() => scrollToSection('game')}
                className="inline-flex items-center justify-center gap-2 whitespace-nowrap text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0 h-11 text-nutria-orange hover:text-nutria-orange/90 hover:bg-nutria-orange/10 font-semibold px-8 py-3 rounded-xl transition-all duration-300"
              >
                <Play className="w-5 h-5 mr-2" />
                {heroContent ? 
                  (language === 'pt' ? heroContent.cta_game : heroContent.cta_game_en) :
                  t('game.title')
                }
              </button>
            </div>

            {/* Statistics */}
            <div className="mt-12 grid grid-cols-2 sm:grid-cols-3 gap-6">
              <div className="text-center lg:text-left">
                <div className="text-2xl sm:text-3xl font-bold text-nutria-green">1B+</div>
                <div className="text-sm text-gray-600 dark:text-muted-foreground">
                  {heroContent ? 
                    (language === 'pt' ? heroContent.stats_supply : heroContent.stats_supply_en) :
                    t('tokenomics.totalSupply')
                  }
                </div>
              </div>
              <div className="text-center lg:text-left">
                <div className="text-2xl sm:text-3xl font-bold text-nutria-orange">30%</div>
                <div className="text-sm text-gray-600 dark:text-muted-foreground">
                  {heroContent ? 
                    (language === 'pt' ? heroContent.stats_airdrop : heroContent.stats_airdrop_en) :
                    t('tokenomics.airdrop')
                  }
                </div>
              </div>
              <div className="text-center lg:text-left">
                <div className="text-2xl sm:text-3xl font-bold text-nutria-purple">30%</div>
                <div className="text-sm text-gray-600 dark:text-muted-foreground">
                  {heroContent ? 
                    (language === 'pt' ? heroContent.stats_presale : heroContent.stats_presale_en) :
                    t('tokenomics.presale')
                  }
                </div>
              </div>
            </div>
          </div>

          {/* Right Column - Circular Graphic */}
          <div className="relative animate-slide-up">
            <div className="relative z-10 text-center">
              <div className="relative mx-auto w-80 h-80 lg:w-96 lg:h-96">
                {/* Main Circle with Gradient Border */}
                <div className="absolute inset-0 bg-gradient-to-br from-nutria-green via-nutria-orange to-nutria-purple rounded-full">
                  <div className="absolute inset-4 bg-gray-100 dark:bg-background rounded-full flex items-center justify-center">
                    <div className="text-6xl lg:text-8xl font-bold bg-gradient-to-r from-nutria-green to-nutria-orange bg-clip-text text-transparent">
                      N
                    </div>
                  </div>
                </div>

                {/* Floating Toast - NTR */}
                <div className="absolute -top-4 -right-4 w-16 h-16 bg-nutria-orange rounded-full flex items-center justify-center shadow-lg animate-float">
                  <span className="text-white font-bold text-sm">NTR</span>
                </div>

                {/* Floating Toast - NFT */}
                <div className="absolute -bottom-4 -left-4 w-12 h-12 bg-nutria-gold rounded-full flex items-center justify-center shadow-lg animate-float" style={{animationDelay: '1s'}}>
                  <span className="text-white font-bold text-sm">NFT</span>
                </div>

                {/* Floating Toast - Chain Link */}
                <div className="absolute top-1/2 -left-8 w-10 h-10 bg-nutria-purple rounded-full flex items-center justify-center shadow-lg animate-float" style={{animationDelay: '0.5s'}}>
                  <div className="w-6 h-6 text-white flex items-center justify-center">
                    <div className="w-4 h-4 border-2 border-white rounded-full"></div>
                    <div className="w-4 h-4 border-2 border-white rounded-full -ml-2"></div>
                  </div>
                </div>
              </div>

              {/* Token Info Card */}
              <div className="mt-8 p-6 bg-gray-100 dark:bg-card/50 backdrop-blur-sm rounded-2xl border border-gray-300 dark:border-border shadow-lg">
                <div className="flex items-center justify-center space-x-4 mb-4">
                  <div className="w-8 h-8 bg-gradient-to-r from-nutria-green to-nutria-orange rounded-full"></div>
                  <div className="text-left">
                    <div className="font-bold text-lg text-gray-900 dark:text-foreground">$NTR</div>
                    <div className="text-sm text-gray-600 dark:text-muted-foreground">{t('tokenomics.network')}</div>
                  </div>
                </div>
                <div className="text-2xl font-bold text-nutria-green">$0.01</div>
                <div className="text-sm text-gray-600 dark:text-muted-foreground">{t('tokenomics.launchPrice')}</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default HeroSection;

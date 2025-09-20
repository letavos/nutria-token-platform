
import React, { useState, useEffect } from 'react';
import { useLanguage } from '@/contexts/LanguageContext';
import { Heart, Users, Globe, Target } from 'lucide-react';

interface ImpactStat {
  id: string;
  value: string;
  label: string;
  label_en: string;
  icon: string;
  color: string;
  active: boolean;
}

interface AboutContent {
  title: string;
  title_en: string;
  subtitle: string;
  subtitle_en: string;
  description: string;
  description_en: string;
  mission: string;
  mission_en: string;
  mission_desc: string;
  mission_desc_en: string;
  vision: string;
  vision_en: string;
  vision_text: string;
  vision_text_en: string;
  impact_real: string;
  impact_real_en: string;
  impact_real_desc: string;
  impact_real_desc_en: string;
  community: string;
  community_en: string;
  community_desc: string;
  community_desc_en: string;
  transparency: string;
  transparency_en: string;
  transparency_desc: string;
  transparency_desc_en: string;
  impactStats: ImpactStat[];
  active: boolean;
}

const AboutSection: React.FC = () => {
  const { t, language } = useLanguage();
  const [aboutContent, setAboutContent] = useState<AboutContent | null>(null);

  useEffect(() => {
    loadAboutContent();
    
    // Listener para mudanças no localStorage
    const handleStorageChange = () => {
      loadAboutContent();
    };
    
    window.addEventListener('localStorageChange', handleStorageChange);
    return () => window.removeEventListener('localStorageChange', handleStorageChange);
  }, []);

  const loadAboutContent = () => {
    try {
      const saved = localStorage.getItem('aboutContent');
      if (saved) {
        const content = JSON.parse(saved);
        if (content.active) {
          setAboutContent(content);
        }
      }
    } catch (error) {
      console.error('Erro ao carregar conteúdo do About:', error);
    }
  };

  // Mapear impact stats do admin para o formato da home
  const getImpactStats = () => {
    if (!aboutContent?.impactStats) {
      // Fallback para dados padrão
      return [
        {
          icon: Heart,
          value: '10%',
          label: t('about.impact.donations'),
          color: 'text-red-500',
        },
        {
          icon: Users,
          value: '50K+',
          label: t('about.impact.community'),
          color: 'text-nutria-green',
        },
        {
          icon: Globe,
          value: '15+',
          label: t('about.impact.countries'),
          color: 'text-nutria-purple',
        },
        {
          icon: Target,
          value: '100%',
          label: t('about.impact.transparency'),
          color: 'text-nutria-orange',
        },
      ];
    }

    const iconMap: { [key: string]: any } = {
      'heart': Heart,
      'users': Users,
      'globe': Globe,
      'target': Target,
    };

    return aboutContent.impactStats
      .filter(stat => stat.active)
      .map(stat => ({
        icon: iconMap[stat.icon] || Heart,
        value: stat.value,
        label: language === 'pt' ? stat.label : stat.label_en,
        color: stat.color,
      }));
  };

  const impactStats = getImpactStats();

  return (
    <section id="about" className="py-20 bg-card/30 dark:bg-card/30 bg-gray-50/50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Content */}
          <div className="animate-fade-in">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-6">
              <span className="bg-gradient-to-r from-nutria-green to-nutria-orange bg-clip-text text-transparent">
                {aboutContent ? 
                  (language === 'pt' ? aboutContent.title : aboutContent.title_en) :
                  t('about.title')
                }
              </span>
            </h2>
            
            <p className="text-lg text-gray-700 dark:text-muted-foreground mb-8 leading-relaxed">
              {aboutContent ? 
                (language === 'pt' ? aboutContent.description : aboutContent.description_en) :
                t('about.description')
              }
            </p>

            <div className="space-y-6">
              <div className="flex items-start space-x-4">
                <div className="w-8 h-8 bg-nutria-green/20 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                  <Heart className="w-4 h-4 text-nutria-green" />
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900 dark:text-foreground mb-2">
                    {aboutContent ? 
                      (language === 'pt' ? aboutContent.impact_real : aboutContent.impact_real_en) :
                      t('about.impact.real')
                    }
                  </h3>
                  <p className="text-gray-600 dark:text-muted-foreground">
                    {aboutContent ? 
                      (language === 'pt' ? aboutContent.impact_real_desc : aboutContent.impact_real_desc_en) :
                      t('about.impact.realDesc')
                    }
                  </p>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <div className="w-8 h-8 bg-nutria-orange/20 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                  <Users className="w-4 h-4 text-nutria-orange" />
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900 dark:text-foreground mb-2">
                    {aboutContent ? 
                      (language === 'pt' ? aboutContent.community : aboutContent.community_en) :
                      t('about.community')
                    }
                  </h3>
                  <p className="text-gray-600 dark:text-muted-foreground">
                    {aboutContent ? 
                      (language === 'pt' ? aboutContent.community_desc : aboutContent.community_desc_en) :
                      t('about.communityDesc')
                    }
                  </p>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <div className="w-8 h-8 bg-nutria-purple/20 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                  <Target className="w-4 h-4 text-nutria-purple" />
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900 dark:text-foreground mb-2">
                    {aboutContent ? 
                      (language === 'pt' ? aboutContent.transparency : aboutContent.transparency_en) :
                      t('about.transparency')
                    }
                  </h3>
                  <p className="text-gray-600 dark:text-muted-foreground">
                    {aboutContent ? 
                      (language === 'pt' ? aboutContent.transparency_desc : aboutContent.transparency_desc_en) :
                      t('about.transparencyDesc')
                    }
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Visual & Stats */}
          <div className="animate-slide-up">
            {/* Impact Stats Grid */}
            <div className="grid grid-cols-2 gap-6 mb-8">
              {impactStats.map((stat, index) => (
                <div
                  key={index}
                  className="p-6 bg-background rounded-2xl border border-border shadow-sm hover:shadow-lg transition-all duration-300 text-center"
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  <div className={`w-12 h-12 mx-auto mb-4 rounded-full bg-gray-100 dark:bg-gray-800 flex items-center justify-center`}>
                    <stat.icon className={`w-6 h-6 ${stat.color}`} />
                  </div>
                  <div className="text-2xl font-bold text-gray-900 dark:text-foreground mb-1">
                    {stat.value}
                  </div>
                  <div className="text-sm text-gray-600 dark:text-muted-foreground">
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>

            {/* Mission Visual */}
            <div className="relative p-8 bg-gradient-to-br from-nutria-green/10 via-nutria-orange/10 to-nutria-purple/10 rounded-3xl border border-nutria-green/20 backdrop-blur-sm">
              <div className="text-center">
                <div className="w-20 h-20 mx-auto mb-6 bg-gradient-to-br from-nutria-green to-nutria-orange rounded-full flex items-center justify-center animate-pulse-glow">
                  <Heart className="w-10 h-10 text-white" />
                </div>
                
                <h3 className="text-xl font-bold text-gray-900 dark:text-foreground mb-4">
                  {t('about.mission')}
                </h3>

                <p className="text-gray-600 dark:text-muted-foreground leading-relaxed">
                  {t('about.missionDesc')}
                </p>
              </div>

              {/* Floating Elements */}
              <div className="absolute top-4 right-4 w-3 h-3 bg-nutria-green rounded-full animate-float opacity-60"></div>
              <div className="absolute bottom-4 left-4 w-2 h-2 bg-nutria-orange rounded-full animate-float opacity-50" style={{ animationDelay: '1s' }}></div>
              <div className="absolute top-1/2 left-4 w-2 h-2 bg-nutria-purple rounded-full animate-float opacity-40" style={{ animationDelay: '2s' }}></div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;

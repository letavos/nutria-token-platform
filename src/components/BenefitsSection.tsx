
import React, { useState, useEffect } from 'react';
import { useLanguage } from '@/contexts/LanguageContext';
import { Heart, DollarSign, Gift, Gamepad2, Image, Users, Check } from 'lucide-react';

interface Benefit {
  id: string;
  title: string;
  title_en: string;
  description: string;
  description_en: string;
  icon: string;
  active: boolean;
}

interface BenefitsContent {
  title: string;
  title_en: string;
  subtitle: string;
  subtitle_en: string;
  benefits: Benefit[];
  active: boolean;
}

const BenefitsSection: React.FC = () => {
  const { t, language } = useLanguage();
  const [benefitsContent, setBenefitsContent] = useState<BenefitsContent | null>(null);

  useEffect(() => {
    loadBenefitsContent();
    
    // Listener para mudanças no localStorage
    const handleStorageChange = () => {
      loadBenefitsContent();
    };
    
    window.addEventListener('localStorageChange', handleStorageChange);
    return () => window.removeEventListener('localStorageChange', handleStorageChange);
  }, []);

  const loadBenefitsContent = () => {
    try {
      const saved = localStorage.getItem('benefitsContent');
      if (saved) {
        const content = JSON.parse(saved);
        if (content.active) {
          setBenefitsContent(content);
        }
      }
    } catch (error) {
      console.error('Erro ao carregar conteúdo dos Benefits:', error);
    }
  };

  // Mapeamento de ícones
  const iconMap: { [key: string]: any } = {
    'heart': Heart,
    'dollar-sign': DollarSign,
    'gift': Gift,
    'gamepad2': Gamepad2,
    'image': Image,
    'users': Users,
  };

  // Cores e estilos para cada benefício
  const benefitStyles = [
    { color: 'from-red-500 to-pink-500', bgColor: 'bg-red-500/10', borderColor: 'border-red-500/20' },
    { color: 'from-nutria-green to-emerald-500', bgColor: 'bg-nutria-green/10', borderColor: 'border-nutria-green/20' },
    { color: 'from-nutria-orange to-amber-500', bgColor: 'bg-nutria-orange/10', borderColor: 'border-nutria-orange/20' },
    { color: 'from-nutria-purple to-violet-500', bgColor: 'bg-nutria-purple/10', borderColor: 'border-nutria-purple/20' },
    { color: 'from-nutria-gold to-yellow-500', bgColor: 'bg-nutria-gold/10', borderColor: 'border-nutria-gold/20' },
    { color: 'from-nutria-platinum to-gray-400', bgColor: 'bg-gray-500/10', borderColor: 'border-gray-500/20' },
  ];

  // Fallback benefits (traduções padrão)
  const defaultBenefits = [
    {
      icon: Heart,
      title: t('benefits.hunger'),
      description: t('benefits.hunger.desc'),
      color: 'from-red-500 to-pink-500',
      bgColor: 'bg-red-500/10',
      borderColor: 'border-red-500/20',
    },
    {
      icon: DollarSign,
      title: t('benefits.lowCost'),
      description: t('benefits.lowCost.desc'),
      color: 'from-nutria-green to-emerald-500',
      bgColor: 'bg-nutria-green/10',
      borderColor: 'border-nutria-green/20',
    },
    {
      icon: Gift,
      title: t('benefits.rewards'),
      description: t('benefits.rewards.desc'),
      color: 'from-nutria-orange to-amber-500',
      bgColor: 'bg-nutria-orange/10',
      borderColor: 'border-nutria-orange/20',
    },
    {
      icon: Gamepad2,
      title: t('benefits.gamification'),
      description: t('benefits.gamification.desc'),
      color: 'from-nutria-purple to-violet-500',
      bgColor: 'bg-nutria-purple/10',
      borderColor: 'border-nutria-purple/20',
    },
    {
      icon: Image,
      title: t('benefits.nfts'),
      description: t('benefits.nfts.desc'),
      color: 'from-nutria-gold to-yellow-500',
      bgColor: 'bg-nutria-gold/10',
      borderColor: 'border-nutria-gold/20',
    },
    {
      icon: Users,
      title: t('benefits.governance'),
      description: t('benefits.governance.desc'),
      color: 'from-nutria-platinum to-gray-400',
      bgColor: 'bg-gray-500/10',
      borderColor: 'border-gray-500/20',
    },
  ];

  // Usar dados do localStorage se disponíveis, senão usar fallback
  const benefits = benefitsContent && benefitsContent.benefits.length > 0 
    ? benefitsContent.benefits
        .filter(benefit => benefit.active)
        .map((benefit, index) => ({
          icon: iconMap[benefit.icon] || Heart,
          title: language === 'pt' ? benefit.title : benefit.title_en,
          description: language === 'pt' ? benefit.description : benefit.description_en,
          ...benefitStyles[index % benefitStyles.length]
        }))
    : defaultBenefits;

  return (
    <section id="benefits" className="py-20 bg-background dark:bg-background bg-gray-50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-6">
            <span className="bg-gradient-to-r from-nutria-green to-nutria-orange bg-clip-text text-transparent">
              {benefitsContent ? 
                (language === 'pt' ? benefitsContent.title : benefitsContent.title_en) :
                t('benefits.title')
              }
            </span>
          </h2>
          <p className="text-lg text-gray-700 dark:text-muted-foreground max-w-3xl mx-auto">
            {benefitsContent ? 
              (language === 'pt' ? benefitsContent.subtitle : benefitsContent.subtitle_en) :
              t('benefits.subtitle')
            }
          </p>
        </div>

        {/* Benefits Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {benefits.map((benefit, index) => (
            <div
              key={index}
              className={`group p-8 bg-card rounded-3xl border ${benefit.borderColor} hover:border-opacity-40 transition-all duration-500 hover:shadow-2xl hover:-translate-y-2 animate-slide-up relative`}
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              {/* Icon */}
              <div className={`w-16 h-16 ${benefit.bgColor} rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300`}>
                <div className={`w-12 h-12 bg-gradient-to-r ${benefit.color} rounded-xl flex items-center justify-center group-hover:animate-pulse`}>
                  <benefit.icon className="w-6 h-6 text-white" />
                </div>
              </div>

              {/* Content */}
              <div>
                <h3 className="text-xl font-bold text-gray-900 dark:text-foreground mb-3 group-hover:text-nutria-green transition-colors duration-300">
                  {benefit.title}
                </h3>
                <p className="text-gray-600 dark:text-muted-foreground leading-relaxed">
                  {benefit.description}
                </p>
              </div>

              {/* Hover Effect */}
              <div className="mt-6 flex items-center text-nutria-green opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <Check className="w-4 h-4 mr-2" />
                <span className="text-sm font-medium">{t('benefits.included')}</span>
              </div>

              {/* Background Pattern */}
              <div className="absolute inset-0 opacity-0 group-hover:opacity-5 transition-opacity duration-500">
                <div className="w-full h-full bg-[radial-gradient(circle_at_50%_50%,theme(colors.nutria.green)_0%,transparent_50%)]"></div>
              </div>
            </div>
          ))}
        </div>

        {/* Call to Action */}
        <div className="mt-16 text-center">
          <div className="inline-flex items-center space-x-4 p-6 bg-gradient-to-r from-nutria-green/10 via-nutria-orange/10 to-nutria-purple/10 rounded-2xl border border-nutria-green/20 backdrop-blur-sm">
            <div className="flex -space-x-2">
              <div className="w-10 h-10 bg-gradient-to-r from-nutria-green to-nutria-orange rounded-full border-2 border-background"></div>
              <div className="w-10 h-10 bg-gradient-to-r from-nutria-orange to-nutria-purple rounded-full border-2 border-background"></div>
              <div className="w-10 h-10 bg-gradient-to-r from-nutria-purple to-nutria-gold rounded-full border-2 border-background"></div>
            </div>
            <div className="text-left">
              <div className="font-semibold text-gray-900 dark:text-foreground">
                {language === 'pt' ? 'Junte-se à nossa comunidade' : 'Join our community'}
              </div>
              <div className="text-sm text-gray-600 dark:text-muted-foreground">
                {language === 'pt' ? 'Faça parte do futuro das criptomoedas' : 'Be part of the future of cryptocurrencies'}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default BenefitsSection;

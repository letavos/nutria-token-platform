
import React, { useState, useEffect } from 'react';
import { useLanguage } from '@/contexts/LanguageContext';
import { CheckCircle, Circle, Clock, Rocket, Users, Gamepad2, Heart, Zap } from 'lucide-react';

interface RoadmapPhase {
  id: string;
  title: string;
  title_en: string;
  description: string;
  description_en: string;
  quarter: string;
  year: string;
  status: 'completed' | 'in_progress' | 'upcoming';
  features: string[];
  features_en: string[];
  active: boolean;
}

interface RoadmapContent {
  title: string;
  title_en: string;
  subtitle: string;
  subtitle_en: string;
  description: string;
  description_en: string;
  phases: RoadmapPhase[];
  active: boolean;
}

const RoadmapSection: React.FC = () => {
  const { t, language } = useLanguage();
  const [activePhase, setActivePhase] = useState(0);
  const [roadmapContent, setRoadmapContent] = useState<RoadmapContent | null>(null);

  useEffect(() => {
    loadRoadmapContent();
    
    // Listener para mudanças no localStorage
    const handleStorageChange = () => {
      loadRoadmapContent();
    };
    
    window.addEventListener('localStorageChange', handleStorageChange);
    return () => window.removeEventListener('localStorageChange', handleStorageChange);
  }, []);

  const loadRoadmapContent = () => {
    try {
      const saved = localStorage.getItem('roadmapContent');
      if (saved) {
        const content = JSON.parse(saved);
        if (content.active) {
          setRoadmapContent(content);
        }
      }
    } catch (error) {
      console.error('Erro ao carregar conteúdo do Roadmap:', error);
    }
  };

  // Mapear fases do admin para o formato da home
  const getRoadmapPhases = () => {
    if (!roadmapContent?.phases) {
      // Fallback para dados padrão se não houver conteúdo do admin
      return [
        {
          phase: t('airdrop.phase1'),
          title: t('roadmap.phase1'),
          status: t('roadmap.completed'),
          date: t('roadmap.q1'),
          icon: Rocket,
          color: 'nutria-green',
          description: t('roadmap.phase1Desc'),
          achievements: [
            'Token NTR lançado na rede Polygon',
            'Coleção inicial de NFTs (10.500 unidades)',
            'Smart contracts auditados',
            'Listagem em DEXs principais'
          ]
        },
        {
          phase: t('airdrop.phase2'),
          title: t('roadmap.phase2'),
          status: t('roadmap.current'),
          date: t('roadmap.q2'),
          icon: Users,
          color: 'nutria-orange',
          description: t('roadmap.phase2Desc'),
          achievements: [
            'Airdrop fase 1 com 300M NTR distribuídos',
            'Campanhas ativas no Zealy e Galxe',
            'Comunidade de +50K membros',
            'Integração com exchanges CEX'
          ]
        },
        {
          phase: t('airdrop.phase3'),
          title: t('roadmap.phase3'),
          status: t('roadmap.upcoming'),
          date: t('roadmap.q3'),
          icon: Zap,
          color: 'nutria-purple',
          description: t('roadmap.phase3Desc'),
          achievements: [
            'Parcerias com 10+ projetos Web3',
            'Expansão para mercados internacionais',
            'Programa de embaixadores global',
            'Integração com wallets principais'
          ]
        },
        {
          phase: 'Fase 4',
          title: t('roadmap.phase4'),
          status: t('roadmap.planned'),
          date: t('roadmap.q4'),
          icon: Gamepad2,
          color: 'nutria-gold',
          description: t('roadmap.phase4Desc'),
          achievements: [
            'Nutria Tap - jogo oficial no Telegram',
            'Mini-app integrado com TON',
            'Sistema de rewards gamificado',
            'Marketplace de NFTs interno'
          ]
        },
        {
          phase: 'Fase 5',
          title: t('roadmap.phase5'),
          status: t('roadmap.future'),
          date: t('roadmap.year2025'),
          icon: Heart,
          color: 'nutria-platinum',
          description: t('roadmap.phase5Desc'),
          achievements: [
            'Programa de doações transparente',
            'Parcerias com ONGs globais',
            'Relatórios de impacto auditados',
            'Ecossistema autossustentável'
          ]
        },
      ];
    }

    // Mapear fases do admin para o formato da home
    const iconMap = [Rocket, Users, Zap, Gamepad2, Heart];
    const colorMap = ['nutria-green', 'nutria-orange', 'nutria-purple', 'nutria-gold', 'nutria-platinum'];
    
    return roadmapContent.phases
      .filter(phase => phase.active)
      .map((phase, index) => ({
        phase: `Fase ${index + 1}`,
        title: language === 'pt' ? phase.title : phase.title_en,
        status: phase.status === 'completed' ? 'completed' : 
                phase.status === 'in_progress' ? 'current' : 
                phase.status === 'upcoming' ? 'upcoming' : 'planned',
        date: `${phase.quarter} ${phase.year}`,
        icon: iconMap[index] || Rocket,
        color: colorMap[index] || 'nutria-green',
        description: language === 'pt' ? phase.description : phase.description_en,
        achievements: language === 'pt' ? phase.features : phase.features_en
      }));
  };

  const roadmapPhases = getRoadmapPhases();

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'completed':
        return <CheckCircle className="w-6 h-6 text-nutria-green" />;
      case 'current':
        return <Clock className="w-6 h-6 text-nutria-orange animate-pulse" />;
      default:
        return <Circle className="w-6 h-6 text-muted-foreground" />;
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'completed':
        return 'border-nutria-green bg-nutria-green/10';
      case 'current':
        return 'border-nutria-orange bg-nutria-orange/10 animate-pulse-glow';
      case 'upcoming':
        return 'border-nutria-purple bg-nutria-purple/10';
      case 'planned':
        return 'border-nutria-gold bg-nutria-gold/10';
      default:
        return 'border-border bg-muted/10';
    }
  };

  return (
    <section id="roadmap" className="py-20 bg-card/30 dark:bg-card/30 bg-gray-50/50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-6">
            <span className="bg-gradient-to-r from-nutria-green via-nutria-orange to-nutria-purple bg-clip-text text-transparent">
              {roadmapContent ? 
                (language === 'pt' ? roadmapContent.title : roadmapContent.title_en) :
                t('roadmap.title')
              }
            </span>
          </h2>
          <p className="text-lg text-gray-700 dark:text-muted-foreground max-w-3xl mx-auto">
            {roadmapContent ? 
              (language === 'pt' ? roadmapContent.description : roadmapContent.description_en) :
              t('roadmap.description')
            }
          </p>
        </div>

        {/* Desktop Timeline */}
        <div className="hidden lg:block relative">
          {/* Timeline Line */}
          <div className="absolute left-1/2 transform -translate-x-0.5 w-1 h-full bg-gradient-to-b from-nutria-green via-nutria-orange via-nutria-purple via-nutria-gold to-gray-300"></div>
          
          <div className="space-y-12">
            {roadmapPhases.map((phase, index) => (
              <div
                key={index}
                className={`relative flex items-center ${
                  index % 2 === 0 ? 'justify-start' : 'justify-end'
                } animate-slide-up`}
                style={{ animationDelay: `${index * 0.2}s` }}
              >
                {/* Timeline Node */}
                <div className="absolute left-1/2 transform -translate-x-1/2 z-10">
                  <div
                    className={`w-12 h-12 rounded-full border-4 ${getStatusColor(
                      phase.status
                    )} flex items-center justify-center cursor-pointer transition-all duration-300 hover:scale-110`}
                    onClick={() => setActivePhase(index)}
                  >
                    {getStatusIcon(phase.status)}
                  </div>
                </div>

                {/* Content Card */}
                <div
                  className={`w-5/12 ${
                    index % 2 === 0 ? 'mr-8 text-right' : 'ml-8 text-left'
                  }`}
                >
                  <div
                    className={`p-6 bg-background rounded-2xl border-2 ${
                      activePhase === index
                        ? `border-${phase.color} shadow-xl`
                        : 'border-border hover:border-nutria-green/30'
                    } transition-all duration-300 cursor-pointer`}
                    onClick={() => setActivePhase(index)}
                  >
                    <div className="flex items-center space-x-3 mb-4">
                      <div className={`w-10 h-10 bg-${phase.color}/20 rounded-xl flex items-center justify-center`}>
                        <phase.icon className={`w-5 h-5 text-${phase.color}`} />
                      </div>
                      <div>
                        <div className="text-sm font-bold text-nutria-green">{phase.phase}</div>
                        <div className="text-xs text-muted-foreground">{phase.date}</div>
                      </div>
                    </div>
                    
                    <h3 className="text-lg font-bold text-foreground mb-3">
                      {phase.title}
                    </h3>
                    
                    <p className="text-sm text-muted-foreground mb-4">
                      {phase.description}
                    </p>

                    {/* Achievements */}
                    {activePhase === index && (
                      <div className="space-y-2 animate-fade-in">
                        {phase.achievements.map((achievement, achievementIndex) => (
                          <div
                            key={achievementIndex}
                            className="flex items-center space-x-2 text-xs"
                          >
                            <CheckCircle className={`w-3 h-3 text-${phase.color} flex-shrink-0`} />
                            <span className="text-muted-foreground">{achievement}</span>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Mobile Timeline */}
        <div className="lg:hidden space-y-8">
          {roadmapPhases.map((phase, index) => (
            <div
              key={index}
              className="relative pl-12 animate-slide-up"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              {/* Timeline Line */}
              {index < roadmapPhases.length - 1 && (
                <div className="absolute left-6 top-12 w-0.5 h-16 bg-border"></div>
              )}
              
              {/* Timeline Node */}
              <div className="absolute left-0 top-0">
                <div
                  className={`w-12 h-12 rounded-full border-4 ${getStatusColor(
                    phase.status
                  )} flex items-center justify-center`}
                >
                  {getStatusIcon(phase.status)}
                </div>
              </div>

              {/* Content */}
              <div
                className={`p-6 bg-background rounded-2xl border-2 ${
                  activePhase === index
                    ? `border-${phase.color} shadow-xl`
                    : 'border-border'
                } transition-all duration-300 cursor-pointer`}
                onClick={() => setActivePhase(activePhase === index ? -1 : index)}
              >
                <div className="flex items-center space-x-3 mb-4">
                  <div className={`w-10 h-10 bg-${phase.color}/20 rounded-xl flex items-center justify-center`}>
                    <phase.icon className={`w-5 h-5 text-${phase.color}`} />
                  </div>
                  <div>
                    <div className="text-sm font-bold text-nutria-green">{phase.phase}</div>
                    <div className="text-xs text-muted-foreground">{phase.date}</div>
                  </div>
                </div>
                
                <h3 className="text-lg font-bold text-foreground mb-3">
                  {phase.title}
                </h3>
                
                <p className="text-sm text-muted-foreground mb-4">
                  {phase.description}
                </p>

                {/* Achievements */}
                {activePhase === index && (
                  <div className="space-y-2 animate-fade-in">
                    {phase.achievements.map((achievement, achievementIndex) => (
                      <div
                        key={achievementIndex}
                        className="flex items-center space-x-2 text-xs"
                      >
                        <CheckCircle className={`w-3 h-3 text-${phase.color} flex-shrink-0`} />
                        <span className="text-muted-foreground">{achievement}</span>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>

        {/* Progress Summary */}
        <div className="mt-16 grid md:grid-cols-4 gap-6 text-center">
          <div className="p-6 bg-nutria-green/10 rounded-2xl border border-nutria-green/20">
            <div className="text-2xl font-bold text-nutria-green mb-2">100%</div>
            <div className="text-sm text-muted-foreground">{t('roadmap.phase1Complete')}</div>
          </div>
          <div className="p-6 bg-nutria-orange/10 rounded-2xl border border-nutria-orange/20">
            <div className="text-2xl font-bold text-nutria-orange mb-2">75%</div>
            <div className="text-sm text-muted-foreground">{t('roadmap.phase2Current')}</div>
          </div>
          <div className="p-6 bg-nutria-purple/10 rounded-2xl border border-nutria-purple/20">
            <div className="text-2xl font-bold text-nutria-purple mb-2">2024</div>
            <div className="text-sm text-muted-foreground">{t('roadmap.roadmapActive')}</div>
          </div>
          <div className="p-6 bg-nutria-gold/10 rounded-2xl border border-nutria-gold/20">
            <div className="text-2xl font-bold text-nutria-gold mb-2">5</div>
            <div className="text-sm text-muted-foreground">{t('roadmap.phasesPlanned')}</div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default RoadmapSection;

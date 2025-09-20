
import React, { useState, useEffect } from 'react';
import { useLanguage } from '@/contexts/LanguageContext';
import { Button } from '@/components/ui/button';
import { Gift, Users, CheckCircle, Wallet, Twitter, UserPlus, ArrowRight } from 'lucide-react';

interface AirdropReward {
  id: string;
  name: string;
  name_en: string;
  value: string;
  color: string;
  active: boolean;
}

interface AirdropRewards {
  title: string;
  title_en: string;
  minNTR: string;
  maxNTR: string;
  minLabel: string;
  minLabel_en: string;
  maxLabel: string;
  maxLabel_en: string;
  rewards: AirdropReward[];
  active: boolean;
}

interface AirdropStats {
  id: string;
  value: string;
  label: string;
  label_en: string;
  active: boolean;
}

interface AirdropContent {
  title: string;
  title_en: string;
  subtitle: string;
  subtitle_en: string;
  description: string;
  description_en: string;
  rewards: AirdropRewards;
  stats: AirdropStats[];
  active: boolean;
}

const AirdropSection: React.FC = () => {
  const { t, language } = useLanguage();
  const [airdropContent, setAirdropContent] = useState<AirdropContent | null>(null);

  useEffect(() => {
    loadAirdropContent();
    
    // Listener para mudanças no localStorage
    const handleStorageChange = () => {
      loadAirdropContent();
    };
    
    window.addEventListener('localStorageChange', handleStorageChange);
    return () => window.removeEventListener('localStorageChange', handleStorageChange);
  }, []);

  const loadAirdropContent = () => {
    try {
      const saved = localStorage.getItem('airdropContent');
      if (saved) {
        const content = JSON.parse(saved);
        if (content.active) {
          setAirdropContent(content);
        }
      }
    } catch (error) {
      console.error('Erro ao carregar conteúdo do Airdrop:', error);
    }
  };

  const airdropSteps = [
    {
      icon: Wallet,
      title: t('airdrop.createWallet'),
      description: t('airdrop.createWalletDesc'),
      color: 'from-nutria-green to-emerald-500',
      bgColor: 'bg-nutria-green/10',
    },
    {
      icon: Twitter,
      title: t('airdrop.followSocial'),
      description: t('airdrop.followSocialDesc'),
      color: 'from-nutria-orange to-amber-500',
      bgColor: 'bg-nutria-orange/10',
    },
    {
      icon: CheckCircle,
      title: t('airdrop.completeQuests'),
      description: t('airdrop.completeQuestsDesc'),
      color: 'from-nutria-purple to-violet-500',
      bgColor: 'bg-nutria-purple/10',
    },
    {
      icon: UserPlus,
      title: t('airdrop.inviteFriends'),
      description: t('airdrop.inviteFriendsDesc'),
      color: 'from-nutria-gold to-yellow-500',
      bgColor: 'bg-nutria-gold/10',
    },
  ];

  const phases = [
    { phase: t('airdrop.phase1'), allocation: '30%', status: t('airdrop.active'), color: 'text-nutria-green' },
    { phase: t('airdrop.phase2'), allocation: '25%', status: t('airdrop.comingSoon'), color: 'text-nutria-orange' },
    { phase: t('airdrop.phase3'), allocation: '20%', status: t('airdrop.planned'), color: 'text-nutria-purple' },
    { phase: t('airdrop.bonus'), allocation: '25%', status: t('airdrop.special'), color: 'text-nutria-gold' },
  ];

  return (
    <section id="airdrop" className="py-20 bg-gradient-to-br from-nutria-green/5 via-background to-nutria-orange/5 dark:from-nutria-green/5 dark:via-background dark:to-nutria-orange/5 bg-gradient-to-br from-gray-50 via-white to-gray-50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16 animate-fade-in">
          <div className="inline-flex items-center space-x-2 px-4 py-2 bg-nutria-green/10 rounded-full border border-nutria-green/20 mb-6">
            <Gift className="w-5 h-5 text-nutria-green" />
            <span className="text-sm font-medium text-nutria-green">{t('airdrop.phase1Active')}</span>
          </div>
          
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-6">
            <span className="bg-gradient-to-r from-nutria-green to-nutria-orange bg-clip-text text-transparent">
              {airdropContent ? 
                (language === 'pt' ? airdropContent.title : airdropContent.title_en) :
                t('airdrop.title')
              }
            </span>
          </h2>
          
          <p className="text-lg text-gray-700 dark:text-muted-foreground max-w-3xl mx-auto mb-8">
            {airdropContent ? 
              (language === 'pt' ? airdropContent.description : airdropContent.description_en) :
              t('airdrop.description')
            }
          </p>

          <Button
            size="lg"
            className="bg-gradient-to-r from-nutria-green to-nutria-orange hover:from-nutria-green/90 hover:to-nutria-orange/90 text-white font-semibold px-8 py-3 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 animate-pulse-glow"
          >
            <Gift className="w-5 h-5 mr-2" />
            {t('airdrop.participate')}
            <ArrowRight className="w-5 h-5 ml-2" />
          </Button>
        </div>

        <div className="grid lg:grid-cols-2 gap-16">
          {/* Steps */}
          <div className="animate-slide-up">
            <h3 className="text-2xl font-bold text-gray-900 dark:text-foreground mb-8">
              {t('airdrop.howToParticipate')}
            </h3>
            
            <div className="space-y-6">
              {airdropSteps.map((step, index) => (
                <div
                  key={index}
                  className="flex items-start space-x-4 p-6 bg-card rounded-2xl border border-border hover:border-nutria-green/30 transition-all duration-300 hover:shadow-lg group"
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  <div className={`w-12 h-12 ${step.bgColor} rounded-xl flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform duration-300`}>
                    <div className={`w-8 h-8 bg-gradient-to-r ${step.color} rounded-lg flex items-center justify-center`}>
                      <step.icon className="w-4 h-4 text-white" />
                    </div>
                  </div>
                  
                  <div className="flex-1">
                    <div className="flex items-center space-x-3 mb-2">
                      <span className="text-sm font-bold text-nutria-green">
                        {t('airdrop.step')} {index + 1}
                      </span>
                      <div className="h-px bg-border flex-1"></div>
                    </div>
                    <h4 className="font-semibold text-gray-900 dark:text-foreground mb-1">{step.title}</h4>
                    <p className="text-sm text-gray-600 dark:text-muted-foreground">{step.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Phases & Rewards */}
          <div className="animate-fade-in">
            <h3 className="text-2xl font-bold text-gray-900 dark:text-foreground mb-8">
              {t('airdrop.phases')}
            </h3>

            {/* Phase Distribution */}
            <div className="space-y-4 mb-8">
              {phases.map((phase, index) => (
                <div
                  key={index}
                  className="flex items-center justify-between p-4 bg-card rounded-xl border border-border"
                >
                  <div className="flex items-center space-x-3">
                    <div className="w-3 h-3 rounded-full bg-gradient-to-r from-nutria-green to-nutria-orange"></div>
                    <span className="font-medium text-gray-900 dark:text-foreground">{phase.phase}</span>
                  </div>
                  <div className="flex items-center space-x-4">
                    <span className="font-bold text-gray-900 dark:text-foreground">{phase.allocation}</span>
                    <span className={`text-sm px-2 py-1 rounded-full bg-gray-100 dark:bg-gray-800 ${phase.color}`}>
                      {phase.status}
                    </span>
                  </div>
                </div>
              ))}
            </div>

            {/* Reward Calculator */}
            {airdropContent?.rewards?.active && (
              <div className="p-6 bg-gradient-to-br from-nutria-green/10 via-nutria-orange/10 to-nutria-purple/10 rounded-3xl border border-nutria-green/20 backdrop-blur-sm">
                <h4 className="text-lg font-bold text-foreground mb-4 text-center">
                  {airdropContent.rewards ? 
                    (language === 'pt' ? airdropContent.rewards.title : airdropContent.rewards.title_en) :
                    t('airdrop.rewardsEstimate')
                  }
                </h4>
                
                <div className="grid grid-cols-2 gap-4 mb-6">
                  <div className="text-center p-4 bg-background/50 rounded-xl">
                    <div className="text-2xl font-bold text-nutria-green">
                      {airdropContent.rewards?.minNTR || '1,000'}
                    </div>
                    <div className="text-sm text-muted-foreground">
                      {airdropContent.rewards ? 
                        (language === 'pt' ? airdropContent.rewards.minLabel : airdropContent.rewards.minLabel_en) :
                        t('airdrop.minNTR')
                      }
                    </div>
                  </div>
                  <div className="text-center p-4 bg-background/50 rounded-xl">
                    <div className="text-2xl font-bold text-nutria-orange">
                      {airdropContent.rewards?.maxNTR || '10,000'}
                    </div>
                    <div className="text-sm text-muted-foreground">
                      {airdropContent.rewards ? 
                        (language === 'pt' ? airdropContent.rewards.maxLabel : airdropContent.rewards.maxLabel_en) :
                        t('airdrop.maxNTR')
                      }
                    </div>
                  </div>
                </div>

                <div className="space-y-3 text-sm">
                  {airdropContent.rewards?.rewards ? (
                    airdropContent.rewards.rewards
                      .filter(reward => reward.active)
                      .map((reward) => (
                        <div key={reward.id} className="flex justify-between">
                          <span className="text-muted-foreground">
                            {language === 'pt' ? reward.name : reward.name_en}
                          </span>
                          <span className={`font-medium ${reward.color}`}>
                            {reward.value}
                          </span>
                        </div>
                      ))
                  ) : (
                    <>
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">{t('airdrop.basicParticipation')}</span>
                        <span className="font-medium text-foreground">1,000 NTR</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">{t('airdrop.referralBonus')}</span>
                        <span className="font-medium text-nutria-green">+200 NTR cada</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">{t('airdrop.questsBonus')}</span>
                        <span className="font-medium text-nutria-orange">+500-2,000 NTR</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">{t('airdrop.earlyAdopterBonus')}</span>
                        <span className="font-medium text-nutria-purple">+1,000 NTR</span>
                      </div>
                    </>
                  )}
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Community Stats */}
        <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          {airdropContent?.stats ? (
            airdropContent.stats
              .filter(stat => stat.active)
              .map((stat, index) => {
                const colors = ['text-nutria-green', 'text-nutria-orange', 'text-nutria-purple', 'text-nutria-gold'];
                const color = colors[index] || 'text-nutria-green';
                
                return (
                  <div key={stat.id} className="animate-slide-up" style={{ animationDelay: `${(index + 1) * 0.1}s` }}>
                    <div className={`text-3xl font-bold ${color} mb-2`}>
                      {stat.value}
                    </div>
                    <div className="text-sm text-muted-foreground">
                      {language === 'pt' ? stat.label : stat.label_en}
                    </div>
                  </div>
                );
              })
          ) : (
            <>
              <div className="animate-slide-up" style={{ animationDelay: '0.1s' }}>
                <div className="text-3xl font-bold text-nutria-green mb-2">50K+</div>
                <div className="text-sm text-muted-foreground">{t('airdrop.participants')}</div>
              </div>
              <div className="animate-slide-up" style={{ animationDelay: '0.2s' }}>
                <div className="text-3xl font-bold text-nutria-orange mb-2">300M</div>
                <div className="text-sm text-muted-foreground">{t('airdrop.distributed')}</div>
              </div>
              <div className="animate-slide-up" style={{ animationDelay: '0.3s' }}>
                <div className="text-3xl font-bold text-nutria-purple mb-2">15+</div>
                <div className="text-sm text-muted-foreground">{t('airdrop.countries')}</div>
              </div>
              <div className="animate-slide-up" style={{ animationDelay: '0.4s' }}>
                <div className="text-3xl font-bold text-nutria-gold mb-2">$50K</div>
                <div className="text-sm text-muted-foreground">{t('airdrop.valueDistributed')}</div>
              </div>
            </>
          )}
        </div>
      </div>
    </section>
  );
};

export default AirdropSection;

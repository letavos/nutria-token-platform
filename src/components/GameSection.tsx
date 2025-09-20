
import React, { useState, useEffect } from 'react';
import { useLanguage } from '@/contexts/LanguageContext';
import { Button } from '@/components/ui/button';
import { 
  Gamepad2, 
  Zap, 
  Star, 
  Trophy, 
  Coins, 
  Users, 
  Play, 
  ArrowRight,
  Smartphone,
  Gift,
  TrendingUp,
  Medal,
  Clock
} from 'lucide-react';

interface GameFeature {
  id: string;
  title: string;
  title_en: string;
  description: string;
  description_en: string;
  icon: string;
  active: boolean;
}

interface GameStat {
  id: string;
  label: string;
  label_en: string;
  value: string;
  icon: string;
  active: boolean;
}

interface GameUpgrade {
  id: string;
  name: string;
  name_en: string;
  level: number;
  multiplier: string;
  price: string;
  price_en: string;
  active: boolean;
}

interface GameContent {
  title: string;
  title_en: string;
  subtitle: string;
  subtitle_en: string;
  description: string;
  description_en: string;
  features: GameFeature[];
  stats: GameStat[];
  upgrades: GameUpgrade[];
  active: boolean;
}

const GameSection: React.FC = () => {
  const { t, language } = useLanguage();
  const [activeFeature, setActiveFeature] = useState(0);
  const [gameContent, setGameContent] = useState<GameContent | null>(null);

  useEffect(() => {
    loadGameContent();
    
    // Listener para mudanças no localStorage
    const handleStorageChange = () => {
      loadGameContent();
    };
    
    window.addEventListener('localStorageChange', handleStorageChange);
    return () => window.removeEventListener('localStorageChange', handleStorageChange);
  }, []);

  const loadGameContent = () => {
    try {
      const saved = localStorage.getItem('gameContent');
      if (saved) {
        const content = JSON.parse(saved);
        if (content.active) {
          setGameContent(content);
        }
      }
    } catch (error) {
      console.error('Erro ao carregar conteúdo do Game:', error);
    }
  };

  // Mapear features do admin para o formato da home
  const getGameFeatures = () => {
    if (!gameContent?.features) {
      // Fallback para dados padrão
      return [
        {
          icon: Gamepad2,
          title: t('game.freeGame'),
          description: t('game.freeGameDesc'),
          color: 'from-nutria-green to-emerald-500',
          bgColor: 'bg-nutria-green/10',
        },
        {
          icon: Coins,
          title: t('game.earnTokens'),
          description: t('game.earnTokensDesc'),
          color: 'from-nutria-orange to-amber-500',
          bgColor: 'bg-nutria-orange/10',
        },
        {
          icon: Star,
          title: t('game.upgradesSkins'),
          description: t('game.upgradesSkinsDesc'),
          color: 'from-nutria-purple to-violet-500',
          bgColor: 'bg-nutria-purple/10',
        },
        {
          icon: Trophy,
          title: t('game.dailyChallenges'),
          description: t('game.dailyChallengesDesc'),
          color: 'from-nutria-gold to-yellow-500',
          bgColor: 'bg-nutria-gold/10',
        },
      ];
    }

    const iconMap: { [key: string]: any } = {
      'gamepad2': Gamepad2,
      'coins': Coins,
      'star': Star,
      'trophy': Trophy,
    };

    const colorMap = [
      'from-nutria-green to-emerald-500',
      'from-nutria-orange to-amber-500',
      'from-nutria-purple to-violet-500',
      'from-nutria-gold to-yellow-500',
    ];

    const bgColorMap = [
      'bg-nutria-green/10',
      'bg-nutria-orange/10',
      'bg-nutria-purple/10',
      'bg-nutria-gold/10',
    ];

    return gameContent.features
      .filter(feature => feature.active)
      .map((feature, index) => ({
        icon: iconMap[feature.icon] || Gamepad2,
        title: language === 'pt' ? feature.title : feature.title_en,
        description: language === 'pt' ? feature.description : feature.description_en,
        color: colorMap[index] || 'from-nutria-green to-emerald-500',
        bgColor: bgColorMap[index] || 'bg-nutria-green/10',
      }));
  };

  // Mapear stats do admin para o formato da home
  const getGameStats = () => {
    if (!gameContent?.stats) {
      // Fallback para dados padrão
      return [
        { label: t('game.activePlayers'), value: '25K+', icon: Users },
        { label: t('game.tokensDistributed'), value: '50M NTR', icon: Coins },
        { label: t('game.globalRanking'), value: 'Top 100', icon: Trophy },
        { label: t('game.monthlyGrowth'), value: '+200%', icon: TrendingUp },
      ];
    }

    const iconMap: { [key: string]: any } = {
      'users': Users,
      'coins': Coins,
      'trophy': Trophy,
      'trending-up': TrendingUp,
    };

    return gameContent.stats
      .filter(stat => stat.active)
      .map(stat => ({
        label: language === 'pt' ? stat.label : stat.label_en,
        value: stat.value,
        icon: iconMap[stat.icon] || Users,
      }));
  };

  // Mapear upgrades do admin para o formato da home
  const getUpgrades = () => {
    if (!gameContent?.upgrades) {
      // Fallback para dados padrão
      return [
        { name: t('game.basicNutria'), level: 1, multiplier: '1x', price: t('game.free') },
        { name: t('game.goldenNutria'), level: 10, multiplier: '2x', price: '1,000 NTR' },
        { name: t('game.diamondNutria'), level: 25, multiplier: '5x', price: '10,000 NTR' },
        { name: t('game.legendaryNutria'), level: 50, multiplier: '10x', price: '100,000 NTR' },
      ];
    }

    return gameContent.upgrades
      .filter(upgrade => upgrade.active)
      .map(upgrade => ({
        name: language === 'pt' ? upgrade.name : upgrade.name_en,
        level: upgrade.level,
        multiplier: upgrade.multiplier,
        price: language === 'pt' ? upgrade.price : upgrade.price_en,
      }));
  };

  const gameFeatures = getGameFeatures();
  const gameStats = getGameStats();
  const upgrades = getUpgrades();

  return (
    <section id="game" className="py-20 bg-gradient-to-br from-nutria-purple/5 via-background to-nutria-gold/5 dark:from-nutria-purple/5 dark:via-background dark:to-nutria-gold/5 bg-gradient-to-br from-gray-50 via-white to-gray-50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Airdrop Message */}
        <div className="text-center mb-12 animate-fade-in">
          <div className="inline-flex items-center space-x-3 px-6 py-4 bg-gradient-to-r from-nutria-green/10 to-nutria-orange/10 rounded-2xl border border-nutria-green/20 mb-6">
            <Gift className="w-6 h-6 text-nutria-green" />
            <span className="text-lg font-semibold text-gray-800 dark:text-foreground">
              {t('game.airdropMessage')}
            </span>
            <Gift className="w-6 h-6 text-nutria-orange" />
          </div>
        </div>

        {/* Header */}
        <div className="text-center mb-16 animate-fade-in">
          {/* Coming Soon Badge */}
          <div className="inline-flex items-center space-x-2 px-4 py-2 bg-nutria-purple/10 rounded-full border border-nutria-purple/20 mb-6">
            <Clock className="w-5 h-5 text-nutria-purple" />
            <span className="text-sm font-medium text-nutria-purple">{t('game.comingSoon')}</span>
          </div>
          
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-6">
            <span className="bg-gradient-to-r from-nutria-purple to-nutria-gold bg-clip-text text-transparent">
              {gameContent ? 
                (language === 'pt' ? gameContent.title : gameContent.title_en) :
                t('game.title')
              }
            </span>
          </h2>
          
          <p className="text-lg text-gray-700 dark:text-muted-foreground max-w-3xl mx-auto mb-8">
            {gameContent ? 
              (language === 'pt' ? gameContent.description : gameContent.description_en) :
              t('game.description')
            }
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button
              size="lg"
              className="bg-gradient-to-r from-nutria-purple to-nutria-gold hover:from-nutria-purple/90 hover:to-nutria-gold/90 text-white font-semibold px-8 py-3 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 animate-pulse-glow"
            >
              <Play className="w-5 h-5 mr-2" />
              {t('game.playNow')}
              <ArrowRight className="w-5 h-5 ml-2" />
            </Button>
            
            <Button
              variant="outline"
              size="lg"
              className="border-2 border-nutria-purple text-nutria-purple hover:bg-nutria-purple hover:text-white font-semibold px-8 py-3 rounded-xl transition-all duration-300"
            >
              <Smartphone className="w-5 h-5 mr-2" />
              {t('game.openTelegram')}
            </Button>
          </div>
        </div>

        <div className="grid lg:grid-cols-2 gap-16">
          {/* Game Preview & Features */}
          <div className="animate-slide-up">
            {/* Game Mockup */}
            <div className="relative p-8 bg-gradient-to-br from-nutria-purple/10 via-nutria-gold/10 to-nutria-orange/10 rounded-3xl border border-nutria-purple/20 backdrop-blur-sm mb-8">
              <div className="text-center">
                <div className="relative mx-auto w-64 h-64 mb-6">
                  {/* Game Screen Mockup */}
                  <div className="w-full h-full bg-gradient-to-br from-gray-800 to-gray-900 rounded-3xl border-4 border-gray-700 flex flex-col relative overflow-hidden">
                    {/* Screen Header */}
                    <div className="p-4 bg-gradient-to-r from-nutria-purple to-nutria-gold text-white text-center">
                      <div className="text-sm font-bold">Nutria Tap</div>
                      <div className="text-xs">Level 12 • 2,450 NTR</div>
                    </div>
                    
                    {/* Game Content */}
                    <div className="flex-1 flex items-center justify-center relative">
                      <div className="w-24 h-24 bg-gradient-to-br from-nutria-orange to-nutria-gold rounded-full flex items-center justify-center animate-bounce">
                        <span className="text-white font-bold text-2xl">N</span>
                      </div>
                      
                      {/* Floating +Points */}
                      <div className="absolute top-4 right-4 text-nutria-gold text-sm font-bold animate-fade-in">+25</div>
                      <div className="absolute bottom-4 left-4 text-nutria-green text-sm font-bold animate-fade-in" style={{ animationDelay: '0.5s' }}>+50</div>
                    </div>
                    
                    {/* Bottom UI */}
                    <div className="p-3 bg-gray-800 border-t border-gray-700">
                      <div className="flex justify-between text-xs text-gray-300">
                        <span>Energia: 85%</span>
                        <span>Próximo: 15 taps</span>
                      </div>
                    </div>
                  </div>
                </div>
                
                <h3 className="text-xl font-bold text-foreground mb-4">
                  {t('game.gameplayStyle')}
                </h3>
                <p className="text-muted-foreground">
                  {t('game.gameplayDesc')}
                </p>
              </div>
            </div>

            {/* Features */}
            <div className="grid grid-cols-2 gap-4">
              {gameFeatures.map((feature, index) => (
                <div
                  key={index}
                  className={`p-6 bg-card rounded-2xl border border-border hover:border-nutria-purple/30 transition-all duration-300 hover:shadow-lg cursor-pointer ${
                    activeFeature === index ? 'border-nutria-purple/50 shadow-lg' : ''
                  }`}
                  onMouseEnter={() => setActiveFeature(index)}
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  <div className={`w-12 h-12 ${feature.bgColor} rounded-xl flex items-center justify-center mb-4`}>
                    <div className={`w-8 h-8 bg-gradient-to-r ${feature.color} rounded-lg flex items-center justify-center`}>
                      <feature.icon className="w-4 h-4 text-white" />
                    </div>
                  </div>
                  <h4 className="font-semibold text-foreground mb-2">{feature.title}</h4>
                  <p className="text-sm text-muted-foreground">{feature.description}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Game Stats & Upgrades */}
          <div className="animate-fade-in">
            {/* Game Stats */}
            <div className="p-6 bg-card rounded-3xl border border-border mb-8">
              <h3 className="text-xl font-bold text-foreground mb-6 text-center">
                {t('game.gameStats')}
              </h3>
              <div className="grid grid-cols-2 gap-4">
                {gameStats.map((stat, index) => (
                  <div key={index} className="text-center p-4 bg-background rounded-xl border border-border">
                    <div className="w-8 h-8 mx-auto mb-2 text-nutria-purple">
                      <stat.icon className="w-full h-full" />
                    </div>
                    <div className="text-lg font-bold text-foreground">{stat.value}</div>
                    <div className="text-xs text-muted-foreground">{stat.label}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* Upgrades System */}
            <div className="p-6 bg-card rounded-3xl border border-border">
              <h3 className="text-xl font-bold text-foreground mb-6 flex items-center">
                <Medal className="w-5 h-5 mr-2 text-nutria-gold" />
                {t('game.upgradeSystem')}
              </h3>
              
              <div className="space-y-4">
                {upgrades.map((upgrade, index) => (
                  <div
                    key={index}
                    className="flex items-center justify-between p-4 bg-background rounded-xl border border-border hover:border-nutria-gold/30 transition-colors duration-300"
                  >
                    <div className="flex items-center space-x-3">
                      <div className="w-10 h-10 bg-gradient-to-r from-nutria-gold to-nutria-orange rounded-full flex items-center justify-center">
                        <span className="text-white font-bold text-sm">{upgrade.level}</span>
                      </div>
                      <div>
                        <div className="font-medium text-foreground">{upgrade.name}</div>
                        <div className="text-sm text-muted-foreground">{t('game.multiplier')} {upgrade.multiplier}</div>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="font-bold text-nutria-gold">{upgrade.price}</div>
                      <div className="text-xs text-muted-foreground">{t('game.level')} {upgrade.level}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Daily Challenges */}
            <div className="mt-6 p-4 bg-gradient-to-r from-nutria-green/10 to-nutria-orange/10 rounded-xl border border-nutria-green/20">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <Gift className="w-6 h-6 text-nutria-green" />
                  <div>
                    <div className="font-medium text-foreground">{t('game.dailyChallenge')}</div>
                    <div className="text-sm text-muted-foreground">{t('game.earn1000taps')}</div>
                  </div>
                </div>
                <div className="text-nutria-green font-bold">+500 NTR</div>
              </div>
              <div className="mt-3 w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                <div className="bg-gradient-to-r from-nutria-green to-nutria-orange h-2 rounded-full" style={{ width: '75%' }}></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default GameSection;


import React, { useState, useEffect } from 'react';
import { useLanguage } from '@/contexts/LanguageContext';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Twitter, MessageCircle, Users, FileText, ExternalLink, Mail, CheckCircle, Globe } from 'lucide-react';
import { toast } from 'sonner';

interface NewsletterContent {
  title: string;
  title_en: string;
  description: string;
  description_en: string;
  placeholder: string;
  placeholder_en: string;
  buttonText: string;
  buttonText_en: string;
  successTitle: string;
  successTitle_en: string;
  successMessage: string;
  successMessage_en: string;
  benefits: Array<{
    id: string;
    text: string;
    text_en: string;
    active: boolean;
  }>;
  active: boolean;
}

interface SocialLink {
  id: string;
  name: string;
  name_en: string;
  href: string;
  followers: string;
  description: string;
  description_en: string;
  active: boolean;
}

interface CommunityFeature {
  id: string;
  title: string;
  title_en: string;
  stat: string;
  description: string;
  description_en: string;
  active: boolean;
}

interface CommunityContent {
  title: string;
  title_en: string;
  description: string;
  description_en: string;
  socialLinks: SocialLink[];
  features: CommunityFeature[];
  newsletter: NewsletterContent;
  active: boolean;
}

const CommunitySection: React.FC = () => {
  const { t, language } = useLanguage();
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);
  const [communityContent, setCommunityContent] = useState<CommunityContent | null>(null);

  useEffect(() => {
    loadCommunityContent();
    
    // Listener para mudanças no localStorage
    const handleStorageChange = () => {
      loadCommunityContent();
    };
    
    window.addEventListener('localStorageChange', handleStorageChange);
    return () => window.removeEventListener('localStorageChange', handleStorageChange);
  }, []);

  const loadCommunityContent = () => {
    try {
      const saved = localStorage.getItem('communityContent');
      if (saved) {
        const content = JSON.parse(saved);
        if (content.active) {
          setCommunityContent(content);
        }
      }
    } catch (error) {
      console.error('Erro ao carregar conteúdo da Community:', error);
    }
  };

  // Mapear social links do admin para o formato da home
  const getSocialLinks = () => {
    if (!communityContent?.socialLinks) {
      // Fallback para dados padrão
      return [
        {
          name: 'Twitter',
          icon: Twitter,
          href: 'https://twitter.com/nutriatoken',
          followers: '15K+',
          color: 'hover:text-blue-400',
          bgColor: 'bg-blue-500/10',
          description: t('community.dailyUpdates')
        },
        {
          name: 'Telegram',
          icon: MessageCircle,
          href: 'https://t.me/nutriatoken',
          followers: '25K+',
          color: 'hover:text-blue-500',
          bgColor: 'bg-blue-600/10',
          description: t('community.communityChat')
        },
        {
          name: 'Discord',
          icon: Users,
          href: 'https://discord.gg/nutriatoken',
          followers: '12K+',
          color: 'hover:text-indigo-500',
          bgColor: 'bg-indigo-500/10',
          description: t('community.gamerCommunity')
        },
        {
          name: 'Linktree',
          icon: Globe,
          href: 'https://linktr.ee/nutriatoken',
          followers: 'Todos',
          color: 'hover:text-nutria-green',
          bgColor: 'bg-nutria-green/10',
          description: t('community.allImportantLinks')
        },
      ];
    }

    const iconMap: { [key: string]: any } = {
      'twitter': Twitter,
      'telegram': MessageCircle,
      'discord': Users,
      'linktree': Globe,
    };

    const colorMap = [
      'hover:text-blue-400',
      'hover:text-blue-500',
      'hover:text-indigo-500',
      'hover:text-nutria-green',
    ];

    const bgColorMap = [
      'bg-blue-500/10',
      'bg-blue-600/10',
      'bg-indigo-500/10',
      'bg-nutria-green/10',
    ];

    return communityContent.socialLinks
      .filter(link => link.active)
      .map((link, index) => ({
        name: language === 'pt' ? link.name : link.name_en,
        icon: iconMap[link.id] || Twitter,
        href: link.href,
        followers: link.followers,
        color: colorMap[index] || 'hover:text-blue-400',
        bgColor: bgColorMap[index] || 'bg-blue-500/10',
        description: language === 'pt' ? link.description : link.description_en,
      }));
  };

  // Mapear features da comunidade do admin para o formato da home
  const getCommunityFeatures = () => {
    if (!communityContent?.features) {
      // Fallback para dados padrão
      return [
        {
          icon: Users,
          title: t('community.globalCommunity'),
          stat: '50K+',
          description: t('community.activeMembers')
        },
        {
          icon: MessageCircle,
          title: t('community.support24'),
          stat: '99%',
          description: t('community.satisfactionRate')
        },
        {
          icon: FileText,
          title: t('community.exclusiveContent'),
          stat: '3x/semana',
          description: t('community.updatesAnalysis')
        },
      ];
    }

    const iconMap: { [key: string]: any } = {
      'global': Users,
      'support': MessageCircle,
      'content': FileText,
    };

    return communityContent.features
      .filter(feature => feature.active)
      .map(feature => ({
        icon: iconMap[feature.id] || Users,
        title: language === 'pt' ? feature.title : feature.title_en,
        stat: feature.stat,
        description: language === 'pt' ? feature.description : feature.description_en,
      }));
  };

  const socialLinks = getSocialLinks();
  const communityFeatures = getCommunityFeatures();

  const handleSubscribe = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;

    try {
      // Salvar email no localStorage (simulação de funcionalidade)
      const existingSubscriptions = JSON.parse(localStorage.getItem('newsletterSubscriptions') || '[]');
      
      // Verificar se o email já existe
      const emailExists = existingSubscriptions.some((sub: any) => sub.email === email);
      
      if (!emailExists) {
        const newSubscription = {
          email: email,
          subscribed_at: new Date().toISOString(),
          active: true
        };
        
        existingSubscriptions.push(newSubscription);
        localStorage.setItem('newsletterSubscriptions', JSON.stringify(existingSubscriptions));
      }

      setSubscribed(true);
      setEmail('');
      
      toast.success(
        language === 'pt' 
          ? 'Inscrição na newsletter realizada com sucesso!' 
          : 'Newsletter subscription successful!'
      );
    } catch (error) {
      console.error('Erro ao inscrever na newsletter:', error);
      toast.error(
        language === 'pt' 
          ? 'Erro ao inscrever na newsletter. Tente novamente.' 
          : 'Error subscribing to newsletter. Please try again.'
      );
    }
  };

  return (
    <section id="community" className="py-20 bg-card/30 dark:bg-card/30 bg-gray-50/50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-6">
            <span className="bg-gradient-to-r from-nutria-green to-nutria-orange bg-clip-text text-transparent">
              {communityContent ? 
                (language === 'pt' ? communityContent.title : communityContent.title_en) :
                t('community.title')
              }
            </span>
          </h2>
          <p className="text-lg text-gray-700 dark:text-muted-foreground max-w-3xl mx-auto">
            {communityContent ? 
              (language === 'pt' ? communityContent.description : communityContent.description_en) :
              t('community.joinVibrant')
            }
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-16">
          {/* Social Links */}
          <div className="animate-slide-up">
            <h3 className="text-2xl font-bold text-gray-900 dark:text-foreground mb-8">
              {t('community.socialNetworks')}
            </h3>
            
            <div className="grid gap-6">
              {socialLinks.map((social, index) => (
                <a
                  key={index}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group p-6 bg-background rounded-2xl border border-border hover:border-nutria-green/30 transition-all duration-300 hover:shadow-lg"
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  <div className="flex items-center space-x-4">
                    <div className={`w-12 h-12 ${social.bgColor} rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300`}>
                      <social.icon className={`w-6 h-6 text-muted-foreground ${social.color} transition-colors duration-300`} />
                    </div>
                    
                    <div className="flex-1">
                      <div className="flex items-center justify-between mb-1">
                        <h4 className="font-semibold text-gray-900 dark:text-foreground group-hover:text-nutria-green transition-colors duration-300">
                          {social.name}
                        </h4>
                        <div className="flex items-center space-x-2">
                          <span className="text-sm font-medium text-nutria-green">
                            {social.followers}
                          </span>
                          <ExternalLink className="w-4 h-4 text-muted-foreground group-hover:text-nutria-green transition-colors duration-300" />
                        </div>
                      </div>
                      <p className="text-sm text-gray-600 dark:text-muted-foreground">
                        {social.description}
                      </p>
                    </div>
                  </div>
                </a>
              ))}
            </div>

            {/* Community Stats */}
            <div className="mt-8 grid grid-cols-3 gap-4">
              {communityFeatures.map((feature, index) => (
                <div
                  key={index}
                  className="text-center p-4 bg-background rounded-xl border border-border"
                >
                  <feature.icon className="w-6 h-6 text-nutria-green mx-auto mb-2" />
                  <div className="text-lg font-bold text-foreground">{feature.stat}</div>
                  <div className="text-xs text-muted-foreground">{feature.title}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Newsletter */}
          <div className="animate-fade-in">
            <div className="p-8 bg-gradient-to-br from-nutria-green/10 via-nutria-orange/10 to-nutria-purple/10 rounded-3xl border border-nutria-green/20 backdrop-blur-sm">
              <div className="text-center mb-6">
                <div className="w-16 h-16 bg-gradient-to-br from-nutria-green to-nutria-orange rounded-full flex items-center justify-center mx-auto mb-4 animate-pulse-glow">
                  <Mail className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-2xl font-bold text-foreground mb-2">
                  {communityContent?.newsletter ? 
                    (language === 'pt' ? communityContent.newsletter.title : communityContent.newsletter.title_en) :
                    t('community.newsletter')
                  }
                </h3>
                <p className="text-muted-foreground">
                  {communityContent?.newsletter ? 
                    (language === 'pt' ? communityContent.newsletter.description : communityContent.newsletter.description_en) :
                    t('community.receiveBestUpdates')
                  }
                </p>
              </div>

              {!subscribed ? (
                <form onSubmit={handleSubscribe} className="space-y-4">
                  <div>
                    <Input
                      type="email"
                      placeholder={communityContent?.newsletter ? 
                        (language === 'pt' ? communityContent.newsletter.placeholder : communityContent.newsletter.placeholder_en) :
                        t('community.yourBestEmail')
                      }
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="w-full px-4 py-3 rounded-xl border-border focus:border-nutria-green focus:ring-nutria-green"
                      required
                    />
                  </div>
                  
                  <Button
                    type="submit"
                    size="lg"
                    className="w-full bg-gradient-to-r from-nutria-green to-nutria-orange hover:from-nutria-green/90 hover:to-nutria-orange/90 text-white font-semibold py-3 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300"
                  >
                    <Mail className="w-5 h-5 mr-2" />
                    {communityContent?.newsletter ? 
                      (language === 'pt' ? communityContent.newsletter.buttonText : communityContent.newsletter.buttonText_en) :
                      t('community.subscribe')
                    }
                  </Button>
                </form>
              ) : (
                <div className="text-center py-8">
                  <CheckCircle className="w-16 h-16 text-nutria-green mx-auto mb-4" />
                  <h4 className="text-lg font-bold text-foreground mb-2">
                    {communityContent?.newsletter ? 
                      (language === 'pt' ? communityContent.newsletter.successTitle : communityContent.newsletter.successTitle_en) :
                      t('community.subscriptionConfirmed')
                    }
                  </h4>
                  <p className="text-muted-foreground">
                    {communityContent?.newsletter ? 
                      (language === 'pt' ? communityContent.newsletter.successMessage : communityContent.newsletter.successMessage_en) :
                      t('community.thankYouJoining')
                    }
                  </p>
                </div>
              )}

              {/* Newsletter Benefits */}
              <div className="mt-6 space-y-3">
                {communityContent?.newsletter?.benefits ? (
                  communityContent.newsletter.benefits
                    .filter(benefit => benefit.active)
                    .map((benefit) => (
                      <div key={benefit.id} className="flex items-center space-x-3 text-sm">
                        <CheckCircle className="w-4 h-4 text-nutria-green flex-shrink-0" />
                        <span className="text-muted-foreground">
                          {language === 'pt' ? benefit.text : benefit.text_en}
                        </span>
                      </div>
                    ))
                ) : (
                  <>
                    <div className="flex items-center space-x-3 text-sm">
                      <CheckCircle className="w-4 h-4 text-nutria-green flex-shrink-0" />
                      <span className="text-muted-foreground">{t('community.weeklyUpdates')}</span>
                    </div>
                    <div className="flex items-center space-x-3 text-sm">
                      <CheckCircle className="w-4 h-4 text-nutria-green flex-shrink-0" />
                      <span className="text-muted-foreground">{t('community.earlyAccess')}</span>
                    </div>
                    <div className="flex items-center space-x-3 text-sm">
                      <CheckCircle className="w-4 h-4 text-nutria-green flex-shrink-0" />
                      <span className="text-muted-foreground">{t('community.exclusiveAirdrops')}</span>
                    </div>
                    <div className="flex items-center space-x-3 text-sm">
                      <CheckCircle className="w-4 h-4 text-nutria-green flex-shrink-0" />
                      <span className="text-muted-foreground">{t('community.marketAnalysis')}</span>
                    </div>
                  </>
                )}
              </div>
            </div>

            {/* Additional Info */}
            <div className="mt-6 p-4 bg-background rounded-xl border border-border">
              <div className="flex items-center space-x-3">
                <FileText className="w-5 h-5 text-nutria-purple" />
                <div>
                  <h4 className="font-medium text-foreground">{t('community.officialWhitepaper')}</h4>
                  <p className="text-sm text-muted-foreground">{t('community.readTechnicalDocs')}</p>
                </div>
                <Button variant="ghost" size="sm" className="ml-auto">
                  <ExternalLink className="w-4 h-4" />
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CommunitySection;

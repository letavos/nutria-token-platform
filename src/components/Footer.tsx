
import React, { useState, useEffect } from 'react';
import { useLanguage } from '@/contexts/LanguageContext';
import { Button } from '@/components/ui/button';
import { useTheme } from '@/contexts/ThemeContext';
import { Moon, Sun, Globe, Twitter, MessageCircle, ExternalLink, Github, Linkedin, Instagram, Youtube } from 'lucide-react';

interface FooterLink {
  id: string;
  title: string;
  title_en: string;
  url: string;
  active: boolean;
}

interface FooterSection {
  id: string;
  title: string;
  title_en: string;
  links: FooterLink[];
  active: boolean;
}

interface FooterSettings {
  logo: string;
  description: string;
  description_en: string;
  copyright: string;
  copyright_en: string;
  sections: FooterSection[];
  socialLinks: FooterLink[];
  active: boolean;
}

const Footer: React.FC = () => {
  const { language, setLanguage, t } = useLanguage();
  const { theme, setTheme } = useTheme();
  const [footerSettings, setFooterSettings] = useState<FooterSettings | null>(null);

  useEffect(() => {
    loadFooterSettings();
    
    // Listener para mudanças no localStorage
    const handleStorageChange = () => {
      loadFooterSettings();
    };
    
    window.addEventListener('localStorageChange', handleStorageChange);
    return () => window.removeEventListener('localStorageChange', handleStorageChange);
  }, []);

  const loadFooterSettings = () => {
    try {
      const saved = localStorage.getItem('footerSettings');
      if (saved) {
        const settings = JSON.parse(saved);
        if (settings.active) {
          setFooterSettings(settings);
        }
      }
    } catch (error) {
      console.error('Erro ao carregar configurações do footer:', error);
    }
  };

  const getSocialIcon = (title: string, url: string) => {
    const titleLower = title.toLowerCase();
    const urlLower = url.toLowerCase();
    
    if (titleLower.includes('twitter') || urlLower.includes('twitter.com') || urlLower.includes('x.com')) {
      return Twitter;
    } else if (titleLower.includes('telegram') || urlLower.includes('t.me')) {
      return MessageCircle;
    } else if (titleLower.includes('discord') || urlLower.includes('discord.gg')) {
      return MessageCircle;
    } else if (titleLower.includes('github') || urlLower.includes('github.com')) {
      return Github;
    } else if (titleLower.includes('linkedin') || urlLower.includes('linkedin.com')) {
      return Linkedin;
    } else if (titleLower.includes('instagram') || urlLower.includes('instagram.com')) {
      return Instagram;
    } else if (titleLower.includes('youtube') || urlLower.includes('youtube.com')) {
      return Youtube;
    } else {
      return Globe;
    }
  };

  // Fallback social links se não houver configurações
  const fallbackSocialLinks = [
    { 
      name: 'Twitter', 
      icon: Twitter, 
      href: 'https://twitter.com/nutriatoken',
      color: 'hover:text-blue-400'
    },
    { 
      name: 'Telegram', 
      icon: MessageCircle, 
      href: 'https://t.me/nutriatoken',
      color: 'hover:text-blue-500'
    },
    { 
      name: 'Discord', 
      icon: MessageCircle, 
      href: 'https://discord.gg/nutriatoken',
      color: 'hover:text-indigo-500'
    },
  ];

  const fallbackQuickLinks = [
    { label: t('nav.airdrop'), href: '#airdrop' },
    { label: t('nav.whitepaper'), href: '#whitepaper' },
    { label: t('nav.nfts'), href: '#nfts' },
    { label: t('nav.game'), href: '#game' },
  ];

  return (
    <footer className="bg-card dark:bg-card bg-white border-t border-border dark:border-border border-gray-200">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Brand Section */}
          <div className="lg:col-span-2">
            <div className="flex items-center space-x-2 mb-4">
              {footerSettings?.logo ? (
                <img 
                  src={footerSettings.logo} 
                  alt="Logo" 
                  className="w-12 h-12 object-contain"
                />
              ) : (
                <div className="w-12 h-12 bg-gradient-to-br from-nutria-green to-nutria-orange rounded-full flex items-center justify-center animate-pulse-glow">
                  <span className="text-white font-bold text-xl">N</span>
                </div>
              )}
              <span className="text-2xl font-bold bg-gradient-to-r from-nutria-green to-nutria-orange bg-clip-text text-transparent">
                Nutria
              </span>
            </div>
            <p className="text-muted-foreground dark:text-muted-foreground text-gray-600 mb-6 max-w-md">
              {footerSettings ? 
                (language === 'pt' ? footerSettings.description : footerSettings.description_en) :
                t('about.description')
              }
            </p>
            <div className="flex items-center space-x-4">
              {(footerSettings?.socialLinks || fallbackSocialLinks).map((social) => {
                if (footerSettings?.socialLinks) {
                  // Usar configurações do admin
                  if (!social.active) return null;
                  const IconComponent = getSocialIcon(social.title, social.url);
                  return (
                    <a
                      key={social.id}
                      href={social.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-muted-foreground hover:text-blue-400 transition-colors duration-200"
                      title={language === 'pt' ? social.title : social.title_en}
                    >
                      <IconComponent className="w-5 h-5" />
                    </a>
                  );
                } else {
                  // Usar fallback
                  return (
                    <a
                      key={social.name}
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`text-muted-foreground ${social.color} transition-colors duration-200`}
                    >
                      <social.icon className="w-5 h-5" />
                    </a>
                  );
                }
              })}
            </div>
          </div>

          {/* Footer Sections */}
          {footerSettings?.sections ? (
            footerSettings.sections.map((section) => {
              if (!section.active) return null;
              return (
                <div key={section.id}>
                  <h3 className="font-semibold text-gray-900 dark:text-foreground mb-4">
                    {language === 'pt' ? section.title : section.title_en}
                  </h3>
                  <ul className="space-y-2">
                    {section.links.map((link) => {
                      if (!link.active) return null;
                      return (
                        <li key={link.id}>
                          <a
                            href={link.url}
                            className="text-muted-foreground hover:text-nutria-green transition-colors duration-200"
                          >
                            {language === 'pt' ? link.title : link.title_en}
                          </a>
                        </li>
                      );
                    })}
                  </ul>
                </div>
              );
            })
          ) : (
            /* Fallback Quick Links */
            <div>
              <h3 className="font-semibold text-gray-900 dark:text-foreground mb-4">{t('footer.quickLinks')}</h3>
              <ul className="space-y-2">
                {fallbackQuickLinks.map((link) => (
                  <li key={link.href}>
                    <a
                      href={link.href}
                      className="text-muted-foreground hover:text-nutria-green transition-colors duration-200"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Settings */}
          <div>
            <h3 className="font-semibold text-gray-900 dark:text-foreground mb-4">{t('footer.settings')}</h3>
            <div className="space-y-3">
              <div>
                <p className="text-sm text-muted-foreground mb-2">{t('footer.language')}</p>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => setLanguage(language === 'pt' ? 'en' : 'pt')}
                  className="flex items-center space-x-2"
                >
                  <Globe className="w-4 h-4" />
                  <span className="uppercase font-medium">{language}</span>
                </Button>
              </div>
              <div>
                <p className="text-sm text-muted-foreground mb-2">{t('footer.theme')}</p>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => setTheme(theme === 'light' ? 'dark' : 'light')}
                  className="flex items-center space-x-2"
                >
                  {theme === 'light' ? (
                    <>
                      <Moon className="w-4 h-4" />
                      <span>{t('footer.dark')}</span>
                    </>
                  ) : (
                    <>
                      <Sun className="w-4 h-4" />
                      <span>{t('footer.light')}</span>
                    </>
                  )}
                </Button>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-border mt-8 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <p className="text-muted-foreground text-sm">
              {footerSettings ? 
                (language === 'pt' ? footerSettings.copyright : footerSettings.copyright_en) :
                t('footer.rights')
              }
            </p>
            <div className="flex items-center space-x-4 mt-4 md:mt-0">
              <a
                href="#whitepaper"
                className="text-muted-foreground hover:text-nutria-green transition-colors duration-200 text-sm flex items-center space-x-1"
              >
                <span>{t('nav.whitepaper')}</span>
                <ExternalLink className="w-3 h-3" />
              </a>
              <a
                href="terms"
                className="text-muted-foreground hover:text-nutria-green transition-colors duration-200 text-sm"
              >
                {t('footer.terms')}
              </a>
              <a
                href="privacy"
                className="text-muted-foreground hover:text-nutria-green transition-colors duration-200 text-sm"
              >
                {t('footer.privacy')}
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

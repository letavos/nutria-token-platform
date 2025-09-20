
import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { ThemeToggle } from '@/components/ThemeToggle';
import { UserDropdown } from '@/components/user/UserDropdown';
import { LoginModal } from '@/components/auth/LoginModal';
import { useAuth } from '@/hooks/useAuth';
import { useLanguage } from '@/contexts/LanguageContext';
import { usePresale } from '@/contexts/PresaleContext';
import { Menu, X, Globe } from 'lucide-react';

interface SiteSettings {
  siteName: string;
  siteName_en: string;
  logo: string;
  active: boolean;
}

interface NavigationItem {
  key: string;
  href: string;
  isThirdWeb?: boolean;
}

function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isLoginModalOpen, setIsLoginModalOpen] = useState(false);
  const [siteSettings, setSiteSettings] = useState<SiteSettings | null>(null);
  const { user } = useAuth();
  const { t, language, setLanguage } = useLanguage();
  const { presalePageVisible } = usePresale();

  // Carregar estado inicial do localStorage quando o componente montar
  useEffect(() => {
    try {
      const saved = localStorage.getItem('presalePageVisible');
      if (saved !== null) {
        console.log('Estado da página presale carregado do localStorage:', JSON.parse(saved));
      }
    } catch (error) {
      console.error('Erro ao carregar estado da página presale do localStorage:', error);
    }
  }, []);

  // Carregar configurações do site
  useEffect(() => {
    loadSiteSettings();
    
    // Listener para mudanças no localStorage
    const handleStorageChange = () => {
      loadSiteSettings();
    };
    
    window.addEventListener('localStorageChange', handleStorageChange);
    return () => window.removeEventListener('localStorageChange', handleStorageChange);
  }, []);

  const loadSiteSettings = () => {
    try {
      const saved = localStorage.getItem('siteSettings');
      if (saved) {
        const settings = JSON.parse(saved);
        if (settings.active) {
          setSiteSettings(settings);
        }
      }
    } catch (error) {
      console.error('Erro ao carregar configurações do site:', error);
    }
  };

  const scrollToSection = (sectionId: string) => {
    const element = document.querySelector(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
    setIsMenuOpen(false);
  };

  const goToHome = () => {
    if (window.location.pathname !== '/') {
      window.location.href = '/';
    } else {
      scrollToSection('#hero');
    }
  };

  const goToPresale = () => {
    // Em produção, isso redirecionaria para a página Presale
    // Por enquanto, vamos apenas mostrar um toast ou redirecionar
    if (window.location.pathname !== '/presale') {
      window.location.href = '/presale';
    }
    setIsMenuOpen(false);
  };

  const navigationItems: NavigationItem[] = [
    { key: 'nav.home', href: '#hero' },
    { key: 'nav.about', href: '#about' },
    { key: 'nav.benefits', href: '#benefits' },
    { key: 'nav.tokenomics', href: '#tokenomics' },
    { key: 'nav.nft', href: '#nft' },
    { key: 'nav.airdrop', href: '#airdrop' },
    { key: 'nav.game', href: '#game' },
    { key: 'nav.roadmap', href: '#roadmap' },
    { key: 'nav.community', href: '#community' },
    { key: 'nav.faq', href: '#faq' },
  ];

  // Adicionar link Presale se estiver visível
  const allNavigationItems: NavigationItem[] = [
    ...navigationItems,
    ...(presalePageVisible ? [{ key: 'nav.presale', href: '/presale', isThirdWeb: true }] : [])
  ];

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-background/80 dark:bg-background/80 bg-white/80 backdrop-blur-lg border-b border-border dark:border-border border-gray-200">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo - now clickable to go home */}
          <div 
            onClick={goToHome}
            className="flex items-center space-x-2 cursor-pointer hover:opacity-80 transition-opacity"
          >
            {siteSettings?.logo ? (
              <img 
                src={siteSettings.logo} 
                alt="Logo" 
                className="w-8 h-8 object-contain"
              />
            ) : (
              <div className="w-8 h-8 bg-gradient-to-r from-green-500 via-yellow-500 to-orange-500 rounded-full flex items-center justify-center">
                <span className="text-white font-bold text-sm">N</span>
              </div>
            )}
            <span className="text-xl font-bold text-foreground dark:text-foreground text-gray-900">
              {siteSettings ? 
                (language === 'pt' ? siteSettings.siteName : siteSettings.siteName_en) :
                'Nutria Token'
              }
            </span>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-6">
            {allNavigationItems.map((item) => (
              <button
                key={item.key}
                onClick={() => {
                  if (item.isThirdWeb) {
                    goToPresale();
                  } else {
                    scrollToSection(item.href);
                  }
                }}
                className="text-muted-foreground hover:text-foreground transition-colors duration-200"
              >
                {t(item.key)}
              </button>
            ))}
          </nav>

          {/* Right side actions */}
          <div className="flex items-center space-x-4">
            {/* Language Toggle */}
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setLanguage(language === 'pt' ? 'en' : 'pt')}
              className="text-sm"
            >
              {language === 'pt' ? 'EN' : 'PT'}
            </Button>

            <ThemeToggle />

            {user ? (
              <UserDropdown />
            ) : (
              <Button onClick={() => setIsLoginModalOpen(true)} size="sm">
                {t('auth.login')}
              </Button>
            )}

            {/* Mobile menu button */}
            <Button
              variant="ghost"
              size="sm"
              className="md:hidden"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              {isMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </Button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="md:hidden py-4 border-t border-border">
            <nav className="flex flex-col space-y-3">
              {allNavigationItems.map((item) => (
                <button
                  key={item.key}
                  onClick={() => {
                    if (item.isThirdWeb) {
                      goToPresale();
                    } else {
                      scrollToSection(item.href);
                    }
                  }}
                  className="text-left text-muted-foreground hover:text-foreground transition-colors duration-200 py-2"
                >
                  {t(item.key)}
                </button>
              ))}
            </nav>
          </div>
        )}
      </div>

      <LoginModal
        open={isLoginModalOpen}
        onOpenChange={setIsLoginModalOpen}
      />
    </header>
  );
}

export default Header;

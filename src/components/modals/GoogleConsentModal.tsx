
import { useState, useEffect } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Checkbox } from '@/components/ui/checkbox';
import { useLanguage } from '@/contexts/LanguageContext';
import { Shield, Cookie, Eye } from 'lucide-react';

export function GoogleConsentModal() {
  const { t } = useLanguage();
  const [isOpen, setIsOpen] = useState(false);
  const [analytics, setAnalytics] = useState(false);
  const [marketing, setMarketing] = useState(false);

  useEffect(() => {
    // Verificar se o usuário já deu consentimento
    const consent = localStorage.getItem('google_consent');
    if (!consent) {
      setIsOpen(true);
    }
  }, []);

  const handleAcceptAll = () => {
    localStorage.setItem('google_consent', JSON.stringify({
      essential: true,
      analytics: true,
      marketing: true,
      timestamp: new Date().toISOString()
    }));
    setIsOpen(false);
  };

  const handleAcceptSelected = () => {
    localStorage.setItem('google_consent', JSON.stringify({
      essential: true,
      analytics,
      marketing,
      timestamp: new Date().toISOString()
    }));
    setIsOpen(false);
  };

  const handleRejectAll = () => {
    localStorage.setItem('google_consent', JSON.stringify({
      essential: true,
      analytics: false,
      marketing: false,
      timestamp: new Date().toISOString()
    }));
    setIsOpen(false);
  };

  const handleAnalyticsChange = (checked: boolean | 'indeterminate') => {
    setAnalytics(checked === true);
  };

  const handleMarketingChange = (checked: boolean | 'indeterminate') => {
    setMarketing(checked === true);
  };

  return (
    <Dialog open={isOpen} onOpenChange={() => {}}>
      <DialogContent className="max-w-md bg-slate-800 dark:bg-slate-800 bg-white border-slate-700 dark:border-slate-700 border-gray-200">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2 text-white dark:text-white text-gray-900">
            <Shield className="h-5 w-5 text-green-400" />
            {t('cookies.title')}
          </DialogTitle>
        </DialogHeader>
        
        <div className="space-y-4">
          <p className="text-sm text-slate-300">
            {t('cookies.description')}
          </p>

          <div className="space-y-3">
            <div className="flex items-start gap-3 p-3 bg-slate-700/50 rounded-lg">
              <Shield className="h-4 w-4 text-green-400 mt-0.5" />
              <div className="flex-1">
                <h4 className="text-sm font-medium text-white">{t('cookies.essential.title')}</h4>
                <p className="text-xs text-slate-400">{t('cookies.essential.description')}</p>
              </div>
              <div className="text-green-400 text-xs">{t('cookies.essential.required')}</div>
            </div>

            <div className="flex items-start gap-3 p-3 bg-slate-700/50 rounded-lg">
              <Eye className="h-4 w-4 text-blue-400 mt-0.5" />
              <div className="flex-1">
                <h4 className="text-sm font-medium text-white">{t('cookies.analytics.title')}</h4>
                <p className="text-xs text-slate-400">{t('cookies.analytics.description')}</p>
              </div>
              <Checkbox
                checked={analytics}
                onCheckedChange={handleAnalyticsChange}
                className="data-[state=checked]:bg-blue-600"
              />
            </div>

            <div className="flex items-start gap-3 p-3 bg-slate-700/50 rounded-lg">
              <Cookie className="h-4 w-4 text-purple-400 mt-0.5" />
              <div className="flex-1">
                <h4 className="text-sm font-medium text-white">{t('cookies.marketing.title')}</h4>
                <p className="text-xs text-slate-400">{t('cookies.marketing.description')}</p>
              </div>
              <Checkbox
                checked={marketing}
                onCheckedChange={handleMarketingChange}
                className="data-[state=checked]:bg-purple-600"
              />
            </div>
          </div>

          <div className="flex flex-col gap-2 pt-4">
            <Button 
              onClick={handleAcceptAll}
              className="bg-green-600 hover:bg-green-700"
            >
              {t('cookies.acceptAll')}
            </Button>
            <Button 
              onClick={handleAcceptSelected}
              variant="outline"
              className="border-slate-600 text-white hover:bg-slate-700"
            >
              {t('cookies.acceptSelected')}
            </Button>
            <Button 
              onClick={handleRejectAll}
              variant="ghost"
              className="text-slate-400 hover:text-white hover:bg-slate-700"
            >
              {t('cookies.rejectAll')}
            </Button>
          </div>

          <div className="text-center pt-2">
            <p className="text-xs text-slate-400">
              Você pode alterar suas preferências a qualquer momento em{' '}
              <a href="/privacy" className="text-blue-400 hover:underline">
                nossa política de privacidade
              </a>
            </p>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}

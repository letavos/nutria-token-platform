
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { ArrowLeft, FileText, Calendar, Shield, Users, Globe } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useLanguage } from '@/contexts/LanguageContext';
import { useTheme } from '@/contexts/ThemeContext';

export default function Terms() {
  const { t, language, setLanguage } = useLanguage();
  const { theme, setTheme } = useTheme();
  
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 dark:from-slate-900 dark:via-purple-900 dark:to-slate-900 bg-white dark:bg-slate-900">
      <div className="container mx-auto px-4 py-8">
        <div className="max-w-4xl mx-auto">
          <div className="mb-8 flex justify-between items-center">
            <Link to="/">
              <Button variant="ghost" className="text-white dark:text-white text-gray-800 hover:bg-slate-800 dark:hover:bg-slate-800">
                <ArrowLeft className="h-4 w-4 mr-2" />
                {t('terms.backToHome')}
              </Button>
            </Link>
            
            {/* Language Toggle */}
            <div className="flex items-center gap-2">
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setLanguage(language === 'pt' ? 'en' : 'pt')}
                className="text-white dark:text-white text-gray-800 hover:bg-slate-800 dark:hover:bg-slate-800"
              >
                <Globe className="h-4 w-4 mr-2" />
                {language === 'pt' ? 'EN' : 'PT'}
              </Button>
            </div>
          </div>

          <Card className="bg-slate-800/50 dark:bg-slate-800/50 bg-white/90 border-slate-700 dark:border-slate-700 border-gray-200">
            <CardContent className="p-8">
              <div className="text-center mb-8">
                <div className="w-16 h-16 bg-purple-600 rounded-full flex items-center justify-center mx-auto mb-4">
                  <FileText className="h-8 w-8 text-white" />
                </div>
                <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">{t('terms.title')}</h1>
                <p className="text-slate-400 dark:text-slate-400 text-gray-600 flex items-center justify-center gap-2">
                  <Calendar className="h-4 w-4" />
                  {t('terms.lastUpdate')}
                </p>
              </div>

              <div className="prose prose-invert max-w-none space-y-8">
                <section>
                  <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-4 flex items-center gap-2">
                    <Shield className="h-5 w-5 text-green-400" />
                    {t('terms.acceptance.title')}
                  </h2>
                  <p className="text-gray-700 dark:text-slate-300 leading-relaxed">
                    {t('terms.acceptance.description')}
                  </p>
                </section>

                <section>
                  <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-4 flex items-center gap-2">
                    <Users className="h-5 w-5 text-blue-400" />
                    {t('terms.service.title')}
                  </h2>
                  <p className="text-gray-700 dark:text-slate-300 leading-relaxed mb-4">
                    {t('terms.service.description')}
                  </p>
                  <ul className="list-disc list-inside text-gray-700 dark:text-slate-300 space-y-2 ml-4">
                    <li>{t('terms.service.points')}</li>
                    <li>{t('terms.service.referral')}</li>
                    <li>{t('terms.service.ranking')}</li>
                    <li>{t('terms.service.wallet')}</li>
                    <li>{t('terms.service.nfts')}</li>
                  </ul>
                </section>

                <section>
                  <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">{t('terms.account.title')}</h2>
                  <div className="text-gray-700 dark:text-slate-300 space-y-3">
                    <p>{t('terms.account.description')}</p>
                    <ul className="list-disc list-inside space-y-2 ml-4">
                      <li>{t('terms.account.info')}</li>
                      <li>{t('terms.account.security')}</li>
                      <li>{t('terms.account.notify')}</li>
                      <li>{t('terms.account.responsibility')}</li>
                    </ul>
                  </div>
                </section>

                <section>
                  <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">{t('terms.points.title')}</h2>
                  <div className="text-gray-700 dark:text-slate-300 space-y-3">
                    <p>{t('terms.points.description')}</p>
                    <ul className="list-disc list-inside space-y-2 ml-4">
                      <li>{t('terms.points.earn')}</li>
                      <li>{t('terms.points.referral')}</li>
                      <li>{t('terms.points.exchange')}</li>
                      <li>{t('terms.points.adjust')}</li>
                      <li>{t('terms.points.fraud')}</li>
                    </ul>
                  </div>
                </section>

                <section>
                  <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">{t('terms.referral.title')}</h2>
                  <div className="text-gray-700 dark:text-slate-300 space-y-3">
                    <p>{t('terms.referral.description')}</p>
                    <ul className="list-disc list-inside space-y-2 ml-4">
                      <li>{t('terms.referral.unique')}</li>
                      <li>{t('terms.referral.earn')}</li>
                      <li>{t('terms.referral.real')}</li>
                      <li>{t('terms.referral.prohibited')}</li>
                    </ul>
                  </div>
                </section>

                <section>
                  <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">{t('terms.wallet.title')}</h2>
                  <div className="text-gray-700 dark:text-slate-300 space-y-3">
                    <p>{t('terms.wallet.description')}</p>
                    <ul className="list-disc list-inside space-y-2 ml-4">
                      <li>{t('terms.wallet.connection')}</li>
                      <li>{t('terms.wallet.verification')}</li>
                      <li>{t('terms.wallet.security')}</li>
                      <li>{t('terms.wallet.responsibility')}</li>
                    </ul>
                  </div>
                </section>

                <section>
                  <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">{t('terms.nfts.title')}</h2>
                  <div className="text-gray-700 dark:text-slate-300 space-y-3">
                    <p>{t('terms.nfts.description')}</p>
                    <ul className="list-disc list-inside space-y-2 ml-4">
                      <li>{t('terms.nfts.ownership')}</li>
                      <li>{t('terms.nfts.utilities')}</li>
                      <li>{t('terms.nfts.transfer')}</li>
                      <li>{t('terms.nfts.licensing')}</li>
                    </ul>
                  </div>
                </section>

                <section>
                  <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">{t('terms.prohibited.title')}</h2>
                  <div className="text-gray-700 dark:text-slate-300 space-y-3">
                    <p>{t('terms.prohibited.description')}</p>
                    <ul className="list-disc list-inside space-y-2 ml-4">
                      <li>{t('terms.prohibited.spam')}</li>
                      <li>{t('terms.prohibited.fraud')}</li>
                      <li>{t('terms.prohibited.manipulation')}</li>
                      <li>{t('terms.prohibited.illegal')}</li>
                    </ul>
                  </div>
                </section>

                <section>
                  <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">{t('terms.suspension.title')}</h2>
                  <div className="text-gray-700 dark:text-slate-300 space-y-3">
                    <p>{t('terms.suspension.description')}</p>
                    <ul className="list-disc list-inside space-y-2 ml-4">
                      <li>{t('terms.suspension.warning')}</li>
                      <li>{t('terms.suspension.temporary')}</li>
                      <li>{t('terms.suspension.permanent')}</li>
                      <li>{t('terms.suspension.appeal')}</li>
                    </ul>
                  </div>
                </section>

                <section>
                  <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">{t('terms.modifications.title')}</h2>
                  <div className="text-gray-700 dark:text-slate-300 space-y-3">
                    <p>{t('terms.modifications.description')}</p>
                    <ul className="list-disc list-inside space-y-2 ml-4">
                      <li>{t('terms.modifications.update')}</li>
                      <li>{t('terms.modifications.notify')}</li>
                      <li>{t('terms.modifications.continuation')}</li>
                      <li>{t('terms.modifications.rejection')}</li>
                    </ul>
                  </div>
                </section>

                <section>
                  <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">{t('terms.contact.title')}</h2>
                  <div className="text-gray-700 dark:text-slate-300 space-y-3">
                    <p>{t('terms.contact.description')}</p>
                    <ul className="list-disc list-inside space-y-2 ml-4">
                      <li>{t('terms.contact.email')}</li>
                      <li>{t('terms.contact.telegram')}</li>
                      <li>{t('terms.contact.discord')}</li>
                      <li>{t('terms.contact.response')}</li>
                    </ul>
                  </div>
                </section>
              </div>

              <div className="mt-12 p-6 bg-gray-100 dark:bg-slate-700/50 rounded-lg">
                <p className="text-sm text-gray-600 dark:text-slate-400 text-center">
                  {t('terms.footer.message')}
                </p>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}

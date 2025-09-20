
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { ArrowLeft, Shield, Eye, Cookie, Database, Mail, Users, Globe } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useLanguage } from '@/contexts/LanguageContext';
import { useTheme } from '@/contexts/ThemeContext';

export default function Privacy() {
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
                <div className="w-16 h-16 bg-green-600 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Shield className="h-8 w-8 text-white" />
                </div>
                <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">{t('privacy.title')}</h1>
                <p className="text-slate-400 dark:text-slate-400 text-gray-600">
                  {t('privacy.lastUpdate')}
                </p>
              </div>

              <div className="prose prose-invert max-w-none space-y-8">
                <section>
                  <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-4 flex items-center gap-2">
                    <Eye className="h-5 w-5 text-blue-400" />
                    {t('privacy.collection.title')}
                  </h2>
                  <div className="text-gray-700 dark:text-slate-300 space-y-4">
                    <div>
                      <h3 className="font-medium text-gray-900 dark:text-white mb-2">{t('privacy.collection.provided')}</h3>
                      <ul className="list-disc list-inside space-y-1 ml-4">
                        <li>{t('privacy.collection.username')}</li>
                        <li>{t('privacy.collection.wallet')}</li>
                        <li>{t('privacy.collection.profile')}</li>
                        <li>{t('privacy.collection.referral')}</li>
                      </ul>
                    </div>
                    <div>
                      <h3 className="font-medium text-gray-900 dark:text-white mb-2">{t('privacy.collection.automatic')}</h3>
                      <ul className="list-disc list-inside space-y-1 ml-4">
                        <li>{t('privacy.collection.ip')}</li>
                        <li>{t('privacy.collection.device')}</li>
                        <li>{t('privacy.collection.pages')}</li>
                        <li>{t('privacy.collection.interactions')}</li>
                      </ul>
                    </div>
                  </div>
                </section>

                <section>
                  <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-4 flex items-center gap-2">
                    <Database className="h-5 w-5 text-purple-400" />
                    {t('privacy.usage.title')}
                  </h2>
                  <div className="text-gray-700 dark:text-slate-300 space-y-3">
                    <p>{t('privacy.usage.description')}</p>
                    <ul className="list-disc list-inside space-y-2 ml-4">
                      <li>{t('privacy.usage.services')}</li>
                      <li>{t('privacy.usage.missions')}</li>
                      <li>{t('privacy.usage.referrals')}</li>
                      <li>{t('privacy.usage.notifications')}</li>
                      <li>{t('privacy.usage.fraud')}</li>
                      <li>{t('privacy.usage.analytics')}</li>
                      <li>{t('privacy.usage.legal')}</li>
                    </ul>
                  </div>
                </section>

                <section>
                  <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-4 flex items-center gap-2">
                    <Users className="h-5 w-5 text-green-400" />
                    {t('privacy.sharing.title')}
                  </h2>
                  <div className="text-gray-700 dark:text-slate-300 space-y-4">
                    <p>{t('privacy.sharing.description')}</p>
                    <ul className="list-disc list-inside space-y-2 ml-4">
                      <li><strong>{t('privacy.sharing.consent')}:</strong> Quando você autoriza expressamente</li>
                      <li><strong>{t('privacy.sharing.providers')}:</strong> Empresas que nos ajudam a operar a plataforma</li>
                      <li><strong>{t('privacy.sharing.legal')}:</strong> Quando exigido por lei ou processo legal</li>
                      <li><strong>{t('privacy.sharing.protection')}:</strong> Para prevenir fraudes ou violações dos termos</li>
                      <li><strong>{t('privacy.sharing.ranking')}:</strong> Posições no ranking podem ser visíveis (sem dados pessoais)</li>
                    </ul>
                  </div>
                </section>

                <section>
                  <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-4 flex items-center gap-2">
                    <Cookie className="h-5 w-5 text-yellow-400" />
                    {t('privacy.security.title')}
                  </h2>
                  <div className="text-gray-700 dark:text-slate-300 space-y-3">
                    <p>{t('privacy.security.description')}</p>
                    <ul className="list-disc list-inside space-y-2 ml-4">
                      <li>{t('privacy.security.encryption')}</li>
                      <li>{t('privacy.security.access')}</li>
                      <li>{t('privacy.security.monitoring')}</li>
                      <li>{t('privacy.security.breach')}</li>
                    </ul>
                  </div>
                </section>

                <section>
                  <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">{t('privacy.retention.title')}</h2>
                  <div className="text-gray-700 dark:text-slate-300 space-y-3">
                    <p>{t('privacy.retention.description')}</p>
                    <ul className="list-disc list-inside space-y-2 ml-4">
                      <li>{t('privacy.retention.active')}</li>
                      <li>{t('privacy.retention.inactive')}</li>
                      <li>{t('privacy.retention.legal')}</li>
                      <li>{t('privacy.retention.deletion')}</li>
                    </ul>
                  </div>
                </section>

                <section>
                  <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">{t('privacy.cookies.title')}</h2>
                  <div className="text-gray-700 dark:text-slate-300 space-y-3">
                    <p>{t('privacy.cookies.description')}</p>
                    <ul className="list-disc list-inside space-y-2 ml-4">
                      <li>{t('privacy.cookies.essential')}</li>
                      <li>{t('privacy.cookies.analytics')}</li>
                      <li>{t('privacy.cookies.preferences')}</li>
                      <li>{t('privacy.cookies.control')}</li>
                    </ul>
                  </div>
                </section>

                <section>
                  <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">{t('privacy.thirdParty.title')}</h2>
                  <div className="text-gray-700 dark:text-slate-300 space-y-3">
                    <p>{t('privacy.thirdParty.description')}</p>
                    <ul className="list-disc list-inside space-y-2 ml-4">
                      <li>{t('privacy.thirdParty.analytics')}</li>
                      <li>{t('privacy.thirdParty.payment')}</li>
                      <li>{t('privacy.thirdParty.hosting')}</li>
                      <li>{t('privacy.thirdParty.privacy')}</li>
                    </ul>
                  </div>
                </section>

                <section>
                  <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">{t('privacy.children.title')}</h2>
                  <div className="text-gray-700 dark:text-slate-300 space-y-3">
                    <p>{t('privacy.children.description')}</p>
                    <ul className="list-disc list-inside space-y-2 ml-4">
                      <li>{t('privacy.children.age')}</li>
                      <li>{t('privacy.children.parental')}</li>
                      <li>{t('privacy.children.removal')}</li>
                      <li>{t('privacy.children.reporting')}</li>
                    </ul>
                  </div>
                </section>

                <section>
                  <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">{t('privacy.international.title')}</h2>
                  <div className="text-gray-700 dark:text-slate-300 space-y-3">
                    <p>{t('privacy.international.description')}</p>
                    <ul className="list-disc list-inside space-y-2 ml-4">
                      <li>{t('privacy.international.standards')}</li>
                      <li>{t('privacy.international.safeguards')}</li>
                      <li>{t('privacy.international.rights')}</li>
                      <li>{t('privacy.international.compliance')}</li>
                    </ul>
                  </div>
                </section>

                <section>
                  <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">{t('privacy.rights.title')}</h2>
                  <div className="text-gray-700 dark:text-slate-300 space-y-3">
                    <p>{t('privacy.rights.description')}</p>
                    <ul className="list-disc list-inside space-y-2 ml-4">
                      <li><strong>Acesso:</strong> {t('privacy.rights.access')}</li>
                      <li><strong>Correção:</strong> {t('privacy.rights.correction')}</li>
                      <li><strong>Exclusão:</strong> {t('privacy.rights.deletion')}</li>
                      <li><strong>Portabilidade:</strong> {t('privacy.rights.portability')}</li>
                      <li><strong>Objeção:</strong> {t('privacy.rights.objection')}</li>
                    </ul>
                  </div>
                </section>

                <section>
                  <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-4 flex items-center gap-2">
                    <Mail className="h-5 w-5 text-blue-400" />
                    {t('privacy.contact.title')}
                  </h2>
                  <div className="text-gray-700 dark:text-slate-300 space-y-3">
                    <p>{t('privacy.contact.description')}</p>
                    <ul className="list-disc list-inside space-y-1 ml-4">
                      <li>{t('privacy.contact.dpo')}</li>
                      <li>{t('privacy.contact.general')}</li>
                      <li>{t('privacy.contact.response')}</li>
                      <li>{t('privacy.contact.complaint')}</li>
                    </ul>
                  </div>
                </section>
              </div>

              <div className="mt-12 p-6 bg-gray-100 dark:bg-slate-700/50 rounded-lg">
                <p className="text-sm text-gray-600 dark:text-slate-400 text-center">
                  {t('privacy.footer.message')}
                </p>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}

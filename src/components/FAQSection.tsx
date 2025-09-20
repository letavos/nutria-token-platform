
import React, { useState, useEffect } from 'react';
import { useLanguage } from '@/contexts/LanguageContext';
import { ChevronDown, ChevronUp, HelpCircle, Shield, Coins, Gamepad2 } from 'lucide-react';

interface FAQQuestion {
  id: string;
  question: string;
  question_en: string;
  answer: string;
  answer_en: string;
  active: boolean;
}

interface FAQCategory {
  id: string;
  title: string;
  title_en: string;
  icon: string;
  color: string;
  questions: FAQQuestion[];
  active: boolean;
}

interface FAQContent {
  title: string;
  title_en: string;
  subtitle: string;
  subtitle_en: string;
  description: string;
  description_en: string;
  categories: FAQCategory[];
  active: boolean;
}

const FAQSection: React.FC = () => {
  const { t, language } = useLanguage();
  const [openQuestion, setOpenQuestion] = useState<number | null>(0);
  const [faqContent, setFaqContent] = useState<FAQContent | null>(null);

  useEffect(() => {
    loadFAQContent();
    
    // Listener para mudanças no localStorage
    const handleStorageChange = () => {
      loadFAQContent();
    };
    
    window.addEventListener('localStorageChange', handleStorageChange);
    return () => window.removeEventListener('localStorageChange', handleStorageChange);
  }, []);

  const loadFAQContent = () => {
    try {
      const saved = localStorage.getItem('faqContent');
      if (saved) {
        const content = JSON.parse(saved);
        if (content.active) {
          setFaqContent(content);
        }
      }
    } catch (error) {
      console.error('Erro ao carregar conteúdo do FAQ:', error);
    }
  };

  // Mapear FAQ categories do admin para o formato da home
  const getFAQCategories = () => {
    if (!faqContent?.categories) {
      // Fallback para dados padrão
      return [
        {
          title: t('faq.aboutProject'),
          icon: HelpCircle,
          color: 'nutria-green',
          questions: [
            {
              question: t('faq.whatIsNutria'),
              answer: t('faq.whatIsNutriaAnswer')
            },
            {
              question: t('faq.howFightHunger'),
              answer: t('faq.howFightHungerAnswer')
            },
            {
              question: t('faq.differenceOtherCrypto'),
              answer: t('faq.differenceOtherCryptoAnswer')
            }
          ]
        },
        {
          title: t('faq.tokenEconomy'),
          icon: Coins,
          color: 'nutria-orange',
          questions: [
            {
              question: t('faq.totalSupply'),
              answer: t('faq.totalSupplyAnswer')
            },
            {
              question: t('faq.audited'),
              answer: t('faq.auditedAnswer')
            },
            {
              question: t('faq.howBuyNTR'),
              answer: t('faq.howBuyNTRAnswer')
            },
            {
              question: t('faq.stakingExists'),
              answer: t('faq.stakingExistsAnswer')
            }
          ]
        },
        {
          title: t('faq.nftsGame'),
          icon: Gamepad2,
          color: 'nutria-purple',
          questions: [
            {
              question: t('faq.howManyNFTs'),
              answer: t('faq.howManyNFTsAnswer')
            },
            {
              question: t('faq.howGameWorks'),
              answer: t('faq.howGameWorksAnswer')
            },
            {
              question: t('faq.nftUtilities'),
              answer: t('faq.nftUtilitiesAnswer')
            },
            {
              question: t('faq.playWithoutNFTs'),
              answer: t('faq.playWithoutNFTsAnswer')
            }
          ]
        },
        {
          title: t('faq.securityTrust'),
          icon: Shield,
          color: 'nutria-gold',
          questions: [
            {
              question: t('faq.verifyDonations'),
              answer: t('faq.verifyDonationsAnswer')
            },
            {
              question: t('faq.projectLicense'),
              answer: t('faq.projectLicenseAnswer')
            },
            {
              question: t('faq.governance'),
              answer: t('faq.governanceAnswer')
            }
          ]
        }
      ];
    }

    const iconMap: { [key: string]: any } = {
      'help-circle': HelpCircle,
      'coins': Coins,
      'gamepad2': Gamepad2,
      'shield': Shield,
    };

    return faqContent.categories
      .filter(category => category.active)
      .map(category => ({
        title: language === 'pt' ? category.title : category.title_en,
        icon: iconMap[category.icon] || HelpCircle,
        color: category.color,
        questions: category.questions
          .filter(question => question.active)
          .map(question => ({
            question: language === 'pt' ? question.question : question.question_en,
            answer: language === 'pt' ? question.answer : question.answer_en
          }))
      }));
  };

  const faqCategories = getFAQCategories();

  const toggleQuestion = (categoryIndex: number, questionIndex: number) => {
    const questionId = categoryIndex * 1000 + questionIndex;
    setOpenQuestion(openQuestion === questionId ? null : questionId);
  };

  return (
    <section id="faq" className="py-20 bg-background dark:bg-background bg-gray-50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-6">
            <span className="bg-gradient-to-r from-nutria-green to-nutria-purple bg-clip-text text-transparent">
              {faqContent ? 
                (language === 'pt' ? faqContent.title : faqContent.title_en) :
                t('faq.title')
              }
            </span>
          </h2>
          <p className="text-lg text-gray-700 dark:text-muted-foreground max-w-3xl mx-auto">
            {faqContent ? 
              (language === 'pt' ? faqContent.description : faqContent.description_en) :
              t('faq.description')
            }
          </p>
        </div>

        {/* FAQ Categories */}
        <div className="space-y-12">
          {faqCategories.map((category, categoryIndex) => (
            <div
              key={categoryIndex}
              className="animate-slide-up"
              style={{ animationDelay: `${categoryIndex * 0.1}s` }}
            >
              {/* Category Header */}
              <div className="flex items-center space-x-3 mb-6">
                <div className={`w-10 h-10 bg-${category.color}/20 rounded-xl flex items-center justify-center`}>
                  <category.icon className={`w-5 h-5 text-${category.color}`} />
                </div>
                <h3 className="text-2xl font-bold text-gray-900 dark:text-foreground">{category.title}</h3>
              </div>

              {/* Questions */}
              <div className="space-y-4">
                {category.questions.map((faq, questionIndex) => {
                  const questionId = categoryIndex * 1000 + questionIndex;
                  const isOpen = openQuestion === questionId;

                  return (
                    <div
                      key={questionIndex}
                      className={`bg-card rounded-2xl border-2 transition-all duration-300 ${
                        isOpen 
                          ? `border-${category.color}/30 shadow-lg` 
                          : 'border-border hover:border-nutria-green/20'
                      }`}
                    >
                      {/* Question */}
                      <button
                        className="w-full p-6 text-left flex items-center justify-between focus:outline-none"
                        onClick={() => toggleQuestion(categoryIndex, questionIndex)}
                      >
                        <h4 className="text-lg font-semibold text-foreground pr-4">
                          {faq.question}
                        </h4>
                        <div className={`flex-shrink-0 transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`}>
                          {isOpen ? (
                            <ChevronUp className="w-5 h-5 text-nutria-green" />
                          ) : (
                            <ChevronDown className="w-5 h-5 text-muted-foreground" />
                          )}
                        </div>
                      </button>

                      {/* Answer */}
                      {isOpen && (
                        <div className="px-6 pb-6 animate-fade-in">
                          <div className="w-full h-px bg-border mb-4"></div>
                          <p className="text-muted-foreground leading-relaxed">
                            {faq.answer}
                          </p>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          ))}
        </div>

        {/* Contact Support */}
        <div className="mt-16 text-center">
          <div className="inline-flex flex-col items-center p-8 bg-gradient-to-br from-nutria-green/10 via-nutria-orange/10 to-nutria-purple/10 rounded-3xl border border-nutria-green/20 backdrop-blur-sm">
            <HelpCircle className="w-12 h-12 text-nutria-green mb-4" />
            <h3 className="text-xl font-bold text-foreground mb-2">
              {t('faq.notFoundAnswer')}
            </h3>
            <p className="text-muted-foreground mb-6 max-w-md">
              {t('faq.supportReady')}
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <a
                href="https://t.me/nutriatoken"
                target="_blank"
                rel="noopener noreferrer"
                className="px-6 py-3 bg-gradient-to-r from-nutria-green to-nutria-orange text-white font-semibold rounded-xl hover:shadow-lg transition-all duration-300"
              >
                {t('faq.speakTelegram')}
              </a>
              <a
                href="https://discord.gg/nutriatoken"
                target="_blank"
                rel="noopener noreferrer"
                className="px-6 py-3 border-2 border-nutria-purple text-nutria-purple hover:bg-nutria-purple hover:text-white font-semibold rounded-xl transition-all duration-300"
              >
                {t('faq.joinDiscord')}
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FAQSection;

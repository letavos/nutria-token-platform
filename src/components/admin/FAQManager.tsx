import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Badge } from '@/components/ui/badge';
import { Switch } from '@/components/ui/switch';
import { 
  FileText, 
  Save, 
  RefreshCw, 
  HelpCircle
} from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';
import { toast } from 'sonner';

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

const defaultFAQContent: FAQContent = {
  title: 'Perguntas Frequentes',
  title_en: 'Frequently Asked Questions',
  subtitle: 'Tire suas dúvidas',
  subtitle_en: 'Get your questions answered',
  description: 'Encontre respostas para as perguntas mais comuns sobre o projeto Nutria.',
  description_en: 'Find answers to the most common questions about the Nutria project.',
  categories: [
    {
      id: 'about',
      title: 'Sobre o Projeto',
      title_en: 'About the Project',
      icon: 'help-circle',
      color: 'nutria-green',
      active: true,
      questions: [
        {
          id: 'what-is-nutria',
          question: 'O que é o Nutria Token?',
          question_en: 'What is Nutria Token?',
          answer: 'O Nutria Token é uma criptomoeda com propósito social que combina tecnologia blockchain com impacto real no combate à fome mundial.',
          answer_en: 'Nutria Token is a social purpose cryptocurrency that combines blockchain technology with real impact in fighting world hunger.',
          active: true
        },
        {
          id: 'how-fight-hunger',
          question: 'Como o projeto combate a fome?',
          question_en: 'How does the project fight hunger?',
          answer: 'Uma parte dos fundos é destinada a organizações de combate à fome, com transparência total nas doações.',
          answer_en: 'A portion of the funds is allocated to hunger-fighting organizations, with complete transparency in donations.',
          active: true
        },
        {
          id: 'difference-crypto',
          question: 'Qual a diferença de outras criptomoedas?',
          question_en: 'What is the difference from other cryptocurrencies?',
          answer: 'O Nutria tem propósito social real, transparência nas doações e um ecossistema completo com NFTs e jogos.',
          answer_en: 'Nutria has real social purpose, transparency in donations and a complete ecosystem with NFTs and games.',
          active: true
        }
      ]
    },
    {
      id: 'token',
      title: 'Economia do Token',
      title_en: 'Token Economy',
      icon: 'coins',
      color: 'nutria-orange',
      active: true,
      questions: [
        {
          id: 'total-supply',
          question: 'Qual o fornecimento total de tokens?',
          question_en: 'What is the total token supply?',
          answer: 'O fornecimento total é de 1 bilhão de tokens NTR, com distribuição transparente e auditada.',
          answer_en: 'The total supply is 1 billion NTR tokens, with transparent and audited distribution.',
          active: true
        },
        {
          id: 'audited',
          question: 'O projeto foi auditado?',
          question_en: 'Has the project been audited?',
          answer: 'Sim, todos os contratos inteligentes foram auditados por empresas especializadas em segurança blockchain.',
          answer_en: 'Yes, all smart contracts have been audited by specialized blockchain security companies.',
          active: true
        },
        {
          id: 'how-buy',
          question: 'Como posso comprar NTR?',
          question_en: 'How can I buy NTR?',
          answer: 'Você pode comprar NTR em exchanges listadas ou participar do airdrop e presale.',
          answer_en: 'You can buy NTR on listed exchanges or participate in the airdrop and presale.',
          active: true
        },
        {
          id: 'staking',
          question: 'Existe sistema de staking?',
          question_en: 'Is there a staking system?',
          answer: 'Sim, o staking está disponível com recompensas atrativas para holders de longo prazo.',
          answer_en: 'Yes, staking is available with attractive rewards for long-term holders.',
          active: true
        }
      ]
    },
    {
      id: 'nfts-game',
      title: 'NFTs e Jogo',
      title_en: 'NFTs and Game',
      icon: 'gamepad2',
      color: 'nutria-purple',
      active: true,
      questions: [
        {
          id: 'how-many-nfts',
          question: 'Quantos NFTs existem?',
          question_en: 'How many NFTs are there?',
          answer: 'Serão lançados 50.000 NFTs em 5 fases, mais uma fase bônus para holders dos 5 anteriores.',
          answer_en: '50,000 NFTs will be launched in 5 phases, plus a bonus phase for holders of the previous 5.',
          active: true
        },
        {
          id: 'how-game-works',
          question: 'Como funciona o jogo?',
          question_en: 'How does the game work?',
          answer: 'O jogo permite ganhar tokens jogando, com upgrades e skins exclusivas para NFTs.',
          answer_en: 'The game allows earning tokens by playing, with upgrades and exclusive skins for NFTs.',
          active: true
        },
        {
          id: 'nft-utilities',
          question: 'Quais as utilidades dos NFTs?',
          question_en: 'What are the NFT utilities?',
          answer: 'Os NFTs oferecem bônus de airdrop, acesso exclusivo ao jogo e benefícios especiais na comunidade.',
          answer_en: 'NFTs offer airdrop bonuses, exclusive game access and special community benefits.',
          active: true
        },
        {
          id: 'play-without-nft',
          question: 'Posso jogar sem NFTs?',
          question_en: 'Can I play without NFTs?',
          answer: 'Sim, o jogo é gratuito para todos, mas os NFTs oferecem vantagens e bônus especiais.',
          answer_en: 'Yes, the game is free for everyone, but NFTs offer advantages and special bonuses.',
          active: true
        }
      ]
    },
    {
      id: 'security',
      title: 'Segurança e Confiança',
      title_en: 'Security and Trust',
      icon: 'shield',
      color: 'nutria-gold',
      active: true,
      questions: [
        {
          id: 'verify-donations',
          question: 'Como posso verificar as doações?',
          question_en: 'How can I verify donations?',
          answer: 'Todas as doações são registradas na blockchain e podem ser verificadas publicamente.',
          answer_en: 'All donations are recorded on the blockchain and can be publicly verified.',
          active: true
        },
        {
          id: 'project-license',
          question: 'O projeto tem licença?',
          question_en: 'Does the project have a license?',
          answer: 'Sim, o projeto está devidamente licenciado e em conformidade com as regulamentações.',
          answer_en: 'Yes, the project is properly licensed and compliant with regulations.',
          active: true
        },
        {
          id: 'governance',
          question: 'Como funciona a governança?',
          question_en: 'How does governance work?',
          answer: 'Os holders de NTR podem participar da governança e votar em decisões importantes do projeto.',
          answer_en: 'NTR holders can participate in governance and vote on important project decisions.',
          active: true
        }
      ]
    }
  ],
  active: true
};

export default function FAQManager() {
  const { t, language } = useLanguage();
  const [faqContent, setFaqContent] = useState<FAQContent>(defaultFAQContent);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    loadFAQContent();
  }, []);

  const loadFAQContent = () => {
    try {
      const saved = localStorage.getItem('faqContent');
      if (saved) {
        setFaqContent(JSON.parse(saved));
      }
    } catch (error) {
      console.error('Erro ao carregar conteúdo do FAQ:', error);
      toast.error('Erro ao carregar conteúdo do FAQ');
    }
  };

  const saveFAQContent = async () => {
    try {
      setSaving(true);
      
      localStorage.setItem('faqContent', JSON.stringify(faqContent));
      window.dispatchEvent(new Event('localStorageChange'));
      
      toast.success(
        language === 'pt' 
          ? 'Conteúdo do FAQ salvo com sucesso!' 
          : 'FAQ content saved successfully!'
      );
    } catch (error) {
      console.error('Erro ao salvar conteúdo do FAQ:', error);
      toast.error('Erro ao salvar conteúdo do FAQ');
    } finally {
      setSaving(false);
    }
  };

  const updateFAQContent = (field: keyof FAQContent, value: string | boolean) => {
    setFaqContent(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const updateCategory = (categoryId: string, field: keyof FAQCategory, value: string | boolean) => {
    setFaqContent(prev => ({
      ...prev,
      categories: prev.categories.map(category => 
        category.id === categoryId ? { ...category, [field]: value } : category
      )
    }));
  };

  const updateQuestion = (categoryId: string, questionId: string, field: keyof FAQQuestion, value: string | boolean) => {
    setFaqContent(prev => ({
      ...prev,
      categories: prev.categories.map(category => 
        category.id === categoryId 
          ? {
              ...category,
              questions: category.questions.map(question =>
                question.id === questionId ? { ...question, [field]: value } : question
              )
            }
          : category
      )
    }));
  };

  const resetToDefault = () => {
    setFaqContent(defaultFAQContent);
    toast.success(
      language === 'pt' 
        ? 'Conteúdo resetado para padrão!' 
        : 'Content reset to default!'
    );
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-white">
            {language === 'pt' ? 'Gerenciador da Seção FAQ' : 'FAQ Section Manager'}
          </h2>
          <p className="text-slate-400">
            {language === 'pt' 
              ? 'Edite o conteúdo da seção FAQ' 
              : 'Edit the FAQ section content'
            }
          </p>
        </div>
        <div className="flex items-center space-x-2">
          <Badge variant={faqContent.active ? 'default' : 'secondary'} className="bg-green-500/20 text-green-400 border-green-500/30">
            {faqContent.active 
              ? (language === 'pt' ? 'Ativo' : 'Active')
              : (language === 'pt' ? 'Inativo' : 'Inactive')
            }
          </Badge>
          <Switch
            checked={faqContent.active}
            onCheckedChange={(checked) => updateFAQContent('active', checked)}
          />
        </div>
      </div>

      {/* Content Form */}
      <Card className="bg-slate-800/50 border-slate-700">
        <CardHeader>
          <CardTitle className="text-white flex items-center">
            <HelpCircle className="h-5 w-5 mr-2" />
            {language === 'pt' ? 'Conteúdo do FAQ' : 'FAQ Content'}
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          {/* Título e Subtítulo */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label className="text-slate-300">
                {language === 'pt' ? 'Título (Português)' : 'Title (Portuguese)'}
              </Label>
              <Input
                value={faqContent.title}
                onChange={(e) => updateFAQContent('title', e.target.value)}
                className="bg-slate-700 border-slate-600 text-white"
                placeholder="Ex: Perguntas Frequentes"
              />
            </div>
            <div className="space-y-2">
              <Label className="text-slate-300">
                {language === 'pt' ? 'Título (Inglês)' : 'Title (English)'}
              </Label>
              <Input
                value={faqContent.title_en}
                onChange={(e) => updateFAQContent('title_en', e.target.value)}
                className="bg-slate-700 border-slate-600 text-white"
                placeholder="Ex: Frequently Asked Questions"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label className="text-slate-300">
                {language === 'pt' ? 'Subtítulo (Português)' : 'Subtitle (Portuguese)'}
              </Label>
              <Input
                value={faqContent.subtitle}
                onChange={(e) => updateFAQContent('subtitle', e.target.value)}
                className="bg-slate-700 border-slate-600 text-white"
                placeholder="Ex: Tire suas dúvidas"
              />
            </div>
            <div className="space-y-2">
              <Label className="text-slate-300">
                {language === 'pt' ? 'Subtítulo (Inglês)' : 'Subtitle (English)'}
              </Label>
              <Input
                value={faqContent.subtitle_en}
                onChange={(e) => updateFAQContent('subtitle_en', e.target.value)}
                className="bg-slate-700 border-slate-600 text-white"
                placeholder="Ex: Get your questions answered"
              />
            </div>
          </div>

          {/* Descrição */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label className="text-slate-300">
                {language === 'pt' ? 'Descrição (Português)' : 'Description (Portuguese)'}
              </Label>
              <Textarea
                value={faqContent.description}
                onChange={(e) => updateFAQContent('description', e.target.value)}
                className="bg-slate-700 border-slate-600 text-white min-h-[120px]"
                placeholder="Descrição do FAQ..."
              />
            </div>
            <div className="space-y-2">
              <Label className="text-slate-300">
                {language === 'pt' ? 'Descrição (Inglês)' : 'Description (English)'}
              </Label>
              <Textarea
                value={faqContent.description_en}
                onChange={(e) => updateFAQContent('description_en', e.target.value)}
                className="bg-slate-700 border-slate-600 text-white min-h-[120px]"
                placeholder="FAQ description..."
              />
            </div>
          </div>
        </CardContent>
      </Card>

      {/* FAQ Categories */}
      <Card className="bg-slate-800/50 border-slate-700">
        <CardHeader>
          <CardTitle className="text-white flex items-center">
            <HelpCircle className="h-5 w-5 mr-2" />
            {language === 'pt' ? 'Categorias FAQ' : 'FAQ Categories'}
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          {faqContent.categories.map((category) => (
            <div key={category.id} className="p-4 bg-slate-700/50 rounded-lg border border-slate-600">
              <div className="flex items-center justify-between mb-4">
                <h4 className="text-white font-medium">{category.title}</h4>
                <Switch
                  checked={category.active}
                  onCheckedChange={(checked) => updateCategory(category.id, 'active', checked)}
                />
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                <div className="space-y-2">
                  <Label className="text-slate-300">
                    {language === 'pt' ? 'Título (PT)' : 'Title (PT)'}
                  </Label>
                  <Input
                    value={category.title}
                    onChange={(e) => updateCategory(category.id, 'title', e.target.value)}
                    className="bg-slate-600 border-slate-500 text-white"
                    placeholder="Título da categoria"
                  />
                </div>
                <div className="space-y-2">
                  <Label className="text-slate-300">
                    {language === 'pt' ? 'Título (EN)' : 'Title (EN)'}
                  </Label>
                  <Input
                    value={category.title_en}
                    onChange={(e) => updateCategory(category.id, 'title_en', e.target.value)}
                    className="bg-slate-600 border-slate-500 text-white"
                    placeholder="Category title"
                  />
                </div>
              </div>

              {/* Questions */}
              <div className="space-y-4">
                <h5 className="text-slate-300 font-medium">
                  {language === 'pt' ? 'Perguntas' : 'Questions'}
                </h5>
                {category.questions.map((question) => (
                  <div key={question.id} className="p-3 bg-slate-600/50 rounded border border-slate-500">
                    <div className="flex items-center justify-between mb-3">
                      <h6 className="text-white text-sm font-medium">{question.question}</h6>
                      <Switch
                        checked={question.active}
                        onCheckedChange={(checked) => updateQuestion(category.id, question.id, 'active', checked)}
                      />
                    </div>
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                      <div className="space-y-2">
                        <Label className="text-slate-400 text-xs">
                          {language === 'pt' ? 'Pergunta (PT)' : 'Question (PT)'}
                        </Label>
                        <Input
                          value={question.question}
                          onChange={(e) => updateQuestion(category.id, question.id, 'question', e.target.value)}
                          className="bg-slate-500 border-slate-400 text-white text-sm"
                          placeholder="Pergunta"
                        />
                      </div>
                      <div className="space-y-2">
                        <Label className="text-slate-400 text-xs">
                          {language === 'pt' ? 'Pergunta (EN)' : 'Question (EN)'}
                        </Label>
                        <Input
                          value={question.question_en}
                          onChange={(e) => updateQuestion(category.id, question.id, 'question_en', e.target.value)}
                          className="bg-slate-500 border-slate-400 text-white text-sm"
                          placeholder="Question"
                        />
                      </div>
                    </div>
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3 mt-3">
                      <div className="space-y-2">
                        <Label className="text-slate-400 text-xs">
                          {language === 'pt' ? 'Resposta (PT)' : 'Answer (PT)'}
                        </Label>
                        <Textarea
                          value={question.answer}
                          onChange={(e) => updateQuestion(category.id, question.id, 'answer', e.target.value)}
                          className="bg-slate-500 border-slate-400 text-white text-sm min-h-[80px]"
                          placeholder="Resposta"
                        />
                      </div>
                      <div className="space-y-2">
                        <Label className="text-slate-400 text-xs">
                          {language === 'pt' ? 'Resposta (EN)' : 'Answer (EN)'}
                        </Label>
                        <Textarea
                          value={question.answer_en}
                          onChange={(e) => updateQuestion(category.id, question.id, 'answer_en', e.target.value)}
                          className="bg-slate-500 border-slate-400 text-white text-sm min-h-[80px]"
                          placeholder="Answer"
                        />
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </CardContent>
      </Card>

      {/* Actions */}
      <div className="flex items-center justify-between pt-6">
        <Button
          onClick={resetToDefault}
          variant="outline"
          className="border-slate-600 text-slate-300 hover:bg-slate-700"
        >
          <RefreshCw className="h-4 w-4 mr-2" />
          {language === 'pt' ? 'Resetar' : 'Reset'}
        </Button>
        
        <Button
          onClick={saveFAQContent}
          disabled={saving}
          className="bg-green-600 hover:bg-green-700 text-white"
        >
          {saving ? (
            <svg className="animate-spin h-4 w-4 mr-2" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
            </svg>
          ) : (
            <Save className="h-4 w-4 mr-2" />
          )}
          {saving 
            ? (language === 'pt' ? 'Salvando...' : 'Saving...')
            : (language === 'pt' ? 'Salvar' : 'Save')
          }
        </Button>
      </div>
    </div>
  );
}

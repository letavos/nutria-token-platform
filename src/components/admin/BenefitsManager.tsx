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
  Heart,
  DollarSign,
  Gift,
  Gamepad2,
  Image,
  Users,
  Shield
} from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';
import { toast } from 'sonner';

interface Benefit {
  id: string;
  title: string;
  title_en: string;
  description: string;
  description_en: string;
  icon: string;
  active: boolean;
}

interface BenefitsContent {
  title: string;
  title_en: string;
  subtitle: string;
  subtitle_en: string;
  benefits: Benefit[];
  active: boolean;
}

const defaultBenefits: Benefit[] = [
  {
    id: 'hunger',
    title: 'Combate à Fome',
    title_en: 'Hunger Fighting',
    description: 'Parte de nossas taxas são destinadas a ONGs de combate à fome, criando impacto social real.',
    description_en: 'Part of our fees are directed to hunger-fighting NGOs, creating real social impact.',
    icon: 'heart',
    active: true
  },
  {
    id: 'lowCost',
    title: 'Baixo Custo',
    title_en: 'Low Cost',
    description: 'Transações com taxas mínimas, tornando o Nutria acessível para todos.',
    description_en: 'Transactions with minimal fees, making Nutria accessible to everyone.',
    icon: 'dollar-sign',
    active: true
  },
  {
    id: 'rewards',
    title: 'Sistema de Recompensas',
    title_en: 'Rewards System',
    description: 'Ganhe tokens completando missões, participando da comunidade e jogando.',
    description_en: 'Earn tokens by completing missions, participating in the community and playing.',
    icon: 'gift',
    active: true
  },
  {
    id: 'gamification',
    title: 'Gamificação',
    title_en: 'Gamification',
    description: 'Aprenda sobre criptomoedas de forma divertida através de jogos e desafios.',
    description_en: 'Learn about cryptocurrencies in a fun way through games and challenges.',
    icon: 'gamepad2',
    active: true
  },
  {
    id: 'nfts',
    title: 'Coleção NFT Exclusiva',
    title_en: 'Exclusive NFT Collection',
    description: 'Acesse NFTs únicos e colecionáveis com benefícios especiais na plataforma.',
    description_en: 'Access unique and collectible NFTs with special benefits on the platform.',
    icon: 'image',
    active: true
  },
  {
    id: 'governance',
    title: 'Governança Comunitária',
    title_en: 'Community Governance',
    description: 'Participe das decisões importantes do projeto através do sistema de votação.',
    description_en: 'Participate in important project decisions through the voting system.',
    icon: 'users',
    active: true
  }
];

const defaultBenefitsContent: BenefitsContent = {
  title: 'Por que escolher Nutria Token?',
  title_en: 'Why choose Nutria Token?',
  subtitle: 'Vantagens exclusivas',
  subtitle_en: 'Exclusive advantages',
  benefits: defaultBenefits,
  active: true
};

export default function BenefitsManager() {
  const { t, language } = useLanguage();
  const [benefitsContent, setBenefitsContent] = useState<BenefitsContent>(defaultBenefitsContent);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    loadBenefitsContent();
  }, []);

  const loadBenefitsContent = () => {
    try {
      const saved = localStorage.getItem('benefitsContent');
      if (saved) {
        setBenefitsContent(JSON.parse(saved));
      }
    } catch (error) {
      console.error('Erro ao carregar conteúdo dos Benefits:', error);
      toast.error('Erro ao carregar conteúdo dos Benefits');
    }
  };

  const saveBenefitsContent = async () => {
    try {
      setSaving(true);
      
      localStorage.setItem('benefitsContent', JSON.stringify(benefitsContent));
      window.dispatchEvent(new Event('localStorageChange'));
      
      toast.success(
        language === 'pt' 
          ? 'Conteúdo dos Benefits salvo com sucesso!' 
          : 'Benefits content saved successfully!'
      );
    } catch (error) {
      console.error('Erro ao salvar conteúdo dos Benefits:', error);
      toast.error('Erro ao salvar conteúdo dos Benefits');
    } finally {
      setSaving(false);
    }
  };

  const updateBenefitsContent = (field: keyof BenefitsContent, value: string | boolean | Benefit[]) => {
    setBenefitsContent(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const updateBenefit = (benefitId: string, field: keyof Benefit, value: string | boolean) => {
    setBenefitsContent(prev => ({
      ...prev,
      benefits: prev.benefits.map(benefit => 
        benefit.id === benefitId ? { ...benefit, [field]: value } : benefit
      )
    }));
  };

  const resetToDefault = () => {
    setBenefitsContent(defaultBenefitsContent);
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
            {language === 'pt' ? 'Gerenciador da Seção Benefits' : 'Benefits Section Manager'}
          </h2>
          <p className="text-slate-400">
            {language === 'pt' 
              ? 'Edite o conteúdo da seção Benefícios' 
              : 'Edit the Benefits section content'
            }
          </p>
        </div>
        <div className="flex items-center space-x-2">
          <Badge variant={benefitsContent.active ? 'default' : 'secondary'} className="bg-green-500/20 text-green-400 border-green-500/30">
            {benefitsContent.active 
              ? (language === 'pt' ? 'Ativo' : 'Active')
              : (language === 'pt' ? 'Inativo' : 'Inactive')
            }
          </Badge>
          <Switch
            checked={benefitsContent.active}
            onCheckedChange={(checked) => updateBenefitsContent('active', checked)}
          />
        </div>
      </div>

      {/* Content Form */}
      <Card className="bg-slate-800/50 border-slate-700">
        <CardHeader>
          <CardTitle className="text-white flex items-center">
            <FileText className="h-5 w-5 mr-2" />
            {language === 'pt' ? 'Conteúdo Principal' : 'Main Content'}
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
                value={benefitsContent.title}
                onChange={(e) => updateBenefitsContent('title', e.target.value)}
                className="bg-slate-700 border-slate-600 text-white"
                placeholder="Ex: Por que escolher Nutria Token?"
              />
            </div>
            <div className="space-y-2">
              <Label className="text-slate-300">
                {language === 'pt' ? 'Título (Inglês)' : 'Title (English)'}
              </Label>
              <Input
                value={benefitsContent.title_en}
                onChange={(e) => updateBenefitsContent('title_en', e.target.value)}
                className="bg-slate-700 border-slate-600 text-white"
                placeholder="Ex: Why choose Nutria Token?"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label className="text-slate-300">
                {language === 'pt' ? 'Subtítulo (Português)' : 'Subtitle (Portuguese)'}
              </Label>
              <Input
                value={benefitsContent.subtitle}
                onChange={(e) => updateBenefitsContent('subtitle', e.target.value)}
                className="bg-slate-700 border-slate-600 text-white"
                placeholder="Ex: Vantagens exclusivas"
              />
            </div>
            <div className="space-y-2">
              <Label className="text-slate-300">
                {language === 'pt' ? 'Subtítulo (Inglês)' : 'Subtitle (English)'}
              </Label>
              <Input
                value={benefitsContent.subtitle_en}
                onChange={(e) => updateBenefitsContent('subtitle_en', e.target.value)}
                className="bg-slate-700 border-slate-600 text-white"
                placeholder="Ex: Exclusive advantages"
              />
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Benefits */}
      <Card className="bg-slate-800/50 border-slate-700">
        <CardHeader>
          <CardTitle className="text-white flex items-center">
            <Heart className="h-5 w-5 mr-2" />
            {language === 'pt' ? 'Benefícios' : 'Benefits'}
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          {benefitsContent.benefits.map((benefit, index) => (
            <div key={benefit.id} className="p-4 border border-slate-600 rounded-lg space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="text-lg font-semibold text-white">
                  {language === 'pt' ? `Benefício ${index + 1}` : `Benefit ${index + 1}`}
                </h3>
                <div className="flex items-center space-x-2">
                  <Badge variant={benefit.active ? 'default' : 'secondary'} className="bg-green-500/20 text-green-400 border-green-500/30">
                    {benefit.active 
                      ? (language === 'pt' ? 'Ativo' : 'Active')
                      : (language === 'pt' ? 'Inativo' : 'Inactive')
                    }
                  </Badge>
                  <Switch
                    checked={benefit.active}
                    onCheckedChange={(checked) => updateBenefit(benefit.id, 'active', checked)}
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label className="text-slate-300">
                    {language === 'pt' ? 'Título (Português)' : 'Title (Portuguese)'}
                  </Label>
                  <Input
                    value={benefit.title}
                    onChange={(e) => updateBenefit(benefit.id, 'title', e.target.value)}
                    className="bg-slate-700 border-slate-600 text-white"
                    placeholder="Título do benefício..."
                  />
                </div>
                <div className="space-y-2">
                  <Label className="text-slate-300">
                    {language === 'pt' ? 'Título (Inglês)' : 'Title (English)'}
                  </Label>
                  <Input
                    value={benefit.title_en}
                    onChange={(e) => updateBenefit(benefit.id, 'title_en', e.target.value)}
                    className="bg-slate-700 border-slate-600 text-white"
                    placeholder="Benefit title..."
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label className="text-slate-300">
                    {language === 'pt' ? 'Descrição (Português)' : 'Description (Portuguese)'}
                  </Label>
                  <Textarea
                    value={benefit.description}
                    onChange={(e) => updateBenefit(benefit.id, 'description', e.target.value)}
                    className="bg-slate-700 border-slate-600 text-white min-h-[80px]"
                    placeholder="Descrição do benefício..."
                  />
                </div>
                <div className="space-y-2">
                  <Label className="text-slate-300">
                    {language === 'pt' ? 'Descrição (Inglês)' : 'Description (English)'}
                  </Label>
                  <Textarea
                    value={benefit.description_en}
                    onChange={(e) => updateBenefit(benefit.id, 'description_en', e.target.value)}
                    className="bg-slate-700 border-slate-600 text-white min-h-[80px]"
                    placeholder="Benefit description..."
                  />
                </div>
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
          onClick={saveBenefitsContent}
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

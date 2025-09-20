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
  Eye,
  Globe
} from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';
import { toast } from 'sonner';

interface HeroContent {
  title: string;
  title_en: string;
  subtitle: string;
  subtitle_en: string;
  description: string;
  description_en: string;
  cta_primary: string;
  cta_primary_en: string;
  cta_secondary: string;
  cta_secondary_en: string;
  cta_game: string;
  cta_game_en: string;
  stats_supply: string;
  stats_supply_en: string;
  stats_airdrop: string;
  stats_airdrop_en: string;
  stats_presale: string;
  stats_presale_en: string;
  active: boolean;
}

const defaultHeroContent: HeroContent = {
  title: 'Nutria',
  title_en: 'Nutria',
  subtitle: 'O token que alimenta o futuro.',
  subtitle_en: 'The token that feeds the future.',
  description: 'Uma criptomoeda com propósito: combater a fome, enquanto você participa de um ecossistema com NFTs, jogo e recompensas.',
  description_en: 'A cryptocurrency with purpose: fighting hunger, while you participate in an ecosystem with NFTs, games and rewards.',
  cta_primary: 'Participar do Airdrop',
  cta_primary_en: 'Join Airdrop',
  cta_secondary: 'Ver Whitepaper',
  cta_secondary_en: 'View Whitepaper',
  cta_game: 'Nutria Game',
  cta_game_en: 'Nutria Game',
  stats_supply: 'Supply Total',
  stats_supply_en: 'Total Supply',
  stats_airdrop: 'Airdrop',
  stats_airdrop_en: 'Airdrop',
  stats_presale: 'Pré-venda',
  stats_presale_en: 'Presale',
  active: true
};

export default function HeroManager() {
  const { t, language } = useLanguage();
  const [heroContent, setHeroContent] = useState<HeroContent>(defaultHeroContent);
  const [loading, setLoading] = useState(false);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    loadHeroContent();
  }, []);

  const loadHeroContent = () => {
    try {
      const saved = localStorage.getItem('heroContent');
      if (saved) {
        setHeroContent(JSON.parse(saved));
      }
    } catch (error) {
      console.error('Erro ao carregar conteúdo do Hero:', error);
      toast.error('Erro ao carregar conteúdo do Hero');
    }
  };

  const saveHeroContent = async () => {
    try {
      setSaving(true);
      
      // Salvar no localStorage
      localStorage.setItem('heroContent', JSON.stringify(heroContent));
      
      // Disparar evento para atualizar a home
      window.dispatchEvent(new Event('localStorageChange'));
      
      toast.success(
        language === 'pt' 
          ? 'Conteúdo do Hero salvo com sucesso!' 
          : 'Hero content saved successfully!'
      );
    } catch (error) {
      console.error('Erro ao salvar conteúdo do Hero:', error);
      toast.error('Erro ao salvar conteúdo do Hero');
    } finally {
      setSaving(false);
    }
  };

  const updateHeroContent = (field: keyof HeroContent, value: string | boolean) => {
    setHeroContent(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const resetToDefault = () => {
    setHeroContent(defaultHeroContent);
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
            {language === 'pt' ? 'Gerenciador da Seção Hero' : 'Hero Section Manager'}
          </h2>
          <p className="text-slate-400">
            {language === 'pt' 
              ? 'Edite o conteúdo da seção principal do site' 
              : 'Edit the main section content of the website'
            }
          </p>
        </div>
        <div className="flex items-center space-x-2">
          <Badge variant={heroContent.active ? 'default' : 'secondary'} className="bg-green-500/20 text-green-400 border-green-500/30">
            {heroContent.active 
              ? (language === 'pt' ? 'Ativo' : 'Active')
              : (language === 'pt' ? 'Inativo' : 'Inactive')
            }
          </Badge>
          <Switch
            checked={heroContent.active}
            onCheckedChange={(checked) => updateHeroContent('active', checked)}
          />
        </div>
      </div>

      {/* Content Form */}
      <Card className="bg-slate-800/50 border-slate-700">
        <CardHeader>
          <CardTitle className="text-white flex items-center">
            <FileText className="h-5 w-5 mr-2" />
            {language === 'pt' ? 'Conteúdo do Hero' : 'Hero Content'}
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          {/* Título */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label className="text-slate-300">
                {language === 'pt' ? 'Título (Português)' : 'Title (Portuguese)'}
              </Label>
              <Input
                value={heroContent.title}
                onChange={(e) => updateHeroContent('title', e.target.value)}
                className="bg-slate-700 border-slate-600 text-white"
                placeholder="Ex: Nutria"
              />
            </div>
            <div className="space-y-2">
              <Label className="text-slate-300">
                {language === 'pt' ? 'Título (Inglês)' : 'Title (English)'}
              </Label>
              <Input
                value={heroContent.title_en}
                onChange={(e) => updateHeroContent('title_en', e.target.value)}
                className="bg-slate-700 border-slate-600 text-white"
                placeholder="Ex: Nutria"
              />
            </div>
          </div>

          {/* Subtítulo */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label className="text-slate-300">
                {language === 'pt' ? 'Subtítulo (Português)' : 'Subtitle (Portuguese)'}
              </Label>
              <Input
                value={heroContent.subtitle}
                onChange={(e) => updateHeroContent('subtitle', e.target.value)}
                className="bg-slate-700 border-slate-600 text-white"
                placeholder="Ex: O token que alimenta o futuro."
              />
            </div>
            <div className="space-y-2">
              <Label className="text-slate-300">
                {language === 'pt' ? 'Subtítulo (Inglês)' : 'Subtitle (English)'}
              </Label>
              <Input
                value={heroContent.subtitle_en}
                onChange={(e) => updateHeroContent('subtitle_en', e.target.value)}
                className="bg-slate-700 border-slate-600 text-white"
                placeholder="Ex: The token that feeds the future."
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
                value={heroContent.description}
                onChange={(e) => updateHeroContent('description', e.target.value)}
                className="bg-slate-700 border-slate-600 text-white min-h-[100px]"
                placeholder="Descrição da seção hero..."
              />
            </div>
            <div className="space-y-2">
              <Label className="text-slate-300">
                {language === 'pt' ? 'Descrição (Inglês)' : 'Description (English)'}
              </Label>
              <Textarea
                value={heroContent.description_en}
                onChange={(e) => updateHeroContent('description_en', e.target.value)}
                className="bg-slate-700 border-slate-600 text-white min-h-[100px]"
                placeholder="Hero section description..."
              />
            </div>
          </div>

          {/* Botões CTA */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-white">
              {language === 'pt' ? 'Botões de Ação' : 'Call to Action Buttons'}
            </h3>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label className="text-slate-300">
                  {language === 'pt' ? 'Botão Principal (PT)' : 'Primary Button (PT)'}
                </Label>
                <Input
                  value={heroContent.cta_primary}
                  onChange={(e) => updateHeroContent('cta_primary', e.target.value)}
                  className="bg-slate-700 border-slate-600 text-white"
                  placeholder="Ex: Participar do Airdrop"
                />
              </div>
              <div className="space-y-2">
                <Label className="text-slate-300">
                  {language === 'pt' ? 'Botão Principal (EN)' : 'Primary Button (EN)'}
                </Label>
                <Input
                  value={heroContent.cta_primary_en}
                  onChange={(e) => updateHeroContent('cta_primary_en', e.target.value)}
                  className="bg-slate-700 border-slate-600 text-white"
                  placeholder="Ex: Join Airdrop"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label className="text-slate-300">
                  {language === 'pt' ? 'Botão Secundário (PT)' : 'Secondary Button (PT)'}
                </Label>
                <Input
                  value={heroContent.cta_secondary}
                  onChange={(e) => updateHeroContent('cta_secondary', e.target.value)}
                  className="bg-slate-700 border-slate-600 text-white"
                  placeholder="Ex: Ver Whitepaper"
                />
              </div>
              <div className="space-y-2">
                <Label className="text-slate-300">
                  {language === 'pt' ? 'Botão Secundário (EN)' : 'Secondary Button (EN)'}
                </Label>
                <Input
                  value={heroContent.cta_secondary_en}
                  onChange={(e) => updateHeroContent('cta_secondary_en', e.target.value)}
                  className="bg-slate-700 border-slate-600 text-white"
                  placeholder="Ex: View Whitepaper"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label className="text-slate-300">
                  {language === 'pt' ? 'Botão Jogo (PT)' : 'Game Button (PT)'}
                </Label>
                <Input
                  value={heroContent.cta_game}
                  onChange={(e) => updateHeroContent('cta_game', e.target.value)}
                  className="bg-slate-700 border-slate-600 text-white"
                  placeholder="Ex: Nutria Game"
                />
              </div>
              <div className="space-y-2">
                <Label className="text-slate-300">
                  {language === 'pt' ? 'Botão Jogo (EN)' : 'Game Button (EN)'}
                </Label>
                <Input
                  value={heroContent.cta_game_en}
                  onChange={(e) => updateHeroContent('cta_game_en', e.target.value)}
                  className="bg-slate-700 border-slate-600 text-white"
                  placeholder="Ex: Nutria Game"
                />
              </div>
            </div>
          </div>

          {/* Estatísticas */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-white">
              {language === 'pt' ? 'Estatísticas' : 'Statistics'}
            </h3>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label className="text-slate-300">
                  {language === 'pt' ? 'Supply Total (PT)' : 'Total Supply (PT)'}
                </Label>
                <Input
                  value={heroContent.stats_supply}
                  onChange={(e) => updateHeroContent('stats_supply', e.target.value)}
                  className="bg-slate-700 border-slate-600 text-white"
                  placeholder="Ex: Supply Total"
                />
              </div>
              <div className="space-y-2">
                <Label className="text-slate-300">
                  {language === 'pt' ? 'Supply Total (EN)' : 'Total Supply (EN)'}
                </Label>
                <Input
                  value={heroContent.stats_supply_en}
                  onChange={(e) => updateHeroContent('stats_supply_en', e.target.value)}
                  className="bg-slate-700 border-slate-600 text-white"
                  placeholder="Ex: Total Supply"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label className="text-slate-300">
                  {language === 'pt' ? 'Airdrop (PT)' : 'Airdrop (PT)'}
                </Label>
                <Input
                  value={heroContent.stats_airdrop}
                  onChange={(e) => updateHeroContent('stats_airdrop', e.target.value)}
                  className="bg-slate-700 border-slate-600 text-white"
                  placeholder="Ex: Airdrop"
                />
              </div>
              <div className="space-y-2">
                <Label className="text-slate-300">
                  {language === 'pt' ? 'Airdrop (EN)' : 'Airdrop (EN)'}
                </Label>
                <Input
                  value={heroContent.stats_airdrop_en}
                  onChange={(e) => updateHeroContent('stats_airdrop_en', e.target.value)}
                  className="bg-slate-700 border-slate-600 text-white"
                  placeholder="Ex: Airdrop"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label className="text-slate-300">
                  {language === 'pt' ? 'Pré-venda (PT)' : 'Presale (PT)'}
                </Label>
                <Input
                  value={heroContent.stats_presale}
                  onChange={(e) => updateHeroContent('stats_presale', e.target.value)}
                  className="bg-slate-700 border-slate-600 text-white"
                  placeholder="Ex: Pré-venda"
                />
              </div>
              <div className="space-y-2">
                <Label className="text-slate-300">
                  {language === 'pt' ? 'Pré-venda (EN)' : 'Presale (EN)'}
                </Label>
                <Input
                  value={heroContent.stats_presale_en}
                  onChange={(e) => updateHeroContent('stats_presale_en', e.target.value)}
                  className="bg-slate-700 border-slate-600 text-white"
                  placeholder="Ex: Presale"
                />
              </div>
            </div>
          </div>

          {/* Actions */}
          <div className="flex items-center justify-between pt-6 border-t border-slate-700">
            <Button
              onClick={resetToDefault}
              variant="outline"
              className="border-slate-600 text-slate-300 hover:bg-slate-700"
            >
              <RefreshCw className="h-4 w-4 mr-2" />
              {language === 'pt' ? 'Resetar' : 'Reset'}
            </Button>
            
            <Button
              onClick={saveHeroContent}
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
        </CardContent>
      </Card>
    </div>
  );
}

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
  Gamepad2
} from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';
import { toast } from 'sonner';

interface GameFeature {
  id: string;
  title: string;
  title_en: string;
  description: string;
  description_en: string;
  icon: string;
  active: boolean;
}

interface GameStat {
  id: string;
  label: string;
  label_en: string;
  value: string;
  icon: string;
  active: boolean;
}

interface GameUpgrade {
  id: string;
  name: string;
  name_en: string;
  level: number;
  multiplier: string;
  price: string;
  price_en: string;
  active: boolean;
}

interface GameContent {
  title: string;
  title_en: string;
  subtitle: string;
  subtitle_en: string;
  description: string;
  description_en: string;
  features: GameFeature[];
  stats: GameStat[];
  upgrades: GameUpgrade[];
  active: boolean;
}

const defaultGameContent: GameContent = {
  title: 'Nutria Game',
  title_en: 'Nutria Game',
  subtitle: 'Jogue e ganhe tokens',
  subtitle_en: 'Play and earn tokens',
  description: 'Um jogo divertido onde você pode ganhar tokens Nutria completando missões e desafios.',
  description_en: 'A fun game where you can earn Nutria tokens by completing missions and challenges.',
  features: [
    {
      id: 'free-game',
      title: 'Jogo Gratuito',
      title_en: 'Free Game',
      description: 'Jogue sem custos e ganhe tokens reais',
      description_en: 'Play for free and earn real tokens',
      icon: 'gamepad2',
      active: true
    },
    {
      id: 'earn-tokens',
      title: 'Ganhe Tokens',
      title_en: 'Earn Tokens',
      description: 'Complete missões e ganhe NTR tokens',
      description_en: 'Complete missions and earn NTR tokens',
      icon: 'coins',
      active: true
    },
    {
      id: 'upgrades-skins',
      title: 'Upgrades e Skins',
      title_en: 'Upgrades and Skins',
      description: 'Personalize seu personagem com upgrades únicos',
      description_en: 'Customize your character with unique upgrades',
      icon: 'star',
      active: true
    },
    {
      id: 'daily-challenges',
      title: 'Desafios Diários',
      title_en: 'Daily Challenges',
      description: 'Complete desafios diários para ganhar bônus',
      description_en: 'Complete daily challenges to earn bonuses',
      icon: 'trophy',
      active: true
    }
  ],
  stats: [
    {
      id: 'active-players',
      label: 'Jogadores Ativos',
      label_en: 'Active Players',
      value: '25K+',
      icon: 'users',
      active: true
    },
    {
      id: 'tokens-distributed',
      label: 'Tokens Distribuídos',
      label_en: 'Tokens Distributed',
      value: '50M NTR',
      icon: 'coins',
      active: true
    },
    {
      id: 'global-ranking',
      label: 'Ranking Global',
      label_en: 'Global Ranking',
      value: 'Top 100',
      icon: 'trophy',
      active: true
    },
    {
      id: 'monthly-growth',
      label: 'Crescimento Mensal',
      label_en: 'Monthly Growth',
      value: '+200%',
      icon: 'trending-up',
      active: true
    }
  ],
  upgrades: [
    {
      id: 'basic-nutria',
      name: 'Nutria Básico',
      name_en: 'Basic Nutria',
      level: 1,
      multiplier: '1x',
      price: 'Grátis',
      price_en: 'Free',
      active: true
    },
    {
      id: 'golden-nutria',
      name: 'Nutria Dourado',
      name_en: 'Golden Nutria',
      level: 10,
      multiplier: '2x',
      price: '1,000 NTR',
      price_en: '1,000 NTR',
      active: true
    },
    {
      id: 'diamond-nutria',
      name: 'Nutria Diamante',
      name_en: 'Diamond Nutria',
      level: 25,
      multiplier: '5x',
      price: '10,000 NTR',
      price_en: '10,000 NTR',
      active: true
    },
    {
      id: 'legendary-nutria',
      name: 'Nutria Lendário',
      name_en: 'Legendary Nutria',
      level: 50,
      multiplier: '10x',
      price: '100,000 NTR',
      price_en: '100,000 NTR',
      active: true
    }
  ],
  active: true
};

export default function GameManager() {
  const { t, language } = useLanguage();
  const [gameContent, setGameContent] = useState<GameContent>(defaultGameContent);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    loadGameContent();
  }, []);

  const loadGameContent = () => {
    try {
      const saved = localStorage.getItem('gameContent');
      if (saved) {
        setGameContent(JSON.parse(saved));
      }
    } catch (error) {
      console.error('Erro ao carregar conteúdo do Game:', error);
      toast.error('Erro ao carregar conteúdo do Game');
    }
  };

  const saveGameContent = async () => {
    try {
      setSaving(true);
      
      localStorage.setItem('gameContent', JSON.stringify(gameContent));
      window.dispatchEvent(new Event('localStorageChange'));
      
      toast.success(
        language === 'pt' 
          ? 'Conteúdo do Game salvo com sucesso!' 
          : 'Game content saved successfully!'
      );
    } catch (error) {
      console.error('Erro ao salvar conteúdo do Game:', error);
      toast.error('Erro ao salvar conteúdo do Game');
    } finally {
      setSaving(false);
    }
  };

  const updateGameContent = (field: keyof GameContent, value: string | boolean) => {
    setGameContent(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const updateFeature = (featureId: string, field: keyof GameFeature, value: string | boolean) => {
    setGameContent(prev => ({
      ...prev,
      features: prev.features.map(feature => 
        feature.id === featureId ? { ...feature, [field]: value } : feature
      )
    }));
  };

  const updateStat = (statId: string, field: keyof GameStat, value: string | boolean) => {
    setGameContent(prev => ({
      ...prev,
      stats: prev.stats.map(stat => 
        stat.id === statId ? { ...stat, [field]: value } : stat
      )
    }));
  };

  const updateUpgrade = (upgradeId: string, field: keyof GameUpgrade, value: string | boolean | number) => {
    setGameContent(prev => ({
      ...prev,
      upgrades: prev.upgrades.map(upgrade => 
        upgrade.id === upgradeId ? { ...upgrade, [field]: value } : upgrade
      )
    }));
  };

  const resetToDefault = () => {
    setGameContent(defaultGameContent);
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
            {language === 'pt' ? 'Gerenciador da Seção Game' : 'Game Section Manager'}
          </h2>
          <p className="text-slate-400">
            {language === 'pt' 
              ? 'Edite o conteúdo da seção Jogo' 
              : 'Edit the Game section content'
            }
          </p>
        </div>
        <div className="flex items-center space-x-2">
          <Badge variant={gameContent.active ? 'default' : 'secondary'} className="bg-green-500/20 text-green-400 border-green-500/30">
            {gameContent.active 
              ? (language === 'pt' ? 'Ativo' : 'Active')
              : (language === 'pt' ? 'Inativo' : 'Inactive')
            }
          </Badge>
          <Switch
            checked={gameContent.active}
            onCheckedChange={(checked) => updateGameContent('active', checked)}
          />
        </div>
      </div>

      {/* Content Form */}
      <Card className="bg-slate-800/50 border-slate-700">
        <CardHeader>
          <CardTitle className="text-white flex items-center">
            <Gamepad2 className="h-5 w-5 mr-2" />
            {language === 'pt' ? 'Conteúdo do Game' : 'Game Content'}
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
                value={gameContent.title}
                onChange={(e) => updateGameContent('title', e.target.value)}
                className="bg-slate-700 border-slate-600 text-white"
                placeholder="Ex: Nutria Game"
              />
            </div>
            <div className="space-y-2">
              <Label className="text-slate-300">
                {language === 'pt' ? 'Título (Inglês)' : 'Title (English)'}
              </Label>
              <Input
                value={gameContent.title_en}
                onChange={(e) => updateGameContent('title_en', e.target.value)}
                className="bg-slate-700 border-slate-600 text-white"
                placeholder="Ex: Nutria Game"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label className="text-slate-300">
                {language === 'pt' ? 'Subtítulo (Português)' : 'Subtitle (Portuguese)'}
              </Label>
              <Input
                value={gameContent.subtitle}
                onChange={(e) => updateGameContent('subtitle', e.target.value)}
                className="bg-slate-700 border-slate-600 text-white"
                placeholder="Ex: Jogue e ganhe tokens"
              />
            </div>
            <div className="space-y-2">
              <Label className="text-slate-300">
                {language === 'pt' ? 'Subtítulo (Inglês)' : 'Subtitle (English)'}
              </Label>
              <Input
                value={gameContent.subtitle_en}
                onChange={(e) => updateGameContent('subtitle_en', e.target.value)}
                className="bg-slate-700 border-slate-600 text-white"
                placeholder="Ex: Play and earn tokens"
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
                value={gameContent.description}
                onChange={(e) => updateGameContent('description', e.target.value)}
                className="bg-slate-700 border-slate-600 text-white min-h-[120px]"
                placeholder="Descrição do jogo..."
              />
            </div>
            <div className="space-y-2">
              <Label className="text-slate-300">
                {language === 'pt' ? 'Descrição (Inglês)' : 'Description (English)'}
              </Label>
              <Textarea
                value={gameContent.description_en}
                onChange={(e) => updateGameContent('description_en', e.target.value)}
                className="bg-slate-700 border-slate-600 text-white min-h-[120px]"
                placeholder="Game description..."
              />
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Game Features */}
      <Card className="bg-slate-800/50 border-slate-700">
        <CardHeader>
          <CardTitle className="text-white flex items-center">
            <Gamepad2 className="h-5 w-5 mr-2" />
            {language === 'pt' ? 'Características do Jogo' : 'Game Features'}
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          {gameContent.features.map((feature) => (
            <div key={feature.id} className="p-4 bg-slate-700/50 rounded-lg border border-slate-600">
              <div className="flex items-center justify-between mb-4">
                <h4 className="text-white font-medium">{feature.title}</h4>
                <Switch
                  checked={feature.active}
                  onCheckedChange={(checked) => updateFeature(feature.id, 'active', checked)}
                />
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label className="text-slate-300">
                    {language === 'pt' ? 'Título (PT)' : 'Title (PT)'}
                  </Label>
                  <Input
                    value={feature.title}
                    onChange={(e) => updateFeature(feature.id, 'title', e.target.value)}
                    className="bg-slate-600 border-slate-500 text-white"
                    placeholder="Título da característica"
                  />
                </div>
                <div className="space-y-2">
                  <Label className="text-slate-300">
                    {language === 'pt' ? 'Título (EN)' : 'Title (EN)'}
                  </Label>
                  <Input
                    value={feature.title_en}
                    onChange={(e) => updateFeature(feature.id, 'title_en', e.target.value)}
                    className="bg-slate-600 border-slate-500 text-white"
                    placeholder="Feature title"
                  />
                </div>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
                <div className="space-y-2">
                  <Label className="text-slate-300">
                    {language === 'pt' ? 'Descrição (PT)' : 'Description (PT)'}
                  </Label>
                  <Textarea
                    value={feature.description}
                    onChange={(e) => updateFeature(feature.id, 'description', e.target.value)}
                    className="bg-slate-600 border-slate-500 text-white min-h-[80px]"
                    placeholder="Descrição da característica"
                  />
                </div>
                <div className="space-y-2">
                  <Label className="text-slate-300">
                    {language === 'pt' ? 'Descrição (EN)' : 'Description (EN)'}
                  </Label>
                  <Textarea
                    value={feature.description_en}
                    onChange={(e) => updateFeature(feature.id, 'description_en', e.target.value)}
                    className="bg-slate-600 border-slate-500 text-white min-h-[80px]"
                    placeholder="Feature description"
                  />
                </div>
              </div>
            </div>
          ))}
        </CardContent>
      </Card>

      {/* Game Stats */}
      <Card className="bg-slate-800/50 border-slate-700">
        <CardHeader>
          <CardTitle className="text-white flex items-center">
            <Gamepad2 className="h-5 w-5 mr-2" />
            {language === 'pt' ? 'Estatísticas do Jogo' : 'Game Statistics'}
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          {gameContent.stats.map((stat) => (
            <div key={stat.id} className="p-4 bg-slate-700/50 rounded-lg border border-slate-600">
              <div className="flex items-center justify-between mb-4">
                <h4 className="text-white font-medium">{stat.label}</h4>
                <Switch
                  checked={stat.active}
                  onCheckedChange={(checked) => updateStat(stat.id, 'active', checked)}
                />
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="space-y-2">
                  <Label className="text-slate-300">
                    {language === 'pt' ? 'Valor' : 'Value'}
                  </Label>
                  <Input
                    value={stat.value}
                    onChange={(e) => updateStat(stat.id, 'value', e.target.value)}
                    className="bg-slate-600 border-slate-500 text-white"
                    placeholder="Ex: 25K+"
                  />
                </div>
                <div className="space-y-2">
                  <Label className="text-slate-300">
                    {language === 'pt' ? 'Label (PT)' : 'Label (PT)'}
                  </Label>
                  <Input
                    value={stat.label}
                    onChange={(e) => updateStat(stat.id, 'label', e.target.value)}
                    className="bg-slate-600 border-slate-500 text-white"
                    placeholder="Label em português"
                  />
                </div>
                <div className="space-y-2">
                  <Label className="text-slate-300">
                    {language === 'pt' ? 'Label (EN)' : 'Label (EN)'}
                  </Label>
                  <Input
                    value={stat.label_en}
                    onChange={(e) => updateStat(stat.id, 'label_en', e.target.value)}
                    className="bg-slate-600 border-slate-500 text-white"
                    placeholder="Label in English"
                  />
                </div>
              </div>
            </div>
          ))}
        </CardContent>
      </Card>

      {/* Game Upgrades */}
      <Card className="bg-slate-800/50 border-slate-700">
        <CardHeader>
          <CardTitle className="text-white flex items-center">
            <Gamepad2 className="h-5 w-5 mr-2" />
            {language === 'pt' ? 'Upgrades do Jogo' : 'Game Upgrades'}
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          {gameContent.upgrades.map((upgrade) => (
            <div key={upgrade.id} className="p-4 bg-slate-700/50 rounded-lg border border-slate-600">
              <div className="flex items-center justify-between mb-4">
                <h4 className="text-white font-medium">{upgrade.name}</h4>
                <Switch
                  checked={upgrade.active}
                  onCheckedChange={(checked) => updateUpgrade(upgrade.id, 'active', checked)}
                />
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label className="text-slate-300">
                    {language === 'pt' ? 'Nome (PT)' : 'Name (PT)'}
                  </Label>
                  <Input
                    value={upgrade.name}
                    onChange={(e) => updateUpgrade(upgrade.id, 'name', e.target.value)}
                    className="bg-slate-600 border-slate-500 text-white"
                    placeholder="Nome do upgrade"
                  />
                </div>
                <div className="space-y-2">
                  <Label className="text-slate-300">
                    {language === 'pt' ? 'Nome (EN)' : 'Name (EN)'}
                  </Label>
                  <Input
                    value={upgrade.name_en}
                    onChange={(e) => updateUpgrade(upgrade.id, 'name_en', e.target.value)}
                    className="bg-slate-600 border-slate-500 text-white"
                    placeholder="Upgrade name"
                  />
                </div>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-4">
                <div className="space-y-2">
                  <Label className="text-slate-300">
                    {language === 'pt' ? 'Nível' : 'Level'}
                  </Label>
                  <Input
                    type="number"
                    value={upgrade.level}
                    onChange={(e) => updateUpgrade(upgrade.id, 'level', parseInt(e.target.value))}
                    className="bg-slate-600 border-slate-500 text-white"
                    placeholder="1"
                  />
                </div>
                <div className="space-y-2">
                  <Label className="text-slate-300">
                    {language === 'pt' ? 'Multiplicador' : 'Multiplier'}
                  </Label>
                  <Input
                    value={upgrade.multiplier}
                    onChange={(e) => updateUpgrade(upgrade.id, 'multiplier', e.target.value)}
                    className="bg-slate-600 border-slate-500 text-white"
                    placeholder="1x"
                  />
                </div>
                <div className="space-y-2">
                  <Label className="text-slate-300">
                    {language === 'pt' ? 'Preço (PT)' : 'Price (PT)'}
                  </Label>
                  <Input
                    value={upgrade.price}
                    onChange={(e) => updateUpgrade(upgrade.id, 'price', e.target.value)}
                    className="bg-slate-600 border-slate-500 text-white"
                    placeholder="Ex: Grátis"
                  />
                </div>
              </div>
              
              <div className="mt-4">
                <div className="space-y-2">
                  <Label className="text-slate-300">
                    {language === 'pt' ? 'Preço (EN)' : 'Price (EN)'}
                  </Label>
                  <Input
                    value={upgrade.price_en}
                    onChange={(e) => updateUpgrade(upgrade.id, 'price_en', e.target.value)}
                    className="bg-slate-600 border-slate-500 text-white"
                    placeholder="Ex: Free"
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
          onClick={saveGameContent}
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

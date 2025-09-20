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
  Plus,
  Trash2,
  TrendingUp,
  Calendar,
  CheckCircle
} from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';
import { toast } from 'sonner';

interface RoadmapPhase {
  id: string;
  title: string;
  title_en: string;
  description: string;
  description_en: string;
  quarter: string;
  year: string;
  status: 'completed' | 'in_progress' | 'upcoming';
  features: string[];
  features_en: string[];
  active: boolean;
}

interface RoadmapContent {
  title: string;
  title_en: string;
  subtitle: string;
  subtitle_en: string;
  description: string;
  description_en: string;
  phases: RoadmapPhase[];
  active: boolean;
}

const defaultPhases: RoadmapPhase[] = [
  {
    id: 'q1-2024',
    title: 'Q1 2024 - Lançamento',
    title_en: 'Q1 2024 - Launch',
    description: 'Lançamento oficial do token Nutria e início das operações.',
    description_en: 'Official launch of Nutria token and start of operations.',
    quarter: 'Q1',
    year: '2024',
    status: 'completed',
    features: ['Lançamento do token', 'Website oficial', 'Comunidade inicial'],
    features_en: ['Token launch', 'Official website', 'Initial community'],
    active: true
  },
  {
    id: 'q2-2024',
    title: 'Q2 2024 - Expansão',
    title_en: 'Q2 2024 - Expansion',
    description: 'Expansão da comunidade e desenvolvimento de funcionalidades.',
    description_en: 'Community expansion and feature development.',
    quarter: 'Q2',
    year: '2024',
    status: 'completed',
    features: ['Sistema de missões', 'Primeiros NFTs', 'Parcerias estratégicas'],
    features_en: ['Mission system', 'First NFTs', 'Strategic partnerships'],
    active: true
  },
  {
    id: 'q3-2024',
    title: 'Q3 2024 - Gamificação',
    title_en: 'Q3 2024 - Gamification',
    description: 'Lançamento do jogo e sistema de gamificação completo.',
    description_en: 'Game launch and complete gamification system.',
    quarter: 'Q3',
    year: '2024',
    status: 'in_progress',
    features: ['Nutria Game', 'Sistema de recompensas', 'Marketplace NFT'],
    features_en: ['Nutria Game', 'Rewards system', 'NFT Marketplace'],
    active: true
  },
  {
    id: 'q4-2024',
    title: 'Q4 2024 - DeFi',
    title_en: 'Q4 2024 - DeFi',
    description: 'Integração com protocolos DeFi e funcionalidades avançadas.',
    description_en: 'DeFi protocol integration and advanced features.',
    quarter: 'Q4',
    year: '2024',
    status: 'upcoming',
    features: ['Staking pools', 'Yield farming', 'Governance token'],
    features_en: ['Staking pools', 'Yield farming', 'Governance token'],
    active: true
  },
  {
    id: 'q1-2025',
    title: 'Q1 2025 - Global',
    title_en: 'Q1 2025 - Global',
    description: 'Expansão global e novos mercados.',
    description_en: 'Global expansion and new markets.',
    quarter: 'Q1',
    year: '2025',
    status: 'upcoming',
    features: ['Expansão internacional', 'Novos idiomas', 'Parcerias globais'],
    features_en: ['International expansion', 'New languages', 'Global partnerships'],
    active: true
  }
];

const defaultRoadmapContent: RoadmapContent = {
  title: 'Roadmap',
  title_en: 'Roadmap',
  subtitle: 'Nossa jornada para o futuro',
  subtitle_en: 'Our journey to the future',
  description: 'Acompanhe nosso progresso e as próximas funcionalidades que estamos desenvolvendo para revolucionar o ecossistema Nutria.',
  description_en: 'Follow our progress and the upcoming features we are developing to revolutionize the Nutria ecosystem.',
  phases: defaultPhases,
  active: true
};

export default function RoadmapManager() {
  const { t, language } = useLanguage();
  const [roadmapContent, setRoadmapContent] = useState<RoadmapContent>(defaultRoadmapContent);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    loadRoadmapContent();
  }, []);

  const loadRoadmapContent = () => {
    try {
      const saved = localStorage.getItem('roadmapContent');
      if (saved) {
        setRoadmapContent(JSON.parse(saved));
      }
    } catch (error) {
      console.error('Erro ao carregar conteúdo do Roadmap:', error);
      toast.error('Erro ao carregar conteúdo do Roadmap');
    }
  };

  const saveRoadmapContent = async () => {
    try {
      setSaving(true);
      
      localStorage.setItem('roadmapContent', JSON.stringify(roadmapContent));
      window.dispatchEvent(new Event('localStorageChange'));
      
      toast.success(
        language === 'pt' 
          ? 'Conteúdo do Roadmap salvo com sucesso!' 
          : 'Roadmap content saved successfully!'
      );
    } catch (error) {
      console.error('Erro ao salvar conteúdo do Roadmap:', error);
      toast.error('Erro ao salvar conteúdo do Roadmap');
    } finally {
      setSaving(false);
    }
  };

  const updateRoadmapContent = (field: keyof RoadmapContent, value: string | boolean | RoadmapPhase[]) => {
    setRoadmapContent(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const updatePhase = (phaseId: string, field: keyof RoadmapPhase, value: string | boolean | string[]) => {
    setRoadmapContent(prev => ({
      ...prev,
      phases: prev.phases.map(phase => 
        phase.id === phaseId ? { ...phase, [field]: value } : phase
      )
    }));
  };

  const addPhase = () => {
    const newPhase: RoadmapPhase = {
      id: `phase-${Date.now()}`,
      title: 'Nova Fase',
      title_en: 'New Phase',
      description: 'Descrição da nova fase',
      description_en: 'New phase description',
      quarter: 'Q1',
      year: '2025',
      status: 'upcoming',
      features: ['Nova funcionalidade'],
      features_en: ['New feature'],
      active: true
    };

    setRoadmapContent(prev => ({
      ...prev,
      phases: [...prev.phases, newPhase]
    }));
  };

  const removePhase = (phaseId: string) => {
    setRoadmapContent(prev => ({
      ...prev,
      phases: prev.phases.filter(phase => phase.id !== phaseId)
    }));
  };

  const resetToDefault = () => {
    setRoadmapContent(defaultRoadmapContent);
    toast.success(
      language === 'pt' 
        ? 'Conteúdo resetado para padrão!' 
        : 'Content reset to default!'
    );
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'completed': return 'bg-green-500/20 text-green-400 border-green-500/30';
      case 'in_progress': return 'bg-blue-500/20 text-blue-400 border-blue-500/30';
      case 'upcoming': return 'bg-yellow-500/20 text-yellow-400 border-yellow-500/30';
      default: return 'bg-gray-500/20 text-gray-400 border-gray-500/30';
    }
  };

  const getStatusText = (status: string) => {
    switch (status) {
      case 'completed': return language === 'pt' ? 'Concluído' : 'Completed';
      case 'in_progress': return language === 'pt' ? 'Em Progresso' : 'In Progress';
      case 'upcoming': return language === 'pt' ? 'Próximo' : 'Upcoming';
      default: return status;
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-white">
            {language === 'pt' ? 'Gerenciador da Seção Roadmap' : 'Roadmap Section Manager'}
          </h2>
          <p className="text-slate-400">
            {language === 'pt' 
              ? 'Edite o conteúdo da seção Roadmap' 
              : 'Edit the Roadmap section content'
            }
          </p>
        </div>
        <div className="flex items-center space-x-2">
          <Badge variant={roadmapContent.active ? 'default' : 'secondary'} className="bg-green-500/20 text-green-400 border-green-500/30">
            {roadmapContent.active 
              ? (language === 'pt' ? 'Ativo' : 'Active')
              : (language === 'pt' ? 'Inativo' : 'Inactive')
            }
          </Badge>
          <Switch
            checked={roadmapContent.active}
            onCheckedChange={(checked) => updateRoadmapContent('active', checked)}
          />
        </div>
      </div>

      {/* Content Form */}
      <Card className="bg-slate-800/50 border-slate-700">
        <CardHeader>
          <CardTitle className="text-white flex items-center">
            <TrendingUp className="h-5 w-5 mr-2" />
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
                value={roadmapContent.title}
                onChange={(e) => updateRoadmapContent('title', e.target.value)}
                className="bg-slate-700 border-slate-600 text-white"
                placeholder="Ex: Roadmap"
              />
            </div>
            <div className="space-y-2">
              <Label className="text-slate-300">
                {language === 'pt' ? 'Título (Inglês)' : 'Title (English)'}
              </Label>
              <Input
                value={roadmapContent.title_en}
                onChange={(e) => updateRoadmapContent('title_en', e.target.value)}
                className="bg-slate-700 border-slate-600 text-white"
                placeholder="Ex: Roadmap"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label className="text-slate-300">
                {language === 'pt' ? 'Subtítulo (Português)' : 'Subtitle (Portuguese)'}
              </Label>
              <Input
                value={roadmapContent.subtitle}
                onChange={(e) => updateRoadmapContent('subtitle', e.target.value)}
                className="bg-slate-700 border-slate-600 text-white"
                placeholder="Ex: Nossa jornada para o futuro"
              />
            </div>
            <div className="space-y-2">
              <Label className="text-slate-300">
                {language === 'pt' ? 'Subtítulo (Inglês)' : 'Subtitle (English)'}
              </Label>
              <Input
                value={roadmapContent.subtitle_en}
                onChange={(e) => updateRoadmapContent('subtitle_en', e.target.value)}
                className="bg-slate-700 border-slate-600 text-white"
                placeholder="Ex: Our journey to the future"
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
                value={roadmapContent.description}
                onChange={(e) => updateRoadmapContent('description', e.target.value)}
                className="bg-slate-700 border-slate-600 text-white min-h-[120px]"
                placeholder="Descrição do roadmap..."
              />
            </div>
            <div className="space-y-2">
              <Label className="text-slate-300">
                {language === 'pt' ? 'Descrição (Inglês)' : 'Description (English)'}
              </Label>
              <Textarea
                value={roadmapContent.description_en}
                onChange={(e) => updateRoadmapContent('description_en', e.target.value)}
                className="bg-slate-700 border-slate-600 text-white min-h-[120px]"
                placeholder="Roadmap description..."
              />
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Fases do Roadmap */}
      <Card className="bg-slate-800/50 border-slate-700">
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle className="text-white flex items-center">
              <Calendar className="h-5 w-5 mr-2" />
              {language === 'pt' ? 'Fases do Roadmap' : 'Roadmap Phases'}
            </CardTitle>
            <Button
              onClick={addPhase}
              variant="outline"
              size="sm"
              className="border-slate-600 text-slate-300 hover:bg-slate-700"
            >
              <Plus className="h-4 w-4 mr-2" />
              {language === 'pt' ? 'Adicionar Fase' : 'Add Phase'}
            </Button>
          </div>
        </CardHeader>
        <CardContent className="space-y-6">
          {roadmapContent.phases.map((phase, index) => (
            <div key={phase.id} className="p-4 border border-slate-600 rounded-lg space-y-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <h3 className="text-lg font-semibold text-white">
                    {language === 'pt' ? `Fase ${index + 1}` : `Phase ${index + 1}`}
                  </h3>
                  <Badge className={getStatusColor(phase.status)}>
                    {getStatusText(phase.status)}
                  </Badge>
                </div>
                <div className="flex items-center space-x-2">
                  <Badge variant={phase.active ? 'default' : 'secondary'} className="bg-green-500/20 text-green-400 border-green-500/30">
                    {phase.active 
                      ? (language === 'pt' ? 'Ativo' : 'Active')
                      : (language === 'pt' ? 'Inativo' : 'Inactive')
                    }
                  </Badge>
                  <Switch
                    checked={phase.active}
                    onCheckedChange={(checked) => updatePhase(phase.id, 'active', checked)}
                  />
                  <Button
                    onClick={() => removePhase(phase.id)}
                    variant="outline"
                    size="sm"
                    className="border-red-500/30 text-red-400 hover:bg-red-500/20"
                  >
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </div>
              </div>

              {/* Título da Fase */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label className="text-slate-300">
                    {language === 'pt' ? 'Título (Português)' : 'Title (Portuguese)'}
                  </Label>
                  <Input
                    value={phase.title}
                    onChange={(e) => updatePhase(phase.id, 'title', e.target.value)}
                    className="bg-slate-700 border-slate-600 text-white"
                    placeholder="Ex: Q1 2024 - Lançamento"
                  />
                </div>
                <div className="space-y-2">
                  <Label className="text-slate-300">
                    {language === 'pt' ? 'Título (Inglês)' : 'Title (English)'}
                  </Label>
                  <Input
                    value={phase.title_en}
                    onChange={(e) => updatePhase(phase.id, 'title_en', e.target.value)}
                    className="bg-slate-700 border-slate-600 text-white"
                    placeholder="Ex: Q1 2024 - Launch"
                  />
                </div>
              </div>

              {/* Descrição da Fase */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label className="text-slate-300">
                    {language === 'pt' ? 'Descrição (Português)' : 'Description (Portuguese)'}
                  </Label>
                  <Textarea
                    value={phase.description}
                    onChange={(e) => updatePhase(phase.id, 'description', e.target.value)}
                    className="bg-slate-700 border-slate-600 text-white min-h-[80px]"
                    placeholder="Descrição da fase..."
                  />
                </div>
                <div className="space-y-2">
                  <Label className="text-slate-300">
                    {language === 'pt' ? 'Descrição (Inglês)' : 'Description (English)'}
                  </Label>
                  <Textarea
                    value={phase.description_en}
                    onChange={(e) => updatePhase(phase.id, 'description_en', e.target.value)}
                    className="bg-slate-700 border-slate-600 text-white min-h-[80px]"
                    placeholder="Phase description..."
                  />
                </div>
              </div>

              {/* Quarter e Year */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="space-y-2">
                  <Label className="text-slate-300">
                    {language === 'pt' ? 'Trimestre' : 'Quarter'}
                  </Label>
                  <Input
                    value={phase.quarter}
                    onChange={(e) => updatePhase(phase.id, 'quarter', e.target.value)}
                    className="bg-slate-700 border-slate-600 text-white"
                    placeholder="Ex: Q1"
                  />
                </div>
                <div className="space-y-2">
                  <Label className="text-slate-300">
                    {language === 'pt' ? 'Ano' : 'Year'}
                  </Label>
                  <Input
                    value={phase.year}
                    onChange={(e) => updatePhase(phase.id, 'year', e.target.value)}
                    className="bg-slate-700 border-slate-600 text-white"
                    placeholder="Ex: 2024"
                  />
                </div>
                <div className="space-y-2">
                  <Label className="text-slate-300">
                    {language === 'pt' ? 'Status' : 'Status'}
                  </Label>
                  <select
                    value={phase.status}
                    onChange={(e) => updatePhase(phase.id, 'status', e.target.value as 'completed' | 'in_progress' | 'upcoming')}
                    className="w-full bg-slate-700 border border-slate-600 text-white rounded-md px-3 py-2"
                  >
                    <option value="upcoming">{language === 'pt' ? 'Próximo' : 'Upcoming'}</option>
                    <option value="in_progress">{language === 'pt' ? 'Em Progresso' : 'In Progress'}</option>
                    <option value="completed">{language === 'pt' ? 'Concluído' : 'Completed'}</option>
                  </select>
                </div>
              </div>

              {/* Features */}
              <div className="space-y-2">
                <Label className="text-slate-300">
                  {language === 'pt' ? 'Funcionalidades (Português)' : 'Features (Portuguese)'}
                </Label>
                <Textarea
                  value={phase.features.join('\n')}
                  onChange={(e) => updatePhase(phase.id, 'features', e.target.value.split('\n').filter(f => f.trim()))}
                  className="bg-slate-700 border-slate-600 text-white min-h-[80px]"
                  placeholder="Uma funcionalidade por linha..."
                />
              </div>

              <div className="space-y-2">
                <Label className="text-slate-300">
                  {language === 'pt' ? 'Funcionalidades (Inglês)' : 'Features (English)'}
                </Label>
                <Textarea
                  value={phase.features_en.join('\n')}
                  onChange={(e) => updatePhase(phase.id, 'features_en', e.target.value.split('\n').filter(f => f.trim()))}
                  className="bg-slate-700 border-slate-600 text-white min-h-[80px]"
                  placeholder="One feature per line..."
                />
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
          onClick={saveRoadmapContent}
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
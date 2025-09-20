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
  Coins
} from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';
import { toast } from 'sonner';

interface AirdropStep {
  id: string;
  title: string;
  title_en: string;
  description: string;
  description_en: string;
  icon: string;
  active: boolean;
}

interface AirdropPhase {
  id: string;
  phase: string;
  phase_en: string;
  allocation: string;
  status: string;
  status_en: string;
  color: string;
  active: boolean;
}

interface AirdropStats {
  id: string;
  value: string;
  label: string;
  label_en: string;
  active: boolean;
}

interface AirdropRewards {
  title: string;
  title_en: string;
  minNTR: string;
  maxNTR: string;
  minLabel: string;
  minLabel_en: string;
  maxLabel: string;
  maxLabel_en: string;
  rewards: Array<{
    id: string;
    name: string;
    name_en: string;
    value: string;
    color: string;
    active: boolean;
  }>;
  active: boolean;
}

interface AirdropContent {
  title: string;
  title_en: string;
  subtitle: string;
  subtitle_en: string;
  description: string;
  description_en: string;
  steps: AirdropStep[];
  phases: AirdropPhase[];
  stats: AirdropStats[];
  rewards: AirdropRewards;
  active: boolean;
}

const defaultAirdropContent: AirdropContent = {
  title: 'Airdrop Nutria',
  title_en: 'Nutria Airdrop',
  subtitle: 'Tokens gratuitos para a comunidade',
  subtitle_en: 'Free tokens for the community',
  description: 'Participe do nosso airdrop e receba tokens Nutria gratuitamente. Cadastre-se agora e faça parte da nossa comunidade.',
  description_en: 'Participate in our airdrop and receive Nutria tokens for free. Sign up now and be part of our community.',
  steps: [
    {
      id: 'wallet',
      title: 'Conecte sua carteira',
      title_en: 'Connect your wallet',
      description: 'Conecte sua carteira para participar do airdrop',
      description_en: 'Connect your wallet to participate in the airdrop',
      icon: 'wallet',
      active: true
    },
    {
      id: 'social',
      title: 'Siga nas redes sociais',
      title_en: 'Follow on social media',
      description: 'Siga nosso Twitter e Telegram para atualizações',
      description_en: 'Follow our Twitter and Telegram for updates',
      icon: 'twitter',
      active: true
    },
    {
      id: 'quests',
      title: 'Complete as missões',
      title_en: 'Complete the quests',
      description: 'Complete as missões para ganhar mais tokens',
      description_en: 'Complete quests to earn more tokens',
      icon: 'check-circle',
      active: true
    },
    {
      id: 'invite',
      title: 'Convide amigos',
      title_en: 'Invite friends',
      description: 'Convide amigos e ganhe bônus extras',
      description_en: 'Invite friends and earn extra bonuses',
      icon: 'user-plus',
      active: true
    }
  ],
  phases: [
    {
      id: 'phase1',
      phase: 'Fase 1',
      phase_en: 'Phase 1',
      allocation: '30%',
      status: 'Ativo',
      status_en: 'Active',
      color: 'nutria-green',
      active: true
    },
    {
      id: 'phase2',
      phase: 'Fase 2',
      phase_en: 'Phase 2',
      allocation: '25%',
      status: 'Em breve',
      status_en: 'Coming Soon',
      color: 'nutria-orange',
      active: true
    },
    {
      id: 'phase3',
      phase: 'Fase 3',
      phase_en: 'Phase 3',
      allocation: '20%',
      status: 'Planejado',
      status_en: 'Planned',
      color: 'nutria-purple',
      active: true
    },
    {
      id: 'bonus',
      phase: 'Bônus',
      phase_en: 'Bonus',
      allocation: '25%',
      status: 'Especial',
      status_en: 'Special',
      color: 'nutria-gold',
      active: true
    }
  ],
  stats: [
    {
      id: 'participants',
      value: '50K+',
      label: 'Participantes',
      label_en: 'Participants',
      active: true
    },
    {
      id: 'distributed',
      value: '300M',
      label: 'Distribuídos',
      label_en: 'Distributed',
      active: true
    },
    {
      id: 'countries',
      value: '15+',
      label: 'Países',
      label_en: 'Countries',
      active: true
    },
    {
      id: 'value',
      value: '$50K',
      label: 'Valor distribuído',
      label_en: 'Value distributed',
      active: true
    }
  ],
  rewards: {
    title: 'Estimativa de Recompensas',
    title_en: 'Reward Estimate',
    minNTR: '1,000',
    maxNTR: '10,000',
    minLabel: 'Mínimo NTR',
    minLabel_en: 'Minimum NTR',
    maxLabel: 'Máximo NTR',
    maxLabel_en: 'Maximum NTR',
    rewards: [
      {
        id: 'basic',
        name: 'Participação Básica',
        name_en: 'Basic Participation',
        value: '1,000 NTR',
        color: 'text-foreground',
        active: true
      },
      {
        id: 'referral',
        name: 'Bônus por Indicação',
        name_en: 'Referral Bonus',
        value: '+200 NTR cada',
        color: 'text-nutria-green',
        active: true
      },
      {
        id: 'quests',
        name: 'Bônus por Missões',
        name_en: 'Mission Bonus',
        value: '+500-2,000 NTR',
        color: 'text-nutria-orange',
        active: true
      },
      {
        id: 'early',
        name: 'Bônus Early Adopter',
        name_en: 'Early Adopter Bonus',
        value: '+1,000 NTR',
        color: 'text-nutria-purple',
        active: true
      }
    ],
    active: true
  },
  active: true
};

export default function AirdropManager() {
  const { t, language } = useLanguage();
  const [airdropContent, setAirdropContent] = useState<AirdropContent>(defaultAirdropContent);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    loadAirdropContent();
  }, []);

  const loadAirdropContent = () => {
    try {
      const saved = localStorage.getItem('airdropContent');
      if (saved) {
        setAirdropContent(JSON.parse(saved));
      }
    } catch (error) {
      console.error('Erro ao carregar conteúdo do Airdrop:', error);
      toast.error('Erro ao carregar conteúdo do Airdrop');
    }
  };

  const saveAirdropContent = async () => {
    try {
      setSaving(true);
      
      localStorage.setItem('airdropContent', JSON.stringify(airdropContent));
      window.dispatchEvent(new Event('localStorageChange'));
      
      toast.success(
        language === 'pt' 
          ? 'Conteúdo do Airdrop salvo com sucesso!' 
          : 'Airdrop content saved successfully!'
      );
    } catch (error) {
      console.error('Erro ao salvar conteúdo do Airdrop:', error);
      toast.error('Erro ao salvar conteúdo do Airdrop');
    } finally {
      setSaving(false);
    }
  };

  const updateAirdropContent = (field: keyof AirdropContent, value: string | boolean) => {
    setAirdropContent(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const updateStep = (stepId: string, field: keyof AirdropStep, value: string | boolean) => {
    setAirdropContent(prev => ({
      ...prev,
      steps: prev.steps.map(step => 
        step.id === stepId ? { ...step, [field]: value } : step
      )
    }));
  };

  const updatePhase = (phaseId: string, field: keyof AirdropPhase, value: string | boolean) => {
    setAirdropContent(prev => ({
      ...prev,
      phases: prev.phases.map(phase => 
        phase.id === phaseId ? { ...phase, [field]: value } : phase
      )
    }));
  };

  const updateStat = (statId: string, field: keyof AirdropStats, value: string | boolean) => {
    setAirdropContent(prev => ({
      ...prev,
      stats: prev.stats.map(stat => 
        stat.id === statId ? { ...stat, [field]: value } : stat
      )
    }));
  };

  const updateRewards = (field: keyof AirdropRewards, value: string | boolean) => {
    setAirdropContent(prev => ({
      ...prev,
      rewards: {
        ...prev.rewards,
        [field]: value
      }
    }));
  };

  const updateReward = (rewardId: string, field: keyof AirdropRewards['rewards'][0], value: string | boolean) => {
    setAirdropContent(prev => ({
      ...prev,
      rewards: {
        ...prev.rewards,
        rewards: prev.rewards.rewards.map(reward => 
          reward.id === rewardId ? { ...reward, [field]: value } : reward
        )
      }
    }));
  };

  const resetToDefault = () => {
    setAirdropContent(defaultAirdropContent);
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
            {language === 'pt' ? 'Gerenciador da Seção Airdrop' : 'Airdrop Section Manager'}
          </h2>
          <p className="text-slate-400">
            {language === 'pt' 
              ? 'Edite o conteúdo da seção Airdrop' 
              : 'Edit the Airdrop section content'
            }
          </p>
        </div>
        <div className="flex items-center space-x-2">
          <Badge variant={airdropContent.active ? 'default' : 'secondary'} className="bg-green-500/20 text-green-400 border-green-500/30">
            {airdropContent.active 
              ? (language === 'pt' ? 'Ativo' : 'Active')
              : (language === 'pt' ? 'Inativo' : 'Inactive')
            }
          </Badge>
          <Switch
            checked={airdropContent.active}
            onCheckedChange={(checked) => updateAirdropContent('active', checked)}
          />
        </div>
      </div>

      {/* Content Form */}
      <Card className="bg-slate-800/50 border-slate-700">
        <CardHeader>
          <CardTitle className="text-white flex items-center">
            <Coins className="h-5 w-5 mr-2" />
            {language === 'pt' ? 'Conteúdo do Airdrop' : 'Airdrop Content'}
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
                value={airdropContent.title}
                onChange={(e) => updateAirdropContent('title', e.target.value)}
                className="bg-slate-700 border-slate-600 text-white"
                placeholder="Ex: Airdrop Nutria"
              />
            </div>
            <div className="space-y-2">
              <Label className="text-slate-300">
                {language === 'pt' ? 'Título (Inglês)' : 'Title (English)'}
              </Label>
              <Input
                value={airdropContent.title_en}
                onChange={(e) => updateAirdropContent('title_en', e.target.value)}
                className="bg-slate-700 border-slate-600 text-white"
                placeholder="Ex: Nutria Airdrop"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label className="text-slate-300">
                {language === 'pt' ? 'Subtítulo (Português)' : 'Subtitle (Portuguese)'}
              </Label>
              <Input
                value={airdropContent.subtitle}
                onChange={(e) => updateAirdropContent('subtitle', e.target.value)}
                className="bg-slate-700 border-slate-600 text-white"
                placeholder="Ex: Tokens gratuitos para a comunidade"
              />
            </div>
            <div className="space-y-2">
              <Label className="text-slate-300">
                {language === 'pt' ? 'Subtítulo (Inglês)' : 'Subtitle (English)'}
              </Label>
              <Input
                value={airdropContent.subtitle_en}
                onChange={(e) => updateAirdropContent('subtitle_en', e.target.value)}
                className="bg-slate-700 border-slate-600 text-white"
                placeholder="Ex: Free tokens for the community"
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
                value={airdropContent.description}
                onChange={(e) => updateAirdropContent('description', e.target.value)}
                className="bg-slate-700 border-slate-600 text-white min-h-[120px]"
                placeholder="Descrição do airdrop..."
              />
            </div>
            <div className="space-y-2">
              <Label className="text-slate-300">
                {language === 'pt' ? 'Descrição (Inglês)' : 'Description (English)'}
              </Label>
              <Textarea
                value={airdropContent.description_en}
                onChange={(e) => updateAirdropContent('description_en', e.target.value)}
                className="bg-slate-700 border-slate-600 text-white min-h-[120px]"
                placeholder="Airdrop description..."
              />
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Airdrop Steps */}
      <Card className="bg-slate-800/50 border-slate-700">
        <CardHeader>
          <CardTitle className="text-white flex items-center">
            <FileText className="h-5 w-5 mr-2" />
            {language === 'pt' ? 'Passos do Airdrop' : 'Airdrop Steps'}
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          {airdropContent.steps.map((step, index) => (
            <div key={step.id} className="p-4 bg-slate-700/50 rounded-lg border border-slate-600">
              <div className="flex items-center justify-between mb-4">
                <h4 className="text-white font-medium">
                  {language === 'pt' ? `Passo ${index + 1}` : `Step ${index + 1}`}
                </h4>
                <Switch
                  checked={step.active}
                  onCheckedChange={(checked) => updateStep(step.id, 'active', checked)}
                />
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label className="text-slate-300">
                    {language === 'pt' ? 'Título (PT)' : 'Title (PT)'}
                  </Label>
                  <Input
                    value={step.title}
                    onChange={(e) => updateStep(step.id, 'title', e.target.value)}
                    className="bg-slate-600 border-slate-500 text-white"
                    placeholder="Título do passo"
                  />
                </div>
                <div className="space-y-2">
                  <Label className="text-slate-300">
                    {language === 'pt' ? 'Título (EN)' : 'Title (EN)'}
                  </Label>
                  <Input
                    value={step.title_en}
                    onChange={(e) => updateStep(step.id, 'title_en', e.target.value)}
                    className="bg-slate-600 border-slate-500 text-white"
                    placeholder="Step title"
                  />
                </div>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
                <div className="space-y-2">
                  <Label className="text-slate-300">
                    {language === 'pt' ? 'Descrição (PT)' : 'Description (PT)'}
                  </Label>
                  <Textarea
                    value={step.description}
                    onChange={(e) => updateStep(step.id, 'description', e.target.value)}
                    className="bg-slate-600 border-slate-500 text-white min-h-[80px]"
                    placeholder="Descrição do passo"
                  />
                </div>
                <div className="space-y-2">
                  <Label className="text-slate-300">
                    {language === 'pt' ? 'Descrição (EN)' : 'Description (EN)'}
                  </Label>
                  <Textarea
                    value={step.description_en}
                    onChange={(e) => updateStep(step.id, 'description_en', e.target.value)}
                    className="bg-slate-600 border-slate-500 text-white min-h-[80px]"
                    placeholder="Step description"
                  />
                </div>
              </div>
            </div>
          ))}
        </CardContent>
      </Card>

      {/* Airdrop Phases */}
      <Card className="bg-slate-800/50 border-slate-700">
        <CardHeader>
          <CardTitle className="text-white flex items-center">
            <Coins className="h-5 w-5 mr-2" />
            {language === 'pt' ? 'Fases do Airdrop' : 'Airdrop Phases'}
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          {airdropContent.phases.map((phase) => (
            <div key={phase.id} className="p-4 bg-slate-700/50 rounded-lg border border-slate-600">
              <div className="flex items-center justify-between mb-4">
                <h4 className="text-white font-medium">{phase.phase}</h4>
                <Switch
                  checked={phase.active}
                  onCheckedChange={(checked) => updatePhase(phase.id, 'active', checked)}
                />
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="space-y-2">
                  <Label className="text-slate-300">
                    {language === 'pt' ? 'Fase (PT)' : 'Phase (PT)'}
                  </Label>
                  <Input
                    value={phase.phase}
                    onChange={(e) => updatePhase(phase.id, 'phase', e.target.value)}
                    className="bg-slate-600 border-slate-500 text-white"
                    placeholder="Nome da fase"
                  />
                </div>
                <div className="space-y-2">
                  <Label className="text-slate-300">
                    {language === 'pt' ? 'Fase (EN)' : 'Phase (EN)'}
                  </Label>
                  <Input
                    value={phase.phase_en}
                    onChange={(e) => updatePhase(phase.id, 'phase_en', e.target.value)}
                    className="bg-slate-600 border-slate-500 text-white"
                    placeholder="Phase name"
                  />
                </div>
                <div className="space-y-2">
                  <Label className="text-slate-300">
                    {language === 'pt' ? 'Alocação' : 'Allocation'}
                  </Label>
                  <Input
                    value={phase.allocation}
                    onChange={(e) => updatePhase(phase.id, 'allocation', e.target.value)}
                    className="bg-slate-600 border-slate-500 text-white"
                    placeholder="Ex: 30%"
                  />
                </div>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
                <div className="space-y-2">
                  <Label className="text-slate-300">
                    {language === 'pt' ? 'Status (PT)' : 'Status (PT)'}
                  </Label>
                  <Input
                    value={phase.status}
                    onChange={(e) => updatePhase(phase.id, 'status', e.target.value)}
                    className="bg-slate-600 border-slate-500 text-white"
                    placeholder="Status da fase"
                  />
                </div>
                <div className="space-y-2">
                  <Label className="text-slate-300">
                    {language === 'pt' ? 'Status (EN)' : 'Status (EN)'}
                  </Label>
                  <Input
                    value={phase.status_en}
                    onChange={(e) => updatePhase(phase.id, 'status_en', e.target.value)}
                    className="bg-slate-600 border-slate-500 text-white"
                    placeholder="Phase status"
                  />
                </div>
              </div>
            </div>
          ))}
        </CardContent>
      </Card>

      {/* Community Stats */}
      <Card className="bg-slate-800/50 border-slate-700">
        <CardHeader>
          <CardTitle className="text-white flex items-center">
            <Coins className="h-5 w-5 mr-2" />
            {language === 'pt' ? 'Estatísticas da Comunidade' : 'Community Statistics'}
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          {airdropContent.stats.map((stat) => (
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
                    placeholder="Ex: 50K+"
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

      {/* Reward Estimate */}
      <Card className="bg-slate-800/50 border-slate-700">
        <CardHeader>
          <CardTitle className="text-white flex items-center">
            <Coins className="h-5 w-5 mr-2" />
            {language === 'pt' ? 'Estimativa de Recompensas' : 'Reward Estimate'}
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="flex items-center justify-between">
            <h4 className="text-white font-medium">
              {language === 'pt' ? 'Ativar Estimativa de Recompensas' : 'Enable Reward Estimate'}
            </h4>
            <Switch
              checked={airdropContent.rewards.active}
              onCheckedChange={(checked) => updateRewards('active', checked)}
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label className="text-slate-300">
                {language === 'pt' ? 'Título (PT)' : 'Title (PT)'}
              </Label>
              <Input
                value={airdropContent.rewards.title}
                onChange={(e) => updateRewards('title', e.target.value)}
                className="bg-slate-700 border-slate-600 text-white"
                placeholder="Estimativa de Recompensas"
              />
            </div>
            <div className="space-y-2">
              <Label className="text-slate-300">
                {language === 'pt' ? 'Título (EN)' : 'Title (EN)'}
              </Label>
              <Input
                value={airdropContent.rewards.title_en}
                onChange={(e) => updateRewards('title_en', e.target.value)}
                className="bg-slate-700 border-slate-600 text-white"
                placeholder="Reward Estimate"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label className="text-slate-300">
                {language === 'pt' ? 'pNTR Mínimo' : 'Minimum pNTR'}
              </Label>
              <Input
                value={airdropContent.rewards.minNTR}
                onChange={(e) => updateRewards('minNTR', e.target.value)}
                className="bg-slate-700 border-slate-600 text-white"
                placeholder="1,000"
              />
            </div>
            <div className="space-y-2">
              <Label className="text-slate-300">
                {language === 'pt' ? 'pNTR Máximo' : 'Maximum pNTR'}
              </Label>
              <Input
                value={airdropContent.rewards.maxNTR}
                onChange={(e) => updateRewards('maxNTR', e.target.value)}
                className="bg-slate-700 border-slate-600 text-white"
                placeholder="10,000"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label className="text-slate-300">
                {language === 'pt' ? 'Label Mínimo (PT)' : 'Min Label (PT)'}
              </Label>
              <Input
                value={airdropContent.rewards.minLabel}
                onChange={(e) => updateRewards('minLabel', e.target.value)}
                className="bg-slate-700 border-slate-600 text-white"
                placeholder="Mínimo NTR"
              />
            </div>
            <div className="space-y-2">
              <Label className="text-slate-300">
                {language === 'pt' ? 'Label Mínimo (EN)' : 'Min Label (EN)'}
              </Label>
              <Input
                value={airdropContent.rewards.minLabel_en}
                onChange={(e) => updateRewards('minLabel_en', e.target.value)}
                className="bg-slate-700 border-slate-600 text-white"
                placeholder="Minimum NTR"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label className="text-slate-300">
                {language === 'pt' ? 'Label Máximo (PT)' : 'Max Label (PT)'}
              </Label>
              <Input
                value={airdropContent.rewards.maxLabel}
                onChange={(e) => updateRewards('maxLabel', e.target.value)}
                className="bg-slate-700 border-slate-600 text-white"
                placeholder="Máximo NTR"
              />
            </div>
            <div className="space-y-2">
              <Label className="text-slate-300">
                {language === 'pt' ? 'Label Máximo (EN)' : 'Max Label (EN)'}
              </Label>
              <Input
                value={airdropContent.rewards.maxLabel_en}
                onChange={(e) => updateRewards('maxLabel_en', e.target.value)}
                className="bg-slate-700 border-slate-600 text-white"
                placeholder="Maximum NTR"
              />
            </div>
          </div>

          {/* Rewards List */}
          <div className="space-y-4">
            <h5 className="text-white font-medium">
              {language === 'pt' ? 'Lista de Recompensas' : 'Rewards List'}
            </h5>
            {airdropContent.rewards.rewards.map((reward) => (
              <div key={reward.id} className="p-4 bg-slate-700/50 rounded-lg border border-slate-600">
                <div className="flex items-center justify-between mb-4">
                  <h6 className="text-white font-medium">
                    {language === 'pt' ? reward.name : reward.name_en}
                  </h6>
                  <Switch
                    checked={reward.active}
                    onCheckedChange={(checked) => updateReward(reward.id, 'active', checked)}
                  />
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="space-y-2">
                    <Label className="text-slate-400 text-xs">
                      {language === 'pt' ? 'Nome (PT)' : 'Name (PT)'}
                    </Label>
                    <Input
                      value={reward.name}
                      onChange={(e) => updateReward(reward.id, 'name', e.target.value)}
                      className="bg-slate-600 border-slate-500 text-white text-sm"
                      placeholder="Nome da recompensa"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label className="text-slate-400 text-xs">
                      {language === 'pt' ? 'Nome (EN)' : 'Name (EN)'}
                    </Label>
                    <Input
                      value={reward.name_en}
                      onChange={(e) => updateReward(reward.id, 'name_en', e.target.value)}
                      className="bg-slate-600 border-slate-500 text-white text-sm"
                      placeholder="Reward name"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label className="text-slate-400 text-xs">
                      {language === 'pt' ? 'Valor' : 'Value'}
                    </Label>
                    <Input
                      value={reward.value}
                      onChange={(e) => updateReward(reward.id, 'value', e.target.value)}
                      className="bg-slate-600 border-slate-500 text-white text-sm"
                      placeholder="Ex: 1,000 NTR"
                    />
                  </div>
                </div>
              </div>
            ))}
          </div>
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
          onClick={saveAirdropContent}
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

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
  Users,
  Shield,
  Eye
} from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';
import { toast } from 'sonner';

interface ImpactStat {
  id: string;
  value: string;
  label: string;
  label_en: string;
  icon: string;
  color: string;
  active: boolean;
}

interface AboutContent {
  title: string;
  title_en: string;
  subtitle: string;
  subtitle_en: string;
  description: string;
  description_en: string;
  mission: string;
  mission_en: string;
  mission_desc: string;
  mission_desc_en: string;
  vision: string;
  vision_en: string;
  vision_text: string;
  vision_text_en: string;
  impact_real: string;
  impact_real_en: string;
  impact_real_desc: string;
  impact_real_desc_en: string;
  community: string;
  community_en: string;
  community_desc: string;
  community_desc_en: string;
  transparency: string;
  transparency_en: string;
  transparency_desc: string;
  transparency_desc_en: string;
  impactStats: ImpactStat[];
  active: boolean;
}

const defaultAboutContent: AboutContent = {
  title: 'Sobre o Projeto',
  title_en: 'About the Project',
  subtitle: 'Inovação e tecnologia',
  subtitle_en: 'Innovation and technology',
  description: 'O Nutria é mais que uma criptomoeda - é um movimento de transformação social. Parte de nossas taxas e lucros são destinados a ONGs de combate à fome, criando um impacto real no mundo.',
  description_en: 'Nutria is more than a cryptocurrency - it is a social transformation movement. Part of our fees and profits are directed to hunger-fighting NGOs, creating real impact in the world.',
  mission: 'Nossa Missão',
  mission_en: 'Our Mission',
  mission_desc: 'Criar o primeiro ecossistema de criptomoeda que combina tecnologia, entretenimento e impacto social para construir um futuro onde ninguém passe fome.',
  mission_desc_en: 'Create the first cryptocurrency ecosystem that combines technology, entertainment and social impact to build a future where no one goes hungry.',
  vision: 'Nossa Visão',
  vision_en: 'Our Vision',
  vision_text: 'Ser a principal plataforma de tokens utilitários, conectando pessoas ao futuro das finanças digitais.',
  vision_text_en: 'To be the leading utility token platform, connecting people to the future of digital finance.',
  impact_real: 'Impacto Social Real',
  impact_real_en: 'Real Social Impact',
  impact_real_desc: 'Cada transação contribui diretamente para o combate à fome mundial através de parcerias com ONGs verificadas.',
  impact_real_desc_en: 'Each transaction directly contributes to fighting world hunger through partnerships with verified NGOs.',
  community: 'Comunidade Engajada',
  community_en: 'Engaged Community',
  community_desc: 'Uma comunidade global unida pelo propósito de criar um mundo melhor através da tecnologia blockchain.',
  community_desc_en: 'A global community united by the purpose of creating a better world through blockchain technology.',
  transparency: 'Transparência Total',
  transparency_en: 'Total Transparency',
  transparency_desc: 'Todas as doações e impactos são rastreados publicamente na blockchain, garantindo transparência completa.',
  transparency_desc_en: 'All donations and impacts are publicly tracked on the blockchain, ensuring complete transparency.',
  impactStats: [
    {
      id: 'donations',
      value: '10%',
      label: 'Doações para ONGs',
      label_en: 'Donations to NGOs',
      icon: 'heart',
      color: 'text-red-500',
      active: true
    },
    {
      id: 'community',
      value: '50K+',
      label: 'Membros da Comunidade',
      label_en: 'Community Members',
      icon: 'users',
      color: 'text-nutria-green',
      active: true
    },
    {
      id: 'countries',
      value: '15+',
      label: 'Países Atendidos',
      label_en: 'Countries Served',
      icon: 'globe',
      color: 'text-nutria-purple',
      active: true
    },
    {
      id: 'transparency',
      value: '100%',
      label: 'Transparência',
      label_en: 'Transparency',
      icon: 'target',
      color: 'text-nutria-orange',
      active: true
    }
  ],
  active: true
};

export default function AboutManager() {
  const { t, language } = useLanguage();
  const [aboutContent, setAboutContent] = useState<AboutContent>(defaultAboutContent);
  const [loading, setLoading] = useState(false);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    loadAboutContent();
  }, []);

  const loadAboutContent = () => {
    try {
      const saved = localStorage.getItem('aboutContent');
      if (saved) {
        setAboutContent(JSON.parse(saved));
      }
    } catch (error) {
      console.error('Erro ao carregar conteúdo do About:', error);
      toast.error('Erro ao carregar conteúdo do About');
    }
  };

  const saveAboutContent = async () => {
    try {
      setSaving(true);
      
      // Salvar no localStorage
      localStorage.setItem('aboutContent', JSON.stringify(aboutContent));
      
      // Disparar evento para atualizar a home
      window.dispatchEvent(new Event('localStorageChange'));
      
      toast.success(
        language === 'pt' 
          ? 'Conteúdo do About salvo com sucesso!' 
          : 'About content saved successfully!'
      );
    } catch (error) {
      console.error('Erro ao salvar conteúdo do About:', error);
      toast.error('Erro ao salvar conteúdo do About');
    } finally {
      setSaving(false);
    }
  };

  const updateAboutContent = (field: keyof AboutContent, value: string | boolean) => {
    setAboutContent(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const updateImpactStat = (statId: string, field: keyof ImpactStat, value: string | boolean) => {
    setAboutContent(prev => ({
      ...prev,
      impactStats: prev.impactStats.map(stat => 
        stat.id === statId ? { ...stat, [field]: value } : stat
      )
    }));
  };

  const resetToDefault = () => {
    setAboutContent(defaultAboutContent);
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
            {language === 'pt' ? 'Gerenciador da Seção About' : 'About Section Manager'}
          </h2>
          <p className="text-slate-400">
            {language === 'pt' 
              ? 'Edite o conteúdo da seção Sobre o Projeto' 
              : 'Edit the About the Project section content'
            }
          </p>
        </div>
        <div className="flex items-center space-x-2">
          <Badge variant={aboutContent.active ? 'default' : 'secondary'} className="bg-green-500/20 text-green-400 border-green-500/30">
            {aboutContent.active 
              ? (language === 'pt' ? 'Ativo' : 'Active')
              : (language === 'pt' ? 'Inativo' : 'Inactive')
            }
          </Badge>
          <Switch
            checked={aboutContent.active}
            onCheckedChange={(checked) => updateAboutContent('active', checked)}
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
                value={aboutContent.title}
                onChange={(e) => updateAboutContent('title', e.target.value)}
                className="bg-slate-700 border-slate-600 text-white"
                placeholder="Ex: Sobre o Projeto"
              />
            </div>
            <div className="space-y-2">
              <Label className="text-slate-300">
                {language === 'pt' ? 'Título (Inglês)' : 'Title (English)'}
              </Label>
              <Input
                value={aboutContent.title_en}
                onChange={(e) => updateAboutContent('title_en', e.target.value)}
                className="bg-slate-700 border-slate-600 text-white"
                placeholder="Ex: About the Project"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label className="text-slate-300">
                {language === 'pt' ? 'Subtítulo (Português)' : 'Subtitle (Portuguese)'}
              </Label>
              <Input
                value={aboutContent.subtitle}
                onChange={(e) => updateAboutContent('subtitle', e.target.value)}
                className="bg-slate-700 border-slate-600 text-white"
                placeholder="Ex: Inovação e tecnologia"
              />
            </div>
            <div className="space-y-2">
              <Label className="text-slate-300">
                {language === 'pt' ? 'Subtítulo (Inglês)' : 'Subtitle (English)'}
              </Label>
              <Input
                value={aboutContent.subtitle_en}
                onChange={(e) => updateAboutContent('subtitle_en', e.target.value)}
                className="bg-slate-700 border-slate-600 text-white"
                placeholder="Ex: Innovation and technology"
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
                value={aboutContent.description}
                onChange={(e) => updateAboutContent('description', e.target.value)}
                className="bg-slate-700 border-slate-600 text-white min-h-[120px]"
                placeholder="Descrição sobre o projeto..."
              />
            </div>
            <div className="space-y-2">
              <Label className="text-slate-300">
                {language === 'pt' ? 'Descrição (Inglês)' : 'Description (English)'}
              </Label>
              <Textarea
                value={aboutContent.description_en}
                onChange={(e) => updateAboutContent('description_en', e.target.value)}
                className="bg-slate-700 border-slate-600 text-white min-h-[120px]"
                placeholder="Project description..."
              />
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Missão e Visão */}
      <Card className="bg-slate-800/50 border-slate-700">
        <CardHeader>
          <CardTitle className="text-white flex items-center">
            <Heart className="h-5 w-5 mr-2" />
            {language === 'pt' ? 'Missão e Visão' : 'Mission and Vision'}
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          {/* Missão */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-white">
              {language === 'pt' ? 'Missão' : 'Mission'}
            </h3>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label className="text-slate-300">
                  {language === 'pt' ? 'Título Missão (PT)' : 'Mission Title (PT)'}
                </Label>
                <Input
                  value={aboutContent.mission}
                  onChange={(e) => updateAboutContent('mission', e.target.value)}
                  className="bg-slate-700 border-slate-600 text-white"
                  placeholder="Ex: Nossa Missão"
                />
              </div>
              <div className="space-y-2">
                <Label className="text-slate-300">
                  {language === 'pt' ? 'Título Missão (EN)' : 'Mission Title (EN)'}
                </Label>
                <Input
                  value={aboutContent.mission_en}
                  onChange={(e) => updateAboutContent('mission_en', e.target.value)}
                  className="bg-slate-700 border-slate-600 text-white"
                  placeholder="Ex: Our Mission"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label className="text-slate-300">
                  {language === 'pt' ? 'Descrição Missão (PT)' : 'Mission Description (PT)'}
                </Label>
                <Textarea
                  value={aboutContent.mission_desc}
                  onChange={(e) => updateAboutContent('mission_desc', e.target.value)}
                  className="bg-slate-700 border-slate-600 text-white min-h-[100px]"
                  placeholder="Descrição da missão..."
                />
              </div>
              <div className="space-y-2">
                <Label className="text-slate-300">
                  {language === 'pt' ? 'Descrição Missão (EN)' : 'Mission Description (EN)'}
                </Label>
                <Textarea
                  value={aboutContent.mission_desc_en}
                  onChange={(e) => updateAboutContent('mission_desc_en', e.target.value)}
                  className="bg-slate-700 border-slate-600 text-white min-h-[100px]"
                  placeholder="Mission description..."
                />
              </div>
            </div>
          </div>

          {/* Visão */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-white">
              {language === 'pt' ? 'Visão' : 'Vision'}
            </h3>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label className="text-slate-300">
                  {language === 'pt' ? 'Título Visão (PT)' : 'Vision Title (PT)'}
                </Label>
                <Input
                  value={aboutContent.vision}
                  onChange={(e) => updateAboutContent('vision', e.target.value)}
                  className="bg-slate-700 border-slate-600 text-white"
                  placeholder="Ex: Nossa Visão"
                />
              </div>
              <div className="space-y-2">
                <Label className="text-slate-300">
                  {language === 'pt' ? 'Título Visão (EN)' : 'Vision Title (EN)'}
                </Label>
                <Input
                  value={aboutContent.vision_en}
                  onChange={(e) => updateAboutContent('vision_en', e.target.value)}
                  className="bg-slate-700 border-slate-600 text-white"
                  placeholder="Ex: Our Vision"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label className="text-slate-300">
                  {language === 'pt' ? 'Descrição Visão (PT)' : 'Vision Description (PT)'}
                </Label>
                <Textarea
                  value={aboutContent.vision_text}
                  onChange={(e) => updateAboutContent('vision_text', e.target.value)}
                  className="bg-slate-700 border-slate-600 text-white min-h-[100px]"
                  placeholder="Descrição da visão..."
                />
              </div>
              <div className="space-y-2">
                <Label className="text-slate-300">
                  {language === 'pt' ? 'Descrição Visão (EN)' : 'Vision Description (EN)'}
                </Label>
                <Textarea
                  value={aboutContent.vision_text_en}
                  onChange={(e) => updateAboutContent('vision_text_en', e.target.value)}
                  className="bg-slate-700 border-slate-600 text-white min-h-[100px]"
                  placeholder="Vision description..."
                />
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Características */}
      <Card className="bg-slate-800/50 border-slate-700">
        <CardHeader>
          <CardTitle className="text-white flex items-center">
            <Shield className="h-5 w-5 mr-2" />
            {language === 'pt' ? 'Características Principais' : 'Main Features'}
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          {/* Impacto Social */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-white">
              {language === 'pt' ? 'Impacto Social Real' : 'Real Social Impact'}
            </h3>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label className="text-slate-300">
                  {language === 'pt' ? 'Título (PT)' : 'Title (PT)'}
                </Label>
                <Input
                  value={aboutContent.impact_real}
                  onChange={(e) => updateAboutContent('impact_real', e.target.value)}
                  className="bg-slate-700 border-slate-600 text-white"
                  placeholder="Ex: Impacto Social Real"
                />
              </div>
              <div className="space-y-2">
                <Label className="text-slate-300">
                  {language === 'pt' ? 'Título (EN)' : 'Title (EN)'}
                </Label>
                <Input
                  value={aboutContent.impact_real_en}
                  onChange={(e) => updateAboutContent('impact_real_en', e.target.value)}
                  className="bg-slate-700 border-slate-600 text-white"
                  placeholder="Ex: Real Social Impact"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label className="text-slate-300">
                  {language === 'pt' ? 'Descrição (PT)' : 'Description (PT)'}
                </Label>
                <Textarea
                  value={aboutContent.impact_real_desc}
                  onChange={(e) => updateAboutContent('impact_real_desc', e.target.value)}
                  className="bg-slate-700 border-slate-600 text-white min-h-[80px]"
                  placeholder="Descrição do impacto social..."
                />
              </div>
              <div className="space-y-2">
                <Label className="text-slate-300">
                  {language === 'pt' ? 'Descrição (EN)' : 'Description (EN)'}
                </Label>
                <Textarea
                  value={aboutContent.impact_real_desc_en}
                  onChange={(e) => updateAboutContent('impact_real_desc_en', e.target.value)}
                  className="bg-slate-700 border-slate-600 text-white min-h-[80px]"
                  placeholder="Social impact description..."
                />
              </div>
            </div>
          </div>

          {/* Comunidade */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-white">
              {language === 'pt' ? 'Comunidade Engajada' : 'Engaged Community'}
            </h3>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label className="text-slate-300">
                  {language === 'pt' ? 'Título (PT)' : 'Title (PT)'}
                </Label>
                <Input
                  value={aboutContent.community}
                  onChange={(e) => updateAboutContent('community', e.target.value)}
                  className="bg-slate-700 border-slate-600 text-white"
                  placeholder="Ex: Comunidade Engajada"
                />
              </div>
              <div className="space-y-2">
                <Label className="text-slate-300">
                  {language === 'pt' ? 'Título (EN)' : 'Title (EN)'}
                </Label>
                <Input
                  value={aboutContent.community_en}
                  onChange={(e) => updateAboutContent('community_en', e.target.value)}
                  className="bg-slate-700 border-slate-600 text-white"
                  placeholder="Ex: Engaged Community"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label className="text-slate-300">
                  {language === 'pt' ? 'Descrição (PT)' : 'Description (PT)'}
                </Label>
                <Textarea
                  value={aboutContent.community_desc}
                  onChange={(e) => updateAboutContent('community_desc', e.target.value)}
                  className="bg-slate-700 border-slate-600 text-white min-h-[80px]"
                  placeholder="Descrição da comunidade..."
                />
              </div>
              <div className="space-y-2">
                <Label className="text-slate-300">
                  {language === 'pt' ? 'Descrição (EN)' : 'Description (EN)'}
                </Label>
                <Textarea
                  value={aboutContent.community_desc_en}
                  onChange={(e) => updateAboutContent('community_desc_en', e.target.value)}
                  className="bg-slate-700 border-slate-600 text-white min-h-[80px]"
                  placeholder="Community description..."
                />
              </div>
            </div>
          </div>

          {/* Transparência */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-white">
              {language === 'pt' ? 'Transparência Total' : 'Total Transparency'}
            </h3>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label className="text-slate-300">
                  {language === 'pt' ? 'Título (PT)' : 'Title (PT)'}
                </Label>
                <Input
                  value={aboutContent.transparency}
                  onChange={(e) => updateAboutContent('transparency', e.target.value)}
                  className="bg-slate-700 border-slate-600 text-white"
                  placeholder="Ex: Transparência Total"
                />
              </div>
              <div className="space-y-2">
                <Label className="text-slate-300">
                  {language === 'pt' ? 'Título (EN)' : 'Title (EN)'}
                </Label>
                <Input
                  value={aboutContent.transparency_en}
                  onChange={(e) => updateAboutContent('transparency_en', e.target.value)}
                  className="bg-slate-700 border-slate-600 text-white"
                  placeholder="Ex: Total Transparency"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label className="text-slate-300">
                  {language === 'pt' ? 'Descrição (PT)' : 'Description (PT)'}
                </Label>
                <Textarea
                  value={aboutContent.transparency_desc}
                  onChange={(e) => updateAboutContent('transparency_desc', e.target.value)}
                  className="bg-slate-700 border-slate-600 text-white min-h-[80px]"
                  placeholder="Descrição da transparência..."
                />
              </div>
              <div className="space-y-2">
                <Label className="text-slate-300">
                  {language === 'pt' ? 'Descrição (EN)' : 'Description (EN)'}
                </Label>
                <Textarea
                  value={aboutContent.transparency_desc_en}
                  onChange={(e) => updateAboutContent('transparency_desc_en', e.target.value)}
                  className="bg-slate-700 border-slate-600 text-white min-h-[80px]"
                  placeholder="Transparency description..."
                />
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Impact Stats */}
      <Card className="bg-slate-800/50 border-slate-700">
        <CardHeader>
          <CardTitle className="text-white flex items-center">
            <Eye className="h-5 w-5 mr-2" />
            {language === 'pt' ? 'Estatísticas de Impacto' : 'Impact Statistics'}
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          {aboutContent.impactStats.map((stat) => (
            <div key={stat.id} className="p-4 bg-slate-700/50 rounded-lg border border-slate-600">
              <div className="flex items-center justify-between mb-4">
                <h4 className="text-white font-medium">{stat.label}</h4>
                <Switch
                  checked={stat.active}
                  onCheckedChange={(checked) => updateImpactStat(stat.id, 'active', checked)}
                />
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="space-y-2">
                  <Label className="text-slate-300">
                    {language === 'pt' ? 'Valor' : 'Value'}
                  </Label>
                  <Input
                    value={stat.value}
                    onChange={(e) => updateImpactStat(stat.id, 'value', e.target.value)}
                    className="bg-slate-600 border-slate-500 text-white"
                    placeholder="Ex: 10%"
                  />
                </div>
                <div className="space-y-2">
                  <Label className="text-slate-300">
                    {language === 'pt' ? 'Label (PT)' : 'Label (PT)'}
                  </Label>
                  <Input
                    value={stat.label}
                    onChange={(e) => updateImpactStat(stat.id, 'label', e.target.value)}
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
                    onChange={(e) => updateImpactStat(stat.id, 'label_en', e.target.value)}
                    className="bg-slate-600 border-slate-500 text-white"
                    placeholder="Label in English"
                  />
                </div>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
                <div className="space-y-2">
                  <Label className="text-slate-300">
                    {language === 'pt' ? 'Ícone' : 'Icon'}
                  </Label>
                  <Input
                    value={stat.icon}
                    onChange={(e) => updateImpactStat(stat.id, 'icon', e.target.value)}
                    className="bg-slate-600 border-slate-500 text-white"
                    placeholder="Ex: heart, users, globe, target"
                  />
                </div>
                <div className="space-y-2">
                  <Label className="text-slate-300">
                    {language === 'pt' ? 'Cor' : 'Color'}
                  </Label>
                  <Input
                    value={stat.color}
                    onChange={(e) => updateImpactStat(stat.id, 'color', e.target.value)}
                    className="bg-slate-600 border-slate-500 text-white"
                    placeholder="Ex: text-red-500"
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
          onClick={saveAboutContent}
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

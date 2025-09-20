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
  Users
} from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';
import { toast } from 'sonner';

interface SocialLink {
  id: string;
  name: string;
  name_en: string;
  href: string;
  followers: string;
  description: string;
  description_en: string;
  active: boolean;
}

interface CommunityFeature {
  id: string;
  title: string;
  title_en: string;
  stat: string;
  description: string;
  description_en: string;
  active: boolean;
}

interface NewsletterContent {
  title: string;
  title_en: string;
  description: string;
  description_en: string;
  placeholder: string;
  placeholder_en: string;
  buttonText: string;
  buttonText_en: string;
  successTitle: string;
  successTitle_en: string;
  successMessage: string;
  successMessage_en: string;
  benefits: Array<{
    id: string;
    text: string;
    text_en: string;
    active: boolean;
  }>;
  active: boolean;
}

interface CommunityContent {
  title: string;
  title_en: string;
  description: string;
  description_en: string;
  socialLinks: SocialLink[];
  features: CommunityFeature[];
  newsletter: NewsletterContent;
  active: boolean;
}

const defaultCommunityContent: CommunityContent = {
  title: 'Comunidade',
  title_en: 'Community',
  description: 'Junte-se à nossa comunidade vibrante e seja parte da revolução que está mudando o mundo através da blockchain.',
  description_en: 'Join our vibrant community and be part of the revolution that is changing the world through blockchain.',
  socialLinks: [
    {
      id: 'twitter',
      name: 'Twitter',
      name_en: 'Twitter',
      href: 'https://twitter.com/nutriatoken',
      followers: '15K+',
      description: 'Atualizações diárias e notícias',
      description_en: 'Daily updates and news',
      active: true
    },
    {
      id: 'telegram',
      name: 'Telegram',
      name_en: 'Telegram',
      href: 'https://t.me/nutriatoken',
      followers: '25K+',
      description: 'Chat da comunidade',
      description_en: 'Community chat',
      active: true
    },
    {
      id: 'discord',
      name: 'Discord',
      name_en: 'Discord',
      href: 'https://discord.gg/nutriatoken',
      followers: '12K+',
      description: 'Comunidade de gamers',
      description_en: 'Gaming community',
      active: true
    },
    {
      id: 'linktree',
      name: 'Linktree',
      name_en: 'Linktree',
      href: 'https://linktr.ee/nutriatoken',
      followers: 'Todos',
      description: 'Todos os links importantes',
      description_en: 'All important links',
      active: true
    }
  ],
  features: [
    {
      id: 'global',
      title: 'Comunidade Global',
      title_en: 'Global Community',
      stat: '50K+',
      description: 'Membros ativos',
      description_en: 'Active members',
      active: true
    },
    {
      id: 'support',
      title: 'Suporte 24/7',
      title_en: '24/7 Support',
      stat: '99%',
      description: 'Taxa de satisfação',
      description_en: 'Satisfaction rate',
      active: true
    },
    {
      id: 'content',
      title: 'Conteúdo Exclusivo',
      title_en: 'Exclusive Content',
      stat: '3x/semana',
      description: 'Atualizações e análises',
      description_en: 'Updates and analysis',
      active: true
    }
  ],
  newsletter: {
    title: 'Newsletter',
    title_en: 'Newsletter',
    description: 'Receba as melhores atualizações, análises de mercado e oportunidades de airdrop diretamente no seu email.',
    description_en: 'Receive the best updates, market analysis and airdrop opportunities directly in your email.',
    placeholder: 'Seu melhor email',
    placeholder_en: 'Your best email',
    buttonText: 'Inscrever-se',
    buttonText_en: 'Subscribe',
    successTitle: 'Inscrição Confirmada!',
    successTitle_en: 'Subscription Confirmed!',
    successMessage: 'Obrigado por se juntar à nossa comunidade!',
    successMessage_en: 'Thank you for joining our community!',
    benefits: [
      {
        id: 'weekly-updates',
        text: 'Atualizações semanais do projeto',
        text_en: 'Weekly project updates',
        active: true
      },
      {
        id: 'early-access',
        text: 'Acesso antecipado a novos recursos',
        text_en: 'Early access to new features',
        active: true
      },
      {
        id: 'exclusive-airdrops',
        text: 'Oportunidades exclusivas de airdrop',
        text_en: 'Exclusive airdrop opportunities',
        active: true
      },
      {
        id: 'market-analysis',
        text: 'Análises de mercado e insights',
        text_en: 'Market analysis and insights',
        active: true
      }
    ],
    active: true
  },
  active: true
};

export default function CommunityManager() {
  const { t, language } = useLanguage();
  const [communityContent, setCommunityContent] = useState<CommunityContent>(defaultCommunityContent);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    loadCommunityContent();
  }, []);

  const loadCommunityContent = () => {
    try {
      const saved = localStorage.getItem('communityContent');
      if (saved) {
        setCommunityContent(JSON.parse(saved));
      }
    } catch (error) {
      console.error('Erro ao carregar conteúdo do Community:', error);
      toast.error('Erro ao carregar conteúdo do Community');
    }
  };

  const saveCommunityContent = async () => {
    try {
      setSaving(true);
      
      localStorage.setItem('communityContent', JSON.stringify(communityContent));
      window.dispatchEvent(new Event('localStorageChange'));
      
      toast.success(
        language === 'pt' 
          ? 'Conteúdo do Community salvo com sucesso!' 
          : 'Community content saved successfully!'
      );
    } catch (error) {
      console.error('Erro ao salvar conteúdo do Community:', error);
      toast.error('Erro ao salvar conteúdo do Community');
    } finally {
      setSaving(false);
    }
  };

  const updateCommunityContent = (field: keyof CommunityContent, value: string | boolean) => {
    setCommunityContent(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const updateSocialLink = (linkId: string, field: keyof SocialLink, value: string | boolean) => {
    setCommunityContent(prev => ({
      ...prev,
      socialLinks: prev.socialLinks.map(link => 
        link.id === linkId ? { ...link, [field]: value } : link
      )
    }));
  };

  const updateFeature = (featureId: string, field: keyof CommunityFeature, value: string | boolean) => {
    setCommunityContent(prev => ({
      ...prev,
      features: prev.features.map(feature => 
        feature.id === featureId ? { ...feature, [field]: value } : feature
      )
    }));
  };

  const updateNewsletter = (field: keyof NewsletterContent, value: string | boolean) => {
    setCommunityContent(prev => ({
      ...prev,
      newsletter: {
        ...prev.newsletter,
        [field]: value
      }
    }));
  };

  const updateNewsletterBenefit = (benefitId: string, field: keyof NewsletterContent['benefits'][0], value: string | boolean) => {
    setCommunityContent(prev => ({
      ...prev,
      newsletter: {
        ...prev.newsletter,
        benefits: prev.newsletter.benefits.map(benefit => 
          benefit.id === benefitId ? { ...benefit, [field]: value } : benefit
        )
      }
    }));
  };

  const resetToDefault = () => {
    setCommunityContent(defaultCommunityContent);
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
            {language === 'pt' ? 'Gerenciador da Seção Community' : 'Community Section Manager'}
          </h2>
          <p className="text-slate-400">
            {language === 'pt' 
              ? 'Edite o conteúdo da seção Comunidade' 
              : 'Edit the Community section content'
            }
          </p>
        </div>
        <div className="flex items-center space-x-2">
          <Badge variant={communityContent.active ? 'default' : 'secondary'} className="bg-green-500/20 text-green-400 border-green-500/30">
            {communityContent.active 
              ? (language === 'pt' ? 'Ativo' : 'Active')
              : (language === 'pt' ? 'Inativo' : 'Inactive')
            }
          </Badge>
          <Switch
            checked={communityContent.active}
            onCheckedChange={(checked) => updateCommunityContent('active', checked)}
          />
        </div>
      </div>

      {/* Content Form */}
      <Card className="bg-slate-800/50 border-slate-700">
        <CardHeader>
          <CardTitle className="text-white flex items-center">
            <Users className="h-5 w-5 mr-2" />
            {language === 'pt' ? 'Conteúdo do Community' : 'Community Content'}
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
                value={communityContent.title}
                onChange={(e) => updateCommunityContent('title', e.target.value)}
                className="bg-slate-700 border-slate-600 text-white"
                placeholder="Ex: Comunidade"
              />
            </div>
            <div className="space-y-2">
              <Label className="text-slate-300">
                {language === 'pt' ? 'Título (Inglês)' : 'Title (English)'}
              </Label>
              <Input
                value={communityContent.title_en}
                onChange={(e) => updateCommunityContent('title_en', e.target.value)}
                className="bg-slate-700 border-slate-600 text-white"
                placeholder="Ex: Community"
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
                value={communityContent.description}
                onChange={(e) => updateCommunityContent('description', e.target.value)}
                className="bg-slate-700 border-slate-600 text-white min-h-[120px]"
                placeholder="Descrição da comunidade..."
              />
            </div>
            <div className="space-y-2">
              <Label className="text-slate-300">
                {language === 'pt' ? 'Descrição (Inglês)' : 'Description (English)'}
              </Label>
              <Textarea
                value={communityContent.description_en}
                onChange={(e) => updateCommunityContent('description_en', e.target.value)}
                className="bg-slate-700 border-slate-600 text-white min-h-[120px]"
                placeholder="Community description..."
              />
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Social Links */}
      <Card className="bg-slate-800/50 border-slate-700">
        <CardHeader>
          <CardTitle className="text-white flex items-center">
            <Users className="h-5 w-5 mr-2" />
            {language === 'pt' ? 'Redes Sociais' : 'Social Networks'}
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          {communityContent.socialLinks.map((link) => (
            <div key={link.id} className="p-4 bg-slate-700/50 rounded-lg border border-slate-600">
              <div className="flex items-center justify-between mb-4">
                <h4 className="text-white font-medium">{link.name}</h4>
                <Switch
                  checked={link.active}
                  onCheckedChange={(checked) => updateSocialLink(link.id, 'active', checked)}
                />
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label className="text-slate-300">
                    {language === 'pt' ? 'Nome (PT)' : 'Name (PT)'}
                  </Label>
                  <Input
                    value={link.name}
                    onChange={(e) => updateSocialLink(link.id, 'name', e.target.value)}
                    className="bg-slate-600 border-slate-500 text-white"
                    placeholder="Nome da rede social"
                  />
                </div>
                <div className="space-y-2">
                  <Label className="text-slate-300">
                    {language === 'pt' ? 'Nome (EN)' : 'Name (EN)'}
                  </Label>
                  <Input
                    value={link.name_en}
                    onChange={(e) => updateSocialLink(link.id, 'name_en', e.target.value)}
                    className="bg-slate-600 border-slate-500 text-white"
                    placeholder="Social network name"
                  />
                </div>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
                <div className="space-y-2">
                  <Label className="text-slate-300">
                    {language === 'pt' ? 'URL' : 'URL'}
                  </Label>
                  <Input
                    value={link.href}
                    onChange={(e) => updateSocialLink(link.id, 'href', e.target.value)}
                    className="bg-slate-600 border-slate-500 text-white"
                    placeholder="https://..."
                  />
                </div>
                <div className="space-y-2">
                  <Label className="text-slate-300">
                    {language === 'pt' ? 'Seguidores' : 'Followers'}
                  </Label>
                  <Input
                    value={link.followers}
                    onChange={(e) => updateSocialLink(link.id, 'followers', e.target.value)}
                    className="bg-slate-600 border-slate-500 text-white"
                    placeholder="Ex: 15K+"
                  />
                </div>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
                <div className="space-y-2">
                  <Label className="text-slate-300">
                    {language === 'pt' ? 'Descrição (PT)' : 'Description (PT)'}
                  </Label>
                  <Input
                    value={link.description}
                    onChange={(e) => updateSocialLink(link.id, 'description', e.target.value)}
                    className="bg-slate-600 border-slate-500 text-white"
                    placeholder="Descrição da rede social"
                  />
                </div>
                <div className="space-y-2">
                  <Label className="text-slate-300">
                    {language === 'pt' ? 'Descrição (EN)' : 'Description (EN)'}
                  </Label>
                  <Input
                    value={link.description_en}
                    onChange={(e) => updateSocialLink(link.id, 'description_en', e.target.value)}
                    className="bg-slate-600 border-slate-500 text-white"
                    placeholder="Social network description"
                  />
                </div>
              </div>
            </div>
          ))}
        </CardContent>
      </Card>

      {/* Community Features */}
      <Card className="bg-slate-800/50 border-slate-700">
        <CardHeader>
          <CardTitle className="text-white flex items-center">
            <Users className="h-5 w-5 mr-2" />
            {language === 'pt' ? 'Características da Comunidade' : 'Community Features'}
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          {communityContent.features.map((feature) => (
            <div key={feature.id} className="p-4 bg-slate-700/50 rounded-lg border border-slate-600">
              <div className="flex items-center justify-between mb-4">
                <h4 className="text-white font-medium">{feature.title}</h4>
                <Switch
                  checked={feature.active}
                  onCheckedChange={(checked) => updateFeature(feature.id, 'active', checked)}
                />
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="space-y-2">
                  <Label className="text-slate-300">
                    {language === 'pt' ? 'Estatística' : 'Statistic'}
                  </Label>
                  <Input
                    value={feature.stat}
                    onChange={(e) => updateFeature(feature.id, 'stat', e.target.value)}
                    className="bg-slate-600 border-slate-500 text-white"
                    placeholder="Ex: 50K+"
                  />
                </div>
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
                  <Input
                    value={feature.description}
                    onChange={(e) => updateFeature(feature.id, 'description', e.target.value)}
                    className="bg-slate-600 border-slate-500 text-white"
                    placeholder="Descrição da característica"
                  />
                </div>
                <div className="space-y-2">
                  <Label className="text-slate-300">
                    {language === 'pt' ? 'Descrição (EN)' : 'Description (EN)'}
                  </Label>
                  <Input
                    value={feature.description_en}
                    onChange={(e) => updateFeature(feature.id, 'description_en', e.target.value)}
                    className="bg-slate-600 border-slate-500 text-white"
                    placeholder="Feature description"
                  />
                </div>
              </div>
            </div>
          ))}
        </CardContent>
      </Card>

      {/* Newsletter */}
      <Card className="bg-slate-800/50 border-slate-700">
        <CardHeader>
          <CardTitle className="text-white flex items-center">
            <FileText className="h-5 w-5 mr-2" />
            {language === 'pt' ? 'Configurações da Newsletter' : 'Newsletter Settings'}
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="flex items-center justify-between">
            <h4 className="text-white font-medium">
              {language === 'pt' ? 'Ativar Newsletter' : 'Enable Newsletter'}
            </h4>
            <Switch
              checked={communityContent.newsletter.active}
              onCheckedChange={(checked) => updateNewsletter('active', checked)}
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label className="text-slate-300">
                {language === 'pt' ? 'Título (PT)' : 'Title (PT)'}
              </Label>
              <Input
                value={communityContent.newsletter.title}
                onChange={(e) => updateNewsletter('title', e.target.value)}
                className="bg-slate-700 border-slate-600 text-white"
                placeholder="Newsletter"
              />
            </div>
            <div className="space-y-2">
              <Label className="text-slate-300">
                {language === 'pt' ? 'Título (EN)' : 'Title (EN)'}
              </Label>
              <Input
                value={communityContent.newsletter.title_en}
                onChange={(e) => updateNewsletter('title_en', e.target.value)}
                className="bg-slate-700 border-slate-600 text-white"
                placeholder="Newsletter"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label className="text-slate-300">
                {language === 'pt' ? 'Descrição (PT)' : 'Description (PT)'}
              </Label>
              <Textarea
                value={communityContent.newsletter.description}
                onChange={(e) => updateNewsletter('description', e.target.value)}
                className="bg-slate-700 border-slate-600 text-white min-h-[100px]"
                placeholder="Descrição da newsletter..."
              />
            </div>
            <div className="space-y-2">
              <Label className="text-slate-300">
                {language === 'pt' ? 'Descrição (EN)' : 'Description (EN)'}
              </Label>
              <Textarea
                value={communityContent.newsletter.description_en}
                onChange={(e) => updateNewsletter('description_en', e.target.value)}
                className="bg-slate-700 border-slate-600 text-white min-h-[100px]"
                placeholder="Newsletter description..."
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label className="text-slate-300">
                {language === 'pt' ? 'Placeholder (PT)' : 'Placeholder (PT)'}
              </Label>
              <Input
                value={communityContent.newsletter.placeholder}
                onChange={(e) => updateNewsletter('placeholder', e.target.value)}
                className="bg-slate-700 border-slate-600 text-white"
                placeholder="Seu melhor email"
              />
            </div>
            <div className="space-y-2">
              <Label className="text-slate-300">
                {language === 'pt' ? 'Placeholder (EN)' : 'Placeholder (EN)'}
              </Label>
              <Input
                value={communityContent.newsletter.placeholder_en}
                onChange={(e) => updateNewsletter('placeholder_en', e.target.value)}
                className="bg-slate-700 border-slate-600 text-white"
                placeholder="Your best email"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label className="text-slate-300">
                {language === 'pt' ? 'Texto do Botão (PT)' : 'Button Text (PT)'}
              </Label>
              <Input
                value={communityContent.newsletter.buttonText}
                onChange={(e) => updateNewsletter('buttonText', e.target.value)}
                className="bg-slate-700 border-slate-600 text-white"
                placeholder="Inscrever-se"
              />
            </div>
            <div className="space-y-2">
              <Label className="text-slate-300">
                {language === 'pt' ? 'Texto do Botão (EN)' : 'Button Text (EN)'}
              </Label>
              <Input
                value={communityContent.newsletter.buttonText_en}
                onChange={(e) => updateNewsletter('buttonText_en', e.target.value)}
                className="bg-slate-700 border-slate-600 text-white"
                placeholder="Subscribe"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label className="text-slate-300">
                {language === 'pt' ? 'Título de Sucesso (PT)' : 'Success Title (PT)'}
              </Label>
              <Input
                value={communityContent.newsletter.successTitle}
                onChange={(e) => updateNewsletter('successTitle', e.target.value)}
                className="bg-slate-700 border-slate-600 text-white"
                placeholder="Inscrição Confirmada!"
              />
            </div>
            <div className="space-y-2">
              <Label className="text-slate-300">
                {language === 'pt' ? 'Título de Sucesso (EN)' : 'Success Title (EN)'}
              </Label>
              <Input
                value={communityContent.newsletter.successTitle_en}
                onChange={(e) => updateNewsletter('successTitle_en', e.target.value)}
                className="bg-slate-700 border-slate-600 text-white"
                placeholder="Subscription Confirmed!"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label className="text-slate-300">
                {language === 'pt' ? 'Mensagem de Sucesso (PT)' : 'Success Message (PT)'}
              </Label>
              <Input
                value={communityContent.newsletter.successMessage}
                onChange={(e) => updateNewsletter('successMessage', e.target.value)}
                className="bg-slate-700 border-slate-600 text-white"
                placeholder="Obrigado por se juntar à nossa comunidade!"
              />
            </div>
            <div className="space-y-2">
              <Label className="text-slate-300">
                {language === 'pt' ? 'Mensagem de Sucesso (EN)' : 'Success Message (EN)'}
              </Label>
              <Input
                value={communityContent.newsletter.successMessage_en}
                onChange={(e) => updateNewsletter('successMessage_en', e.target.value)}
                className="bg-slate-700 border-slate-600 text-white"
                placeholder="Thank you for joining our community!"
              />
            </div>
          </div>

          {/* Newsletter Benefits */}
          <div className="space-y-4">
            <h5 className="text-white font-medium">
              {language === 'pt' ? 'Benefícios da Newsletter' : 'Newsletter Benefits'}
            </h5>
            {communityContent.newsletter.benefits.map((benefit) => (
              <div key={benefit.id} className="p-3 bg-slate-700/50 rounded border border-slate-600">
                <div className="flex items-center justify-between mb-3">
                  <h6 className="text-white text-sm font-medium">{benefit.text}</h6>
                  <Switch
                    checked={benefit.active}
                    onCheckedChange={(checked) => updateNewsletterBenefit(benefit.id, 'active', checked)}
                  />
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  <div className="space-y-2">
                    <Label className="text-slate-400 text-xs">
                      {language === 'pt' ? 'Texto (PT)' : 'Text (PT)'}
                    </Label>
                    <Input
                      value={benefit.text}
                      onChange={(e) => updateNewsletterBenefit(benefit.id, 'text', e.target.value)}
                      className="bg-slate-600 border-slate-500 text-white text-sm"
                      placeholder="Benefício da newsletter"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label className="text-slate-400 text-xs">
                      {language === 'pt' ? 'Texto (EN)' : 'Text (EN)'}
                    </Label>
                    <Input
                      value={benefit.text_en}
                      onChange={(e) => updateNewsletterBenefit(benefit.id, 'text_en', e.target.value)}
                      className="bg-slate-600 border-slate-500 text-white text-sm"
                      placeholder="Newsletter benefit"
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
          onClick={saveCommunityContent}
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

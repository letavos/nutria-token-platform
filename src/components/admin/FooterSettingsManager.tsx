import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Badge } from '@/components/ui/badge';
import { Switch } from '@/components/ui/switch';
import { 
  Settings, 
  Save, 
  RefreshCw, 
  Upload,
  Link,
  Plus,
  Trash2,
  Globe
} from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';
import { toast } from 'sonner';

interface FooterLink {
  id: string;
  title: string;
  title_en: string;
  url: string;
  active: boolean;
}

interface FooterSection {
  id: string;
  title: string;
  title_en: string;
  links: FooterLink[];
  active: boolean;
}

interface FooterSettings {
  logo: string;
  description: string;
  description_en: string;
  copyright: string;
  copyright_en: string;
  sections: FooterSection[];
  socialLinks: FooterLink[];
  active: boolean;
}

const defaultFooterSettings: FooterSettings = {
  logo: '',
  description: 'O token que alimenta o futuro. Uma criptomoeda com propósito social que combina tecnologia blockchain com impacto real no combate à fome mundial.',
  description_en: 'The token that feeds the future. A cryptocurrency with social purpose that combines blockchain technology with real impact in fighting world hunger.',
  copyright: '© 2024 Nutria Token. Todos os direitos reservados.',
  copyright_en: '© 2024 Nutria Token. All rights reserved.',
  sections: [
    {
      id: 'company',
      title: 'Empresa',
      title_en: 'Company',
      active: true,
      links: [
        {
          id: 'about',
          title: 'Sobre Nós',
          title_en: 'About Us',
          url: '#about',
          active: true
        },
        {
          id: 'team',
          title: 'Equipe',
          title_en: 'Team',
          url: '#team',
          active: true
        },
        {
          id: 'careers',
          title: 'Carreiras',
          title_en: 'Careers',
          url: '#careers',
          active: true
        }
      ]
    },
    {
      id: 'resources',
      title: 'Recursos',
      title_en: 'Resources',
      active: true,
      links: [
        {
          id: 'whitepaper',
          title: 'Whitepaper',
          title_en: 'Whitepaper',
          url: '#whitepaper',
          active: true
        },
        {
          id: 'docs',
          title: 'Documentação',
          title_en: 'Documentation',
          url: '#docs',
          active: true
        },
        {
          id: 'faq',
          title: 'FAQ',
          title_en: 'FAQ',
          url: '#faq',
          active: true
        }
      ]
    },
    {
      id: 'legal',
      title: 'Legal',
      title_en: 'Legal',
      active: true,
      links: [
        {
          id: 'privacy',
          title: 'Privacidade',
          title_en: 'Privacy',
          url: '/privacy',
          active: true
        },
        {
          id: 'terms',
          title: 'Termos',
          title_en: 'Terms',
          url: '/terms',
          active: true
        },
        {
          id: 'cookies',
          title: 'Cookies',
          title_en: 'Cookies',
          url: '#cookies',
          active: true
        }
      ]
    }
  ],
  socialLinks: [
    {
      id: 'twitter',
      title: 'Twitter',
      title_en: 'Twitter',
      url: 'https://twitter.com/nutriatoken',
      active: true
    },
    {
      id: 'telegram',
      title: 'Telegram',
      title_en: 'Telegram',
      url: 'https://t.me/nutriatoken',
      active: true
    },
    {
      id: 'discord',
      title: 'Discord',
      title_en: 'Discord',
      url: 'https://discord.gg/nutriatoken',
      active: true
    },
    {
      id: 'github',
      title: 'GitHub',
      title_en: 'GitHub',
      url: 'https://github.com/nutriatoken',
      active: true
    }
  ],
  active: true
};

export default function FooterSettingsManager() {
  const { t, language } = useLanguage();
  const [footerSettings, setFooterSettings] = useState<FooterSettings>(defaultFooterSettings);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    loadFooterSettings();
  }, []);

  const loadFooterSettings = () => {
    try {
      const saved = localStorage.getItem('footerSettings');
      if (saved) {
        setFooterSettings(JSON.parse(saved));
      }
    } catch (error) {
      console.error('Erro ao carregar configurações do footer:', error);
      toast.error('Erro ao carregar configurações do footer');
    }
  };

  const saveFooterSettings = async () => {
    try {
      setSaving(true);
      
      localStorage.setItem('footerSettings', JSON.stringify(footerSettings));
      window.dispatchEvent(new Event('localStorageChange'));
      
      toast.success(
        language === 'pt' 
          ? 'Configurações do footer salvas com sucesso!' 
          : 'Footer settings saved successfully!'
      );
    } catch (error) {
      console.error('Erro ao salvar configurações do footer:', error);
      toast.error('Erro ao salvar configurações do footer');
    } finally {
      setSaving(false);
    }
  };

  const updateFooterSettings = (field: keyof FooterSettings, value: string | boolean | FooterSection[] | FooterLink[]) => {
    setFooterSettings(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const updateSection = (sectionId: string, field: keyof FooterSection, value: string | boolean) => {
    setFooterSettings(prev => ({
      ...prev,
      sections: prev.sections.map(section => 
        section.id === sectionId ? { ...section, [field]: value } : section
      )
    }));
  };

  const updateSectionLink = (sectionId: string, linkId: string, field: keyof FooterLink, value: string | boolean) => {
    setFooterSettings(prev => ({
      ...prev,
      sections: prev.sections.map(section => 
        section.id === sectionId 
          ? {
              ...section,
              links: section.links.map(link =>
                link.id === linkId ? { ...link, [field]: value } : link
              )
            }
          : section
      )
    }));
  };

  const updateSocialLink = (linkId: string, field: keyof FooterLink, value: string | boolean) => {
    setFooterSettings(prev => ({
      ...prev,
      socialLinks: prev.socialLinks.map(link => 
        link.id === linkId ? { ...link, [field]: value } : link
      )
    }));
  };

  const addSectionLink = (sectionId: string) => {
    const newLink: FooterLink = {
      id: `link-${Date.now()}`,
      title: 'Novo Link',
      title_en: 'New Link',
      url: '#',
      active: true
    };

    setFooterSettings(prev => ({
      ...prev,
      sections: prev.sections.map(section => 
        section.id === sectionId 
          ? { ...section, links: [...section.links, newLink] }
          : section
      )
    }));
  };

  const removeSectionLink = (sectionId: string, linkId: string) => {
    setFooterSettings(prev => ({
      ...prev,
      sections: prev.sections.map(section => 
        section.id === sectionId 
          ? { ...section, links: section.links.filter(link => link.id !== linkId) }
          : section
      )
    }));
  };

  const addSocialLink = () => {
    const newLink: FooterLink = {
      id: `social-${Date.now()}`,
      title: 'Nova Rede',
      title_en: 'New Network',
      url: '#',
      active: true
    };

    setFooterSettings(prev => ({
      ...prev,
      socialLinks: [...prev.socialLinks, newLink]
    }));
  };

  const removeSocialLink = (linkId: string) => {
    setFooterSettings(prev => ({
      ...prev,
      socialLinks: prev.socialLinks.filter(link => link.id !== linkId)
    }));
  };

  const handleLogoUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (e) => {
        const result = e.target?.result as string;
        updateFooterSettings('logo', result);
      };
      reader.readAsDataURL(file);
    }
  };

  const resetToDefault = () => {
    setFooterSettings(defaultFooterSettings);
    toast.success(
      language === 'pt' 
        ? 'Configurações resetadas para padrão!' 
        : 'Settings reset to default!'
    );
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-white">
            {language === 'pt' ? 'Configurações do Footer' : 'Footer Settings'}
          </h2>
          <p className="text-slate-400">
            {language === 'pt' 
              ? 'Configure o logo, textos e links do footer' 
              : 'Configure footer logo, texts and links'
            }
          </p>
        </div>
        <div className="flex items-center space-x-2">
          <Badge variant={footerSettings.active ? 'default' : 'secondary'} className="bg-green-500/20 text-green-400 border-green-500/30">
            {footerSettings.active 
              ? (language === 'pt' ? 'Ativo' : 'Active')
              : (language === 'pt' ? 'Inativo' : 'Inactive')
            }
          </Badge>
          <Switch
            checked={footerSettings.active}
            onCheckedChange={(checked) => updateFooterSettings('active', checked)}
          />
        </div>
      </div>

      {/* Footer Logo */}
      <Card className="bg-slate-800/50 border-slate-700">
        <CardHeader>
          <CardTitle className="text-white flex items-center">
            <Upload className="h-5 w-5 mr-2" />
            {language === 'pt' ? 'Logo do Footer' : 'Footer Logo'}
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <Label className="text-slate-300">
              {language === 'pt' ? 'Upload do Logo' : 'Logo Upload'}
            </Label>
            <Input
              type="file"
              accept="image/*"
              onChange={handleLogoUpload}
              className="bg-slate-700 border-slate-600 text-white file:bg-slate-600 file:text-white file:border-0 file:rounded-md file:px-4 file:py-2 file:mr-4"
            />
          </div>
          
          {footerSettings.logo && (
            <div className="mt-4">
              <Label className="text-slate-300 mb-2 block">
                {language === 'pt' ? 'Preview do Logo' : 'Logo Preview'}
              </Label>
              <div className="w-32 h-16 border border-slate-600 rounded-lg overflow-hidden bg-slate-700 flex items-center justify-center">
                <img 
                  src={footerSettings.logo} 
                  alt="Footer Logo Preview" 
                  className="max-w-full max-h-full object-contain"
                />
              </div>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Footer Text */}
      <Card className="bg-slate-800/50 border-slate-700">
        <CardHeader>
          <CardTitle className="text-white flex items-center">
            <Globe className="h-5 w-5 mr-2" />
            {language === 'pt' ? 'Textos do Footer' : 'Footer Texts'}
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          {/* Description */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label className="text-slate-300">
                {language === 'pt' ? 'Descrição (Português)' : 'Description (Portuguese)'}
              </Label>
              <Textarea
                value={footerSettings.description}
                onChange={(e) => updateFooterSettings('description', e.target.value)}
                className="bg-slate-700 border-slate-600 text-white min-h-[100px]"
                placeholder="Descrição do footer..."
              />
            </div>
            <div className="space-y-2">
              <Label className="text-slate-300">
                {language === 'pt' ? 'Descrição (Inglês)' : 'Description (English)'}
              </Label>
              <Textarea
                value={footerSettings.description_en}
                onChange={(e) => updateFooterSettings('description_en', e.target.value)}
                className="bg-slate-700 border-slate-600 text-white min-h-[100px]"
                placeholder="Footer description..."
              />
            </div>
          </div>

          {/* Copyright */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label className="text-slate-300">
                {language === 'pt' ? 'Copyright (Português)' : 'Copyright (Portuguese)'}
              </Label>
              <Input
                value={footerSettings.copyright}
                onChange={(e) => updateFooterSettings('copyright', e.target.value)}
                className="bg-slate-700 border-slate-600 text-white"
                placeholder="© 2024 Nutria Token. Todos os direitos reservados."
              />
            </div>
            <div className="space-y-2">
              <Label className="text-slate-300">
                {language === 'pt' ? 'Copyright (Inglês)' : 'Copyright (English)'}
              </Label>
              <Input
                value={footerSettings.copyright_en}
                onChange={(e) => updateFooterSettings('copyright_en', e.target.value)}
                className="bg-slate-700 border-slate-600 text-white"
                placeholder="© 2024 Nutria Token. All rights reserved."
              />
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Footer Sections */}
      <Card className="bg-slate-800/50 border-slate-700">
        <CardHeader>
          <CardTitle className="text-white flex items-center">
            <Link className="h-5 w-5 mr-2" />
            {language === 'pt' ? 'Seções do Footer' : 'Footer Sections'}
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          {footerSettings.sections.map((section) => (
            <div key={section.id} className="p-4 bg-slate-700/50 rounded-lg border border-slate-600">
              <div className="flex items-center justify-between mb-4">
                <h4 className="text-white font-medium">{section.title}</h4>
                <Switch
                  checked={section.active}
                  onCheckedChange={(checked) => updateSection(section.id, 'active', checked)}
                />
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                <div className="space-y-2">
                  <Label className="text-slate-300">
                    {language === 'pt' ? 'Título (PT)' : 'Title (PT)'}
                  </Label>
                  <Input
                    value={section.title}
                    onChange={(e) => updateSection(section.id, 'title', e.target.value)}
                    className="bg-slate-600 border-slate-500 text-white"
                    placeholder="Título da seção"
                  />
                </div>
                <div className="space-y-2">
                  <Label className="text-slate-300">
                    {language === 'pt' ? 'Título (EN)' : 'Title (EN)'}
                  </Label>
                  <Input
                    value={section.title_en}
                    onChange={(e) => updateSection(section.id, 'title_en', e.target.value)}
                    className="bg-slate-600 border-slate-500 text-white"
                    placeholder="Section title"
                  />
                </div>
              </div>

              {/* Section Links */}
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <h5 className="text-slate-300 font-medium">
                    {language === 'pt' ? 'Links' : 'Links'}
                  </h5>
                  <Button
                    onClick={() => addSectionLink(section.id)}
                    size="sm"
                    className="bg-blue-600 hover:bg-blue-700 text-white"
                  >
                    <Plus className="h-4 w-4 mr-1" />
                    {language === 'pt' ? 'Adicionar' : 'Add'}
                  </Button>
                </div>
                
                {section.links.map((link) => (
                  <div key={link.id} className="p-3 bg-slate-600/50 rounded border border-slate-500">
                    <div className="flex items-center justify-between mb-3">
                      <h6 className="text-white text-sm font-medium">{link.title}</h6>
                      <div className="flex items-center space-x-2">
                        <Switch
                          checked={link.active}
                          onCheckedChange={(checked) => updateSectionLink(section.id, link.id, 'active', checked)}
                        />
                        <Button
                          onClick={() => removeSectionLink(section.id, link.id)}
                          size="sm"
                          variant="destructive"
                        >
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </div>
                    </div>
                    
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                      <div className="space-y-2">
                        <Label className="text-slate-400 text-xs">
                          {language === 'pt' ? 'Título (PT)' : 'Title (PT)'}
                        </Label>
                        <Input
                          value={link.title}
                          onChange={(e) => updateSectionLink(section.id, link.id, 'title', e.target.value)}
                          className="bg-slate-500 border-slate-400 text-white text-sm"
                          placeholder="Título do link"
                        />
                      </div>
                      <div className="space-y-2">
                        <Label className="text-slate-400 text-xs">
                          {language === 'pt' ? 'Título (EN)' : 'Title (EN)'}
                        </Label>
                        <Input
                          value={link.title_en}
                          onChange={(e) => updateSectionLink(section.id, link.id, 'title_en', e.target.value)}
                          className="bg-slate-500 border-slate-400 text-white text-sm"
                          placeholder="Link title"
                        />
                      </div>
                      <div className="space-y-2">
                        <Label className="text-slate-400 text-xs">
                          {language === 'pt' ? 'URL' : 'URL'}
                        </Label>
                        <Input
                          value={link.url}
                          onChange={(e) => updateSectionLink(section.id, link.id, 'url', e.target.value)}
                          className="bg-slate-500 border-slate-400 text-white text-sm"
                          placeholder="https://..."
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

      {/* Social Links */}
      <Card className="bg-slate-800/50 border-slate-700">
        <CardHeader>
          <CardTitle className="text-white flex items-center">
            <Globe className="h-5 w-5 mr-2" />
            {language === 'pt' ? 'Redes Sociais' : 'Social Networks'}
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center justify-between">
            <h5 className="text-slate-300 font-medium">
              {language === 'pt' ? 'Links das Redes Sociais' : 'Social Media Links'}
            </h5>
            <Button
              onClick={addSocialLink}
              size="sm"
              className="bg-blue-600 hover:bg-blue-700 text-white"
            >
              <Plus className="h-4 w-4 mr-1" />
              {language === 'pt' ? 'Adicionar' : 'Add'}
            </Button>
          </div>
          
          {footerSettings.socialLinks.map((link) => (
            <div key={link.id} className="p-3 bg-slate-700/50 rounded border border-slate-600">
              <div className="flex items-center justify-between mb-3">
                <h6 className="text-white text-sm font-medium">{link.title}</h6>
                <div className="flex items-center space-x-2">
                  <Switch
                    checked={link.active}
                    onCheckedChange={(checked) => updateSocialLink(link.id, 'active', checked)}
                  />
                  <Button
                    onClick={() => removeSocialLink(link.id)}
                    size="sm"
                    variant="destructive"
                  >
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </div>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                <div className="space-y-2">
                  <Label className="text-slate-400 text-xs">
                    {language === 'pt' ? 'Nome (PT)' : 'Name (PT)'}
                  </Label>
                  <Input
                    value={link.title}
                    onChange={(e) => updateSocialLink(link.id, 'title', e.target.value)}
                    className="bg-slate-600 border-slate-500 text-white text-sm"
                    placeholder="Nome da rede"
                  />
                </div>
                <div className="space-y-2">
                  <Label className="text-slate-400 text-xs">
                    {language === 'pt' ? 'Nome (EN)' : 'Name (EN)'}
                  </Label>
                  <Input
                    value={link.title_en}
                    onChange={(e) => updateSocialLink(link.id, 'title_en', e.target.value)}
                    className="bg-slate-600 border-slate-500 text-white text-sm"
                    placeholder="Network name"
                  />
                </div>
                <div className="space-y-2">
                  <Label className="text-slate-400 text-xs">
                    {language === 'pt' ? 'URL' : 'URL'}
                  </Label>
                  <Input
                    value={link.url}
                    onChange={(e) => updateSocialLink(link.id, 'url', e.target.value)}
                    className="bg-slate-600 border-slate-500 text-white text-sm"
                    placeholder="https://..."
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
          onClick={saveFooterSettings}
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

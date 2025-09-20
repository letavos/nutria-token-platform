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
  Palette,
  Globe
} from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';
import { toast } from 'sonner';

interface SiteSettings {
  siteName: string;
  siteName_en: string;
  siteDescription: string;
  siteDescription_en: string;
  logo: string;
  primaryColor: string;
  secondaryColor: string;
  accentColor: string;
  backgroundColor: string;
  textColor: string;
  active: boolean;
}

const defaultSiteSettings: SiteSettings = {
  siteName: 'Nutria Token',
  siteName_en: 'Nutria Token',
  siteDescription: 'O token que alimenta o futuro - Uma criptomoeda com propósito social',
  siteDescription_en: 'The token that feeds the future - A cryptocurrency with social purpose',
  logo: '',
  primaryColor: '#10B981', // nutria-green
  secondaryColor: '#F59E0B', // nutria-orange
  accentColor: '#8B5CF6', // nutria-purple
  backgroundColor: '#FFFFFF',
  textColor: '#1F2937',
  active: true
};

export default function SiteSettingsManager() {
  const { t, language } = useLanguage();
  const [siteSettings, setSiteSettings] = useState<SiteSettings>(defaultSiteSettings);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    loadSiteSettings();
  }, []);

  const loadSiteSettings = () => {
    try {
      const saved = localStorage.getItem('siteSettings');
      if (saved) {
        setSiteSettings(JSON.parse(saved));
      }
    } catch (error) {
      console.error('Erro ao carregar configurações do site:', error);
      toast.error('Erro ao carregar configurações do site');
    }
  };

  const saveSiteSettings = async () => {
    try {
      setSaving(true);
      
      localStorage.setItem('siteSettings', JSON.stringify(siteSettings));
      window.dispatchEvent(new Event('localStorageChange'));
      
      toast.success(
        language === 'pt' 
          ? 'Configurações do site salvas com sucesso!' 
          : 'Site settings saved successfully!'
      );
    } catch (error) {
      console.error('Erro ao salvar configurações do site:', error);
      toast.error('Erro ao salvar configurações do site');
    } finally {
      setSaving(false);
    }
  };

  const updateSiteSettings = (field: keyof SiteSettings, value: string | boolean) => {
    setSiteSettings(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const handleLogoUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (e) => {
        const result = e.target?.result as string;
        updateSiteSettings('logo', result);
      };
      reader.readAsDataURL(file);
    }
  };

  const resetToDefault = () => {
    setSiteSettings(defaultSiteSettings);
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
            {language === 'pt' ? 'Configurações do Site' : 'Site Settings'}
          </h2>
          <p className="text-slate-400">
            {language === 'pt' 
              ? 'Configure o nome, descrição, logo e cores do site' 
              : 'Configure site name, description, logo and colors'
            }
          </p>
        </div>
        <div className="flex items-center space-x-2">
          <Badge variant={siteSettings.active ? 'default' : 'secondary'} className="bg-green-500/20 text-green-400 border-green-500/30">
            {siteSettings.active 
              ? (language === 'pt' ? 'Ativo' : 'Active')
              : (language === 'pt' ? 'Inativo' : 'Inactive')
            }
          </Badge>
          <Switch
            checked={siteSettings.active}
            onCheckedChange={(checked) => updateSiteSettings('active', checked)}
          />
        </div>
      </div>

      {/* Site Information */}
      <Card className="bg-slate-800/50 border-slate-700">
        <CardHeader>
          <CardTitle className="text-white flex items-center">
            <Globe className="h-5 w-5 mr-2" />
            {language === 'pt' ? 'Informações do Site' : 'Site Information'}
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          {/* Site Name */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label className="text-slate-300">
                {language === 'pt' ? 'Nome do Site (Português)' : 'Site Name (Portuguese)'}
              </Label>
              <Input
                value={siteSettings.siteName}
                onChange={(e) => updateSiteSettings('siteName', e.target.value)}
                className="bg-slate-700 border-slate-600 text-white"
                placeholder="Ex: Nutria Token"
              />
            </div>
            <div className="space-y-2">
              <Label className="text-slate-300">
                {language === 'pt' ? 'Nome do Site (Inglês)' : 'Site Name (English)'}
              </Label>
              <Input
                value={siteSettings.siteName_en}
                onChange={(e) => updateSiteSettings('siteName_en', e.target.value)}
                className="bg-slate-700 border-slate-600 text-white"
                placeholder="Ex: Nutria Token"
              />
            </div>
          </div>

          {/* Site Description */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label className="text-slate-300">
                {language === 'pt' ? 'Descrição (Português)' : 'Description (Portuguese)'}
              </Label>
              <Textarea
                value={siteSettings.siteDescription}
                onChange={(e) => updateSiteSettings('siteDescription', e.target.value)}
                className="bg-slate-700 border-slate-600 text-white min-h-[100px]"
                placeholder="Descrição do site..."
              />
            </div>
            <div className="space-y-2">
              <Label className="text-slate-300">
                {language === 'pt' ? 'Descrição (Inglês)' : 'Description (English)'}
              </Label>
              <Textarea
                value={siteSettings.siteDescription_en}
                onChange={(e) => updateSiteSettings('siteDescription_en', e.target.value)}
                className="bg-slate-700 border-slate-600 text-white min-h-[100px]"
                placeholder="Site description..."
              />
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Logo Upload */}
      <Card className="bg-slate-800/50 border-slate-700">
        <CardHeader>
          <CardTitle className="text-white flex items-center">
            <Upload className="h-5 w-5 mr-2" />
            {language === 'pt' ? 'Logo do Site' : 'Site Logo'}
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
          
          {siteSettings.logo && (
            <div className="mt-4">
              <Label className="text-slate-300 mb-2 block">
                {language === 'pt' ? 'Preview do Logo' : 'Logo Preview'}
              </Label>
              <div className="w-32 h-32 border border-slate-600 rounded-lg overflow-hidden bg-slate-700 flex items-center justify-center">
                <img 
                  src={siteSettings.logo} 
                  alt="Logo Preview" 
                  className="max-w-full max-h-full object-contain"
                />
              </div>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Color Settings */}
      <Card className="bg-slate-800/50 border-slate-700">
        <CardHeader>
          <CardTitle className="text-white flex items-center">
            <Palette className="h-5 w-5 mr-2" />
            {language === 'pt' ? 'Configurações de Cores' : 'Color Settings'}
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label className="text-slate-300">
                {language === 'pt' ? 'Cor Primária' : 'Primary Color'}
              </Label>
              <div className="flex items-center space-x-2">
                <Input
                  type="color"
                  value={siteSettings.primaryColor}
                  onChange={(e) => updateSiteSettings('primaryColor', e.target.value)}
                  className="w-16 h-10 p-1 border-slate-600 rounded"
                />
                <Input
                  value={siteSettings.primaryColor}
                  onChange={(e) => updateSiteSettings('primaryColor', e.target.value)}
                  className="bg-slate-700 border-slate-600 text-white flex-1"
                  placeholder="#10B981"
                />
              </div>
            </div>
            
            <div className="space-y-2">
              <Label className="text-slate-300">
                {language === 'pt' ? 'Cor Secundária' : 'Secondary Color'}
              </Label>
              <div className="flex items-center space-x-2">
                <Input
                  type="color"
                  value={siteSettings.secondaryColor}
                  onChange={(e) => updateSiteSettings('secondaryColor', e.target.value)}
                  className="w-16 h-10 p-1 border-slate-600 rounded"
                />
                <Input
                  value={siteSettings.secondaryColor}
                  onChange={(e) => updateSiteSettings('secondaryColor', e.target.value)}
                  className="bg-slate-700 border-slate-600 text-white flex-1"
                  placeholder="#F59E0B"
                />
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label className="text-slate-300">
                {language === 'pt' ? 'Cor de Destaque' : 'Accent Color'}
              </Label>
              <div className="flex items-center space-x-2">
                <Input
                  type="color"
                  value={siteSettings.accentColor}
                  onChange={(e) => updateSiteSettings('accentColor', e.target.value)}
                  className="w-16 h-10 p-1 border-slate-600 rounded"
                />
                <Input
                  value={siteSettings.accentColor}
                  onChange={(e) => updateSiteSettings('accentColor', e.target.value)}
                  className="bg-slate-700 border-slate-600 text-white flex-1"
                  placeholder="#8B5CF6"
                />
              </div>
            </div>
            
            <div className="space-y-2">
              <Label className="text-slate-300">
                {language === 'pt' ? 'Cor de Fundo' : 'Background Color'}
              </Label>
              <div className="flex items-center space-x-2">
                <Input
                  type="color"
                  value={siteSettings.backgroundColor}
                  onChange={(e) => updateSiteSettings('backgroundColor', e.target.value)}
                  className="w-16 h-10 p-1 border-slate-600 rounded"
                />
                <Input
                  value={siteSettings.backgroundColor}
                  onChange={(e) => updateSiteSettings('backgroundColor', e.target.value)}
                  className="bg-slate-700 border-slate-600 text-white flex-1"
                  placeholder="#FFFFFF"
                />
              </div>
            </div>
          </div>

          <div className="space-y-2">
            <Label className="text-slate-300">
              {language === 'pt' ? 'Cor do Texto' : 'Text Color'}
            </Label>
            <div className="flex items-center space-x-2">
              <Input
                type="color"
                value={siteSettings.textColor}
                onChange={(e) => updateSiteSettings('textColor', e.target.value)}
                className="w-16 h-10 p-1 border-slate-600 rounded"
              />
              <Input
                value={siteSettings.textColor}
                onChange={(e) => updateSiteSettings('textColor', e.target.value)}
                className="bg-slate-700 border-slate-600 text-white flex-1"
                placeholder="#1F2937"
              />
            </div>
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
          onClick={saveSiteSettings}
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

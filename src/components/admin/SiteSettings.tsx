
import { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Switch } from '@/components/ui/switch';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { supabase } from '@/integrations/supabase/client';
import { toast } from 'sonner';
import { Save, Settings } from 'lucide-react';

interface SiteSetting {
  id?: string;
  key: string;
  value: any;
}

export function SiteSettings() {
  const [settings, setSettings] = useState<Record<string, any>>({});
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    loadSettings();
  }, []);

  const loadSettings = async () => {
    try {
      const { data, error } = await supabase
        .from('site_settings')
        .select('*');

      if (error) {
        console.error('Error loading settings:', error);
        toast.error('Erro ao carregar configurações');
        return;
      }

      const settingsMap: Record<string, any> = {};
      (data || []).forEach((setting) => {
        settingsMap[setting.key] = setting.value;
      });

      setSettings(settingsMap);
    } catch (error) {
      console.error('Error in loadSettings:', error);
      toast.error('Erro ao carregar configurações');
    } finally {
      setLoading(false);
    }
  };

  const updateSetting = async (key: string, value: any) => {
    try {
      const { error } = await supabase
        .from('site_settings')
        .upsert({
          key,
          value: typeof value === 'object' ? value : JSON.stringify(value)
        });

      if (error) throw error;

      setSettings(prev => ({ ...prev, [key]: value }));
    } catch (error) {
      console.error('Error updating setting:', error);
      throw error;
    }
  };

  const handleSaveAll = async () => {
    setSaving(true);
    try {
      const updates = Object.entries(settings).map(([key, value]) => ({
        key,
        value: typeof value === 'object' ? value : JSON.stringify(value)
      }));

      for (const update of updates) {
        await supabase
          .from('site_settings')
          .upsert(update);
      }

      toast.success('Configurações salvas com sucesso!');
    } catch (error) {
      console.error('Error saving settings:', error);
      toast.error('Erro ao salvar configurações');
    } finally {
      setSaving(false);
    }
  };

  const getSettingValue = (key: string, defaultValue: any = '') => {
    const value = settings[key];
    if (value === undefined) return defaultValue;
    if (typeof value === 'string') {
      try {
        return JSON.parse(value);
      } catch {
        return value;
      }
    }
    return value;
  };

  if (loading) {
    return <div>Carregando configurações...</div>;
  }

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h3 className="text-lg font-semibold flex items-center gap-2">
          <Settings className="h-5 w-5" />
          Configurações do Site
        </h3>
        <Button onClick={handleSaveAll} disabled={saving}>
          <Save className="h-4 w-4 mr-2" />
          {saving ? 'Salvando...' : 'Salvar Todas'}
        </Button>
      </div>

      <Tabs defaultValue="general" className="space-y-4">
        <TabsList>
          <TabsTrigger value="general">Geral</TabsTrigger>
          <TabsTrigger value="points">Pontos</TabsTrigger>
          <TabsTrigger value="presale">Pré-venda</TabsTrigger>
          <TabsTrigger value="social">Social</TabsTrigger>
        </TabsList>

        <TabsContent value="general" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Configurações Gerais</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <Label>Nome do Site</Label>
                <Input
                  value={getSettingValue('site_name', 'Nutria Token')}
                  onChange={(e) => setSettings(prev => ({ ...prev, site_name: e.target.value }))}
                  placeholder="Nome do site"
                />
              </div>
              
              <div>
                <Label>Descrição do Site</Label>
                <Textarea
                  value={getSettingValue('site_description', '')}
                  onChange={(e) => setSettings(prev => ({ ...prev, site_description: e.target.value }))}
                  placeholder="Descrição do site"
                />
              </div>

              <div className="flex items-center space-x-2">
                <Switch
                  checked={getSettingValue('maintenance_mode', false)}
                  onCheckedChange={(checked) => setSettings(prev => ({ ...prev, maintenance_mode: checked }))}
                />
                <Label>Modo de Manutenção</Label>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="points" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Sistema de Pontos pNTR</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <Label>Multiplicador de Pontos por Missão</Label>
                <Input
                  type="number"
                  step="0.1"
                  value={getSettingValue('mission_points_multiplier', 1)}
                  onChange={(e) => setSettings(prev => ({ ...prev, mission_points_multiplier: parseFloat(e.target.value) || 1 }))}
                  placeholder="1.0"
                />
                <p className="text-sm text-muted-foreground">
                  Multiplica os pontos de todas as missões (ex: 1.5 = +50% de bônus)
                </p>
              </div>

              <div>
                <Label>Pontos por Indicação (Indicador)</Label>
                <Input
                  type="number"
                  value={getSettingValue('referral_bonus_points', 100)}
                  onChange={(e) => setSettings(prev => ({ ...prev, referral_bonus_points: parseInt(e.target.value) || 100 }))}
                  placeholder="100"
                />
                <p className="text-sm text-muted-foreground">
                  Pontos que o indicador recebe por cada pessoa indicada
                </p>
              </div>

              <div>
                <Label>Pontos por Indicação (Indicado)</Label>
                <Input
                  type="number"
                  value={getSettingValue('referred_bonus_points', 50)}
                  onChange={(e) => setSettings(prev => ({ ...prev, referred_bonus_points: parseInt(e.target.value) || 50 }))}
                  placeholder="50"
                />
                <p className="text-sm text-muted-foreground">
                  Pontos que a pessoa indicada recebe ao se cadastrar
                </p>
              </div>

              <div>
                <Label>Pontos de Bônus Diário</Label>
                <Input
                  type="number"
                  value={getSettingValue('daily_bonus_points', 10)}
                  onChange={(e) => setSettings(prev => ({ ...prev, daily_bonus_points: parseInt(e.target.value) || 10 }))}
                  placeholder="10"
                />
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="presale" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Configurações da Pré-venda</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center space-x-2">
                <Switch
                  checked={getSettingValue('presale_enabled', false)}
                  onCheckedChange={(checked) => setSettings(prev => ({ ...prev, presale_enabled: checked }))}
                />
                <Label>Pré-venda Ativa</Label>
              </div>

              <div>
                <Label>Desconto Early Bird (%)</Label>
                <Input
                  type="number"
                  value={getSettingValue('early_bird_discount', 15)}
                  onChange={(e) => setSettings(prev => ({ ...prev, early_bird_discount: parseInt(e.target.value) || 15 }))}
                  placeholder="15"
                />
              </div>

              <div>
                <Label>Desconto para NFT Holders (%)</Label>
                <Input
                  type="number"
                  value={getSettingValue('nft_holder_discount', 10)}
                  onChange={(e) => setSettings(prev => ({ ...prev, nft_holder_discount: parseInt(e.target.value) || 10 }))}
                  placeholder="10"
                />
              </div>

              <div>
                <Label>Preço do Token NTR (USD)</Label>
                <Input
                  type="number"
                  step="0.0001"
                  value={getSettingValue('ntr_price_usd', 0.001)}
                  onChange={(e) => setSettings(prev => ({ ...prev, ntr_price_usd: parseFloat(e.target.value) || 0.001 }))}
                  placeholder="0.001"
                />
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="social" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Redes Sociais</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <Label>Twitter/X URL</Label>
                <Input
                  value={getSettingValue('twitter_url', '')}
                  onChange={(e) => setSettings(prev => ({ ...prev, twitter_url: e.target.value }))}
                  placeholder="https://twitter.com/nutria"
                />
              </div>

              <div>
                <Label>Telegram URL</Label>
                <Input
                  value={getSettingValue('telegram_url', '')}
                  onChange={(e) => setSettings(prev => ({ ...prev, telegram_url: e.target.value }))}
                  placeholder="https://t.me/nutria"
                />
              </div>

              <div>
                <Label>Discord URL</Label>
                <Input
                  value={getSettingValue('discord_url', '')}
                  onChange={(e) => setSettings(prev => ({ ...prev, discord_url: e.target.value }))}
                  placeholder="https://discord.gg/nutria"
                />
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}

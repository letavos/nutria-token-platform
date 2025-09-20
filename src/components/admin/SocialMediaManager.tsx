import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Switch } from '@/components/ui/switch';
import { Badge } from '@/components/ui/badge';
import { 
  Share2, 
  Save, 
  RefreshCw, 
  ExternalLink,
  Twitter,
  Facebook,
  Instagram,
  Youtube,
  Linkedin,
  MessageCircle,
  Users,
  Github,
  Globe
} from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';
import { supabase } from '@/integrations/supabase/client';
import { toast } from 'sonner';

interface SocialNetwork {
  id: string;
  name: string;
  name_en: string;
  icon: any;
  url: string;
  active: boolean;
  color: string;
  description: string;
  description_en: string;
}

const socialNetworks: SocialNetwork[] = [
  {
    id: 'twitter',
    name: 'Twitter',
    name_en: 'Twitter',
    icon: Twitter,
    url: '',
    active: false,
    color: '#1DA1F2',
    description: 'Siga-nos no Twitter para atualizações em tempo real',
    description_en: 'Follow us on Twitter for real-time updates'
  },
  {
    id: 'facebook',
    name: 'Facebook',
    name_en: 'Facebook',
    icon: Facebook,
    url: '',
    active: false,
    color: '#1877F2',
    description: 'Conecte-se conosco no Facebook',
    description_en: 'Connect with us on Facebook'
  },
  {
    id: 'instagram',
    name: 'Instagram',
    name_en: 'Instagram',
    icon: Instagram,
    url: '',
    active: false,
    color: '#E4405F',
    description: 'Acompanhe nosso dia a dia no Instagram',
    description_en: 'Follow our daily life on Instagram'
  },
  {
    id: 'youtube',
    name: 'YouTube',
    name_en: 'YouTube',
    icon: Youtube,
    url: '',
    active: false,
    color: '#FF0000',
    description: 'Assista nossos vídeos no YouTube',
    description_en: 'Watch our videos on YouTube'
  },
  {
    id: 'linkedin',
    name: 'LinkedIn',
    name_en: 'LinkedIn',
    icon: Linkedin,
    url: '',
    active: false,
    color: '#0A66C2',
    description: 'Conecte-se profissionalmente no LinkedIn',
    description_en: 'Connect professionally on LinkedIn'
  },
  {
    id: 'telegram',
    name: 'Telegram',
    name_en: 'Telegram',
    icon: MessageCircle,
    url: '',
    active: false,
    color: '#0088CC',
    description: 'Entre em nosso canal do Telegram',
    description_en: 'Join our Telegram channel'
  },
  {
    id: 'discord',
    name: 'Discord',
    name_en: 'Discord',
    icon: Users,
    url: '',
    active: false,
    color: '#5865F2',
    description: 'Participe de nossa comunidade no Discord',
    description_en: 'Join our Discord community'
  },
  {
    id: 'github',
    name: 'GitHub',
    name_en: 'GitHub',
    icon: Github,
    url: '',
    active: false,
    color: '#181717',
    description: 'Veja nosso código no GitHub',
    description_en: 'See our code on GitHub'
  },
  {
    id: 'website',
    name: 'Website',
    name_en: 'Website',
    icon: Globe,
    url: '',
    active: false,
    color: '#3B82F6',
    description: 'Visite nosso website principal',
    description_en: 'Visit our main website'
  }
];

export default function SocialMediaManager() {
  const { language } = useLanguage();
  const [networks, setNetworks] = useState<SocialNetwork[]>(socialNetworks);
  const [loading, setLoading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [editMode, setEditMode] = useState(false);

  useEffect(() => {
    loadSocialNetworks();
  }, []);

  const loadSocialNetworks = async () => {
    try {
      setLoading(true);
      
      // Mock data - tabela social_networks não existe no banco atual
      console.log('Carregando dados mockados de redes sociais');
      
      // Dados padrão já estão definidos no estado inicial
      // Não é necessário carregar nada do banco
      
    } catch (error) {
      console.error('Erro ao carregar redes sociais:', error);
      toast.error('Erro ao carregar redes sociais');
    } finally {
      setLoading(false);
    }
  };

  const saveSocialNetworks = async () => {
    try {
      setSaving(true);

      // Mock data - tabela social_networks não existe no banco atual
      console.log('Salvando dados mockados de redes sociais:', networks);

      // Simular salvamento bem-sucedido
      toast.success('Redes sociais salvas com sucesso! (Dados mockados)');
      setEditMode(false);
      
    } catch (error) {
      console.error('Erro ao salvar redes sociais:', error);
      toast.error('Erro ao salvar redes sociais');
    } finally {
      setSaving(false);
    }
  };

  const toggleNetwork = (id: string, active: boolean) => {
    setNetworks(prev => 
      prev.map(network => 
        network.id === id ? { ...network, active } : network
      )
    );
  };

  const updateNetworkUrl = (id: string, url: string) => {
    setNetworks(prev => 
      prev.map(network => 
        network.id === id ? { ...network, url } : network
      )
    );
  };

  const getActiveNetworksCount = () => {
    return networks.filter(network => network.active).length;
  };

  const validateUrls = () => {
    return networks.every(network => {
      if (!network.active) return true; // Redes inativas não precisam de URL
      return network.url && network.url.trim() !== '';
    });
  };

  const openUrl = (url: string) => {
    if (url && url.trim() !== '') {
      window.open(url, '_blank');
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-white">
            {language === 'pt' ? 'Gerenciar Redes Sociais' : 'Manage Social Media'}
          </h2>
          <p className="text-slate-400">
            {language === 'pt' 
              ? 'Configure e ative/desative as redes sociais do projeto' 
              : 'Configure and enable/disable project social networks'
            }
          </p>
        </div>
        <div className="flex items-center space-x-3">
          <Button
            onClick={loadSocialNetworks}
            variant="outline"
            className="border-slate-600 text-slate-300 hover:bg-slate-700"
          >
            <RefreshCw className="h-4 w-4 mr-2" />
            {language === 'pt' ? 'Recarregar' : 'Reload'}
          </Button>
          <Button
            onClick={() => setEditMode(!editMode)}
            variant={editMode ? "outline" : "default"}
            className={editMode ? "border-slate-600 text-slate-300" : ""}
          >
            {editMode 
              ? (language === 'pt' ? 'Cancelar' : 'Cancel')
              : (language === 'pt' ? 'Editar' : 'Edit')
            }
          </Button>
          {editMode && (
            <Button onClick={saveSocialNetworks} disabled={saving || !validateUrls()}>
              <Save className="h-4 w-4 mr-2" />
              {saving 
                ? (language === 'pt' ? 'Salvando...' : 'Saving...') 
                : (language === 'pt' ? 'Salvar Alterações' : 'Save Changes')
              }
            </Button>
          )}
        </div>
      </div>

      {/* Estatísticas */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card className="bg-slate-800/50 border-slate-700">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-slate-400 text-sm font-medium">
                  {language === 'pt' ? 'Redes Ativas' : 'Active Networks'}
                </p>
                <p className="text-3xl font-bold text-green-400">{getActiveNetworksCount()}</p>
              </div>
              <div className="p-3 bg-green-500/20 rounded-full">
                <Share2 className="h-6 w-6 text-green-400" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-slate-800/50 border-slate-700">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-slate-400 text-sm font-medium">
                  {language === 'pt' ? 'Total de Redes' : 'Total Networks'}
                </p>
                <p className="text-3xl font-bold text-blue-400">{networks.length}</p>
              </div>
              <div className="p-3 bg-blue-500/20 rounded-full">
                <Globe className="h-6 w-6 text-blue-400" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-slate-800/50 border-slate-700">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-slate-400 text-sm font-medium">
                  {language === 'pt' ? 'Taxa de Ativação' : 'Activation Rate'}
                </p>
                <p className="text-3xl font-bold text-purple-400">
                  {Math.round((getActiveNetworksCount() / networks.length) * 100)}%
                </p>
              </div>
              <div className="p-3 bg-purple-500/20 rounded-full">
                <Share2 className="h-6 w-6 text-purple-400" />
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Lista de Redes Sociais */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {networks.map((network) => {
          const IconComponent = network.icon;
          
          return (
            <Card 
              key={network.id} 
              className={`border-slate-700 transition-all ${
                network.active 
                  ? 'bg-slate-800/50 hover:bg-slate-800/70' 
                  : 'bg-slate-800/30 opacity-60'
              }`}
            >
              <CardHeader className="pb-3">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <div 
                      className="p-2 rounded-lg"
                      style={{ backgroundColor: `${network.color}20` }}
                    >
                      <IconComponent 
                        className="h-5 w-5" 
                        style={{ color: network.color }} 
                      />
                    </div>
                    <div>
                      <CardTitle className="text-white text-lg">
                        {language === 'pt' ? network.name : network.name_en}
                      </CardTitle>
                      <p className="text-slate-400 text-sm">
                        {language === 'pt' ? network.description : network.description_en}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Switch
                      checked={network.active}
                      onCheckedChange={(checked) => toggleNetwork(network.id, checked)}
                      disabled={!editMode}
                    />
                  </div>
                </div>
              </CardHeader>
              
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <Label className="text-white text-sm">
                    {language === 'pt' ? 'URL da Rede' : 'Network URL'}
                  </Label>
                  <div className="flex space-x-2">
                    <Input
                      value={network.url}
                      onChange={(e) => updateNetworkUrl(network.id, e.target.value)}
                      placeholder="https://..."
                      disabled={!editMode}
                      className="bg-slate-700 border-slate-600 text-white flex-1"
                    />
                    {network.url && network.url.trim() !== '' && (
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={() => openUrl(network.url)}
                        className="border-slate-600 text-slate-300 hover:bg-slate-700"
                      >
                        <ExternalLink className="h-4 w-4" />
                      </Button>
                    )}
                  </div>
                </div>

                <div className="flex items-center justify-between">
                  <Badge 
                    variant={network.active ? "default" : "secondary"}
                    className={network.active ? "bg-green-500" : "bg-slate-500"}
                  >
                    {network.active 
                      ? (language === 'pt' ? 'Ativo' : 'Active')
                      : (language === 'pt' ? 'Inativo' : 'Inactive')
                    }
                  </Badge>
                  
                  {network.active && network.url && (
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() => openUrl(network.url)}
                      className="border-slate-600 text-slate-300 hover:bg-slate-700"
                    >
                      <ExternalLink className="h-3 w-3 mr-1" />
                      {language === 'pt' ? 'Abrir' : 'Open'}
                    </Button>
                  )}
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {/* Validação */}
      {editMode && !validateUrls() && (
        <Card className="bg-red-500/20 border-red-500/30">
          <CardContent className="p-4">
            <p className="text-red-400 text-sm text-center">
              {language === 'pt' 
                ? 'Todas as redes ativas devem ter uma URL válida' 
                : 'All active networks must have a valid URL'
              }
            </p>
          </CardContent>
        </Card>
      )}

      {/* Instruções */}
      <Card className="bg-slate-800/50 border-slate-700">
        <CardHeader>
          <CardTitle className="text-white text-lg">
            {language === 'pt' ? 'Instruções' : 'Instructions'}
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3 text-slate-300 text-sm">
            <p>
              {language === 'pt' 
                ? '• Use o switch para ativar/desativar cada rede social' 
                : '• Use the switch to enable/disable each social network'
              }
            </p>
            <p>
              {language === 'pt' 
                ? '• Todas as redes ativas devem ter uma URL válida' 
                : '• All active networks must have a valid URL'
              }
            </p>
            <p>
              {language === 'pt' 
                ? '• As redes inativas não aparecerão no site' 
                : '• Inactive networks will not appear on the website'
              }
            </p>
            <p>
              {language === 'pt' 
                ? '• Clique em "Salvar Alterações" para aplicar as modificações' 
                : '• Click "Save Changes" to apply modifications'
              }
            </p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

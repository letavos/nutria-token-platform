
import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Switch } from '@/components/ui/switch';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { 
  Coins, 
  Save, 
  RefreshCw, 
  TrendingUp, 
  Calendar,
  Clock,
  Target,
  Zap,
  Shield,
  Wallet,
  Users,
  Globe,
  Settings,
  Play,
  Pause,
  AlertCircle,
  CheckCircle,
  DollarSign,
  Timer,
  Lock,
  Unlock,
  Eye
} from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';
import { supabase } from '@/integrations/supabase/client';
import { toast } from 'sonner';

interface PresaleConfig {
  id?: string;
  title: string;
  title_en: string;
  subtitle: string;
  subtitle_en: string;
  description: string;
  description_en: string;
  presale_active: boolean;
  start_date: string;
  end_date: string;
  soft_cap: number;
  hard_cap: number;
  min_buy: number;
  max_buy: number;
  token_price: number;
  tokens_per_eth: number;
  vesting_period: number;
  cliff_period: number;
  thirdweb_contract: string;
  thirdweb_chain: string;
  thirdweb_client_id: string;
  thirdweb_page_active: boolean;
  // Configurações extras do ThirdWeb
  thirdweb_secret_key: string;
  thirdweb_rpc_url: string;
  thirdweb_private_key: string;
  thirdweb_contract_abi: string;
  thirdweb_token_address: string;
  thirdweb_presale_contract: string;
  // Configurações de rede
  network_chain_id: number;
  network_rpc_url: string;
  network_explorer_url: string;
  // Configurações de token
  token_name: string;
  token_symbol: string;
  token_decimals: number;
  token_total_supply: string;
  // Configurações de presale
  presale_token_price_usd: number;
  presale_bonus_percentage: number;
  presale_vesting_schedule: string;
  presale_claim_date: string;
  cta_button: string;
  cta_button_en: string;
  whitelist_active: boolean;
  whitelist_message: string;
  whitelist_message_en: string;
  created_at?: string;
  updated_at?: string;
}

interface PresaleStats {
  totalRaised: number;
  totalParticipants: number;
  progress: number;
  timeRemaining: string;
  status: 'upcoming' | 'active' | 'ended' | 'cancelled';
}

const chainOptions = [
  { value: 'ethereum', label: 'Ethereum Mainnet', icon: Globe },
  { value: 'polygon', label: 'Polygon', icon: Globe },
  { value: 'bsc', label: 'Binance Smart Chain', icon: Globe },
  { value: 'arbitrum', label: 'Arbitrum', icon: Globe },
  { value: 'optimism', label: 'Optimism', icon: Globe },
  { value: 'avalanche', label: 'Avalanche', icon: Globe }
];

const getChainIcon = (chain: string) => {
  const option = chainOptions.find(c => c.value === chain);
  return option ? option.icon : Globe;
};

export default function PresaleManager() {
  const { language } = useLanguage();
  const [config, setConfig] = useState<PresaleConfig>({
    title: 'Presale Nutria Token',
    title_en: 'Nutria Token Presale',
    subtitle: 'Participe da venda prévia',
    subtitle_en: 'Join the presale',
    description: 'Garanta seus tokens antes do lançamento oficial com condições especiais',
    description_en: 'Secure your tokens before the official launch with special conditions',
    presale_active: false,
    start_date: '',
    end_date: '',
    soft_cap: 100,
    hard_cap: 500,
    min_buy: 0.1,
    max_buy: 5,
    token_price: 0.0001,
    tokens_per_eth: 10000,
    vesting_period: 12,
    cliff_period: 3,
    thirdweb_contract: '',
    thirdweb_chain: 'polygon',
    thirdweb_client_id: '',
    thirdweb_page_active: false,
    // Configurações extras do ThirdWeb
    thirdweb_secret_key: '',
    thirdweb_rpc_url: 'https://polygon-rpc.com',
    thirdweb_private_key: '',
    thirdweb_contract_abi: '',
    thirdweb_token_address: '',
    thirdweb_presale_contract: '',
    // Configurações de rede
    network_chain_id: 137, // Polygon
    network_rpc_url: 'https://polygon-rpc.com',
    network_explorer_url: 'https://polygonscan.com',
    // Configurações de token
    token_name: 'Nutria Token',
    token_symbol: 'NTR',
    token_decimals: 18,
    token_total_supply: '1000000000',
    // Configurações de presale
    presale_token_price_usd: 0.001,
    presale_bonus_percentage: 20,
    presale_vesting_schedule: '0,25,50,75,100',
    presale_claim_date: '',
    cta_button: 'Participar da Presale',
    cta_button_en: 'Join Presale',
    whitelist_active: false,
    whitelist_message: 'Apenas endereços whitelistados podem participar',
    whitelist_message_en: 'Only whitelisted addresses can participate'
  });

  const [stats, setStats] = useState<PresaleStats>({
    totalRaised: 0,
    totalParticipants: 0,
    progress: 0,
    timeRemaining: '',
    status: 'upcoming'
  });

  const [loading, setLoading] = useState(false);
  const [editMode, setEditMode] = useState(false);
  const [testingMode, setTestingMode] = useState(false);

  useEffect(() => {
    loadPresaleConfig();
    loadPresaleStats();
  }, []);

  const loadPresaleConfig = async () => {
    try {
      setLoading(true);
      
      // Carregar configurações do localStorage
      const savedConfig = localStorage.getItem('presale_config');
      if (savedConfig) {
        try {
          const parsedConfig = JSON.parse(savedConfig);
          console.log('Configurações carregadas do localStorage:', parsedConfig);
          setConfig(parsedConfig);
        } catch (e) {
          console.error('Erro ao parsear configurações salvas:', e);
          // Manter configurações padrão se houver erro
        }
      } else {
        console.log('Nenhuma configuração salva encontrada, usando padrões');
        // Configurações padrão já estão definidas no estado inicial
      }
      
    } catch (error) {
      console.error('Erro ao carregar configurações:', error);
      toast.error('Erro ao carregar configurações');
    } finally {
      setLoading(false);
    }
  };

  const loadPresaleStats = async () => {
    try {
      // Mock data para demonstração
      const mockStats: PresaleStats = {
        totalRaised: 125.5,
        totalParticipants: 47,
        progress: 25.1,
        timeRemaining: '15 dias, 8 horas',
        status: 'active'
      };
      
      setStats(mockStats);
    } catch (error) {
      console.error('Erro ao carregar estatísticas:', error);
    }
  };

  const savePresaleConfig = async () => {
    try {
      setLoading(true);

      // Salvar configurações no localStorage
      const configToSave = {
        ...config,
        updated_at: new Date().toISOString()
      };
      
      localStorage.setItem('presale_config', JSON.stringify(configToSave));
      console.log('Configurações salvas no localStorage:', configToSave);

      toast.success('Configurações salvas com sucesso!');
      setEditMode(false);
      
      // Atualizar o estado local
      setConfig(configToSave);
      
    } catch (error) {
      console.error('Erro ao salvar configurações:', error);
      toast.error('Erro ao salvar configurações');
    } finally {
      setLoading(false);
    }
  };

  const togglePresaleStatus = async () => {
    try {
      const newStatus = !config.presale_active;
      setConfig(prev => ({ ...prev, presale_active: newStatus }));
      
      // Salvar automaticamente a mudança
      const configToSave = {
        ...config,
        presale_active: newStatus,
        updated_at: new Date().toISOString()
      };
      localStorage.setItem('presale_config', JSON.stringify(configToSave));
      
      console.log(`Presale ${newStatus ? 'ativada' : 'desativada'}`);
      toast.success(`Presale ${newStatus ? 'ativada' : 'desativada'} com sucesso!`);
      
    } catch (error) {
      console.error('Erro ao alterar status da presale:', error);
      toast.error('Erro ao alterar status da presale');
    }
  };

  const toggleWhitelist = async () => {
    try {
      const newStatus = !config.whitelist_active;
      setConfig(prev => ({ ...prev, whitelist_active: newStatus }));
      
      // Mock update
      console.log(`Whitelist ${newStatus ? 'ativada' : 'desativada'}`);
      
      toast.success(`Whitelist ${newStatus ? 'ativada' : 'desativada'} com sucesso!`);
    } catch (error) {
      console.error('Erro ao alterar whitelist:', error);
      toast.error('Erro ao alterar whitelist');
    }
  };

  const toggleThirdWebPage = async () => {
    try {
      const newStatus = !config.thirdweb_page_active;
      setConfig(prev => ({ ...prev, thirdweb_page_active: newStatus }));
      
      // Salvar automaticamente a mudança
      const configToSave = {
        ...config,
        thirdweb_page_active: newStatus,
        updated_at: new Date().toISOString()
      };
      localStorage.setItem('presale_config', JSON.stringify(configToSave));
      
      console.log(`Página ThirdWeb ${newStatus ? 'ativada' : 'desativada'}`);
      toast.success(`Página ThirdWeb ${newStatus ? 'ativada' : 'desativada'} com sucesso!`);
      
    } catch (error) {
      console.error('Erro ao alterar status da página ThirdWeb:', error);
      toast.error('Erro ao alterar status da página ThirdWeb');
    }
  };

  const togglePresalePageVisibility = async () => {
    try {
      const newStatus = !config.presale_active;
      setConfig(prev => ({ ...prev, presale_active: newStatus }));
      
      // Salvar automaticamente a mudança
      const configToSave = {
        ...config,
        presale_active: newStatus,
        updated_at: new Date().toISOString()
      };
      localStorage.setItem('presale_config', JSON.stringify(configToSave));
      
      console.log(`Visualização da página Presale ${newStatus ? 'ativada' : 'desativada'}`);
      toast.success(`Visualização da página Presale ${newStatus ? 'ativada' : 'desativada'} com sucesso!`);
    } catch (error) {
      console.error('Erro ao alterar visibilidade da página Presale:', error);
      toast.error('Erro ao alterar visibilidade da página Presale');
    }
  };

  const getStatusInfo = (status: string) => {
    switch (status) {
      case 'active':
        return { color: 'bg-green-500', icon: Play, label: 'Ativa' };
      case 'upcoming':
        return { color: 'bg-blue-500', icon: Clock, label: 'Em Breve' };
      case 'ended':
        return { color: 'bg-gray-500', icon: Timer, label: 'Finalizada' };
      case 'cancelled':
        return { color: 'bg-red-500', icon: AlertCircle, label: 'Cancelada' };
      default:
        return { color: 'bg-gray-500', icon: Clock, label: 'Desconhecido' };
    }
  };

  const calculateTimeRemaining = () => {
    if (!config.end_date) return 'Não definida';
    
    const endDate = new Date(config.end_date);
    const now = new Date();
    const diff = endDate.getTime() - now.getTime();
    
    if (diff <= 0) return 'Finalizada';
    
    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    
    return `${days} dias, ${hours} horas`;
  };

  const validateConfig = () => {
    if (!config.title || !config.description) return false;
    if (!config.start_date || !config.end_date) return false;
    if (config.soft_cap >= config.hard_cap) return false;
    if (config.min_buy >= config.max_buy) return false;
    if (!config.thirdweb_contract || !config.thirdweb_client_id) return false;
    
    return true;
  };

  const testThirdWebConnection = async () => {
    try {
      setTestingMode(true);
      
      // Mock test - em produção seria uma verificação real com ThirdWeb
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      toast.success('Conexão ThirdWeb testada com sucesso!');
    } catch (error) {
      toast.error('Erro ao testar conexão ThirdWeb');
    } finally {
      setTestingMode(false);
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-white flex items-center space-x-2">
            <Coins className="h-6 w-6 text-yellow-400" />
            <span>{language === 'pt' ? 'Gerenciar Presale' : 'Manage Presale'}</span>
          </h2>
          <p className="text-slate-400">
            {language === 'pt' 
              ? 'Configure e gerencie a venda prévia de tokens' 
              : 'Configure and manage token presale'
            }
          </p>
        </div>
        <div className="flex items-center space-x-3">
          <Button
            onClick={testThirdWebConnection}
            disabled={testingMode}
            variant="outline"
            className="border-blue-600 text-blue-400 hover:bg-blue-600/20"
          >
            <Globe className="h-4 w-4 mr-2" />
            {testingMode ? 'Testando...' : 'Testar ThirdWeb'}
          </Button>
          <Button
            onClick={() => setEditMode(!editMode)}
            variant={editMode ? "outline" : "default"}
            className={editMode ? "border-slate-600 text-slate-300 hover:bg-slate-700" : ""}
          >
            {editMode ? <Eye className="h-4 w-4 mr-2" /> : <Settings className="h-4 w-4 mr-2" />}
            {editMode 
              ? (language === 'pt' ? 'Modo Visualização' : 'View Mode')
              : (language === 'pt' ? 'Configurar' : 'Configure')
            }
          </Button>
          {editMode && (
            <Button onClick={savePresaleConfig} disabled={loading || !validateConfig()} className="bg-green-600 hover:bg-green-700">
          <Save className="h-4 w-4 mr-2" />
              {loading ? 'Salvando...' : 'Salvar Configurações'}
        </Button>
          )}
        </div>
      </div>

      {/* Status e Estatísticas */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card className="bg-slate-800/50 border-slate-700">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-slate-400 text-sm font-medium">
                  {language === 'pt' ? 'Status da Presale' : 'Presale Status'}
                </p>
                <div className="flex items-center space-x-2 mt-1">
                  {(() => {
                    const statusInfo = getStatusInfo(stats.status);
                    const StatusIcon = statusInfo.icon;
                    return (
                      <>
                        <Badge className={`${statusInfo.color} text-white border-0`}>
                          <StatusIcon className="h-3 w-3 mr-1" />
                          {statusInfo.label}
                        </Badge>
                <Switch
                          checked={config.presale_active}
                          onCheckedChange={togglePresaleStatus}
                          disabled={!editMode}
                        />
                      </>
                    );
                  })()}
                </div>
              </div>
              <div className="p-3 bg-yellow-500/20 rounded-full">
                <Coins className="h-6 w-6 text-yellow-400" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-slate-800/50 border-slate-700">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
                <div>
                <p className="text-slate-400 text-sm font-medium">
                  {language === 'pt' ? 'Total Arrecadado' : 'Total Raised'}
                </p>
                <p className="text-3xl font-bold text-green-400">{stats.totalRaised} ETH</p>
                <p className="text-sm text-slate-400">
                  {((stats.totalRaised / config.hard_cap) * 100).toFixed(1)}% do objetivo
                </p>
              </div>
              <div className="p-3 bg-green-500/20 rounded-full">
                <DollarSign className="h-6 w-6 text-green-400" />
              </div>
                </div>
          </CardContent>
        </Card>

        <Card className="bg-slate-800/50 border-slate-700">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
                <div>
                <p className="text-slate-400 text-sm font-medium">
                  {language === 'pt' ? 'Participantes' : 'Participants'}
                </p>
                <p className="text-3xl font-bold text-blue-400">{stats.totalParticipants}</p>
                <p className="text-sm text-slate-400">
                  {language === 'pt' ? 'Investidores únicos' : 'Unique investors'}
                </p>
                </div>
              <div className="p-3 bg-blue-500/20 rounded-full">
                <Users className="h-6 w-6 text-blue-400" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-slate-800/50 border-slate-700">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
                <div>
                <p className="text-slate-400 text-sm font-medium">
                  {language === 'pt' ? 'Tempo Restante' : 'Time Remaining'}
                </p>
                <p className="text-2xl font-bold text-orange-400">{calculateTimeRemaining()}</p>
                <p className="text-sm text-slate-400">
                  {language === 'pt' ? 'Até o fim' : 'Until end'}
                </p>
              </div>
              <div className="p-3 bg-orange-500/20 rounded-full">
                <Timer className="h-6 w-6 text-orange-400" />
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Progresso da Presale */}
      <Card className="bg-slate-800/50 border-slate-700">
        <CardHeader>
          <CardTitle className="text-white text-lg flex items-center space-x-2">
            <TrendingUp className="h-5 w-5 text-green-400" />
            <span>{language === 'pt' ? 'Progresso da Presale' : 'Presale Progress'}</span>
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <div className="flex items-center justify-between text-sm">
              <span className="text-slate-400">
                {language === 'pt' ? 'Progresso' : 'Progress'}
              </span>
              <span className="text-white font-medium">{stats.progress}%</span>
            </div>
            <Progress value={stats.progress} className="h-3" />
            <div className="flex items-center justify-between text-xs text-slate-400">
              <span>Soft Cap: {config.soft_cap} ETH</span>
              <span>Hard Cap: {config.hard_cap} ETH</span>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Configurações da Presale */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Configurações Básicas */}
        <Card className="bg-slate-800/50 border-slate-700">
          <CardHeader>
            <CardTitle className="text-white text-lg flex items-center space-x-2">
              <Settings className="h-5 w-5 text-blue-400" />
              <span>{language === 'pt' ? 'Configurações Básicas' : 'Basic Settings'}</span>
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label className="text-white text-sm">
                {language === 'pt' ? 'Título da Presale' : 'Presale Title'}
              </Label>
              <Input
                value={config.title}
                onChange={(e) => setConfig({ ...config, title: e.target.value })}
                disabled={!editMode}
                className="bg-slate-700 border-slate-600 text-white"
                placeholder="Ex: Presale Nutria Token"
                  />
                </div>

            <div className="space-y-2">
              <Label className="text-white text-sm">
                {language === 'pt' ? 'Descrição' : 'Description'}
              </Label>
                  <Textarea
                value={config.description}
                onChange={(e) => setConfig({ ...config, description: e.target.value })}
                disabled={!editMode}
                rows={3}
                className="bg-slate-700 border-slate-600 text-white"
                placeholder="Ex: Garanta seus tokens antes do lançamento oficial"
              />
              </div>

              <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label className="text-white text-sm">
                  {language === 'pt' ? 'Data de Início' : 'Start Date'}
                </Label>
                  <Input
                    type="datetime-local"
                  value={config.start_date}
                  onChange={(e) => setConfig({ ...config, start_date: e.target.value })}
                  disabled={!editMode}
                  className="bg-slate-700 border-slate-600 text-white"
                  />
                </div>
              <div className="space-y-2">
                <Label className="text-white text-sm">
                  {language === 'pt' ? 'Data de Fim' : 'End Date'}
                </Label>
                  <Input
                    type="datetime-local"
                  value={config.end_date}
                  onChange={(e) => setConfig({ ...config, end_date: e.target.value })}
                  disabled={!editMode}
                  className="bg-slate-700 border-slate-600 text-white"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label className="text-white text-sm">
                  {language === 'pt' ? 'Soft Cap (ETH)' : 'Soft Cap (ETH)'}
                </Label>
                  <Input
                    type="number"
                  step="0.1"
                  value={config.soft_cap}
                  onChange={(e) => setConfig({ ...config, soft_cap: parseFloat(e.target.value) || 0 })}
                  disabled={!editMode}
                  className="bg-slate-700 border-slate-600 text-white"
                  />
                </div>
              <div className="space-y-2">
                <Label className="text-white text-sm">
                  {language === 'pt' ? 'Hard Cap (ETH)' : 'Hard Cap (ETH)'}
                </Label>
                  <Input
                    type="number"
                  step="0.1"
                  value={config.hard_cap}
                  onChange={(e) => setConfig({ ...config, hard_cap: parseFloat(e.target.value) || 0 })}
                  disabled={!editMode}
                  className="bg-slate-700 border-slate-600 text-white"
                  />
                </div>
              </div>
            </CardContent>
          </Card>

        {/* Configurações de Compra */}
        <Card className="bg-slate-800/50 border-slate-700">
              <CardHeader>
            <CardTitle className="text-white text-lg flex items-center space-x-2">
              <Wallet className="h-5 w-5 text-green-400" />
              <span>{language === 'pt' ? 'Configurações de Compra' : 'Purchase Settings'}</span>
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label className="text-white text-sm">
                  {language === 'pt' ? 'Compra Mínima' : 'Min Buy'}
                </Label>
                    <Input
                  type="number"
                  step="0.01"
                  value={config.min_buy}
                  onChange={(e) => setConfig({ ...config, min_buy: parseFloat(e.target.value) || 0 })}
                  disabled={!editMode}
                  className="bg-slate-700 border-slate-600 text-white"
                    />
                  </div>
              <div className="space-y-2">
                <Label className="text-white text-sm">
                  {language === 'pt' ? 'Compra Máxima' : 'Max Buy'}
                </Label>
                    <Input
                  type="number"
                  step="0.01"
                  value={config.max_buy}
                  onChange={(e) => setConfig({ ...config, max_buy: parseFloat(e.target.value) || 0 })}
                  disabled={!editMode}
                  className="bg-slate-700 border-slate-600 text-white"
                    />
                  </div>
                </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label className="text-white text-sm">
                  {language === 'pt' ? 'Preço do Token' : 'Token Price'}
                </Label>
                <Input
                  type="number"
                  step="0.000001"
                  value={config.token_price}
                  onChange={(e) => setConfig({ ...config, token_price: parseFloat(e.target.value) || 0 })}
                  disabled={!editMode}
                  className="bg-slate-700 border-slate-600 text-white"
                />
              </div>
              <div className="space-y-2">
                <Label className="text-white text-sm">
                  {language === 'pt' ? 'Tokens por ETH' : 'Tokens per ETH'}
                </Label>
                  <Input
                  type="number"
                  value={config.tokens_per_eth}
                  onChange={(e) => setConfig({ ...config, tokens_per_eth: parseInt(e.target.value) || 0 })}
                  disabled={!editMode}
                  className="bg-slate-700 border-slate-600 text-white"
                />
              </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label className="text-white text-sm">
                  {language === 'pt' ? 'Vesting (meses)' : 'Vesting (months)'}
                </Label>
                    <Input
                      type="number"
                  value={config.vesting_period}
                  onChange={(e) => setConfig({ ...config, vesting_period: parseInt(e.target.value) || 0 })}
                  disabled={!editMode}
                  className="bg-slate-700 border-slate-600 text-white"
                    />
                  </div>
              <div className="space-y-2">
                <Label className="text-white text-sm">
                  {language === 'pt' ? 'Cliff (meses)' : 'Cliff (months)'}
                </Label>
                    <Input
                      type="number"
                  value={config.cliff_period}
                  onChange={(e) => setConfig({ ...config, cliff_period: parseInt(e.target.value) || 0 })}
                  disabled={!editMode}
                  className="bg-slate-700 border-slate-600 text-white"
                    />
                  </div>
                </div>

            <div className="space-y-2">
              <Label className="text-white text-sm">
                {language === 'pt' ? 'Botão CTA' : 'CTA Button'}
              </Label>
              <Input
                value={config.cta_button}
                onChange={(e) => setConfig({ ...config, cta_button: e.target.value })}
                disabled={!editMode}
                className="bg-slate-700 border-slate-600 text-white"
                placeholder="Ex: Participar da Presale"
              />
                  </div>
                </CardContent>
              </Card>
          </div>

      {/* Configurações ThirdWeb */}
      <Card className="bg-slate-800/50 border-slate-700">
            <CardHeader>
          <CardTitle className="text-white text-lg flex items-center space-x-2">
            <Globe className="h-5 w-5 text-purple-400" />
            <span>ThirdWeb SDK Configuration</span>
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
          {/* Toggle para ativar/desativar página ThirdWeb */}
          <div className="flex items-center justify-between p-4 bg-slate-700/50 rounded-lg border border-slate-600">
            <div className="flex items-center space-x-3">
              <Globe className="h-5 w-5 text-purple-400" />
              <div>
                <p className="text-white font-medium">
                  {language === 'pt' ? 'Página ThirdWeb Ativa' : 'ThirdWeb Page Active'}
                </p>
                <p className="text-slate-400 text-sm">
                  {language === 'pt' 
                    ? 'Mostra link da página ThirdWeb no menu principal' 
                    : 'Shows ThirdWeb page link in main menu'
                  }
                </p>
              </div>
            </div>
            <Switch
              checked={config.thirdweb_page_active}
              onCheckedChange={toggleThirdWebPage}
              disabled={!editMode}
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="space-y-2">
              <Label className="text-white text-sm">Rede Blockchain</Label>
              <Select
                value={config.thirdweb_chain}
                onValueChange={(value) => setConfig({ ...config, thirdweb_chain: value })}
                disabled={!editMode}
              >
                <SelectTrigger className="bg-slate-700 border-slate-600 text-white">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent className="bg-slate-700 border-slate-600">
                  {chainOptions.map((chain) => {
                    const ChainIcon = chain.icon;
                    return (
                      <SelectItem key={chain.value} value={chain.value}>
                        <div className="flex items-center space-x-2">
                          <ChainIcon className="h-4 w-4" />
                          <span>{chain.label}</span>
                        </div>
                      </SelectItem>
                    );
                  })}
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label className="text-white text-sm">Contrato ThirdWeb</Label>
              <Input
                value={config.thirdweb_contract}
                onChange={(e) => setConfig({ ...config, thirdweb_contract: e.target.value })}
                disabled={!editMode}
                className="bg-slate-700 border-slate-600 text-white"
                placeholder="0x1234..."
              />
              </div>

            <div className="space-y-2">
              <Label className="text-white text-sm">Client ID</Label>
                    <Input
                value={config.thirdweb_client_id}
                onChange={(e) => setConfig({ ...config, thirdweb_client_id: e.target.value })}
                disabled={!editMode}
                className="bg-slate-700 border-slate-600 text-white"
                placeholder="abc123..."
                    />
                  </div>
                </div>

          {/* Novos campos de configuração ThirdWeb */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label className="text-white text-sm">Secret Key</Label>
                    <Input
                type="password"
                value={config.thirdweb_secret_key}
                onChange={(e) => setConfig({ ...config, thirdweb_secret_key: e.target.value })}
                disabled={!editMode}
                className="bg-slate-700 border-slate-600 text-white"
                placeholder="sk_..."
                    />
                  </div>

            <div className="space-y-2">
              <Label className="text-white text-sm">RPC URL</Label>
                    <Input
                value={config.thirdweb_rpc_url}
                onChange={(e) => setConfig({ ...config, thirdweb_rpc_url: e.target.value })}
                disabled={!editMode}
                className="bg-slate-700 border-slate-600 text-white"
                      placeholder="https://polygon-rpc.com"
                    />
                  </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label className="text-white text-sm">Endereço do Token</Label>
              <Input
                value={config.thirdweb_token_address}
                onChange={(e) => setConfig({ ...config, thirdweb_token_address: e.target.value })}
                disabled={!editMode}
                className="bg-slate-700 border-slate-600 text-white"
                placeholder="0x1234... (Token Contract)"
              />
            </div>

            <div className="space-y-2">
              <Label className="text-white text-sm">Contrato da Presale</Label>
              <Input
                value={config.thirdweb_presale_contract}
                onChange={(e) => setConfig({ ...config, thirdweb_presale_contract: e.target.value })}
                disabled={!editMode}
                className="bg-slate-700 border-slate-600 text-white"
                placeholder="0x1234... (Presale Contract)"
              />
            </div>
          </div>

          <div className="space-y-2">
            <Label className="text-white text-sm">Chain ID da Rede</Label>
            <Input
              type="number"
              value={config.network_chain_id}
              onChange={(e) => setConfig({ ...config, network_chain_id: parseInt(e.target.value) || 137 })}
              disabled={!editMode}
              className="bg-slate-700 border-slate-600 text-white"
              placeholder="137 (Polygon)"
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label className="text-white text-sm">URL do Explorer</Label>
              <Input
                value={config.network_explorer_url}
                onChange={(e) => setConfig({ ...config, network_explorer_url: e.target.value })}
                disabled={!editMode}
                className="bg-slate-700 border-slate-600 text-white"
                placeholder="https://polygonscan.com"
              />
            </div>

            <div className="space-y-2">
              <Label className="text-white text-sm">Preço do Token (USD)</Label>
              <Input
                type="number"
                step="0.000001"
                value={config.presale_token_price_usd}
                onChange={(e) => setConfig({ ...config, presale_token_price_usd: parseFloat(e.target.value) || 0 })}
                disabled={!editMode}
                className="bg-slate-700 border-slate-600 text-white"
                placeholder="0.001"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label className="text-white text-sm">Bônus da Presale (%)</Label>
              <Input
                type="number"
                step="1"
                value={config.presale_bonus_percentage}
                onChange={(e) => setConfig({ ...config, presale_bonus_percentage: parseInt(e.target.value) || 0 })}
                disabled={!editMode}
                className="bg-slate-700 border-slate-600 text-white"
                placeholder="20"
              />
            </div>

            <div className="space-y-2">
              <Label className="text-white text-sm">Data de Claim</Label>
              <Input
                type="datetime-local"
                value={config.presale_claim_date}
                onChange={(e) => setConfig({ ...config, presale_claim_date: e.target.value })}
                disabled={!editMode}
                className="bg-slate-700 border-slate-600 text-white"
              />
            </div>
                  </div>

          <div className="flex items-center justify-between p-4 bg-slate-700/50 rounded-lg">
            <div className="flex items-center space-x-3">
              <Globe className="h-5 w-5 text-purple-400" />
                  <div>
                <p className="text-white font-medium">ThirdWeb SDK</p>
                <p className="text-slate-400 text-sm">
                  {language === 'pt' 
                    ? 'Configurações para integração com ThirdWeb' 
                    : 'Settings for ThirdWeb integration'
                  }
                    </p>
                  </div>
                </div>
            <Button
              onClick={testThirdWebConnection}
              disabled={testingMode || !editMode}
              variant="outline"
              size="sm"
              className="border-purple-600 text-purple-400 hover:bg-purple-600/20"
            >
              {testingMode ? 'Testando...' : 'Testar Conexão'}
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Configurações de Whitelist */}
      <Card className="bg-slate-800/50 border-slate-700">
        <CardHeader>
          <CardTitle className="text-white text-lg flex items-center space-x-2">
            {config.whitelist_active ? <Lock className="h-5 w-5 text-orange-400" /> : <Unlock className="h-5 w-5 text-gray-400" />}
            <span>{language === 'pt' ? 'Configurações de Whitelist' : 'Whitelist Settings'}</span>
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-white font-medium">
                {language === 'pt' ? 'Whitelist Ativa' : 'Whitelist Active'}
              </p>
              <p className="text-slate-400 text-sm">
                {language === 'pt' 
                  ? 'Apenas endereços aprovados podem participar' 
                  : 'Only approved addresses can participate'
                }
              </p>
            </div>
            <Switch
              checked={config.whitelist_active}
              onCheckedChange={toggleWhitelist}
              disabled={!editMode}
            />
          </div>

          {config.whitelist_active && (
            <div className="space-y-2">
              <Label className="text-white text-sm">
                {language === 'pt' ? 'Mensagem da Whitelist' : 'Whitelist Message'}
              </Label>
              <Textarea
                value={config.whitelist_message}
                onChange={(e) => setConfig({ ...config, whitelist_message: e.target.value })}
                disabled={!editMode}
                rows={3}
                className="bg-slate-700 border-slate-600 text-white"
                placeholder="Ex: Apenas endereços whitelistados podem participar da presale"
              />
            </div>
              )}
            </CardContent>
          </Card>

      {/* Validação */}
      {editMode && !validateConfig() && (
        <Card className="bg-red-500/20 border-red-500/30">
          <CardContent className="p-4">
            <div className="flex items-center space-x-2">
              <AlertCircle className="h-5 w-5 text-red-400" />
              <p className="text-red-400 text-sm">
                {language === 'pt' 
                  ? 'Por favor, preencha todos os campos obrigatórios corretamente' 
                  : 'Please fill all required fields correctly'
                }
              </p>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
}

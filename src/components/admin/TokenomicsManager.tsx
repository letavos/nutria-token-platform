import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { 
  Coins, 
  Save, 
  RefreshCw, 
  TrendingUp, 
  Users, 
  Building, 
  Shield, 
  Heart,
  Zap
} from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';
import { supabase } from '@/integrations/supabase/client';
import { toast } from 'sonner';

interface TokenInfo {
  name: string;
  name_en: string;
  symbol: string;
  network: string;
  total_supply: string;
  launch_price: string;
  description: string;
  description_en: string;
}

interface DistributionItem {
  id: string;
  name: string;
  name_en: string;
  percentage: number;
  color: string;
  description: string;
  description_en: string;
  icon: any;
}

const distributionItems: DistributionItem[] = [
  {
    id: 'airdrop',
    name: 'Airdrop',
    name_en: 'Airdrop',
    percentage: 30,
    color: '#3B82F6',
    description: 'Distribuição gratuita para a comunidade inicial e early adopters',
    description_en: 'Free distribution for the initial community and early adopters',
    icon: Users
  },
  {
    id: 'presale',
    name: 'Pré-venda',
    name_en: 'Presale',
    percentage: 30,
    color: '#10B981',
    description: 'Tokens disponíveis para compra durante a fase de pré-venda',
    description_en: 'Tokens available for purchase during the presale phase',
    icon: Coins
  },
  {
    id: 'socialCause',
    name: 'Causa Social',
    name_en: 'Social Cause',
    percentage: 10,
    color: '#8B5CF6',
    description: 'Direcionado para ONGs de combate à fome e impacto social',
    description_en: 'Directed to hunger-fighting NGOs and social impact',
    icon: Heart
  },
  {
    id: 'initialLiquidity',
    name: 'Liquidez Inicial',
    name_en: 'Initial Liquidity',
    percentage: 10,
    color: '#F97316',
    description: 'Reservado para pools de liquidez e estabilidade do preço',
    description_en: 'Reserved for liquidity pools and price stability',
    icon: TrendingUp
  },
  {
    id: 'marketingPartnerships',
    name: 'Marketing & Parcerias',
    name_en: 'Marketing & Partnerships',
    percentage: 10,
    color: '#6366F1',
    description: 'Fundos para estratégias de marketing e parcerias estratégicas',
    description_en: 'Funds for marketing strategies and strategic partnerships',
    icon: Zap
  },
  {
    id: 'developmentMaintenance',
    name: 'Desenvolvimento & Manutenção',
    name_en: 'Development & Maintenance',
    percentage: 5,
    color: '#EAB308',
    description: 'Fundos para desenvolvimento contínuo da plataforma e produtos',
    description_en: 'Funds for continuous platform and product development',
    icon: Building
  },
  {
    id: 'teamAdvisors',
    name: 'Equipe & Advisors',
    name_en: 'Team & Advisors',
    percentage: 5,
    color: '#6B7280',
    description: 'Alocação para equipe do projeto e conselheiros estratégicos',
    description_en: 'Allocation for project team and strategic advisors',
    icon: Shield
  }
];

export default function TokenomicsManager() {
  const { language } = useLanguage();
  const [tokenInfo, setTokenInfo] = useState<TokenInfo>({
    name: 'Nutria Token',
    name_en: 'Nutria Token',
    symbol: '$NTR',
    network: 'Polygon',
    total_supply: '1,000,000,000',
    launch_price: '0.01',
    description: 'Token com propósito social e utilitário',
    description_en: 'Social and utility purpose token'
  });
  const [distribution, setDistribution] = useState<DistributionItem[]>(distributionItems);
  const [loading, setLoading] = useState(false);
  const [editMode, setEditMode] = useState(false);

  useEffect(() => {
    loadTokenomics();
  }, []);

  const loadTokenomics = async () => {
    try {
      setLoading(true);
      
      // Mock data - tabelas tokenomics não existem no banco atual
      console.log('Carregando dados mockados de tokenomics');
      
      // Dados padrão já estão definidos no estado inicial
      // Não é necessário carregar nada do banco
      
    } catch (error) {
      console.error('Erro ao carregar tokenomics:', error);
      toast.error('Erro ao carregar tokenomics');
    } finally {
      setLoading(false);
    }
  };

  const saveTokenomics = async () => {
    try {
      setLoading(true);

      // Salvar no localStorage
      localStorage.setItem('tokenomicsInfo', JSON.stringify(tokenInfo));
      localStorage.setItem('tokenomicsDistribution', JSON.stringify(distribution));
      
      // Disparar evento para atualizar a home
      window.dispatchEvent(new Event('localStorageChange'));

      toast.success(
        language === 'pt' 
          ? 'Tokenomics salvo com sucesso!' 
          : 'Tokenomics saved successfully!'
      );
      setEditMode(false);
    } catch (error) {
      console.error('Erro ao salvar tokenomics:', error);
      toast.error('Erro ao salvar tokenomics');
    } finally {
      setLoading(false);
    }
  };

  const updateDistribution = (id: string, percentage: number) => {
    setDistribution(prev => 
      prev.map(item => 
        item.id === id ? { ...item, percentage } : item
      )
    );
  };

  const validateDistribution = () => {
    const total = distribution.reduce((sum, item) => sum + item.percentage, 0);
    return total === 100;
  };

  const getTotalSupply = () => {
    return parseFloat(tokenInfo.total_supply.replace(/,/g, ''));
  };

  const getDistributionAmount = (percentage: number) => {
    const total = getTotalSupply();
    return (total * percentage / 100).toLocaleString();
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-white">Gerenciar Tokenomics</h2>
          <p className="text-slate-400">
            {language === 'pt' ? 'Configure informações do token e distribuição' : 'Configure token information and distribution'}
          </p>
        </div>
        <div className="flex items-center space-x-3">
          <Button
            onClick={loadTokenomics}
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
            {editMode ? 'Cancelar' : 'Editar'}
          </Button>
          {editMode && (
            <Button onClick={saveTokenomics} disabled={loading || !validateDistribution()}>
              <Save className="h-4 w-4 mr-2" />
              {loading ? 'Salvando...' : 'Salvar Tokenomics'}
            </Button>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Informações do Token */}
        <Card className="bg-slate-800/50 border-slate-700">
          <CardHeader>
            <CardTitle className="text-white text-lg flex items-center space-x-2">
              <Coins className="h-5 w-5 text-yellow-400" />
              {language === 'pt' ? 'Informações do Token' : 'Token Information'}
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label className="text-white text-sm">
                  {language === 'pt' ? 'Nome do Token' : 'Token Name'}
                </Label>
                <Input
                  value={tokenInfo.name}
                  onChange={(e) => setTokenInfo({ ...tokenInfo, name: e.target.value })}
                  disabled={!editMode}
                  className="bg-slate-700 border-slate-600 text-white"
                />
              </div>
              <div className="space-y-2">
                <Label className="text-white text-sm">
                  {language === 'pt' ? 'Nome (EN)' : 'Name (EN)'}
                </Label>
                <Input
                  value={tokenInfo.name_en}
                  onChange={(e) => setTokenInfo({ ...tokenInfo, name_en: e.target.value })}
                  disabled={!editMode}
                  className="bg-slate-700 border-slate-600 text-white"
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label className="text-white text-sm">Símbolo</Label>
                <Input
                  value={tokenInfo.symbol}
                  onChange={(e) => setTokenInfo({ ...tokenInfo, symbol: e.target.value })}
                  disabled={!editMode}
                  className="bg-slate-700 border-slate-600 text-white"
                />
              </div>
              <div className="space-y-2">
                <Label className="text-white text-sm">Rede</Label>
                <Input
                  value={tokenInfo.network}
                  onChange={(e) => setTokenInfo({ ...tokenInfo, network: e.target.value })}
                  disabled={!editMode}
                  className="bg-slate-700 border-slate-600 text-white"
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label className="text-white text-sm">
                  {language === 'pt' ? 'Supply Total' : 'Total Supply'}
                </Label>
                <Input
                  value={tokenInfo.total_supply}
                  onChange={(e) => setTokenInfo({ ...tokenInfo, total_supply: e.target.value })}
                  disabled={!editMode}
                  className="bg-slate-700 border-slate-600 text-white"
                />
              </div>
              <div className="space-y-2">
                <Label className="text-white text-sm">
                  {language === 'pt' ? 'Preço de Lançamento' : 'Launch Price'}
                </Label>
                <Input
                  value={tokenInfo.launch_price}
                  onChange={(e) => setTokenInfo({ ...tokenInfo, launch_price: e.target.value })}
                  disabled={!editMode}
                  className="bg-slate-700 border-slate-600 text-white"
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label className="text-white text-sm">
                {language === 'pt' ? 'Descrição' : 'Description'}
              </Label>
              <Textarea
                value={tokenInfo.description}
                onChange={(e) => setTokenInfo({ ...tokenInfo, description: e.target.value })}
                disabled={!editMode}
                rows={3}
                className="bg-slate-700 border-slate-600 text-white"
              />
            </div>

            <div className="space-y-2">
              <Label className="text-white text-sm">
                {language === 'pt' ? 'Descrição (EN)' : 'Description (EN)'}
              </Label>
              <Textarea
                value={tokenInfo.description_en}
                onChange={(e) => setTokenInfo({ ...tokenInfo, description_en: e.target.value })}
                disabled={!editMode}
                rows={3}
                className="bg-slate-700 border-slate-600 text-white"
              />
            </div>
          </CardContent>
        </Card>

        {/* Distribuição */}
        <Card className="bg-slate-800/50 border-slate-700">
          <CardHeader>
            <CardTitle className="text-white text-lg flex items-center space-x-2">
              <TrendingUp className="h-5 w-5 text-green-400" />
              {language === 'pt' ? 'Distribuição (%)' : 'Distribution (%)'}
            </CardTitle>
            <div className="flex items-center justify-between">
              <p className="text-slate-400 text-sm">
                {language === 'pt' ? 'Configure as porcentagens de distribuição' : 'Configure distribution percentages'}
              </p>
              <Badge 
                variant={validateDistribution() ? "default" : "destructive"}
                className={validateDistribution() ? "bg-green-500" : "bg-red-500"}
              >
                Total: {distribution.reduce((sum, item) => sum + item.percentage, 0)}%
              </Badge>
            </div>
          </CardHeader>
          <CardContent className="space-y-4">
            {distribution.map((item) => {
              const IconComponent = item.icon;
              const amount = getDistributionAmount(item.percentage);
              
              return (
                <div key={item.id} className="space-y-2">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-2">
                      <IconComponent className="h-4 w-4" style={{ color: item.color }} />
                      <span className="text-white font-medium text-sm">
                        {language === 'pt' ? item.name : item.name_en}
                      </span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <span className="text-slate-400 text-xs">
                        {amount} NTR
                      </span>
                      <Input
                        type="number"
                        value={item.percentage}
                        onChange={(e) => updateDistribution(item.id, parseInt(e.target.value) || 0)}
                        disabled={!editMode}
                        className="w-20 h-8 bg-slate-700 border-slate-600 text-white text-center"
                        min="0"
                        max="100"
                      />
                      <span className="text-white text-sm">%</span>
                    </div>
                  </div>
                  
                  <Progress 
                    value={item.percentage} 
                    className="h-2"
                    style={{ 
                      '--progress-background': item.color 
                    } as React.CSSProperties}
                  />
                  
                  <p className="text-slate-400 text-xs">
                    {language === 'pt' ? item.description : item.description_en}
                  </p>
                </div>
              );
            })}

            {!validateDistribution() && (
              <div className="p-3 bg-red-500/20 border border-red-500/30 rounded-lg">
                <p className="text-red-400 text-sm text-center">
                  {language === 'pt' 
                    ? 'A soma das porcentagens deve ser exatamente 100%' 
                    : 'The sum of percentages must be exactly 100%'
                  }
                </p>
              </div>
            )}
          </CardContent>
        </Card>
      </div>

      {/* Resumo */}
      <Card className="bg-slate-800/50 border-slate-700">
        <CardHeader>
          <CardTitle className="text-white text-lg">
            {language === 'pt' ? 'Resumo do Tokenomics' : 'Tokenomics Summary'}
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="text-center p-4 bg-slate-700/50 rounded-lg">
              <div className="text-2xl font-bold text-yellow-400">
                {tokenInfo.symbol}
              </div>
              <div className="text-slate-400 text-sm">
                {language === 'pt' ? 'Símbolo do Token' : 'Token Symbol'}
              </div>
            </div>
            
            <div className="text-center p-4 bg-slate-700/50 rounded-lg">
              <div className="text-2xl font-bold text-green-400">
                {tokenInfo.total_supply}
              </div>
              <div className="text-slate-400 text-sm">
                {language === 'pt' ? 'Supply Total' : 'Total Supply'}
              </div>
            </div>
            
            <div className="text-center p-4 bg-slate-700/50 rounded-lg">
              <div className="text-2xl font-bold text-blue-400">
                ${tokenInfo.launch_price}
              </div>
              <div className="text-slate-400 text-sm">
                {language === 'pt' ? 'Preço de Lançamento' : 'Launch Price'}
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

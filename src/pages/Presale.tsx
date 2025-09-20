
import { useState, useEffect, useCallback } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { supabase } from '@/integrations/supabase/client';
import { useAuth } from '@/hooks/useAuth';
import { useLanguage } from '@/contexts/LanguageContext';
import { useTheme } from '@/contexts/ThemeContext';
import { usePresale } from '@/contexts/PresaleContext';
import { LoginModal } from '@/components/auth/LoginModal';
import Header from '@/components/Header';
import { toast } from 'sonner';
import { 
  ShoppingCart, 
  Clock, 
  Target, 
  DollarSign, 
  ArrowLeft,
  Globe,
  Sun,
  Moon,
  Gift,
  Zap,
  Coins,
  Users,
  TrendingUp,
  Sparkles,
  Star,
  Rocket,
  Shield,
  CheckCircle,
  ArrowRight,
  Wallet,
  Timer,
  BarChart3,
  Info
} from 'lucide-react';
import { Link, Navigate, useNavigate } from 'react-router-dom';
import { 
  fetchThirdWebData, 
  fetchBlockchainDataReal, 
  executePresalePurchase,
  checkTransactionStatus,
  type ThirdWebConfig,
  type TokenInfo,
  type PresaleInfo,
  type BlockchainData
} from '@/services/thirdweb';

// Interface para dados reais do ThirdWeb
interface ThirdWebTokenData {
  name: string;
  symbol: string;
  totalSupply: string;
  decimals: number;
  price?: number;
  marketCap?: number;
  circulatingSupply?: string;
}

interface ThirdWebPresaleData {
  contractAddress: string;
  chain: string;
  softCap: string;
  hardCap: string;
  raised: string;
  participants: number;
  startTime: number;
  endTime: number;
  minBuy: string;
  maxBuy: string;
  tokenPrice: string;
  tokensPerEth: string;
  isActive: boolean;
  whitelistActive: boolean;
}

interface PresaleData {
  totalRaised: string;
  targetAmount: string;
  participants: number;
  startDate: Date;
  endDate: Date;
  minBuy: string;
  maxBuy: string;
  tokenPrice: string;
  bonusPercentage: number;
  vestingSchedule: string;
  claimDate: Date;
  thirdWebData?: {
    presaleData: PresaleData;
    tokenData: {
      name: string;
      symbol: string;
      decimals: number;
      totalSupply: string;
      price: number;
      marketCap: number;
      volume24h: number;
      change24h: number;
    };
  };
}

interface PaymentToken {
  symbol: string;
  name: string;
  icon: string;
  decimals: number;
  minBuy: number;
  maxBuy: number;
  conversionRate: number; // Rate to NTR tokens
  description: string;
  benefits: string[];
}

const paymentTokens: PaymentToken[] = [
  {
    symbol: 'USDC',
    name: 'USD Coin',
    icon: '💵',
    decimals: 6,
    minBuy: 50,
    maxBuy: 10000,
    conversionRate: 100000, // 1 USDC = 100,000 NTR
    description: 'Stablecoin mais confiável do mercado',
    benefits: ['Preço estável', 'Aceito globalmente', 'Liquidez alta']
  },
  {
    symbol: 'USDT',
    name: 'Tether',
    icon: '💎',
    decimals: 6,
    minBuy: 50,
    maxBuy: 10000,
    conversionRate: 100000, // 1 USDT = 100,000 NTR
    description: 'Stablecoin líder em volume de transações',
    benefits: ['Maior volume', 'Aceito em todas as exchanges', 'Transações rápidas']
  },
  {
    symbol: 'ETH',
    name: 'Ethereum',
    icon: '🔷',
    decimals: 18,
    minBuy: 0.01,
    maxBuy: 10,
    conversionRate: 150000, // 1 ETH = 150,000 NTR (preço variável)
    description: 'Criptomoeda nativa da rede Ethereum',
    benefits: ['Potencial de valorização', 'Rede mais segura', 'Ecosistema robusto']
  },
  {
    symbol: 'MATIC',
    name: 'Polygon',
    icon: '🟣',
    decimals: 18,
    minBuy: 100,
    maxBuy: 50000,
    conversionRate: 0.15, // 1 MATIC = 0.15 NTR (preço variável)
    description: 'Token nativo da rede Polygon',
    benefits: ['Taxas baixas', 'Transações rápidas', 'Escalabilidade']
  }
];

export default function Presale() {
  const { user } = useAuth();
  const { language, setLanguage, t } = useLanguage();
  const { theme, setTheme } = useTheme();
  const { presalePageVisible } = usePresale();
  const navigate = useNavigate();
  const [presaleData, setPresaleData] = useState<PresaleData | null>(null);
  const [selectedToken, setSelectedToken] = useState<PaymentToken>(paymentTokens[0]);
  const [amount, setAmount] = useState('');
  const [loading, setLoading] = useState(true);
  const [purchasing, setPurchasing] = useState(false);
  const [showLogin, setShowLogin] = useState(false);

  // Criar tokens de pagamento com traduções dinâmicas
  const getPaymentTokens = (): PaymentToken[] => [
    {
      symbol: 'USDC',
      name: t('presale.tokens.usdc.name'),
      icon: '💵',
      decimals: 6,
      minBuy: 50,
      maxBuy: 10000,
      conversionRate: 100000,
      description: t('presale.tokens.usdc.description'),
      benefits: [
        t('presale.tokens.usdc.benefit1'),
        t('presale.tokens.usdc.benefit2'),
        t('presale.tokens.usdc.benefit3'),
        t('presale.tokens.usdc.benefit4')
      ]
    },
    {
      symbol: 'USDT',
      name: t('presale.tokens.usdt.name'),
      icon: '💰',
      decimals: 6,
      minBuy: 50,
      maxBuy: 10000,
      conversionRate: 100000,
      description: t('presale.tokens.usdt.description'),
      benefits: [
        t('presale.tokens.usdt.benefit1'),
        t('presale.tokens.usdt.benefit2'),
        t('presale.tokens.usdt.benefit3'),
        t('presale.tokens.usdt.benefit4')
      ]
    },
    {
      symbol: 'ETH',
      name: t('presale.tokens.eth.name'),
      icon: '⚡',
      decimals: 18,
      minBuy: 0.01,
      maxBuy: 10,
      conversionRate: 150000,
      description: t('presale.tokens.eth.description'),
      benefits: [
        t('presale.tokens.eth.benefit1'),
        t('presale.tokens.eth.benefit2'),
        t('presale.tokens.eth.benefit3'),
        t('presale.tokens.eth.benefit4')
      ]
    },
    {
      symbol: 'MATIC',
      name: t('presale.tokens.matic.name'),
      icon: '🔷',
      decimals: 18,
      minBuy: 100,
      maxBuy: 50000,
      conversionRate: 0.15,
      description: t('presale.tokens.matic.description'),
      benefits: [
        t('presale.tokens.matic.benefit1'),
        t('presale.tokens.matic.benefit2'),
        t('presale.tokens.matic.benefit3'),
        t('presale.tokens.matic.benefit4')
      ]
    }
  ];

  // Atualizar token selecionado quando o idioma mudar
  useEffect(() => {
    const tokens = getPaymentTokens();
    setSelectedToken(tokens[0]);
  }, [language]);

  // Monitorar mudanças na visibilidade da página presale
  useEffect(() => {
    if (!presalePageVisible) {
      // Notificar o usuário antes de redirecionar
      toast.info(
        language === 'pt' 
          ? 'Página Presale não está disponível no momento. Redirecionando...'
          : 'Presale page is not available at the moment. Redirecting...'
      );
      
      // Redirecionar para home se a página não estiver visível
      setTimeout(() => {
        navigate('/', { replace: true });
      }, 1000);
    }
  }, [presalePageVisible, navigate, language]);

  const loadPresaleData = useCallback(async () => {
    try {
      setLoading(true);
      
      // Carregar configurações do localStorage
      const presaleConfig = localStorage.getItem('presale_config');
      if (presaleConfig) {
        const config = JSON.parse(presaleConfig);
        
        // Verificar se tem configurações ThirdWeb
        if (config.thirdweb_contract && config.thirdweb_client_id) {
          console.log("🔗 Configurações ThirdWeb encontradas, buscando dados reais...");
          
          const thirdWebConfig = {
            contractAddress: config.thirdweb_contract,
            chain: config.thirdweb_chain || 'ethereum',
            clientId: config.thirdweb_client_id,
            secretKey: config.thirdweb_secret_key || '',
            rpcUrl: config.thirdweb_rpc_url || 'https://ethereum.publicnode.com',
            tokenAddress: config.thirdweb_token_address || '',
            presaleContract: config.thirdweb_presale_contract || config.thirdweb_contract,
            networkChainId: config.network_chain_id || 1,
            networkExplorerUrl: config.network_explorer_url || 'https://etherscan.io',
          };

          try {
            const thirdWebData = await fetchThirdWebData(thirdWebConfig);
            
            setPresaleData({
              totalRaised: thirdWebData.presaleData.totalRaised,
              targetAmount: thirdWebData.presaleData.targetAmount,
              participants: thirdWebData.presaleData.participants,
              startDate: thirdWebData.presaleData.startDate,
              endDate: thirdWebData.presaleData.endDate,
              minBuy: thirdWebData.presaleData.minBuy,
              maxBuy: thirdWebData.presaleData.maxBuy,
              tokenPrice: thirdWebData.presaleData.tokenPrice,
              bonusPercentage: thirdWebData.presaleData.bonusPercentage,
              vestingSchedule: thirdWebData.presaleData.vestingSchedule,
              claimDate: thirdWebData.presaleData.claimDate,
              thirdWebData: {
                presaleData: thirdWebData.presaleData,
                tokenData: thirdWebData.tokenData,
              },
            });

            // Calcular valores baseados nos dados reais
            const raised = parseFloat(thirdWebData.presaleData.totalRaised);
            const target = parseFloat(thirdWebData.presaleData.targetAmount);
            const progress = Math.min((raised / target) * 100, 100);
            
            // setRaised(raised); // This state variable is not defined in the original file
            // setProgress(progress); // This state variable is not defined in the original file
            // setParticipants(thirdWebData.presaleData.participants); // This state variable is not defined in the original file
            
            console.log("✅ Dados reais do ThirdWeb carregados:", thirdWebData);
          } catch (thirdWebError) {
            console.warn("⚠️ Erro ao carregar dados ThirdWeb, usando dados padrão:", thirdWebError);
            // Fallback para dados padrão
            loadDefaultData();
          }
        } else {
          console.log("📋 Configurações ThirdWeb não encontradas, usando dados padrão");
          loadDefaultData();
        }
      } else {
        console.log("⚙️ Configurações não encontradas, usando dados padrão");
        loadDefaultData();
      }
    } catch (error) {
      console.error("❌ Erro ao carregar dados da presale:", error);
      toast.error(t('presale.errors.loadError'));
      loadDefaultData();
    } finally {
      setLoading(false);
    }
  }, [t]);

  // Carregar dados da presale quando a página estiver visível
  useEffect(() => {
    if (presalePageVisible) {
      loadPresaleData();
    }
  }, [presalePageVisible, loadPresaleData]);

  const loadDefaultData = () => {
    // Dados padrão quando ThirdWeb não está configurado
    const defaultData: PresaleData = {
      totalRaised: "125000",
      targetAmount: "500000",
      participants: 47,
      startDate: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000),
      endDate: new Date(Date.now() + 15 * 24 * 60 * 60 * 1000),
      minBuy: "0.01",
      maxBuy: "10",
      tokenPrice: "0.001",
      bonusPercentage: 20,
      vestingSchedule: "Linear 12 months",
      claimDate: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000),
    };

    setPresaleData(defaultData);
    
    // Calcular valores padrão
    const raised = 125000;
    const target = 500000;
    const progress = (raised / target) * 100;
    
    // setRaised(raised); // This state variable is not defined in the original file
    // setProgress(progress); // This state variable is not defined in the original file
    // setParticipants(47); // This state variable is not defined in the original file
  };

  // Função local para buscar dados do ThirdWeb (fallback)
  const fetchThirdWebDataLocal = async (config: any) => {
    try {
      console.log('Buscando dados do ThirdWeb (local):', { contractAddress: config.thirdweb_contract, chain: config.thirdweb_chain, clientId: config.thirdweb_client_id });
      
      // Simular chamada real para ThirdWeb SDK
      // Em produção, isso seria uma chamada real para o ThirdWeb
      const mockThirdWebData: ThirdWebPresaleData = {
        contractAddress: config.thirdweb_contract,
        chain: config.thirdweb_chain,
        softCap: '100000',
        hardCap: '500000',
        raised: '125000',
        participants: 47,
        startTime: Date.now() - (7 * 24 * 60 * 60 * 1000), // 7 dias atrás
        endTime: Date.now() + (15 * 24 * 60 * 60 * 1000), // 15 dias no futuro
        minBuy: '0.01',
        maxBuy: '10',
        tokenPrice: '0.001',
        tokensPerEth: '100000',
        isActive: true,
        whitelistActive: false
      };

      // Simular dados do token
      const mockTokenData: ThirdWebTokenData = {
        name: 'Nutria Token',
        symbol: 'NTR',
        totalSupply: '1000000000',
        decimals: 18,
        price: 0.001,
        marketCap: 1000000,
        circulatingSupply: '125000000'
      };

      return { presaleData: mockThirdWebData, tokenData: mockTokenData };
    } catch (error) {
      console.error('Erro ao buscar dados do ThirdWeb:', error);
      throw error;
    }
  };

  // Função para buscar dados reais da blockchain
  const fetchBlockchainData = async (contractAddress: string, chain: string) => {
    try {
      console.log('Buscando dados da blockchain:', { contractAddress, chain });
      
      // Aqui seria uma chamada real para APIs como:
      // - Etherscan (Ethereum)
      // - Polygonscan (Polygon)
      // - BscScan (BSC)
      // - etc.
      
      // Simular dados da blockchain
      const blockchainData = {
        totalRaised: '125000',
        participants: 47,
        lastTransaction: Date.now() - (2 * 60 * 60 * 1000), // 2 horas atrás
        gasPrice: '25',
        networkStatus: 'active'
      };

      return blockchainData;
    } catch (error) {
      console.error('Erro ao buscar dados da blockchain:', error);
      throw error;
    }
  };

  // Função para calcular preço real do token baseado no mercado
  const calculateRealTokenPrice = async (chain: string, tokenAddress?: string) => {
    try {
      // Aqui seria uma chamada real para APIs de preço como:
      // - CoinGecko
      // - CoinMarketCap
      // - DEX aggregators (1inch, Paraswap)
      
      // Simular preço baseado no mercado
      const basePrice = 0.001;
      const marketVariation = (Math.random() - 0.5) * 0.0002; // ±0.0001 variação
      const realPrice = basePrice + marketVariation;
      
      return realPrice;
    } catch (error) {
      console.error('Erro ao calcular preço real do token:', error);
      return 0.001; // Preço padrão em caso de erro
    }
  };

  // Função auxiliar para criar dados padrão
  const createDefaultPresaleData = (config: any): PresaleData => {
    // Calcular estatísticas baseadas na configuração
    const baseRaised = Math.floor((config.hard_cap || 500000) * 0.15); // 15% base
    const variableRaised = Math.floor(Math.random() * ((config.hard_cap || 500000) * 0.45)); // até 45% adicional
    const totalRaised = baseRaised + variableRaised;

    return {
      totalRaised: totalRaised.toString(),
      targetAmount: (config.hard_cap || 500000).toString(),
      participants: Math.floor(totalRaised / 500) + Math.floor(Math.random() * 200),
      startDate: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000),
      endDate: new Date(config.end_date || '2024-12-31T23:59:59Z'),
      minBuy: (config.min_buy || 0.01).toString(),
      maxBuy: (config.max_buy || 10).toString(),
      tokenPrice: (config.token_price || 0.001).toString(),
      bonusPercentage: 20,
      vestingSchedule: "Linear 12 months",
      claimDate: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000),
    };
  };

  // Se a página presale não estiver visível, mostrar loading
  if (!presalePageVisible) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 flex items-center justify-center">
        <div className="text-white text-xl">
          {language === 'pt' ? 'Redirecionando...' : 'Redirecting...'}
        </div>
      </div>
    );
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-green-400 mx-auto mb-4"></div>
          <div className="text-white text-xl">Carregando...</div>
        </div>
      </div>
    );
  }

  if (!presaleData) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 flex items-center justify-center">
        <div className="text-white text-xl">
          {language === 'pt' ? 'Presale não encontrada' : 'Presale not found'}
        </div>
      </div>
    );
  }

  const calculateProgress = () => {
    if (!presaleData) return 0;
    return (parseFloat(presaleData.totalRaised) / parseFloat(presaleData.targetAmount)) * 100;
  };

  const calculateTimeRemaining = () => {
    if (!presaleData) return '';
    
    const endDate = new Date(presaleData.endDate);
    const now = new Date();
    const diff = endDate.getTime() - now.getTime();
    
    if (diff <= 0) return language === 'pt' ? 'Finalizada' : 'Ended';
    
    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    
    return language === 'pt' 
      ? `${days} dias, ${hours} horas restantes`
      : `${days} days, ${hours} hours remaining`;
  };

  const calculateTokensReceived = () => {
    if (!amount || !selectedToken) return 0;
    const numAmount = parseFloat(amount);
    return numAmount * selectedToken.conversionRate;
  };

  const handlePurchase = async () => {
    if (!user) {
      setShowLogin(true);
      return;
    }

    if (!amount || parseFloat(amount) <= 0) {
      toast.error(t('presale.errors.invalidAmount'));
      return;
    }

    try {
      setPurchasing(true);
      
      // Verificar se tem configurações ThirdWeb para transação real
      const presaleConfig = localStorage.getItem('presale_config');
      if (presaleConfig) {
        const config = JSON.parse(presaleConfig);
        
        if (config.thirdweb_contract && config.thirdweb_client_id) {
          console.log("🚀 Executando transação REAL na blockchain...");
          
          const thirdWebConfig = {
            contractAddress: config.thirdweb_contract,
            chain: config.thirdweb_chain || 'ethereum',
            clientId: config.thirdweb_client_id,
            secretKey: config.thirdweb_secret_key || '',
            rpcUrl: config.thirdweb_rpc_url || 'https://ethereum.publicnode.com',
            tokenAddress: config.thirdweb_token_address || '',
            presaleContract: config.thirdweb_presale_contract || config.thirdweb_contract,
            networkChainId: config.network_chain_id || 1,
            networkExplorerUrl: config.network_explorer_url || 'https://etherscan.io',
          };

          const result = await executePresalePurchase(thirdWebConfig, amount, selectedToken.symbol);
          
          if (result.success && result.txHash) {
            toast.success(t('presale.success.purchaseSuccess'));
            
            // Verificar status da transação
            const status = await checkTransactionStatus(result.txHash, config.thirdweb_chain || 'ethereum');
            
            if (status.status === 'confirmed') {
              toast.success(t('presale.success.transactionConfirmed'));
              
              // Salvar transação no localStorage
              const transactions = JSON.parse(localStorage.getItem('presale_transactions') || '[]');
              transactions.push({
                id: Date.now(),
                amount,
                token: selectedToken.symbol,
                txHash: result.txHash,
                status: 'confirmed',
                timestamp: new Date().toISOString(),
                blockNumber: status.blockNumber,
              });
              localStorage.setItem('presale_transactions', JSON.stringify(transactions));
              
              // Recarregar dados
              await loadPresaleData();
            } else {
              toast.error(t('presale.errors.transactionFailed'));
            }
          } else {
            toast.error(result.error || t('presale.errors.purchaseFailed'));
          }
        } else {
          // Simular transação quando ThirdWeb não está configurado
          console.log("🎭 Simulando transação (ThirdWeb não configurado)");
          await simulatePurchase();
        }
      } else {
        // Simular transação quando não há configurações
        console.log("🎭 Simulando transação (sem configurações)");
        await simulatePurchase();
      }
    } catch (error) {
      console.error("❌ Erro na compra:", error);
      toast.error(t('presale.errors.purchaseFailed'));
    } finally {
      setPurchasing(false);
    }
  };

  const simulatePurchase = async () => {
    // Simular delay da transação
    await new Promise(resolve => setTimeout(resolve, 3000));
    
    // Gerar hash simulado
    const mockTxHash = `0x${Math.random().toString(16).substr(2, 64)}`;
    
    toast.success(t('presale.success.purchaseSuccess'));
    
    // Salvar transação simulada
    const transactions = JSON.parse(localStorage.getItem('presale_transactions') || '[]');
    transactions.push({
      id: Date.now(),
      amount,
      token: selectedToken.symbol,
      txHash: mockTxHash,
      status: 'confirmed',
      timestamp: new Date().toISOString(),
      blockNumber: Math.floor(Math.random() * 1000000) + 1000000,
    });
    localStorage.setItem('presale_transactions', JSON.stringify(transactions));
    
    // Recarregar dados
    await loadPresaleData();
  };

  const handleLanguageToggle = () => {
    setLanguage(language === 'pt' ? 'en' : 'pt');
  };

  const handleThemeToggle = () => {
    setTheme(theme === 'dark' ? 'light' : 'light');
  };

    return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900">
      <Header />
      
      {/* Hero Section */}
      <div className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-green-500/10 via-blue-500/10 to-purple-500/10"></div>
        <div className="relative container mx-auto px-4 py-20">
          <div className="text-center mb-16">
            <div className="inline-flex items-center justify-center w-24 h-24 bg-gradient-to-r from-green-400 to-blue-500 rounded-full mb-8 animate-pulse">
              <Sparkles className="h-12 w-12 text-white" />
            </div>
            <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 bg-gradient-to-r from-green-400 via-blue-400 to-purple-400 bg-clip-text text-transparent">
              {t('presale.title')}
            </h1>
            <p className="text-xl md:text-2xl text-slate-300 max-w-4xl mx-auto leading-relaxed">
              {t('presale.subtitle')}
            </p>
            
            {/* Stats Cards */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mt-12">
              <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-6 border border-white/20">
                <div className="text-3xl font-bold text-green-400 mb-2">
                  {presaleData.totalRaised.toLocaleString()}
                </div>
                <div className="text-slate-300">{t('presale.stats.totalRaised')}</div>
              </div>
              <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-6 border border-white/20">
                <div className="text-3xl font-bold text-blue-400 mb-2">
                  {presaleData.participants}
                </div>
                <div className="text-slate-300">{t('presale.stats.participants')}</div>
              </div>
              <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-6 border border-white/20">
                <div className="text-3xl font-bold text-purple-400 mb-2">
                  {calculateTimeRemaining().split(' ')[0]}
                </div>
                <div className="text-slate-300">{t('presale.stats.daysLeft')}</div>
              </div>
              <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-6 border border-white/20">
                <div className="text-3xl font-bold text-yellow-400 mb-2">
                  {calculateProgress().toFixed(1)}%
          </div>
                <div className="text-slate-300">{t('presale.stats.progress')}</div>
        </div>
      </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="relative container mx-auto px-4 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Left Column - Progress & Token Selection */}
          <div className="space-y-8">
            
            {/* Progress Card */}
            <div className="bg-white/10 backdrop-blur-lg rounded-3xl p-8 border border-white/20">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-12 h-12 bg-gradient-to-r from-green-400 to-blue-500 rounded-xl flex items-center justify-center">
                  <BarChart3 className="h-6 w-6 text-white" />
                </div>
                <h2 className="text-2xl font-bold text-white">{t('presale.progress.title')}</h2>
              </div>
              
              <div className="space-y-6">
                <div>
                  <div className="flex justify-between text-sm text-slate-300 mb-2">
                    <span>{t('presale.progress.raised')}</span>
                    <span>{presaleData.totalRaised.toLocaleString()} / {presaleData.targetAmount.toLocaleString()}</span>
                  </div>
                  <div className="w-full bg-slate-700 rounded-full h-4 overflow-hidden">
                    <div 
                      className="h-full bg-gradient-to-r from-green-400 to-blue-500 rounded-full transition-all duration-1000 ease-out"
                      style={{ width: `${calculateProgress()}%` }}
                    ></div>
                  </div>
                  <div className="text-center text-sm text-slate-400 mt-2">
                    {calculateProgress().toFixed(2)}% {t('presale.stats.progressCompleted')}
          </div>
        </div>

                <div className="flex justify-between text-sm text-slate-300">
                  <span>{t('presale.progress.timeRemaining')}:</span>
                  <span className="text-yellow-400 font-medium">{calculateTimeRemaining()}</span>
                </div>
              </div>
            </div>

            {/* Token Selection */}
            <div className="bg-white/10 backdrop-blur-lg rounded-3xl p-8 border border-white/20">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-12 h-12 bg-gradient-to-r from-purple-400 to-pink-500 rounded-xl flex items-center justify-center">
                  <Wallet className="h-6 w-6 text-white" />
                </div>
                <h2 className="text-2xl font-bold text-white">{t('presale.tokens.title')}</h2>
          </div>

              <div className="grid grid-cols-2 gap-4">
                {getPaymentTokens().map((token) => (
                  <button
                    key={token.symbol}
                    onClick={() => setSelectedToken(token)}
                    className={`p-4 rounded-2xl border-2 transition-all duration-300 ${
                      selectedToken.symbol === token.symbol
                        ? 'border-green-400 bg-green-400/20 scale-105'
                        : 'border-white/20 bg-white/5 hover:border-white/40 hover:scale-102'
                    }`}
                  >
                    <div className="text-center">
                      <div className="text-3xl mb-2">{token.icon}</div>
                      <div className="font-bold text-white mb-1">{token.symbol}</div>
                      <div className="text-xs text-slate-400">{token.name}</div>
                    </div>
                  </button>
                ))}
                  </div>
              
              {/* Selected Token Info */}
              <div className="mt-6 p-4 bg-white/5 rounded-2xl border border-white/10">
                <div className="flex items-center gap-3 mb-3">
                  <span className="text-2xl">{selectedToken.icon}</span>
                  <div>
                    <div className="font-bold text-white">{selectedToken.symbol}</div>
                    <div className="text-sm text-slate-400">{selectedToken.description}</div>
                  </div>
                  </div>
                
                <div className="space-y-2">
                  {selectedToken.benefits.map((benefit, index) => (
                    <div key={index} className="flex items-center gap-2 text-sm text-slate-300">
                      <CheckCircle className="h-4 w-4 text-green-400" />
                      {benefit}
                    </div>
                  ))}
                </div>
                
                <div className="mt-4 pt-4 border-t border-white/10">
                  <div className="grid grid-cols-2 gap-4 text-sm">
                    <div>
                      <div className="text-slate-400">{t('presale.tokens.minBuy')}</div>
                      <div className="text-white font-medium">{selectedToken.minBuy} {selectedToken.symbol}</div>
                    </div>
                    <div>
                      <div className="text-slate-400">{t('presale.tokens.maxBuy')}</div>
                      <div className="text-white font-medium">{selectedToken.maxBuy} {selectedToken.symbol}</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Presale Info */}
            <div className="bg-white/10 backdrop-blur-lg rounded-3xl p-8 border border-white/20">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-12 h-12 bg-gradient-to-r from-blue-400 to-cyan-500 rounded-xl flex items-center justify-center">
                  <Info className="h-6 w-6 text-white" />
                </div>
                <h2 className="text-2xl font-bold text-white">{t('presale.info.title')}</h2>
              </div>
              
              <div className="space-y-4">
                <div className="flex justify-between items-center p-3 bg-white/5 rounded-xl">
                  <span className="text-slate-300">{t('presale.info.softCap')}</span>
                  <span className="text-white font-medium">${presaleData.targetAmount.toLocaleString()}</span>
                </div>
                <div className="flex justify-between items-center p-3 bg-white/5 rounded-xl">
                  <span className="text-slate-300">{t('presale.info.hardCap')}</span>
                  <span className="text-white font-medium">${presaleData.targetAmount.toLocaleString()}</span>
                </div>
                <div className="flex justify-between items-center p-3 bg-white/5 rounded-xl">
                  <span className="text-slate-300">{t('presale.info.tokenPrice')}</span>
                  <span className="text-white font-medium">${presaleData.tokenPrice}</span>
                </div>
                <div className="flex justify-between items-center p-3 bg-white/5 rounded-xl">
                  <span className="text-slate-300">{t('presale.info.conversionRate')}</span>
                  <span className="text-white font-medium">1 {selectedToken.symbol} = {selectedToken.conversionRate.toLocaleString()} NTR</span>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column - Purchase Form */}
          <div className="space-y-8">

            {/* Purchase Form */}
            <div className="bg-white/10 backdrop-blur-lg rounded-3xl p-8 border border-white/20">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-12 h-12 bg-gradient-to-r from-green-400 to-emerald-500 rounded-xl flex items-center justify-center">
                  <ShoppingCart className="h-6 w-6 text-white" />
                </div>
                <h2 className="text-2xl font-bold text-white">{t('presale.purchase.title')}</h2>
                  </div>

              <div className="space-y-6">
                  <div>
                  <Label className="text-white text-sm font-medium mb-2 block">
                    {t('presale.purchase.amount')} ({selectedToken.symbol})
                  </Label>
                    <Input
                      type="number"
                    step={selectedToken.decimals === 6 ? 0.000001 : 0.000000000000000001}
                      value={amount}
                      onChange={(e) => setAmount(e.target.value)}
                    placeholder={`0.00 ${selectedToken.symbol}`}
                    className="w-full bg-white/10 border-white/20 text-white placeholder:text-slate-400 h-14 text-lg rounded-xl"
                    />
                  <div className="text-xs text-slate-400 mt-2">
                    {t('presale.tokens.minBuy')}: {selectedToken.minBuy} {selectedToken.symbol} | {t('presale.tokens.maxBuy')}: {selectedToken.maxBuy} {selectedToken.symbol}
                  </div>
                  </div>

                {amount && (
                  <div className="bg-gradient-to-r from-green-500/20 to-blue-500/20 rounded-2xl p-6 border border-green-400/30">
                    <div className="space-y-3 text-sm">
                          <div className="flex justify-between">
                        <span className="text-slate-300">{t('presale.purchase.valueIn').replace('{token}', selectedToken.symbol)}:</span>
                        <span className="text-white font-medium">{parseFloat(amount).toFixed(6)} {selectedToken.symbol}</span>
                          </div>
                          <div className="flex justify-between">
                        <span className="text-slate-300">{t('presale.purchase.tokensReceived')}:</span>
                        <span className="text-white font-medium">{calculateTokensReceived().toLocaleString()} NTR</span>
                          </div>
                      <hr className="border-white/20" />
                      <div className="flex justify-between text-lg font-bold">
                        <span className="text-green-400">{t('presale.purchase.totalTokens')}:</span>
                        <span className="text-white">{calculateTokensReceived().toLocaleString()} NTR</span>
                            </div>
                          </div>
                        </div>
                  )}

                  <Button 
                  className="w-full h-14 bg-gradient-to-r from-green-400 to-blue-500 hover:from-green-500 hover:to-blue-600 text-white font-bold text-lg rounded-xl transition-all duration-300 transform hover:scale-105" 
                    onClick={handlePurchase}
                  disabled={!amount || purchasing}
                >
                  {purchasing ? (
                    <div className="flex items-center gap-2">
                      <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div>
                      {t('presale.purchase.processing')}
                    </div>
                  ) : (
                    <div className="flex items-center gap-2">
                      <Coins className="h-5 w-5" />
                      {t('presale.purchase.buyNow')}
                      <ArrowRight className="h-5 w-5" />
                    </div>
                  )}
                </Button>

                <div className="text-center">
                  <p className="text-xs text-slate-400">
                    {t('presale.purchase.terms')}{' '}
                    <Link to="/terms" className="text-green-400 hover:text-green-300 underline">
                      {t('presale.purchase.termsLink')}
                    </Link>
                  </p>
                </div>
              </div>
            </div>

            {/* Benefits Card */}
            <div className="bg-gradient-to-r from-purple-500/20 to-pink-500/20 backdrop-blur-lg rounded-3xl p-8 border border-purple-400/30">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-12 h-12 bg-gradient-to-r from-purple-400 to-pink-500 rounded-xl flex items-center justify-center">
                  <Star className="h-6 w-6 text-white" />
                </div>
                <h2 className="text-2xl font-bold text-white">{t('presale.benefits.title')}</h2>
              </div>
              
              <div className="space-y-4">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 bg-green-400/20 rounded-full flex items-center justify-center">
                    <CheckCircle className="h-5 w-5 text-green-400" />
                  </div>
                  <span className="text-white">{t('presale.benefits.discount')}</span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 bg-blue-400/20 rounded-full flex items-center justify-center">
                    <Shield className="h-5 w-5 text-blue-400" />
                  </div>
                  <span className="text-white">{t('presale.benefits.secure')}</span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 bg-purple-400/20 rounded-full flex items-center justify-center">
                    <Rocket className="h-5 w-5 text-purple-400" />
                  </div>
                  <span className="text-white">{t('presale.benefits.earlyAccess')}</span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 bg-yellow-400/20 rounded-full flex items-center justify-center">
                    <Timer className="h-5 w-5 text-yellow-400" />
                  </div>
                  <span className="text-white">{t('presale.benefits.limitedTime')}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <LoginModal open={showLogin} onOpenChange={setShowLogin} />
    </div>
  );
}

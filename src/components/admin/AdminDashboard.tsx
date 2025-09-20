
import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Badge } from '@/components/ui/badge';
import { 
  Settings, 
  Users, 
  FileText, 
  Image, 
  BarChart3, 
  Globe, 
  Palette,
  Plus,
  Edit,
  Trash2,
  Eye,
  Save,
  RefreshCw,
  TrendingUp,
  Users as UsersIcon,
  Coins,
  Gamepad2,
  Share2
} from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';
import { usePresale } from '@/contexts/PresaleContext';
import { supabase } from '@/integrations/supabase/client';
import { toast } from 'sonner';

// Componentes de administração
import HeroManager from './HeroManager';
import AboutManager from './AboutManager';
import BenefitsManager from './BenefitsManager';
import NFTManager from './NFTManager';
import TokenomicsManager from './TokenomicsManager';
import AirdropManager from './AirdropManager';
import GameManager from './GameManager';
import RoadmapManager from './RoadmapManager';
import FAQManager from './FAQManager';
import CommunityManager from './CommunityManager';
import SocialMediaManager from './SocialMediaManager';
import UserManager from './UserManager';
import Analytics from './Analytics';
import PresaleManager from './PresaleManager';
import MissionManager from './MissionManager';
import SiteSettingsManager from './SiteSettingsManager';
import FooterSettingsManager from './FooterSettingsManager';

interface AdminStats {
  totalUsers: number;
  totalNFTs: number;
  totalReferrals: number;
  activeUsers: number;
}

export default function AdminDashboard() {
  const { t, language } = useLanguage();
  const { presalePageVisible, togglePresalePageVisibility, setPresalePageVisible } = usePresale();
  const [activeTab, setActiveTab] = useState('hero');
  const [stats, setStats] = useState<AdminStats>({
    totalUsers: 0,
    totalNFTs: 0,
    totalReferrals: 0,
    activeUsers: 0
  });
  const [loading, setLoading] = useState(true);
  const [presaleLoading, setPresaleLoading] = useState(false);

  useEffect(() => {
    loadAdminStats();
    loadPresalePageStatus();
  }, []);

  const loadPresalePageStatus = async () => {
    try {
      // Mock API call - em produção seria uma chamada real
      // const response = await fetch('/api/presale-page-status');
      // const { visible } = await response.json();
      // setPresalePageVisible(visible);
      
      // Por enquanto, vamos carregar do localStorage (já implementado no contexto)
      console.log('Status da página presale carregado:', presalePageVisible);
    } catch (error) {
      console.error('Erro ao carregar status da página presale:', error);
    }
  };

  const handlePresaleToggle = async () => {
    try {
      setPresaleLoading(true);
      
      // Mock API call - em produção seria uma chamada real
      // const response = await fetch('/api/presale-page-status', {
      //   method: 'POST',
      //   headers: { 'Content-Type': 'application/json' },
      //   body: JSON.stringify({ visible: !presalePageVisible })
      // });
      
      // Simular delay de API
      await new Promise(resolve => setTimeout(resolve, 500));
      
      // Atualizar estado local
      togglePresalePageVisibility();
      
      // Feedback para o usuário
      toast.success(
        language === 'pt' 
          ? `Página Presale ${!presalePageVisible ? 'ativada' : 'desativada'} com sucesso!`
          : `Presale page ${!presalePageVisible ? 'activated' : 'deactivated'} successfully!`
      );
      
      console.log('Status da página presale atualizado:', !presalePageVisible);
    } catch (error) {
      console.error('Erro ao atualizar status da página presale:', error);
      toast.error(
        language === 'pt' 
          ? 'Erro ao atualizar status da página presale'
          : 'Error updating presale page status'
      );
    } finally {
      setPresaleLoading(false);
    }
  };

  const loadAdminStats = async () => {
    try {
      setLoading(true);
      
      // Carregar estatísticas
      const [usersResult, referralsResult] = await Promise.all([
        supabase.from('profiles').select('id', { count: 'exact' }),
        supabase.from('referrals').select('id', { count: 'exact' })
      ]);

      setStats({
        totalUsers: usersResult.count || 0,
        totalNFTs: 0, // Tabela NFTs não existe no banco atual
        totalReferrals: referralsResult.count || 0,
        activeUsers: Math.floor((usersResult.count || 0) * 0.7) // 70% dos usuários ativos
      });
    } catch (error) {
      console.error('Erro ao carregar estatísticas:', error);
      toast.error('Erro ao carregar estatísticas');
    } finally {
      setLoading(false);
    }
  };

  const contentTabs = [
    {
      id: 'hero',
      label: 'Hero',
      icon: FileText,
      description: language === 'pt' ? 'Gerencie seção Hero' : 'Manage Hero section',
      category: 'content'
    },
    {
      id: 'about',
      label: language === 'pt' ? 'Sobre' : 'About',
      icon: FileText,
      description: language === 'pt' ? 'Gerencie seção Sobre' : 'Manage About section',
      category: 'content'
    },
    {
      id: 'benefits',
      label: language === 'pt' ? 'Benefícios' : 'Benefits',
      icon: FileText,
      description: language === 'pt' ? 'Gerencie seção Benefícios' : 'Manage Benefits section',
      category: 'content'
    },
    {
      id: 'airdrop',
      label: 'Airdrop',
      icon: Coins,
      description: language === 'pt' ? 'Gerencie seção Airdrop' : 'Manage Airdrop section',
      category: 'content'
    },
    {
      id: 'game',
      label: language === 'pt' ? 'Jogo' : 'Game',
      icon: Gamepad2,
      description: language === 'pt' ? 'Gerencie seção Jogo' : 'Manage Game section',
      category: 'content'
    },
    {
      id: 'roadmap',
      label: 'Roadmap',
      icon: TrendingUp,
      description: language === 'pt' ? 'Gerencie fases do projeto' : 'Manage project phases',
      category: 'content'
    },
    {
      id: 'faq',
      label: 'FAQ',
      icon: FileText,
      description: language === 'pt' ? 'Gerencie seção FAQ' : 'Manage FAQ section',
      category: 'content'
    },
    {
      id: 'community',
      label: language === 'pt' ? 'Comunidade' : 'Community',
      icon: Share2,
      description: language === 'pt' ? 'Gerencie seção Comunidade' : 'Manage Community section',
      category: 'content'
    }
  ];

  const systemTabs = [
    {
      id: 'tokenomics',
      label: 'Tokenomics',
      icon: Coins,
      description: language === 'pt' ? 'Configure distribuição de tokens' : 'Configure token distribution',
      category: 'system'
    },
    {
      id: 'nfts',
      label: 'NFTs',
      icon: Image,
      description: language === 'pt' ? 'Gerencie coleção de NFTs' : 'Manage NFT collection',
      category: 'system'
    },
    {
      id: 'presale',
      label: 'Presale',
      icon: Coins,
      description: language === 'pt' ? 'Configure e gerencie a presale' : 'Configure and manage presale',
      category: 'system'
    },
    {
      id: 'missions',
      label: 'Missões',
      icon: Gamepad2,
      description: language === 'pt' ? 'Gerencie missões e recompensas' : 'Manage missions and rewards',
      category: 'system'
    },
    {
      id: 'social',
      label: language === 'pt' ? 'Redes Sociais' : 'Social Media',
      icon: Share2,
      description: language === 'pt' ? 'Configure redes sociais' : 'Configure social networks',
      category: 'system'
    },
    {
      id: 'users',
      label: language === 'pt' ? 'Usuários' : 'Users',
      icon: UsersIcon,
      description: language === 'pt' ? 'Gerencie usuários e permissões' : 'Manage users and permissions',
      category: 'system'
    },
    {
      id: 'analytics',
      label: 'Analytics',
      icon: BarChart3,
      description: language === 'pt' ? 'Visualize dados e métricas' : 'View data and metrics',
      category: 'system'
    },
    {
      id: 'site-settings',
      label: language === 'pt' ? 'Configurações do Site' : 'Site Settings',
      icon: Settings,
      description: language === 'pt' ? 'Configure nome, logo e cores do site' : 'Configure site name, logo and colors',
      category: 'system'
    },
    {
      id: 'footer-settings',
      label: language === 'pt' ? 'Configurações do Footer' : 'Footer Settings',
      icon: Globe,
      description: language === 'pt' ? 'Configure logo, textos e links do footer' : 'Configure footer logo, texts and links',
      category: 'system'
    }
  ];

  const adminTabs = [...contentTabs, ...systemTabs];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900">
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
      <div className="mb-8">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-4xl font-bold text-white mb-2">
                {language === 'pt' ? 'Painel de Administração' : 'Admin Dashboard'}
        </h1>
              <p className="text-slate-400 text-lg">
                {language === 'pt' ? 'Gerencie todo o conteúdo e configurações do site' : 'Manage all website content and settings'}
              </p>
            </div>
            <div className="flex items-center space-x-4">
              <Button
                onClick={loadAdminStats}
                variant="outline"
                className="border-slate-600 text-slate-300 hover:bg-slate-700"
              >
                <RefreshCw className="h-4 w-4 mr-2" />
                {language === 'pt' ? 'Atualizar' : 'Refresh'}
              </Button>
              <Button
                onClick={handlePresaleToggle}
                variant={presalePageVisible ? 'outline' : 'default'}
                className={`${
                  presalePageVisible 
                    ? 'border-slate-600 text-slate-300 hover:bg-slate-700' 
                    : 'bg-green-600 hover:bg-green-700 text-white'
                }`}
                disabled={presaleLoading}
              >
                {presaleLoading ? (
                  <svg className="animate-spin h-4 w-4 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                  </svg>
                ) : (
                  <Eye className="h-4 w-4 mr-2" />
                )}
                {presaleLoading ? (
                  language === 'pt' ? 'Atualizando...' : 'Updating...'
                ) : (
                  presalePageVisible 
                    ? (language === 'pt' ? 'Página Presale Visível' : 'Presale Page Visible')
                    : (language === 'pt' ? 'Página Presale Ocultada' : 'Presale Page Hidden')
                )}
              </Button>
              <Badge variant="secondary" className="bg-green-500/20 text-green-400 border-green-500/30">
                {language === 'pt' ? 'Admin Ativo' : 'Active Admin'}
              </Badge>
            </div>
          </div>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <Card className="bg-slate-800/50 border-slate-700 hover:bg-slate-800/70 transition-colors">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-slate-400 text-sm font-medium">
                    {language === 'pt' ? 'Total de Usuários' : 'Total Users'}
                  </p>
                  <p className="text-3xl font-bold text-white">{stats.totalUsers.toLocaleString()}</p>
                </div>
                <div className="p-3 bg-blue-500/20 rounded-full">
                  <Users className="h-6 w-6 text-blue-400" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="bg-slate-800/50 border-slate-700 hover:bg-slate-800/70 transition-colors">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-slate-400 text-sm font-medium">
                    {language === 'pt' ? 'Total de NFTs' : 'Total NFTs'}
                  </p>
                  <p className="text-3xl font-bold text-white">{stats.totalNFTs.toLocaleString()}</p>
                </div>
                <div className="p-3 bg-purple-500/20 rounded-full">
                  <Image className="h-6 w-6 text-purple-400" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="bg-slate-800/50 border-slate-700 hover:bg-slate-800/70 transition-colors">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-slate-400 text-sm font-medium">
                    {language === 'pt' ? 'Referências' : 'Referrals'}
                  </p>
                  <p className="text-3xl font-bold text-white">{stats.totalReferrals.toLocaleString()}</p>
                </div>
                <div className="p-3 bg-green-500/20 rounded-full">
                  <Share2 className="h-6 w-6 text-green-400" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="bg-slate-800/50 border-slate-700 hover:bg-slate-800/70 transition-colors">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-slate-400 text-sm font-medium">
                    {language === 'pt' ? 'Usuários Ativos' : 'Active Users'}
                  </p>
                  <p className="text-3xl font-bold text-white">{stats.activeUsers.toLocaleString()}</p>
                </div>
                <div className="p-3 bg-orange-500/20 rounded-full">
                  <TrendingUp className="h-6 w-6 text-orange-400" />
                </div>
              </div>
            </CardContent>
          </Card>
      </div>

        {/* Main Content */}
        <Card className="bg-slate-800/50 border-slate-700">
          <CardHeader className="border-b border-slate-700">
            <CardTitle className="text-white text-xl">
              {language === 'pt' ? 'Gerenciamento do Sistema' : 'System Management'}
            </CardTitle>
          </CardHeader>
          <CardContent className="p-0">
            <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
              <div className="bg-slate-700/50 border-b border-slate-600">
                {/* Categoria: Conteúdo */}
                <div className="p-3 border-b border-slate-600/50">
                  <h3 className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">
                    {language === 'pt' ? 'Conteúdo do Site' : 'Website Content'}
                  </h3>
                  <TabsList className="flex flex-wrap gap-1 bg-transparent h-auto p-0">
                    {contentTabs.map((tab) => (
                      <TabsTrigger
                        key={tab.id}
                        value={tab.id}
                        className="data-[state=active]:bg-blue-600 data-[state=active]:text-white text-slate-400 hover:text-white hover:bg-slate-600 transition-colors px-3 py-2 rounded-md text-sm font-medium min-w-fit whitespace-nowrap"
                      >
                        <tab.icon className="h-4 w-4 mr-2" />
                        <span>{tab.label}</span>
          </TabsTrigger>
                    ))}
                  </TabsList>
                </div>

                {/* Categoria: Sistema */}
                <div className="p-3">
                  <h3 className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">
                    {language === 'pt' ? 'Sistema & Configurações' : 'System & Settings'}
                  </h3>
                  <TabsList className="flex flex-wrap gap-1 bg-transparent h-auto p-0">
                    {systemTabs.map((tab) => (
                      <TabsTrigger
                        key={tab.id}
                        value={tab.id}
                        className="data-[state=active]:bg-green-600 data-[state=active]:text-white text-slate-400 hover:text-white hover:bg-slate-600 transition-colors px-3 py-2 rounded-md text-sm font-medium min-w-fit whitespace-nowrap"
                      >
                        <tab.icon className="h-4 w-4 mr-2" />
                        <span>{tab.label}</span>
          </TabsTrigger>
                    ))}
        </TabsList>
                </div>
              </div>

              <div className="p-6">
                <TabsContent value="hero" className="mt-0">
                  <HeroManager />
                </TabsContent>

                <TabsContent value="about" className="mt-0">
                  <AboutManager />
                </TabsContent>

                <TabsContent value="benefits" className="mt-0">
                  <BenefitsManager />
                </TabsContent>

                <TabsContent value="tokenomics" className="mt-0">
                  <TokenomicsManager />
                </TabsContent>

                <TabsContent value="nfts" className="mt-0">
                  <NFTManager />
                </TabsContent>

                <TabsContent value="airdrop" className="mt-0">
                  <AirdropManager />
                </TabsContent>

                <TabsContent value="game" className="mt-0">
                  <GameManager />
                </TabsContent>

                <TabsContent value="roadmap" className="mt-0">
                  <RoadmapManager />
                </TabsContent>

                <TabsContent value="faq" className="mt-0">
                  <FAQManager />
                </TabsContent>

                <TabsContent value="community" className="mt-0">
                  <CommunityManager />
                </TabsContent>

                <TabsContent value="presale" className="mt-0">
                  <PresaleManager />
        </TabsContent>

                <TabsContent value="missions" className="mt-0">
          <MissionManager />
        </TabsContent>

                <TabsContent value="social" className="mt-0">
                  <SocialMediaManager />
        </TabsContent>

                <TabsContent value="users" className="mt-0">
          <UserManager />
        </TabsContent>

                <TabsContent value="analytics" className="mt-0">
                  <Analytics />
        </TabsContent>

                <TabsContent value="site-settings" className="mt-0">
                  <SiteSettingsManager />
        </TabsContent>

                <TabsContent value="footer-settings" className="mt-0">
                  <FooterSettingsManager />
        </TabsContent>
              </div>
      </Tabs>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

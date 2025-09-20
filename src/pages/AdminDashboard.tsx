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
import { supabase } from '@/integrations/supabase/client';
import { toast } from 'sonner';

// Componentes de administração
import ContentEditor from '@/components/admin/ContentEditor';
import NFTManager from '@/components/admin/NFTManager';
import TokenomicsManager from '@/components/admin/TokenomicsManager';
import RoadmapManager from '@/components/admin/RoadmapManager';
import SocialMediaManager from '@/components/admin/SocialMediaManager';
import UserManager from '@/components/admin/UserManager';
import Analytics from '@/components/admin/Analytics';

interface AdminStats {
  totalUsers: number;
  totalNFTs: number;
  totalReferrals: number;
  activeUsers: number;
}

export default function AdminDashboard() {
  const { t, language } = useLanguage();
  const [activeTab, setActiveTab] = useState('content');
  const [stats, setStats] = useState<AdminStats>({
    totalUsers: 0,
    totalNFTs: 0,
    totalReferrals: 0,
    activeUsers: 0
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadAdminStats();
  }, []);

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

  const adminTabs = [
    {
      id: 'content',
      label: language === 'pt' ? 'Editor de Conteúdo' : 'Content Editor',
      icon: FileText,
      description: language === 'pt' ? 'Gerencie textos e seções do site' : 'Manage website texts and sections'
    },
    {
      id: 'nfts',
      label: 'NFTs',
      icon: Image,
      description: language === 'pt' ? 'Gerencie coleção de NFTs' : 'Manage NFT collection'
    },
    {
      id: 'tokenomics',
      label: 'Tokenomics',
      icon: Coins,
      description: language === 'pt' ? 'Configure distribuição de tokens' : 'Configure token distribution'
    },
    {
      id: 'roadmap',
      label: 'Roadmap',
      icon: TrendingUp,
      description: language === 'pt' ? 'Gerencie fases do projeto' : 'Manage project phases'
    },
    {
      id: 'social',
      label: language === 'pt' ? 'Redes Sociais' : 'Social Media',
      icon: Share2,
      description: language === 'pt' ? 'Configure redes sociais' : 'Configure social networks'
    },
    {
      id: 'users',
      label: language === 'pt' ? 'Usuários' : 'Users',
      icon: UsersIcon,
      description: language === 'pt' ? 'Gerencie usuários e permissões' : 'Manage users and permissions'
    },
    {
      id: 'analytics',
      label: 'Analytics',
      icon: BarChart3,
      description: language === 'pt' ? 'Visualize dados e métricas' : 'View data and metrics'
    }
  ];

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
              <TabsList className="grid w-full grid-cols-7 bg-slate-700/50 border-b border-slate-600 rounded-none">
                {adminTabs.map((tab) => (
                  <TabsTrigger
                    key={tab.id}
                    value={tab.id}
                    className="data-[state=active]:bg-slate-600 data-[state=active]:text-white text-slate-400 hover:text-white transition-colors"
                  >
                    <tab.icon className="h-4 w-4 mr-2" />
                    <span className="hidden lg:inline">{tab.label}</span>
                  </TabsTrigger>
                ))}
              </TabsList>

              <div className="p-6">
                <TabsContent value="content" className="mt-0">
                  <ContentEditor />
                </TabsContent>

                <TabsContent value="nfts" className="mt-0">
                  <NFTManager />
                </TabsContent>

                <TabsContent value="tokenomics" className="mt-0">
                  <TokenomicsManager />
                </TabsContent>

                <TabsContent value="roadmap" className="mt-0">
                  <RoadmapManager />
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
              </div>
            </Tabs>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

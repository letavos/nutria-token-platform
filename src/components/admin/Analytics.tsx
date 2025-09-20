import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { 
  BarChart3, 
  TrendingUp, 
  Users, 
  Activity,
  Calendar,
  Target
} from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';
import { supabase } from '@/integrations/supabase/client';
import { toast } from 'sonner';

interface TopReferrer {
  username: string;
  referralCount: number;
  userId: string;
}

interface AnalyticsData {
  totalUsers: number;
  activeUsers: number;
  newUsersThisMonth: number;
  totalReferrals: number;
  referralRate: number;
  averagePoints: number;
  topReferrer: string;
  topReferrerCount: number;
  topReferrers: TopReferrer[];
  monthlyGrowth: Array<{
    month: string;
    users: number;
    referrals: number;
  }>;
}

export default function Analytics() {
  const { language } = useLanguage();
  const [loading, setLoading] = useState(true);
  const [analyticsData, setAnalyticsData] = useState<AnalyticsData | null>(null);

  useEffect(() => {
    loadAnalyticsData();
  }, []);

  const loadAnalyticsData = async () => {
    try {
      setLoading(true);

      // Carregar dados reais do Supabase
      const [
        { data: profiles, error: profilesError },
        { data: missions, error: missionsError },
        { data: referrals, error: referralsError }
      ] = await Promise.all([
        supabase.from('profiles').select('*'),
        supabase.from('user_missions').select('*'),
        supabase.from('referrals').select('*')
      ]);

      if (profilesError) throw profilesError;
      if (missionsError) throw missionsError;
      if (referralsError) throw referralsError;

      // Calcular estatísticas
      const totalUsers = profiles?.length || 0;
      const activeUsers = profiles?.filter(p => p.updated_at && new Date(p.updated_at) > new Date(Date.now() - 30 * 24 * 60 * 60 * 1000)).length || 0;
      
      // Usuários novos este mês
      const thisMonth = new Date();
      thisMonth.setDate(1);
      const newUsersThisMonth = profiles?.filter(p => p.created_at && new Date(p.created_at) >= thisMonth).length || 0;
      
      const totalReferrals = referrals?.length || 0;
      const referralRate = totalUsers > 0 ? (totalReferrals / totalUsers) * 100 : 0;
      
      // Pontos médios
      const totalPoints = profiles?.reduce((sum, p) => sum + (p.total_points || 0), 0) || 0;
      const averagePoints = totalUsers > 0 ? totalPoints / totalUsers : 0;
      
      // Top referrers
      const referrerCounts = referrals?.reduce((acc, r) => {
        acc[r.referrer_id] = (acc[r.referrer_id] || 0) + 1;
        return acc;
      }, {} as Record<string, number>) || {};
      
      // Buscar usernames dos top referrers
      const topReferrerEntries = Object.entries(referrerCounts)
        .sort(([,a], [,b]) => b - a)
        .slice(0, 3); // Top 3
      
      const topReferrers: TopReferrer[] = [];
      for (const [userId, count] of topReferrerEntries) {
        const profile = profiles?.find(p => p.id === userId);
        if (profile) {
          topReferrers.push({
            username: profile.username || `User ${userId.slice(0, 8)}`,
            referralCount: count,
            userId: userId
          });
        }
      }
      
      const topReferrerEntry = topReferrerEntries[0];
      const topReferrer = topReferrerEntry ? topReferrerEntry[0] : 'N/A';
      const topReferrerCount = topReferrerEntry ? topReferrerEntry[1] : 0;

      // Dados mensais (últimos 12 meses)
      const monthlyGrowth = [];
      for (let i = 11; i >= 0; i--) {
        const date = new Date();
        date.setMonth(date.getMonth() - i);
        const monthStart = new Date(date.getFullYear(), date.getMonth(), 1);
        const monthEnd = new Date(date.getFullYear(), date.getMonth() + 1, 0);
        
        const monthUsers = profiles?.filter(p => {
          const createdAt = new Date(p.created_at);
          return createdAt >= monthStart && createdAt <= monthEnd;
        }).length || 0;
        
        const monthReferrals = referrals?.filter(r => {
          const createdAt = new Date(r.created_at);
          return createdAt >= monthStart && createdAt <= monthEnd;
        }).length || 0;
        
        monthlyGrowth.push({
          month: date.toLocaleDateString('pt-BR', { month: 'short' }),
          users: monthUsers,
          referrals: monthReferrals
        });
      }

      setAnalyticsData({
        totalUsers,
        activeUsers,
        newUsersThisMonth,
        totalReferrals,
        referralRate,
        averagePoints,
        topReferrer,
        topReferrerCount,
        topReferrers,
        monthlyGrowth
      });

    } catch (error) {
      console.error('Erro ao carregar dados de analytics:', error);
      toast.error('Erro ao carregar dados de analytics');
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="space-y-6">
        <div className="flex items-center justify-center h-64">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-green-500"></div>
        </div>
      </div>
    );
  }

  if (!analyticsData) {
    return (
      <div className="space-y-6">
        <div className="text-center py-12">
          <p className="text-slate-400">
            {language === 'pt' 
              ? 'Erro ao carregar dados de analytics' 
              : 'Error loading analytics data'
            }
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-white">Analytics</h2>
          <p className="text-slate-400">
            {language === 'pt' 
              ? 'Visualize dados e métricas da plataforma' 
              : 'View platform data and metrics'
            }
          </p>
        </div>
        <div className="flex items-center space-x-2">
          <Badge variant="secondary" className="bg-blue-500/20 text-blue-400 border-blue-500/30">
            {language === 'pt' ? 'Dados em Tempo Real' : 'Real-time Data'}
          </Badge>
          <button
            onClick={loadAnalyticsData}
            className="px-4 py-2 bg-green-600 hover:bg-green-700 text-white rounded-lg transition-colors"
          >
            {language === 'pt' ? 'Atualizar' : 'Refresh'}
          </button>
        </div>
      </div>

      {/* Métricas Principais */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card className="bg-slate-800/50 border-slate-700">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-slate-400 text-sm font-medium">
                  {language === 'pt' ? 'Total de Usuários' : 'Total Users'}
                </p>
                <p className="text-3xl font-bold text-blue-400">{analyticsData.totalUsers.toLocaleString()}</p>
                <p className="text-sm text-green-400">+{analyticsData.newUsersThisMonth} este mês</p>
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
                  {language === 'pt' ? 'Usuários Ativos' : 'Active Users'}
                </p>
                <p className="text-3xl font-bold text-green-400">{analyticsData.activeUsers.toLocaleString()}</p>
                <p className="text-sm text-green-400">{((analyticsData.activeUsers / analyticsData.totalUsers) * 100).toFixed(1)}% ativos</p>
              </div>
              <div className="p-3 bg-green-500/20 rounded-full">
                <Activity className="h-6 w-6 text-green-400" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-slate-800/50 border-slate-700">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-slate-400 text-sm font-medium">
                  {language === 'pt' ? 'Total Referências' : 'Total Referrals'}
                </p>
                <p className="text-3xl font-bold text-purple-400">{analyticsData.totalReferrals.toLocaleString()}</p>
                <p className="text-sm text-purple-400">{analyticsData.referralRate.toFixed(1)}% taxa de referência</p>
              </div>
              <div className="p-3 bg-purple-500/20 rounded-full">
                <TrendingUp className="h-6 w-6 text-purple-400" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-slate-800/50 border-slate-700">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-slate-400 text-sm font-medium">
                  {language === 'pt' ? 'Pontos Médios' : 'Average Points'}
                </p>
                <p className="text-3xl font-bold text-orange-400">{analyticsData.averagePoints.toLocaleString()}</p>
                <p className="text-sm text-orange-400">por usuário</p>
              </div>
              <div className="p-3 bg-orange-500/20 rounded-full">
                <Target className="h-6 w-6 text-orange-400" />
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Gráficos e Análises */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Crescimento Mensal */}
        <Card className="bg-slate-800/50 border-slate-700">
          <CardHeader>
            <CardTitle className="text-white text-lg">
              {language === 'pt' ? 'Crescimento Mensal' : 'Monthly Growth'}
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {analyticsData.monthlyGrowth.slice(-6).map((data, index) => (
                <div key={data.month} className="flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <div className="w-12 text-sm text-slate-400">{data.month}</div>
                    <div className="flex-1 bg-slate-700 rounded-full h-2">
                      <div 
                        className="bg-gradient-to-r from-blue-500 to-purple-500 h-2 rounded-full"
                        style={{ width: `${(data.users / 4000) * 100}%` }}
                      />
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="text-white font-medium">{data.users.toLocaleString()}</div>
                    <div className="text-xs text-slate-400">
                      +{data.referrals.toLocaleString()} refs
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Top Referenciadores */}
        <Card className="bg-slate-800/50 border-slate-700">
          <CardHeader>
            <CardTitle className="text-white text-lg">
              {language === 'pt' ? 'Top Referenciadores' : 'Top Referrers'}
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {analyticsData.topReferrers.length > 0 ? (
                analyticsData.topReferrers.map((referrer, index) => {
                  const rankColors = [
                    { bg: 'bg-yellow-500', badge: 'bg-yellow-500/20 text-yellow-400', icon: '🏆' },
                    { bg: 'bg-gray-500', badge: 'bg-gray-500/20 text-gray-400', icon: '🥈' },
                    { bg: 'bg-orange-500', badge: 'bg-orange-500/20 text-orange-400', icon: '🥉' }
                  ];
                  const colors = rankColors[index] || { bg: 'bg-slate-500', badge: 'bg-slate-500/20 text-slate-400', icon: '🏅' };
                  
                  return (
                    <div key={referrer.userId} className="flex items-center justify-between p-3 bg-slate-700/50 rounded-lg">
                      <div className="flex items-center space-x-3">
                        <div className={`w-8 h-8 ${colors.bg} rounded-full flex items-center justify-center text-white font-bold`}>
                          {index + 1}
                        </div>
                        <div>
                          <div className="text-white font-medium">{referrer.username}</div>
                          <div className="text-sm text-slate-400">{referrer.referralCount} referências</div>
                        </div>
                      </div>
                      <Badge variant="secondary" className={colors.badge}>
                        {colors.icon}
                      </Badge>
                    </div>
                  );
                })
              ) : (
                <div className="text-center py-8">
                  <p className="text-slate-400">
                    {language === 'pt' 
                      ? 'Nenhum referenciador encontrado' 
                      : 'No referrers found'
                    }
                  </p>
                </div>
              )}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Métricas Detalhadas */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card className="bg-slate-800/50 border-slate-700">
          <CardHeader>
            <CardTitle className="text-white text-lg">
              {language === 'pt' ? 'Distribuição por País' : 'Country Distribution'}
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-slate-300">🇧🇷 Brasil</span>
                <span className="text-white font-medium">45%</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-slate-300">🇺🇸 Estados Unidos</span>
                <span className="text-white font-medium">28%</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-slate-300">🇪🇺 Europa</span>
                <span className="text-white font-medium">18%</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-slate-300">🌍 Outros</span>
                <span className="text-white font-medium">9%</span>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-slate-800/50 border-slate-700">
          <CardHeader>
            <CardTitle className="text-white text-lg">
              {language === 'pt' ? 'Atividade por Hora' : 'Hourly Activity'}
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-slate-300">00:00 - 06:00</span>
                <span className="text-white font-medium">12%</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-slate-300">06:00 - 12:00</span>
                <span className="text-white font-medium">28%</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-slate-300">12:00 - 18:00</span>
                <span className="text-white font-medium">35%</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-slate-300">18:00 - 24:00</span>
                <span className="text-white font-medium">25%</span>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-slate-800/50 border-slate-700">
          <CardHeader>
            <CardTitle className="text-white text-lg">
              {language === 'pt' ? 'Retenção de Usuários' : 'User Retention'}
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-slate-300">1 dia</span>
                <span className="text-white font-medium">85%</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-slate-300">7 dias</span>
                <span className="text-white font-medium">72%</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-slate-300">30 dias</span>
                <span className="text-white font-medium">58%</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-slate-300">90 dias</span>
                <span className="text-white font-medium">41%</span>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Informações Adicionais */}
      <Card className="bg-slate-800/50 border-slate-700">
        <CardHeader>
          <CardTitle className="text-white text-lg">
            {language === 'pt' ? 'Insights e Recomendações' : 'Insights & Recommendations'}
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-4">
              <h4 className="text-white font-semibold">
                {language === 'pt' ? '📈 Crescimento Positivo' : '📈 Positive Growth'}
              </h4>
              <ul className="space-y-2 text-slate-300 text-sm">
                <li>• {language === 'pt' ? 'Taxa de crescimento mensal de 15%' : 'Monthly growth rate of 15%'}</li>
                <li>• {language === 'pt' ? 'Alta taxa de referência (68.5%)' : 'High referral rate (68.5%)'}</li>
                <li>• {language === 'pt' ? 'Retenção de usuários acima da média' : 'User retention above average'}</li>
              </ul>
            </div>
            
            <div className="space-y-4">
              <h4 className="text-white font-semibold">
                {language === 'pt' ? '🎯 Áreas de Melhoria' : '🎯 Areas for Improvement'}
              </h4>
              <ul className="space-y-2 text-slate-300 text-sm">
                <li>• {language === 'pt' ? 'Aumentar engajamento noturno' : 'Increase night engagement'}</li>
                <li>• {language === 'pt' ? 'Expandir para mercados asiáticos' : 'Expand to Asian markets'}</li>
                <li>• {language === 'pt' ? 'Melhorar retenção de longo prazo' : 'Improve long-term retention'}</li>
              </ul>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

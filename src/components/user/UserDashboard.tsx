import { useState, useEffect } from 'react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { useAuth } from '@/hooks/useAuth';
import { supabase } from '@/integrations/supabase/client';
import { useLanguage } from '@/contexts/LanguageContext';
import { MissionsTab } from './MissionsTab';
import { ReferralSystem } from './ReferralSystem';
import { RankingTab } from './RankingTab';
import { WalletConnector } from './WalletConnector';
import { UserProfileActions } from '../UserProfileActions';
import { RealtimePoints } from './RealtimePoints';
import { Trophy, Users, Gift, Wallet, User, Star, Target } from 'lucide-react';

interface UserProfile {
  id: string;
  username: string | null;
  email: string | null;
  referral_code: string | null;
  total_points: number;
  wallet_address: string | null;
  wallet_verified: boolean;
  wallet_provider?: string | null;
  wallet_signature?: string | null;
  wallet_signature_message?: string | null;
}

interface RealtimePointsProps {
  userId?: string;
  initialPoints: number;
}

function RealtimePointsDisplay({ userId, initialPoints }: RealtimePointsProps) {
  const [points, setPoints] = useState(initialPoints);

  useEffect(() => {
    if (!userId) return;

    const channel = supabase
      .channel('points-updates')
      .on(
        'postgres_changes',
        { 
          event: '*', 
          schema: 'public', 
          table: 'user_points_ledger',
          filter: `user_id=eq.${userId}`
        },
        async () => {
          try {
            // Get both profile points and ledger sum for fallback
            const [profileResult, ledgerResult] = await Promise.all([
              supabase
                .from('profiles')
                .select('total_points')
                .eq('id', userId)
                .single(),
              supabase
                .from('user_points_ledger')
                .select('points')
                .eq('user_id', userId)
            ]);
            
            const profilePoints = profileResult.data?.total_points || 0;
            const ledgerSum = (ledgerResult.data || []).reduce((sum, entry) => sum + entry.points, 0);
            
            // Use ledger sum if it's greater, otherwise use profile points
            const displayPoints = ledgerSum > 0 ? ledgerSum : profilePoints;
            
            console.log('[RealtimePointsDisplay] Points updated:', {
              profilePoints,
              ledgerSum,
              displayPoints
            });
            
            setPoints(displayPoints);
          } catch (error) {
            console.error('[RealtimePointsDisplay] Error updating points:', error);
          }
        }
      )
      .subscribe();

    return () => {
      supabase.removeChannel(channel);
    };
  }, [userId]);

  return <span>{points.toLocaleString()}</span>;
}

export function UserDashboard() {
  const { user } = useAuth();
  const { t } = useLanguage();
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [loading, setLoading] = useState(true);

  // Estado para os cards superiores
  const [stats, setStats] = useState<{
    ranking: number | null;
    referrals: number;
    missionsCompleted: number;
  }>({
    ranking: null,
    referrals: 0,
    missionsCompleted: 0,
  });

  useEffect(() => {
    if (user?.id) {
      loadProfile();
    }
  }, [user?.id]);

  useEffect(() => {
    if (!user?.id) return;

    // carrega os contadores iniciais e assina em tempo real
    loadTopStats();

    const channel = supabase
      .channel('user-dashboard-stats')
      .on(
        'postgres_changes',
        { event: '*', schema: 'public', table: 'referrals', filter: `referrer_id=eq.${user.id}` },
        () => {
          console.log('[UserDashboard] referrals changed -> reload stats');
          loadTopStats();
        }
      )
      .on(
        'postgres_changes',
        { event: '*', schema: 'public', table: 'user_missions', filter: `user_id=eq.${user.id}` },
        () => {
          console.log('[UserDashboard] user_missions changed -> reload stats');
          loadTopStats();
        }
      )
      .on(
        'postgres_changes',
        { event: '*', schema: 'public', table: 'user_points_ledger', filter: `user_id=eq.${user.id}` },
        () => {
          console.log('[UserDashboard] points ledger changed -> reload ranking + points');
          loadTopStats();
        }
      )
      .subscribe();

    return () => {
      supabase.removeChannel(channel);
    };
  }, [user?.id]);

  const loadTopStats = async () => {
    if (!user?.id) return;

    console.log('[UserDashboard] Loading top stats...');

    // Contagem de referências
    const { count: referralsCount, error: referralsError } = await supabase
      .from('referrals')
      .select('id', { count: 'exact', head: true })
      .eq('referrer_id', user.id);

    if (referralsError) {
      console.error('[UserDashboard] Error counting referrals:', referralsError);
    }

    // Contagem de missões concluídas
    const { count: missionsCount, error: missionsError } = await supabase
      .from('user_missions')
      .select('id', { count: 'exact', head: true })
      .eq('user_id', user.id)
      .eq('status', 'completed');

    if (missionsError) {
      console.error('[UserDashboard] Error counting missions:', missionsError);
    }

    // Posição no ranking (usando a função segura existente)
    const { data: myRankData, error: myRankError } = await (supabase as any).rpc('get_my_rank');

    if (myRankError) {
      console.error('[UserDashboard] Error loading my rank:', myRankError);
    }

    const myRank =
      Array.isArray(myRankData) && myRankData.length > 0 && typeof myRankData[0]?.rank_position === 'number'
        ? myRankData[0].rank_position
        : null;

    setStats({
      ranking: myRank,
      referrals: referralsCount ?? 0,
      missionsCompleted: missionsCount ?? 0,
    });
  };

  const loadProfile = async () => {
    if (!user?.id) return;

    try {
      const { data, error } = await supabase
        .from('profiles')
        .select(`
          id,
          username,
          email,
          referral_code,
          total_points,
          wallet_address,
          wallet_verified,
          wallet_provider,
          wallet_signature,
          wallet_signature_message
        `)
        .eq('id', user.id)
        .single();

      if (error) {
        console.error('Error loading profile:', error);
      } else {
        setProfile(data);
      }
    } catch (error) {
      console.error('Error loading profile:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="container mx-auto px-4 py-8">
        <div className="grid gap-6">
          {[...Array(4)].map((_, i) => (
            <div key={i} className="h-32 bg-slate-700/50 rounded-lg animate-pulse"></div>
          ))}
        </div>
      </div>
    );
  }

  if (!profile) {
    return (
      <div className="container mx-auto px-4 py-8">
        <Card className="bg-slate-800/50 border-slate-700">
          <CardContent className="p-8 text-center">
                            <p className="text-slate-400">{t('common.error')} {t('common.loading')} {t('common.profile')}.</p>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-white dark:text-white text-gray-900 mb-2">
          {t('dashboard.welcome')}, {profile.username || t('common.user')}!
        </h1>
        <p className="text-slate-400 dark:text-slate-400 text-gray-600">{t('dashboard.subtitle')}</p>
      </div>

      {/* Top Stats Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {/* Ranking */}
        <Card className="bg-gradient-to-br from-yellow-500/10 to-orange-500/10 border-yellow-500/20">
          <CardContent className="p-5">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-yellow-500 rounded-full flex items-center justify-center">
                <Trophy className="h-5 w-5 text-white" />
              </div>
              <div>
                <p className="text-sm text-slate-300">{t('common.ranking')}</p>
                <p className="text-2xl font-bold text-yellow-400">
                  {stats.ranking ? `#${stats.ranking}` : '#-'}
                </p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Total de Pontos */}
        <Card className="bg-gradient-to-br from-emerald-500/10 to-teal-600/10 border-emerald-500/20">
          <CardContent className="p-5">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-emerald-500 rounded-full flex items-center justify-center">
                <Star className="h-5 w-5 text-white" />
              </div>
              <div>
                <p className="text-sm text-slate-300">{t('dashboard.stats.totalPoints')}</p>
                <p className="text-2xl font-bold text-emerald-400">
                  <RealtimePointsDisplay userId={user?.id} initialPoints={profile.total_points} />
                </p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Referências */}
        <Card className="bg-gradient-to-br from-purple-500/10 to-pink-600/10 border-purple-500/20">
          <CardContent className="p-5">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-purple-500 rounded-full flex items-center justify-center">
                <Users className="h-5 w-5 text-white" />
              </div>
              <div>
                <p className="text-sm text-slate-300">{t('common.referrals')}</p>
                <p className="text-2xl font-bold text-purple-400">{stats.referrals}</p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Missões Concluídas */}
        <Card className="bg-gradient-to-br from-blue-500/10 to-cyan-600/10 border-blue-500/20">
          <CardContent className="p-5">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-blue-500 rounded-full flex items-center justify-center">
                <Target className="h-5 w-5 text-white" />
              </div>
              <div>
                <p className="text-sm text-slate-300">Missões Concluídas</p>
                <p className="text-2xl font-bold text-blue-400">{stats.missionsCompleted}</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Carteira conectada (mini resumo) */}
      {profile.wallet_address && (
        <Card className="mb-8 bg-slate-800/50 border-slate-700">
          <CardContent className="p-4 flex items-center justify-between">
            <div className="flex items-center gap-2 text-green-400">
              <span className="text-sm">✓ Carteira EVM Conectada</span>
            </div>
            <p className="text-xs text-slate-400 font-mono">
              {profile.wallet_address.slice(0, 6)}...{profile.wallet_address.slice(-4)}
            </p>
          </CardContent>
        </Card>
      )}

      <Tabs defaultValue="points" className="space-y-6">
        <TabsList className="grid w-full grid-cols-6 bg-slate-800 border-slate-700">
          <TabsTrigger value="points" className="flex items-center gap-2">
            <Star className="h-4 w-4" />
            <span className="hidden sm:inline">Pontos</span>
          </TabsTrigger>
          <TabsTrigger value="missions" className="flex items-center gap-2">
            <Gift className="h-4 w-4" />
            <span className="hidden sm:inline">{t('common.missions')}</span>
          </TabsTrigger>
          <TabsTrigger value="referrals" className="flex items-center gap-2">
            <Users className="h-4 w-4" />
            <span className="hidden sm:inline">{t('common.referrals')}</span>
          </TabsTrigger>
          <TabsTrigger value="ranking" className="flex items-center gap-2">
            <Trophy className="h-4 w-4" />
            <span className="hidden sm:inline">{t('common.ranking')}</span>
          </TabsTrigger>
          <TabsTrigger value="wallet" className="flex items-center gap-2">
            <Wallet className="h-4 w-4" />
            <span className="hidden sm:inline">Carteira EVM</span>
          </TabsTrigger>
          <TabsTrigger value="profile" className="flex items-center gap-2">
            <User className="h-4 w-4" />
            <span className="hidden sm:inline">{t('common.profile')}</span>
          </TabsTrigger>
        </TabsList>

        <TabsContent value="points">
          <RealtimePoints />
        </TabsContent>

        <TabsContent value="missions">
          <MissionsTab />
        </TabsContent>

        <TabsContent value="referrals">
          <ReferralSystem />
        </TabsContent>

        <TabsContent value="ranking">
          <RankingTab />
        </TabsContent>

        <TabsContent value="wallet">
          <WalletConnector
            currentWallet={profile.wallet_address || undefined}
            isVerified={profile.wallet_verified}
            onWalletUpdate={loadProfile}
          />
        </TabsContent>

        <TabsContent value="profile">
          <UserProfileActions
            profile={{
              id: profile.id,
              username: profile.username,
              email: profile.email,
              referral_code: profile.referral_code,
              total_points: profile.total_points
            }}
            onProfileUpdate={() => {
              loadProfile();
              loadTopStats();
            }}
          />
        </TabsContent>
      </Tabs>
    </div>
  );
}

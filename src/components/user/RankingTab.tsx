import { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { useLanguage } from '@/contexts/LanguageContext';
import { useAuth } from '@/hooks/useAuth';
import { supabase } from '@/integrations/supabase/client';
import { Trophy, Medal, Award, Star } from 'lucide-react';
import { toast } from 'sonner';
import { TopRankingResult, MyRankResult } from '@/types/supabase-rpc-custom';

interface RankingUser {
  rank_position: number;
  user_id: string;
  username?: string | null;
  email?: string | null;
  total_points: number;
}

export function RankingTab() {
  const { t } = useLanguage();
  const { user } = useAuth();
  const [topUsers, setTopUsers] = useState<RankingUser[]>([]);
  const [userRank, setUserRank] = useState<RankingUser | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (user?.id) {
      console.log('[RankingTab] user detected -> loading ranking');
      setLoading(true);
      loadRanking();
    } else {
      console.log('[RankingTab] no user -> stop loading');
      setLoading(false);
    }
  }, [user?.id]);

  const loadRanking = async () => {
    if (!user?.id) return;
    
    try {
      console.log('[RankingTab] Loading ranking data...');

      // Get top 10 rankings using RPC
      const { data: topUsersData, error: topUsersError } = await supabase
        .rpc('get_top_rankings', { limit_count: 10 });

      if (topUsersError) {
        console.error('[RankingTab] Error loading top users:', topUsersError);
        toast.error('Erro ao carregar top rankings');
      } else {
        console.log('[RankingTab] Top users data:', topUsersData);
      }

      // Get current user's rank using RPC
      const { data: myRankData, error: myRankError } = await supabase
        .rpc('get_my_rank');

      if (myRankError) {
        console.error('[RankingTab] Error loading user rank:', myRankError);
        toast.error('Erro ao carregar sua posição no ranking');
      } else {
        console.log('[RankingTab] My rank data:', myRankData);
      }

      // Process data with safe normalization
      const safeTop = Array.isArray(topUsersData) ? topUsersData : [];
      const normalizedTop: RankingUser[] = safeTop.map((u: TopRankingResult) => ({
        rank_position: Number(u.rank_position),
        user_id: u.user_id,
        username: u.username,
        email: u.email,
        total_points: Number(u.total_points || 0),
      }));

      const safeMyRank = Array.isArray(myRankData) && myRankData.length > 0 ? myRankData[0] : null;
      const normalizedMyRank: RankingUser | null = safeMyRank
        ? {
            rank_position: Number(safeMyRank.rank_position),
            user_id: safeMyRank.user_id,
            username: safeMyRank.username,
            email: safeMyRank.email,
            total_points: Number(safeMyRank.total_points || 0),
          }
        : null;

      console.log('[RankingTab] Processed data:', {
        topUsers: normalizedTop,
        userRank: normalizedMyRank
      });

      setTopUsers(normalizedTop);
      setUserRank(normalizedMyRank);
    } catch (error) {
      console.error('[RankingTab] Error loading ranking:', error);
      toast.error('Erro inesperado ao carregar ranking');
    } finally {
      setLoading(false);
    }
  };

  const getRankIcon = (position: number) => {
    switch (position) {
      case 1:
        return <Trophy className="h-6 w-6 text-yellow-400" />;
      case 2:
        return <Medal className="h-6 w-6 text-gray-300" />;
      case 3:
        return <Award className="h-6 w-6 text-orange-400" />;
      default:
        return <Star className="h-6 w-6 text-slate-400" />;
    }
  };

  const getRankColor = (position: number) => {
    switch (position) {
      case 1:
        return 'from-yellow-500/20 to-orange-500/20 border-yellow-500/30';
      case 2:
        return 'from-gray-400/20 to-gray-500/20 border-gray-400/30';
      case 3:
        return 'from-orange-400/20 to-red-500/20 border-orange-400/30';
      default:
        return 'from-slate-500/10 to-slate-600/10 border-slate-500/20';
    }
  };

  if (loading) {
    return (
      <div className="grid gap-6">
        {[...Array(5)].map((_, i) => (
          <div key={i} className="h-20 bg-slate-700/50 rounded-lg animate-pulse"></div>
        ))}
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {userRank && (
        <Card className="bg-gradient-to-r from-purple-500/10 to-pink-500/10 border-purple-500/20">
          <CardContent className="p-6">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-purple-500 rounded-full flex items-center justify-center">
                <span className="text-white font-bold">#{userRank.rank_position}</span>
              </div>
              <div className="flex-1">
                <p className="text-sm text-slate-400">{t('dashboard.stats.yourRanking')}</p>
                <p className="text-xl font-bold text-white">
                  {userRank.username || userRank.email || `User ${userRank.user_id.slice(0, 8)}`}
                </p>
              </div>
              <div className="text-right">
                <p className="text-2xl font-bold text-purple-400">
                  {userRank.total_points.toLocaleString()}
                </p>
                <p className="text-sm text-slate-400">{t('common.points')}</p>
              </div>
            </div>
          </CardContent>
        </Card>
      )}

      <Card className="bg-slate-800/50 border-slate-700">
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-white">
            <Trophy className="h-5 w-5 text-yellow-400" />
            {t('common.ranking')} - Top 10
          </CardTitle>
        </CardHeader>
        <CardContent>
          {topUsers.length > 0 ? (
            <div className="space-y-3">
              {topUsers.map((rankUser) => {
                const displayName = rankUser.username || rankUser.email || `User ${rankUser.user_id.slice(0, 8)}`;
                const isCurrentUser = rankUser.user_id === user?.id;
                
                return (
                  <div
                    key={rankUser.user_id}
                    className={`flex items-center gap-4 p-4 rounded-lg bg-gradient-to-r ${getRankColor(rankUser.rank_position)} ${isCurrentUser ? 'ring-2 ring-purple-400' : ''}`}
                  >
                    <div className="flex items-center gap-3">
                      {getRankIcon(rankUser.rank_position)}
                      <span className="text-xl font-bold text-white">
                        #{rankUser.rank_position}
                      </span>
                    </div>
                    <div className="flex-1">
                      <p className={`font-semibold ${isCurrentUser ? 'text-purple-300' : 'text-white'}`}>
                        {displayName}
                        {isCurrentUser && <span className="ml-2 text-xs text-purple-400">({t('common.you')})</span>}
                      </p>
                    </div>
                    <div className="text-right">
                      <p className="text-lg font-bold text-green-400">
                        {rankUser.total_points.toLocaleString()}
                      </p>
                      <p className="text-xs text-slate-400">{t('common.points')}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          ) : (
            <div className="text-center py-8">
              <Trophy className="h-12 w-12 text-slate-600 mx-auto mb-4" />
              <p className="text-slate-400 mb-2">{t('common.noRanking')}</p>
              <p className="text-sm text-slate-500">
                {t('common.beFirstToEarn')}
              </p>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}

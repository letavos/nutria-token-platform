import { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { useLanguage } from '@/contexts/LanguageContext';
import { useAuth } from '@/hooks/useAuth';
import { supabase } from '@/integrations/supabase/client';
import { toast } from 'sonner';
import { Copy, Users, Gift, TrendingUp } from 'lucide-react';
import { ReferralDebugger } from './ReferralDebugger';
import { MyReferralsResult } from '@/types/supabase-rpc-custom';

interface ReferralStats {
  totalReferrals: number;
  totalPoints: number;
  activeReferrals: number;
  referralCode: string;
}

interface ReferredUser {
  referred_id: string;
  referred_at: string;
  referred_username?: string | null;
  referred_email?: string | null;
  referred_total_points: number;
}

export function ReferralSystem() {
  const { t } = useLanguage();
  const { user, isAdmin } = useAuth();
  const [stats, setStats] = useState<ReferralStats>({
    totalReferrals: 0,
    totalPoints: 0,
    activeReferrals: 0,
    referralCode: ''
  });
  const [referredUsers, setReferredUsers] = useState<ReferredUser[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (user?.id) {
      loadReferralData();
      const channel = supabase
        .channel('referral-updates')
        .on(
          'postgres_changes',
          { event: '*', schema: 'public', table: 'referrals', filter: `referrer_id=eq.${user.id}` },
          () => {
            console.log('[ReferralSystem] Referral table changed, reloading data...');
            loadReferralData();
          }
        )
        .on(
          'postgres_changes',
          { event: '*', schema: 'public', table: 'user_points_ledger', filter: `user_id=eq.${user.id}` },
          () => {
            console.log('[ReferralSystem] Points ledger changed, reloading data...');
            loadReferralData();
          }
        )
        .subscribe();
      return () => {
        supabase.removeChannel(channel);
      };
    } else {
      setLoading(false);
    }
  }, [user?.id]);

  const loadReferralData = async () => {
    if (!user?.id) return;
    setLoading(true);

    try {
      console.log('[ReferralSystem] Loading referral data for user:', user.id);

      // Get referral code from profile
      const { data: profile, error: profileError } = await supabase
        .from('profiles')
        .select('referral_code')
        .eq('id', user.id)
        .single();

      if (profileError) {
        console.error('[ReferralSystem] Profile error:', profileError);
      }

      console.log('[ReferralSystem] Profile data:', profile);

      // Get referred users using RPC
      const { data: referredUsersData, error: referredError } = await supabase
        .rpc('get_my_referrals');

      if (referredError) {
        console.error('[ReferralSystem] RPC error:', referredError);
        toast.error('Erro ao carregar lista de indicados');
      }

      console.log('[ReferralSystem] Referred users raw data:', referredUsersData);

      // Get referral points
      const { data: pointsData, error: pointsError } = await supabase
        .from('user_points_ledger')
        .select('points, reason')
        .eq('user_id', user.id)
        .in('reason', ['referral_bonus', 'referred_bonus']);

      if (pointsError) {
        console.error('[ReferralSystem] Points error:', pointsError);
        toast.error('Erro ao calcular pontos de referência');
      }

      console.log('[ReferralSystem] Points data:', pointsData);

      const totalReferralPoints = pointsData?.reduce((sum, p) => sum + (Number(p.points) || 0), 0) || 0;

      const safeRefs = Array.isArray(referredUsersData) ? referredUsersData : [];
      const normalizedRefs: ReferredUser[] = safeRefs.map((r: MyReferralsResult) => ({
        referred_id: r.referred_id,
        referred_at: r.referred_at,
        referred_username: r.referred_username,
        referred_email: r.referred_email,
        referred_total_points: Number(r.referred_total_points || 0),
      }));

      console.log('[ReferralSystem] Processed data:', {
        totalReferrals: normalizedRefs.length,
        totalPoints: totalReferralPoints,
        referralCode: profile?.referral_code || '',
        referredUsers: normalizedRefs
      });

      setStats({
        totalReferrals: normalizedRefs.length,
        totalPoints: totalReferralPoints,
        activeReferrals: normalizedRefs.length,
        referralCode: profile?.referral_code || ''
      });

      setReferredUsers(normalizedRefs);
    } catch (error) {
      console.error('[ReferralSystem] Error loading referral data:', error);
      toast.error('Erro ao carregar dados de referência');
    } finally {
      setLoading(false);
    }
  };

  const copyReferralCode = () => {
    if (stats.referralCode) {
      navigator.clipboard.writeText(stats.referralCode);
      toast.success(t('user.referrals.codeCopied'));
    }
  };

  const copyReferralLink = () => {
    if (stats.referralCode) {
      const link = `${window.location.origin}/?ref=${stats.referralCode}`;
      navigator.clipboard.writeText(link);
      toast.success(t('user.referrals.linkCopied'));
    }
  };

  const shareOnSocial = (platform: 'twitter' | 'telegram' | 'whatsapp') => {
    const link = `${window.location.origin}/?ref=${stats.referralCode}`;
    const text = encodeURIComponent(`🐿️ ${t('user.referrals.shareText')} ${stats.referralCode}`);
    
    let shareUrl = '';
    switch (platform) {
      case 'twitter':
        shareUrl = `https://twitter.com/intent/tweet?text=${text}&url=${encodeURIComponent(link)}`;
        break;
      case 'telegram':
        shareUrl = `https://t.me/share/url?url=${encodeURIComponent(link)}&text=${text}`;
        break;
      case 'whatsapp':
        shareUrl = `https://wa.me/?text=${text}%20${encodeURIComponent(link)}`;
        break;
    }
    
    window.open(shareUrl, '_blank');
  };

  if (loading) {
    return (
      <div className="grid gap-6">
        {[...Array(3)].map((_, i) => (
          <div key={i} className="h-48 bg-slate-700/50 rounded-lg animate-pulse"></div>
        ))}
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Debug Component - only for admins */}
      {isAdmin && <ReferralDebugger />}

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card className="bg-gradient-to-br from-green-500/10 to-emerald-500/10 border-green-500/20">
          <CardContent className="p-6">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 bg-green-500 rounded-full flex items-center justify-center">
                <Users className="h-6 w-6 text-white" />
              </div>
              <div>
                <p className="text-sm text-slate-400">{t('user.referrals.statsTotal')}</p>
                <p className="text-2xl font-bold text-green-400">{stats.totalReferrals}</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-br from-purple-500/10 to-pink-500/10 border-purple-500/20">
          <CardContent className="p-6">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 bg-purple-500 rounded-full flex items-center justify-center">
                <Gift className="h-6 w-6 text-white" />
              </div>
              <div>
                <p className="text-sm text-slate-400">{t('user.referrals.statsPoints')}</p>
                <p className="text-2xl font-bold text-purple-400">{stats.totalPoints.toLocaleString()}</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-br from-blue-500/10 to-cyan-500/10 border-blue-500/20">
          <CardContent className="p-6">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 bg-blue-500 rounded-full flex items-center justify-center">
                <TrendingUp className="h-6 w-6 text-white" />
              </div>
              <div>
                <p className="text-sm text-slate-400">{t('user.referrals.statsActive')}</p>
                <p className="text-2xl font-bold text-blue-400">{stats.activeReferrals}</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Referral Code & Link */}
      <Card className="bg-slate-800/50 border-slate-700">
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-white">
            <Gift className="h-5 w-5 text-yellow-400" />
            {t('user.referrals.yourInviteCode')}
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <label className="text-sm text-slate-400">{t('user.referrals.codeLabel')}</label>
            <div className="flex gap-2">
              <Input
                value={stats.referralCode}
                readOnly
                className="bg-slate-700 border-slate-600 text-white font-mono text-lg"
              />
              <Button variant="outline" onClick={copyReferralCode}>
                <Copy className="h-4 w-4" />
              </Button>
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-sm text-slate-400">{t('user.referrals.linkLabel')}</label>
            <div className="flex gap-2">
              <Input
                value={`${window.location.origin}/?ref=${stats.referralCode}`}
                readOnly
                className="bg-slate-700 border-slate-600 text-white text-sm"
              />
              <Button variant="outline" onClick={copyReferralLink}>
                <Copy className="h-4 w-4" />
              </Button>
            </div>
          </div>

          <div className="flex gap-2 pt-4">
            <Button onClick={() => shareOnSocial('twitter')} className="bg-blue-500 hover:bg-blue-600">
              {t('user.referrals.shareTwitter')}
            </Button>
            <Button onClick={() => shareOnSocial('telegram')} className="bg-blue-600 hover:bg-blue-700">
              {t('user.referrals.shareTelegram')}
            </Button>
            <Button onClick={() => shareOnSocial('whatsapp')} className="bg-green-600 hover:bg-green-700">
              {t('user.referrals.shareWhatsApp')}
            </Button>
          </div>

          <div className="bg-slate-700/50 p-4 rounded-lg">
            <p className="text-sm text-slate-300">
              <strong>{t('user.referrals.howItWorks')}</strong><br />
              • {t('user.referrals.bullet1')}<br />
              • {t('user.referrals.bullet2')}<br />
              • {t('user.referrals.bullet3')}<br />
              • {t('user.referrals.bullet4')}
            </p>
          </div>
        </CardContent>
      </Card>

      {/* Referred Users */}
      <Card className="bg-slate-800/50 border-slate-700">
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-white">
            <Users className="h-5 w-5 text-purple-400" />
            {t('user.referrals.referredUsersTitle')} ({referredUsers.length})
          </CardTitle>
        </CardHeader>
        <CardContent>
          {referredUsers.length > 0 ? (
            <div className="space-y-3">
              {referredUsers.map((ref) => {
                const displayName = ref.referred_username || ref.referred_email || `User ${ref.referred_id.slice(0, 4)}...${ref.referred_id.slice(-4)}`;
                const firstLetter = displayName.charAt(0).toUpperCase();

                return (
                  <div
                    key={ref.referred_id}
                    className="flex items-center justify-between p-4 bg-slate-700/50 rounded-lg"
                  >
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-gradient-to-r from-purple-400 to-pink-400 rounded-full flex items-center justify-center">
                        <span className="text-slate-900 font-bold">
                          {firstLetter}
                        </span>
                      </div>
                      <div>
                        <p className="font-semibold text-white">
                          {displayName}
                        </p>
                        <p className="text-xs text-slate-400">
                          {t('user.referrals.referredAt')} {new Date(ref.referred_at).toLocaleDateString()}
                        </p>
                      </div>
                    </div>
                    {ref.referred_total_points !== undefined && (
                      <div className="text-right">
                        <p className="text-sm text-green-400">{ref.referred_total_points} pts</p>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          ) : (
            <div className="text-center py-8">
              <Users className="h-12 w-12 text-slate-600 mx-auto mb-4" />
              <p className="text-slate-400 mb-2">{t('user.referrals.noneTitle')}</p>
              <p className="text-sm text-slate-500">
                {t('user.referrals.noneSubtitle')}
              </p>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}

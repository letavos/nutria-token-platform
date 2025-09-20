
import { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { useAuth } from '@/hooks/useAuth';
import { supabase } from '@/integrations/supabase/client';
import { toast } from 'sonner';
import { RefreshCw, Database, Users } from 'lucide-react';

interface DebugInfo {
  profileExists: boolean;
  referralCode: string;
  referralCount: number;
  pointsTotal: number;
  pointsBreakdown: any[];
}

export function ReferralDebugger() {
  const { user, isAdmin } = useAuth();
  const [debugInfo, setDebugInfo] = useState<DebugInfo | null>(null);
  const [loading, setLoading] = useState(false);

  const loadDebugInfo = async () => {
    if (!user?.id) return;

    setLoading(true);
    try {
      console.log('Loading debug info for user:', user.id);

      // Verificar se perfil existe
      const { data: profile, error: profileError } = await supabase
        .from('profiles')
        .select('*')
        .eq('id', user.id)
        .maybeSingle();

      console.log('Profile query result:', { profile, profileError });

      // Contar referências
      const { data: referrals, error: referralsError } = await supabase
        .from('referrals')
        .select('*')
        .eq('referrer_id', user.id);

      console.log('Referrals query result:', { referrals, referralsError });

      // Buscar pontos
      const { data: points, error: pointsError } = await supabase
        .from('user_points_ledger')
        .select('*')
        .eq('user_id', user.id);

      console.log('Points query result:', { points, pointsError });

      const totalPoints = points?.reduce((sum, p) => sum + p.points, 0) || 0;

      setDebugInfo({
        profileExists: !!profile,
        referralCode: profile?.referral_code || 'N/A',
        referralCount: referrals?.length || 0,
        pointsTotal: totalPoints,
        pointsBreakdown: points || []
      });

    } catch (error) {
      console.error('Error loading debug info:', error);
      toast.error('Erro ao carregar informações de debug');
    } finally {
      setLoading(false);
    }
  };

  const forceRefreshProfile = async () => {
    if (!user?.id) return;

    try {
      // Forçar atualização do total de pontos
      const { data: points } = await supabase
        .from('user_points_ledger')
        .select('points')
        .eq('user_id', user.id);

      const totalPoints = points?.reduce((sum, p) => sum + p.points, 0) || 0;

      const { error } = await supabase
        .from('profiles')
        .update({ total_points: totalPoints })
        .eq('id', user.id);

      if (error) throw error;

      toast.success('Perfil atualizado com sucesso!');
      loadDebugInfo();
    } catch (error) {
      console.error('Error refreshing profile:', error);
      toast.error('Erro ao atualizar perfil');
    }
  };

  useEffect(() => {
    if (user?.id && isAdmin) {
      loadDebugInfo();
    }
  }, [user?.id, isAdmin]);

  if (!isAdmin) {
    return null;
  }

  return (
    <Card className="bg-slate-800/50 border-slate-700">
      <CardHeader>
        <CardTitle className="flex items-center gap-2 text-white">
          <Database className="h-5 w-5 text-blue-400" />
          Debug do Sistema de Referência
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="flex gap-2">
          <Button onClick={loadDebugInfo} disabled={loading} variant="outline">
            <RefreshCw className={`h-4 w-4 mr-2 ${loading ? 'animate-spin' : ''}`} />
            Recarregar
          </Button>
          <Button onClick={forceRefreshProfile} variant="outline">
            <Users className="h-4 w-4 mr-2" />
            Atualizar Perfil
          </Button>
        </div>

        {debugInfo && (
          <div className="space-y-3 text-sm">
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-slate-700/50 p-3 rounded">
                <p className="text-slate-400">Perfil existe:</p>
                <p className={`font-bold ${debugInfo.profileExists ? 'text-green-400' : 'text-red-400'}`}>
                  {debugInfo.profileExists ? 'Sim' : 'Não'}
                </p>
              </div>
              <div className="bg-slate-700/50 p-3 rounded">
                <p className="text-slate-400">Código de referência:</p>
                <p className="font-mono text-green-400">{debugInfo.referralCode}</p>
              </div>
              <div className="bg-slate-700/50 p-3 rounded">
                <p className="text-slate-400">Total de referências:</p>
                <p className="font-bold text-purple-400">{debugInfo.referralCount}</p>
              </div>
              <div className="bg-slate-700/50 p-3 rounded">
                <p className="text-slate-400">Total de pontos:</p>
                <p className="font-bold text-yellow-400">{debugInfo.pointsTotal}</p>
              </div>
            </div>

            {debugInfo.pointsBreakdown.length > 0 && (
              <div className="bg-slate-700/50 p-3 rounded">
                <p className="text-slate-400 mb-2">Detalhamento de pontos:</p>
                <div className="space-y-1 max-h-32 overflow-y-auto">
                  {debugInfo.pointsBreakdown.map((point, index) => (
                    <div key={index} className="flex justify-between text-xs">
                      <span className="text-slate-300">{point.reason}</span>
                      <span className="text-green-400">+{point.points}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}
      </CardContent>
    </Card>
  );
}

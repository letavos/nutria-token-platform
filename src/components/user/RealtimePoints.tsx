
import { useAuth } from '@/hooks/useAuth';
import { PointsSummaryTop } from './points/PointsSummaryTop';
import { PointsSourcesCard } from './points/PointsSourcesCard';
import { PointsProgressCard } from './points/PointsProgressCard';
import { RecentTransactionsCard } from './points/RecentTransactionsCard';
import { PointsHistory } from './points/PointsHistory';
import { usePointsData } from './points/usePointsData';
import { getReasonColor, getReasonIcon, getReasonLabel } from './points/pointUtils';
import { Card, CardContent } from '@/components/ui/card';

export function RealtimePoints() {
  const { user } = useAuth();
  const { loading, entries, summary } = usePointsData(user?.id);

  if (loading) {
    return (
      <div className="grid gap-6">
        {[...Array(3)].map((_, i) => (
          <div key={i} className="h-32 bg-slate-700/50 rounded-lg animate-pulse"></div>
        ))}
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Topo: Total / Semana / Hoje */}
      <PointsSummaryTop
        total={summary.totalPoints}
        week={summary.weekPoints}
        today={summary.todayPoints}
      />

      {/* Meio: Origem e Progresso */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <PointsSourcesCard
          missions={summary.sources.missions}
          referrals={summary.sources.referrals}
        />
        <PointsProgressCard
          thisMonth={summary.progress.thisMonth}
          thisWeek={summary.progress.thisWeek}
        />
      </div>

      {/* Transações Recentes */}
      <RecentTransactionsCard
        last={
          entries.length > 0
            ? { reason: entries[0].reason, created_at: entries[0].created_at, points: entries[0].points }
            : undefined
        }
        getReasonLabel={getReasonLabel}
        getReasonColor={getReasonColor}
        getReasonIcon={getReasonIcon}
      />

      {/* Histórico completo (mantido como na imagem 2) */}
      <PointsHistory
        entries={entries}
        getReasonLabel={getReasonLabel}
        getReasonColor={getReasonColor}
        getReasonIcon={getReasonIcon}
      />

      {/* Info adicional opcional: discrepância entre perfil e ledger */}
      {summary.ledgerPoints !== summary.profilePoints && (
        <Card className="bg-slate-800/50 border-slate-700">
          <CardContent className="p-4 text-xs text-slate-500">
            Ledger: {summary.ledgerPoints} | Perfil: {summary.profilePoints}
          </CardContent>
        </Card>
      )}
    </div>
  );
}

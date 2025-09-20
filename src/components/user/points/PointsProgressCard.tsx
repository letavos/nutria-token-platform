
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { TrendingUp } from 'lucide-react';

interface Props {
  thisMonth: number;
  thisWeek: number;
}

export function PointsProgressCard({ thisMonth, thisWeek }: Props) {
  return (
    <Card className="bg-slate-800/50 border-slate-700">
      <CardHeader>
        <CardTitle className="flex items-center gap-2 text-white">
          <TrendingUp className="h-5 w-5 text-purple-400" />
          Progresso Temporal
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-3">
        <div className="flex items-center justify-between p-4 rounded-lg bg-slate-700/50">
          <span className="text-white font-medium">Este Mês</span>
          <span className="text-purple-400 font-bold">{thisMonth.toLocaleString()}</span>
        </div>
        <div className="flex items-center justify-between p-4 rounded-lg bg-slate-700/50">
          <span className="text-white font-medium">Esta Semana</span>
          <span className="text-emerald-400 font-bold">{thisWeek.toLocaleString()}</span>
        </div>
      </CardContent>
    </Card>
  );
}

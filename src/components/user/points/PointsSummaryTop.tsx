
import { Card, CardContent } from '@/components/ui/card';
import { Star, TrendingUp, Zap } from 'lucide-react';

interface Props {
  total: number;
  week: number;
  today: number;
}

export function PointsSummaryTop({ total, week, today }: Props) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
      <Card className="bg-gradient-to-br from-yellow-500/10 to-orange-500/10 border-yellow-500/20">
        <CardContent className="p-6">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-yellow-500 rounded-full flex items-center justify-center">
              <Star className="h-6 w-6 text-white" />
            </div>
            <div>
              <p className="text-sm text-slate-300">Total de Pontos</p>
              <p className="text-2xl font-bold text-yellow-400">{total.toLocaleString()}</p>
            </div>
          </div>
        </CardContent>
      </Card>

      <Card className="bg-gradient-to-br from-emerald-500/10 to-teal-600/10 border-emerald-500/20">
        <CardContent className="p-6">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-emerald-500 rounded-full flex items-center justify-center">
              <TrendingUp className="h-6 w-6 text-white" />
            </div>
            <div>
              <p className="text-sm text-slate-300">Esta Semana</p>
              <p className="text-2xl font-bold text-emerald-400">{week.toLocaleString()}</p>
            </div>
          </div>
        </CardContent>
      </Card>

      <Card className="bg-gradient-to-br from-fuchsia-500/10 to-purple-600/10 border-fuchsia-500/20">
        <CardContent className="p-6">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-fuchsia-500 rounded-full flex items-center justify-center">
              <Zap className="h-6 w-6 text-white" />
            </div>
            <div>
              <p className="text-sm text-slate-300">Hoje</p>
              <p className="text-2xl font-bold text-fuchsia-400">{today.toLocaleString()}</p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

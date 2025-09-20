
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Star } from 'lucide-react';

interface Props {
  last?: {
    reason: string;
    created_at: string;
    points: number;
  };
  getReasonLabel: (reason: string) => string;
  getReasonColor: (reason: string) => string;
  getReasonIcon: (reason: string) => JSX.Element;
}

export function RecentTransactionsCard({ last, getReasonLabel, getReasonColor, getReasonIcon }: Props) {
  return (
    <Card className="bg-slate-800/50 border-slate-700">
      <CardHeader>
        <CardTitle className="flex items-center gap-2 text-white">
          <Star className="h-5 w-5 text-yellow-400" />
          Transações Recentes
        </CardTitle>
      </CardHeader>
      <CardContent>
        {last ? (
          <div className={`flex items-center justify-between p-4 rounded-lg bg-gradient-to-r ${getReasonColor(last.reason)}`}>
            <div className="flex items-center gap-3">
              {getReasonIcon(last.reason)}
              <div>
                <p className="font-semibold text-white">{getReasonLabel(last.reason)}</p>
                <p className="text-xs text-slate-400">
                  {new Date(last.created_at).toLocaleDateString('pt-BR', {
                    day: '2-digit',
                    month: '2-digit',
                    year: 'numeric',
                    hour: '2-digit',
                    minute: '2-digit'
                  })}
                </p>
              </div>
            </div>
            <div className="text-right">
              <p className={`text-lg font-bold ${last.points > 0 ? 'text-green-400' : 'text-red-400'}`}>
                {last.points > 0 ? '+' : ''}{last.points}
              </p>
              <p className="text-xs text-slate-400">pontos</p>
            </div>
          </div>
        ) : (
          <div className="text-slate-400">Sem transações recentes</div>
        )}
      </CardContent>
    </Card>
  );
}

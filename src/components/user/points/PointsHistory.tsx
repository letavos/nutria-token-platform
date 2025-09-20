
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Calendar } from 'lucide-react';
import { PointsEntry } from './usePointsData';

interface Props {
  entries: PointsEntry[];
  getReasonLabel: (reason: string) => string;
  getReasonColor: (reason: string) => string;
  getReasonIcon: (reason: string) => JSX.Element;
}

export function PointsHistory({ entries, getReasonLabel, getReasonColor, getReasonIcon }: Props) {
  return (
    <Card className="bg-slate-800/50 border-slate-700">
      <CardHeader>
        <CardTitle className="flex items-center gap-2 text-white">
          <Calendar className="h-5 w-5 text-blue-400" />
          Histórico de Pontos ({entries.length})
        </CardTitle>
      </CardHeader>
      <CardContent>
        {entries.length > 0 ? (
          <div className="space-y-3">
            {entries.map((entry) => (
              <div
                key={entry.id}
                className={`flex items-center justify-between p-4 rounded-lg bg-gradient-to-r ${getReasonColor(entry.reason)}`}
              >
                <div className="flex items-center gap-3">
                  {getReasonIcon(entry.reason)}
                  <div>
                    <p className="font-semibold text-white">
                      {getReasonLabel(entry.reason)}
                    </p>
                    <p className="text-xs text-slate-400">
                      {new Date(entry.created_at).toLocaleDateString('pt-BR', {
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
                  <p className={`text-lg font-bold ${entry.points > 0 ? 'text-green-400' : 'text-red-400'}`}>
                    {entry.points > 0 ? '+' : ''}{entry.points}
                  </p>
                  <p className="text-xs text-slate-400">pontos</p>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-slate-400">Nenhuma transação de pontos ainda</div>
        )}
      </CardContent>
    </Card>
  );
}

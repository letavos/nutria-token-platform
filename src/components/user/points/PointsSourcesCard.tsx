
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Target, Gift } from 'lucide-react';

interface Props {
  missions: number;
  referrals: number;
}

export function PointsSourcesCard({ missions, referrals }: Props) {
  return (
    <Card className="bg-slate-800/50 border-slate-700">
      <CardHeader>
        <CardTitle className="flex items-center gap-2 text-white">
          <Gift className="h-5 w-5 text-yellow-400" />
          Origem dos Pontos
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-3">
        <div className="flex items-center justify-between p-4 rounded-lg bg-slate-700/50">
          <div className="flex items-center gap-3">
            <Target className="h-4 w-4 text-blue-400" />
            <span className="text-white font-medium">Missões</span>
          </div>
          <span className="text-blue-400 font-bold">{missions.toLocaleString()}</span>
        </div>
        <div className="flex items-center justify-between p-4 rounded-lg bg-slate-700/50">
          <div className="flex items-center gap-3">
            <Gift className="h-4 w-4 text-green-400" />
            <span className="text-white font-medium">Referências</span>
          </div>
          <span className="text-green-400 font-bold">{referrals.toLocaleString()}</span>
        </div>
      </CardContent>
    </Card>
  );
}

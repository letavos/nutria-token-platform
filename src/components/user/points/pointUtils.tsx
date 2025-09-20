
import { Award, Gift, TrendingUp, Star } from 'lucide-react';

export const getReasonIcon = (reason: string) => {
  switch (reason) {
    case 'mission_completed':
      return <Award className="h-4 w-4 text-green-400" />;
    case 'referral_bonus':
      return <Gift className="h-4 w-4 text-purple-400" />;
    case 'referred_bonus':
      return <TrendingUp className="h-4 w-4 text-blue-400" />;
    default:
      return <Star className="h-4 w-4 text-yellow-400" />;
  }
};

export const getReasonLabel = (reason: string) => {
  switch (reason) {
    case 'mission_completed':
      return 'Missão Concluída';
    case 'referral_bonus':
      return 'Bônus de Referência';
    case 'referred_bonus':
      return 'Bônus de Indicado';
    default:
      return reason;
  }
};

export const getReasonColor = (reason: string) => {
  switch (reason) {
    case 'mission_completed':
      return 'from-green-500/10 to-emerald-500/10 border-green-500/20';
    case 'referral_bonus':
      return 'from-purple-500/10 to-pink-500/10 border-purple-500/20';
    case 'referred_bonus':
      return 'from-blue-500/10 to-cyan-500/10 border-blue-500/20';
    default:
      return 'from-yellow-500/10 to-orange-500/10 border-yellow-500/20';
  }
};

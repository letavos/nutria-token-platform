
// Tipos para as funções RPC personalizadas
export interface TopRankingUser {
  position: number;
  user_id: string;
  username?: string;
  email?: string;
  total_points: number;
}

export interface MyRankUser {
  position: number;
  user_id: string;
  username?: string;
  email?: string;
  total_points: number;
}

export interface MyReferralUser {
  referred_id: string;
  referred_at: string;
  referred_username?: string;
  referred_email?: string;
  referred_total_points: number;
}

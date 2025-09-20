
// Custom type definitions for our RPC functions
export interface TopRankingResult {
  rank_position: number;
  user_id: string;
  username: string | null;
  email: string | null;
  total_points: number;
}

export interface MyRankResult {
  rank_position: number;
  user_id: string;
  username: string | null;
  email: string | null;
  total_points: number;
}

export interface MyReferralsResult {
  referred_id: string;
  referred_at: string;
  referred_username: string | null;
  referred_email: string | null;
  referred_total_points: number;
}

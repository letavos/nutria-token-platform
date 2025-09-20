
import { useEffect, useState, useCallback } from 'react';
import { supabase } from '@/integrations/supabase/client';

export interface PointsEntry {
  id: string;
  points: number;
  reason: string;
  created_at: string;
  mission_id?: string | null;
  user_id?: string;
}

export interface PointsSummary {
  totalPoints: number;
  profilePoints: number;
  ledgerPoints: number;
  entriesCount: number;
  lastEntry?: string;
  weekPoints: number;
  todayPoints: number;
  sources: {
    missions: number;
    referrals: number;
  };
  progress: {
    thisMonth: number;
    thisWeek: number;
  };
}

const isSameDay = (a: Date, b: Date) =>
  a.getFullYear() === b.getFullYear() &&
  a.getMonth() === b.getMonth() &&
  a.getDate() === b.getDate();

const startOfWeek = (d: Date) => {
  const date = new Date(d);
  const day = date.getDay(); // 0 dom - 6 sáb
  const diff = (day === 0 ? -6 : 1) - day; // começa na segunda
  date.setDate(date.getDate() + diff);
  date.setHours(0, 0, 0, 0);
  return date;
};

const startOfMonth = (d: Date) => {
  const date = new Date(d.getFullYear(), d.getMonth(), 1);
  date.setHours(0, 0, 0, 0);
  return date;
};

export function usePointsData(userId?: string) {
  const [loading, setLoading] = useState(true);
  const [entries, setEntries] = useState<PointsEntry[]>([]);
  const [summary, setSummary] = useState<PointsSummary>({
    totalPoints: 0,
    profilePoints: 0,
    ledgerPoints: 0,
    entriesCount: 0,
    weekPoints: 0,
    todayPoints: 0,
    sources: { missions: 0, referrals: 0 },
    progress: { thisMonth: 0, thisWeek: 0 },
  });

  const compute = useCallback((safeEntries: PointsEntry[], profileTotal: number) => {
    const ledgerTotal = safeEntries.reduce((sum, e) => sum + (e.points || 0), 0);
    const totalPoints = ledgerTotal > 0 ? ledgerTotal : profileTotal;

    const now = new Date();
    const weekStart = startOfWeek(now);
    const monthStart = startOfMonth(now);

    let todayPoints = 0;
    let weekPoints = 0;
    let thisWeek = 0;
    let thisMonth = 0;

    let missions = 0;
    let referrals = 0;

    for (const e of safeEntries) {
      const d = new Date(e.created_at);

      if (isSameDay(d, now)) {
        todayPoints += e.points;
      }
      if (d >= weekStart) {
        weekPoints += e.points;
        thisWeek += e.points;
      }
      if (d >= monthStart) {
        thisMonth += e.points;
      }

      if (e.reason === 'mission_completed') {
        missions += e.points;
      } else if (e.reason === 'referral_bonus' || e.reason === 'referred_bonus') {
        referrals += e.points;
      }
    }

    setSummary({
      totalPoints,
      profilePoints: profileTotal,
      ledgerPoints: ledgerTotal,
      entriesCount: safeEntries.length,
      lastEntry: safeEntries[0]?.created_at,
      weekPoints,
      todayPoints,
      sources: { missions, referrals },
      progress: { thisMonth, thisWeek },
    });
  }, []);

  const load = useCallback(async () => {
    if (!userId) return;
    setLoading(true);

    // Carrega ledger
    const { data: ledgerData, error: ledgerError } = await supabase
      .from('user_points_ledger')
      .select('*')
      .eq('user_id', userId)
      .order('created_at', { ascending: false });

    if (ledgerError) {
      console.error('[usePointsData] Ledger error:', ledgerError);
    }

    // Carrega total do perfil (fallback)
    const { data: profileData, error: profileError } = await supabase
      .from('profiles')
      .select('total_points')
      .eq('id', userId)
      .maybeSingle();

    if (profileError) {
      console.error('[usePointsData] Profile error:', profileError);
    }

    const safeEntries = Array.isArray(ledgerData) ? (ledgerData as PointsEntry[]) : [];
    setEntries(safeEntries);
    compute(safeEntries, profileData?.total_points || 0);
    setLoading(false);
  }, [userId, compute]);

  useEffect(() => {
    if (!userId) {
      setLoading(false);
      return;
    }
    load();

    const channel = supabase
      .channel('points-ui-realtime')
      .on(
        'postgres_changes',
        { event: '*', schema: 'public', table: 'user_points_ledger', filter: `user_id=eq.${userId}` },
        () => {
          console.log('[usePointsData] Ledger changed -> reload');
          load();
        }
      )
      .on(
        'postgres_changes',
        { event: 'UPDATE', schema: 'public', table: 'profiles', filter: `id=eq.${userId}` },
        () => {
          console.log('[usePointsData] Profile updated -> reload');
          load();
        }
      )
      .subscribe();

    return () => {
      supabase.removeChannel(channel);
    };
  }, [userId, load]);

  return { loading, entries, summary, reload: load };
}

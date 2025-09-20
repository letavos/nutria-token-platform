
-- Recriar as funções RPC com SECURITY DEFINER para contornar RLS
-- Estas funções calculam diretamente do user_points_ledger para garantir precisão

-- 1. Função para obter o top ranking
CREATE OR REPLACE FUNCTION public.get_top_rankings(limit_count int DEFAULT 10)
RETURNS TABLE (
  position bigint,
  user_id uuid,
  username text,
  email text,
  total_points bigint
)
LANGUAGE sql
SECURITY DEFINER
SET search_path TO 'public'
AS $$
  WITH user_totals AS (
    SELECT 
      upl.user_id,
      COALESCE(SUM(upl.points), 0) as total_points
    FROM user_points_ledger upl
    GROUP BY upl.user_id
  ),
  ranked_users AS (
    SELECT 
      ut.user_id,
      ut.total_points,
      p.username,
      p.email,
      ROW_NUMBER() OVER (ORDER BY ut.total_points DESC, ut.user_id) as position
    FROM user_totals ut
    JOIN profiles p ON p.id = ut.user_id
    WHERE ut.total_points > 0
  )
  SELECT 
    ru.position,
    ru.user_id,
    ru.username,
    ru.email,
    ru.total_points
  FROM ranked_users ru
  ORDER BY ru.position
  LIMIT limit_count;
$$;

-- 2. Função para obter meu ranking
CREATE OR REPLACE FUNCTION public.get_my_rank()
RETURNS TABLE (
  position bigint,
  user_id uuid,
  username text,
  email text,
  total_points bigint
)
LANGUAGE sql
SECURITY DEFINER
SET search_path TO 'public'
AS $$
  WITH user_totals AS (
    SELECT 
      upl.user_id,
      COALESCE(SUM(upl.points), 0) as total_points
    FROM user_points_ledger upl
    GROUP BY upl.user_id
  ),
  ranked_users AS (
    SELECT 
      ut.user_id,
      ut.total_points,
      p.username,
      p.email,
      ROW_NUMBER() OVER (ORDER BY ut.total_points DESC, ut.user_id) as position
    FROM user_totals ut
    JOIN profiles p ON p.id = ut.user_id
    WHERE ut.total_points > 0
  )
  SELECT 
    ru.position,
    ru.user_id,
    ru.username,
    ru.email,
    ru.total_points
  FROM ranked_users ru
  WHERE ru.user_id = auth.uid();
$$;

-- 3. Função para obter meus referidos
CREATE OR REPLACE FUNCTION public.get_my_referrals()
RETURNS TABLE (
  referred_id uuid,
  referred_at timestamp with time zone,
  referred_username text,
  referred_email text,
  referred_total_points bigint
)
LANGUAGE sql
SECURITY DEFINER
SET search_path TO 'public'
AS $$
  SELECT 
    r.referred_id,
    r.created_at as referred_at,
    p.username as referred_username,
    p.email as referred_email,
    COALESCE(
      (SELECT SUM(upl.points) FROM user_points_ledger upl WHERE upl.user_id = r.referred_id),
      0
    ) as referred_total_points
  FROM referrals r
  JOIN profiles p ON p.id = r.referred_id
  WHERE r.referrer_id = auth.uid()
  ORDER BY r.created_at DESC;
$$;

-- Garantir permissões para usuários autenticados
GRANT EXECUTE ON FUNCTION public.get_top_rankings(int) TO authenticated;
GRANT EXECUTE ON FUNCTION public.get_my_rank() TO authenticated;
GRANT EXECUTE ON FUNCTION public.get_my_referrals() TO authenticated;

-- Opcional: Reativar triggers para manter profiles.total_points sincronizado
-- Trigger para INSERT/UPDATE no ledger
CREATE OR REPLACE TRIGGER trigger_update_user_total_points
  AFTER INSERT OR UPDATE ON public.user_points_ledger
  FOR EACH ROW EXECUTE FUNCTION public.update_user_total_points();

-- Trigger para DELETE no ledger
CREATE OR REPLACE TRIGGER trigger_handle_user_points_delete
  AFTER DELETE ON public.user_points_ledger
  FOR EACH ROW EXECUTE FUNCTION public.handle_user_points_delete();

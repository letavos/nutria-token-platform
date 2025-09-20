
-- Função para obter o ranking dos top usuários
CREATE OR REPLACE FUNCTION public.get_top_rankings(limit_count int DEFAULT 10)
RETURNS TABLE (
  position bigint,
  user_id uuid,
  username text,
  email text,
  total_points integer
) 
LANGUAGE sql
SECURITY DEFINER
SET search_path = public
AS $$
  SELECT 
    ROW_NUMBER() OVER (ORDER BY p.total_points DESC, p.created_at ASC) as position,
    p.id as user_id,
    p.username,
    p.email,
    p.total_points
  FROM profiles p
  ORDER BY p.total_points DESC, p.created_at ASC
  LIMIT limit_count;
$$;

-- Função para obter o ranking do usuário atual
CREATE OR REPLACE FUNCTION public.get_my_rank()
RETURNS TABLE (
  position bigint,
  user_id uuid,
  username text,
  email text,
  total_points integer
) 
LANGUAGE sql
SECURITY DEFINER
SET search_path = public
AS $$
  WITH ranked_users AS (
    SELECT 
      ROW_NUMBER() OVER (ORDER BY p.total_points DESC, p.created_at ASC) as position,
      p.id as user_id,
      p.username,
      p.email,
      p.total_points
    FROM profiles p
  )
  SELECT * FROM ranked_users 
  WHERE user_id = auth.uid();
$$;

-- Função para obter os referidos do usuário atual
CREATE OR REPLACE FUNCTION public.get_my_referrals()
RETURNS TABLE (
  referred_id uuid,
  referred_at timestamp with time zone,
  referred_username text,
  referred_email text,
  referred_total_points integer
) 
LANGUAGE sql
SECURITY DEFINER
SET search_path = public
AS $$
  SELECT 
    r.referred_id,
    r.created_at as referred_at,
    p.username as referred_username,
    p.email as referred_email,
    p.total_points as referred_total_points
  FROM referrals r
  INNER JOIN profiles p ON p.id = r.referred_id
  WHERE r.referrer_id = auth.uid()
  ORDER BY r.created_at DESC;
$$;

-- Conceder permissões para as funções
GRANT EXECUTE ON FUNCTION public.get_top_rankings(int) TO anon, authenticated;
GRANT EXECUTE ON FUNCTION public.get_my_rank() TO anon, authenticated;
GRANT EXECUTE ON FUNCTION public.get_my_referrals() TO anon, authenticated;

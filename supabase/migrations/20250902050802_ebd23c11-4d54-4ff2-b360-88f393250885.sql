
-- 1) TOP RANKINGS
CREATE OR REPLACE FUNCTION public.get_top_rankings(limit_count integer DEFAULT 10)
RETURNS TABLE (
  position bigint,
  user_id uuid,
  username text,
  email text,
  total_points integer
)
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
BEGIN
  RETURN QUERY
  SELECT 
    ROW_NUMBER() OVER (ORDER BY p.total_points DESC) AS position,
    p.id AS user_id,
    p.username,
    p.email,
    p.total_points
  FROM public.profiles p
  WHERE COALESCE(p.total_points, 0) > 0
  ORDER BY p.total_points DESC
  LIMIT limit_count;
END;
$$;

GRANT EXECUTE ON FUNCTION public.get_top_rankings(integer) TO anon, authenticated;


-- 2) MINHA POSIÇÃO NO RANK
CREATE OR REPLACE FUNCTION public.get_my_rank()
RETURNS TABLE (
  position bigint,
  user_id uuid,
  username text,
  email text,
  total_points integer
)
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
BEGIN
  RETURN QUERY
  WITH ranked AS (
    SELECT 
      ROW_NUMBER() OVER (ORDER BY p.total_points DESC) AS position,
      p.id AS user_id,
      p.username,
      p.email,
      p.total_points
    FROM public.profiles p
    WHERE COALESCE(p.total_points, 0) > 0
  )
  SELECT r.*
  FROM ranked r
  WHERE r.user_id = auth.uid();
END;
$$;

GRANT EXECUTE ON FUNCTION public.get_my_rank() TO anon, authenticated;


-- 3) MEUS INDICADOS
CREATE OR REPLACE FUNCTION public.get_my_referrals()
RETURNS TABLE (
  referred_id uuid,
  referred_at timestamptz,
  referred_username text,
  referred_email text,
  referred_total_points integer
)
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
BEGIN
  RETURN QUERY
  SELECT
    r.referred_id,
    r.created_at AS referred_at,
    p.username AS referred_username,
    p.email AS referred_email,
    COALESCE(p.total_points, 0) AS referred_total_points
  FROM public.referrals r
  JOIN public.profiles p ON p.id = r.referred_id
  WHERE r.referrer_id = auth.uid()
  ORDER BY r.created_at DESC;
END;
$$;

GRANT EXECUTE ON FUNCTION public.get_my_referrals() TO anon, authenticated;

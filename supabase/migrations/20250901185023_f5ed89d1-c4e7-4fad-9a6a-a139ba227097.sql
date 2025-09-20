
-- 1) Ranking Top N
CREATE OR REPLACE FUNCTION public.get_top_rankings(limit_count integer DEFAULT 10)
RETURNS TABLE(
  position integer,
  user_id uuid,
  username text,
  email text,
  total_points integer
)
LANGUAGE sql
STABLE
SECURITY DEFINER
AS $$
  SELECT
    row_number() OVER (ORDER BY COALESCE(p.total_points, 0) DESC, p.created_at ASC) AS position,
    p.id AS user_id,
    p.username,
    p.email,
    COALESCE(p.total_points, 0) AS total_points
  FROM public.profiles p
  ORDER BY COALESCE(p.total_points, 0) DESC, p.created_at ASC
  LIMIT limit_count;
$$;

GRANT EXECUTE ON FUNCTION public.get_top_rankings(integer) TO authenticated;

-- 2) Meu ranking
CREATE OR REPLACE FUNCTION public.get_my_rank()
RETURNS TABLE(
  position integer,
  user_id uuid,
  username text,
  email text,
  total_points integer
)
LANGUAGE sql
STABLE
SECURITY DEFINER
AS $$
  WITH ranked AS (
    SELECT
      row_number() OVER (ORDER BY COALESCE(p.total_points, 0) DESC, p.created_at ASC) AS position,
      p.id AS user_id,
      p.username,
      p.email,
      COALESCE(p.total_points, 0) AS total_points
    FROM public.profiles p
  )
  SELECT position, user_id, username, email, total_points
  FROM ranked
  WHERE user_id = auth.uid();
$$;

GRANT EXECUTE ON FUNCTION public.get_my_rank() TO authenticated;

-- 3) Meus referidos
CREATE OR REPLACE FUNCTION public.get_my_referrals()
RETURNS TABLE(
  referred_id uuid,
  referred_at timestamptz,
  referred_username text,
  referred_email text,
  referred_total_points integer
)
LANGUAGE sql
STABLE
SECURITY DEFINER
AS $$
  SELECT
    r.referred_id,
    r.created_at AS referred_at,
    rp.username AS referred_username,
    rp.email AS referred_email,
    COALESCE(rp.total_points, 0) AS referred_total_points
  FROM public.referrals r
  LEFT JOIN public.profiles rp ON rp.id = r.referred_id
  WHERE r.referrer_id = auth.uid()
  ORDER BY r.created_at DESC;
$$;

GRANT EXECUTE ON FUNCTION public.get_my_referrals() TO authenticated;

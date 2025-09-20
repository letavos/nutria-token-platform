
-- Create RPC function to get top rankings
CREATE OR REPLACE FUNCTION get_top_rankings(limit_count integer DEFAULT 10)
RETURNS TABLE (
  position bigint,
  user_id uuid,
  username text,
  email text,
  total_points integer
) 
LANGUAGE plpgsql
SECURITY DEFINER
AS $$
BEGIN
  RETURN QUERY
  SELECT 
    ROW_NUMBER() OVER (ORDER BY p.total_points DESC) as position,
    p.id as user_id,
    p.username,
    p.email,
    p.total_points
  FROM profiles p
  WHERE p.total_points > 0
  ORDER BY p.total_points DESC
  LIMIT limit_count;
END;
$$;

-- Create RPC function to get current user's rank
CREATE OR REPLACE FUNCTION get_my_rank()
RETURNS TABLE (
  position bigint,
  user_id uuid,
  username text,
  email text,
  total_points integer
) 
LANGUAGE plpgsql
SECURITY DEFINER
AS $$
BEGIN
  RETURN QUERY
  WITH ranked_users AS (
    SELECT 
      ROW_NUMBER() OVER (ORDER BY p.total_points DESC) as position,
      p.id as user_id,
      p.username,
      p.email,
      p.total_points
    FROM profiles p
    WHERE p.total_points > 0
  )
  SELECT ru.*
  FROM ranked_users ru
  WHERE ru.user_id = auth.uid();
END;
$$;

-- Create RPC function to get user's referrals
CREATE OR REPLACE FUNCTION get_my_referrals()
RETURNS TABLE (
  referred_id uuid,
  referred_at timestamp with time zone,
  referred_username text,
  referred_email text,
  referred_total_points integer
) 
LANGUAGE plpgsql
SECURITY DEFINER
AS $$
BEGIN
  RETURN QUERY
  SELECT 
    r.referred_id,
    r.created_at as referred_at,
    p.username as referred_username,
    p.email as referred_email,
    p.total_points as referred_total_points
  FROM referrals r
  JOIN profiles p ON p.id = r.referred_id
  WHERE r.referrer_id = auth.uid()
  ORDER BY r.created_at DESC;
END;
$$;

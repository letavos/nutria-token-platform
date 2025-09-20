
-- Função para buscar top rankings
CREATE OR REPLACE FUNCTION get_top_rankings(limit_count integer DEFAULT 10)
RETURNS TABLE (
  position bigint,
  user_id uuid,
  username text,
  email text,
  total_points bigint
)
LANGUAGE sql
STABLE SECURITY DEFINER
AS $$
  SELECT 
    ROW_NUMBER() OVER (ORDER BY p.total_points DESC) as position,
    p.id as user_id,
    p.username,
    p.email,
    p.total_points::bigint
  FROM profiles p
  WHERE p.total_points > 0
  ORDER BY p.total_points DESC
  LIMIT limit_count;
$$;

-- Função para buscar posição do usuário atual
CREATE OR REPLACE FUNCTION get_my_rank()
RETURNS TABLE (
  position bigint,
  user_id uuid,
  username text,
  email text,
  total_points bigint
)
LANGUAGE sql
STABLE SECURITY DEFINER
AS $$
  WITH ranked_users AS (
    SELECT 
      ROW_NUMBER() OVER (ORDER BY p.total_points DESC) as position,
      p.id as user_id,
      p.username,
      p.email,
      p.total_points::bigint
    FROM profiles p
    WHERE p.total_points > 0
    ORDER BY p.total_points DESC
  )
  SELECT * FROM ranked_users
  WHERE user_id = auth.uid();
$$;

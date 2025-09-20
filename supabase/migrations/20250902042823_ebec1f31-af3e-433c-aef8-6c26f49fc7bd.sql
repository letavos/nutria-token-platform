
-- 1) Top rankings
create or replace function public.get_top_rankings(limit_count integer default 10)
returns table (
  position integer,
  user_id uuid,
  username text,
  email text,
  total_points integer
)
language sql
stable
security definer
set search_path = public
as $$
  select
    ranked.rnk as position,
    ranked.id as user_id,
    ranked.username,
    ranked.email,
    ranked.total_points
  from (
    select
      p.id,
      p.username,
      p.email,
      coalesce(p.total_points, 0) as total_points,
      dense_rank() over (order by coalesce(p.total_points, 0) desc, p.id) as rnk
    from public.profiles p
  ) ranked
  order by ranked.rnk asc
  limit limit_count;
$$;

-- 2) Minha posição no ranking
create or replace function public.get_my_rank()
returns table (
  position integer,
  user_id uuid,
  username text,
  email text,
  total_points integer
)
language sql
stable
security definer
set search_path = public
as $$
  with ranked as (
    select
      p.id,
      p.username,
      p.email,
      coalesce(p.total_points, 0) as total_points,
      dense_rank() over (order by coalesce(p.total_points, 0) desc, p.id) as rnk
    from public.profiles p
  )
  select
    rnk as position,
    id as user_id,
    username,
    email,
    total_points
  from ranked
  where id = auth.uid();
$$;

-- 3) Meus indicados (com username e pontos)
create or replace function public.get_my_referrals()
returns table (
  referred_id uuid,
  referred_at timestamptz,
  referred_username text,
  referred_email text,
  referred_total_points integer
)
language sql
stable
security definer
set search_path = public
as $$
  select
    r.referred_id,
    r.created_at as referred_at,
    p.username as referred_username,
    p.email as referred_email,
    coalesce(p.total_points, 0) as referred_total_points
  from public.referrals r
  left join public.profiles p
    on p.id = r.referred_id
  where r.referrer_id = auth.uid()
  order by r.created_at desc;
$$;

-- Permissões de execução para usuários autenticados
grant execute on function public.get_top_rankings(integer) to authenticated;
grant execute on function public.get_my_rank() to authenticated;
grant execute on function public.get_my_referrals() to authenticated;

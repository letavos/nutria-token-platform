
-- 1) Atualização em tempo real do total de pontos do usuário
-- Já existe a função update_user_total_points(), mas NÃO há triggers.
-- Criaremos triggers para INSERT/UPDATE/DELETE em user_points_ledger.

-- Para DELETE precisamos de uma função específica usando OLD
create or replace function public.handle_user_points_delete()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  update public.profiles
  set total_points = coalesce((
    select sum(points)::int
    from public.user_points_ledger
    where user_id = old.user_id
  ), 0)
  where id = old.user_id;

  return old;
end;
$$;

drop trigger if exists trg_user_points_insert on public.user_points_ledger;
drop trigger if exists trg_user_points_update on public.user_points_ledger;
drop trigger if exists trg_user_points_delete on public.user_points_ledger;

create trigger trg_user_points_insert
after insert on public.user_points_ledger
for each row execute function public.update_user_total_points();

create trigger trg_user_points_update
after update on public.user_points_ledger
for each row execute function public.update_user_total_points();

create trigger trg_user_points_delete
after delete on public.user_points_ledger
for each row execute function public.handle_user_points_delete();

-- 2) Pontos automáticos ao completar missão
-- Usa multiplicador configurável em site_settings (key='mission_points_multiplier'), default 1.
-- Evita duplicatas por missão/usuário.

create or replace function public.handle_mission_completion_points()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
declare
  base_points int;
  multiplier numeric := 1;
  computed_points int;
begin
  -- Só quando status muda para 'completed'
  if tg_op = 'UPDATE' and new.status = 'completed'::mission_status and (old.status is distinct from new.status) then
    select m.points into base_points
    from public.missions m
    where m.id = new.mission_id;

    if base_points is null then
      return new;
    end if;

    -- Lê multiplicador opcional em site_settings (number ou string numérica)
    select
      coalesce(
        case
          when jsonb_typeof(value) = 'number' then (value::text)::numeric
          when jsonb_typeof(value) = 'string' then replace(value::text, '"','')::numeric
          else null
        end,
        1
      )
    into multiplier
    from public.site_settings
    where key = 'mission_points_multiplier'
    limit 1;

    computed_points := greatest(0, round((base_points * multiplier))::int);

    -- Evita duplicar pontuação pela mesma missão
    if not exists (
      select 1
      from public.user_points_ledger l
      where l.user_id = new.user_id
        and l.mission_id = new.mission_id
        and l.reason = 'mission_completed'
    ) then
      insert into public.user_points_ledger (user_id, points, reason, mission_id)
      values (new.user_id, computed_points, 'mission_completed', new.mission_id);
    end if;
  end if;

  return new;
end;
$$;

drop trigger if exists trg_award_points_on_mission_complete on public.user_missions;

create trigger trg_award_points_on_mission_complete
after update of status on public.user_missions
for each row execute function public.handle_mission_completion_points();

-- Índice único parcial para garantir não duplicar missão (reforço de integridade)
create index if not exists uniq_user_points_mission_completed
  on public.user_points_ledger (user_id, mission_id)
  where mission_id is not null and reason = 'mission_completed';

-- 3) Pontos automáticos em novas indicações
-- Usa valores configuráveis em site_settings:
--   'referral_bonus_points' (default 100) para o indicador
--   'referred_bonus_points' (default 50) para o indicado

create or replace function public.handle_new_referral_points()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
declare
  ref_points int := 100;
  referred_points int := 50;
  tmp numeric;
begin
  -- Lê bônus do indicador (se existir)
  select
    case
      when jsonb_typeof(value) = 'number' then round((value::text)::numeric)
      when jsonb_typeof(value) = 'string' then round(replace(value::text,'"','')::numeric)
      else null
    end
  into tmp
  from public.site_settings
  where key = 'referral_bonus_points'
  limit 1;

  if tmp is not null then
    ref_points := greatest(0, tmp::int);
  end if;

  -- Lê bônus do indicado (se existir)
  select
    case
      when jsonb_typeof(value) = 'number' then round((value::text)::numeric)
      when jsonb_typeof(value) = 'string' then round(replace(value::text,'"','')::numeric)
      else null
    end
  into tmp
  from public.site_settings
  where key = 'referred_bonus_points'
  limit 1;

  if tmp is not null then
    referred_points := greatest(0, tmp::int);
  end if;

  -- Cria lançamentos para ambos
  insert into public.user_points_ledger (user_id, points, reason)
  values (new.referrer_id, ref_points, 'referral_bonus');

  insert into public.user_points_ledger (user_id, points, reason)
  values (new.referred_id, referred_points, 'referred_bonus');

  return new;
end;
$$;

drop trigger if exists trg_points_on_new_referral on public.referrals;

create trigger trg_points_on_new_referral
after insert on public.referrals
for each row execute function public.handle_new_referral_points();

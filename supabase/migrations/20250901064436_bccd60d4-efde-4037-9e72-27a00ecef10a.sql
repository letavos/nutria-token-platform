
-- Corrigir índices únicos e triggers para sistema de pontos
-- 1. Índice único em user_missions para evitar duplicatas
CREATE UNIQUE INDEX IF NOT EXISTS idx_user_missions_unique 
ON public.user_missions (user_id, mission_id);

-- 2. Índice único em referrals para evitar duplicatas
CREATE UNIQUE INDEX IF NOT EXISTS idx_referrals_unique 
ON public.referrals (referrer_id, referred_id);

-- 3. Criar bucket para imagens de NFTs
INSERT INTO storage.buckets (id, name, public)
VALUES ('nft-images', 'nft-images', true)
ON CONFLICT (id) DO NOTHING;

-- 4. RLS policy para bucket de NFTs
CREATE POLICY "Admins can upload NFT images" ON storage.objects
FOR INSERT TO authenticated
WITH CHECK (
  bucket_id = 'nft-images' AND
  has_role(auth.uid(), 'admin'::app_role)
);

CREATE POLICY "Anyone can view NFT images" ON storage.objects
FOR SELECT TO public
USING (bucket_id = 'nft-images');

-- 5. Corrigir trigger de pontos por missão (evitar duplicatas)
CREATE OR REPLACE FUNCTION public.handle_mission_completion_points()
RETURNS trigger
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path TO 'public'
AS $function$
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

    -- Lê multiplicador opcional em site_settings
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
$function$;

-- 6. Trigger para somar pontos automaticamente em user_points_ledger
CREATE OR REPLACE TRIGGER trigger_mission_completion_points
  AFTER UPDATE ON public.user_missions
  FOR EACH ROW
  EXECUTE FUNCTION public.handle_mission_completion_points();

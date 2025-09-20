
-- Verificar e corrigir triggers para referência e pontos
-- Primeiro, vamos garantir que os triggers existem e funcionam corretamente

-- Recriar trigger para novos usuários que garante criação do perfil
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS trigger
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path TO 'public'
AS $function$
BEGIN
  -- Criar perfil do usuário
  INSERT INTO public.profiles (id, email, username)
  VALUES (
    NEW.id,
    NEW.email,
    COALESCE(NEW.raw_user_meta_data ->> 'username', NEW.email)
  );
  
  -- Dar role padrão de usuário
  INSERT INTO public.user_roles (user_id, role)
  VALUES (NEW.id, 'user');
  
  -- Se tem código de referência nos metadados, processar referência
  IF NEW.raw_user_meta_data ->> 'referral_code' IS NOT NULL THEN
    -- Executar lógica de referência com delay para garantir que o perfil foi criado
    PERFORM pg_notify('process_referral', json_build_object(
      'new_user_id', NEW.id,
      'referral_code', NEW.raw_user_meta_data ->> 'referral_code'
    )::text);
  END IF;
  
  RETURN NEW;
END;
$function$;

-- Recriar trigger para processar referências
CREATE OR REPLACE FUNCTION public.handle_new_referral_points()
RETURNS trigger
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path TO 'public'
AS $function$
declare
  ref_points int := 100;
  referred_points int := 50;
begin
  -- Dar pontos para o usuário que indicou (referrer)
  INSERT INTO public.user_points_ledger (user_id, points, reason)
  VALUES (NEW.referrer_id, ref_points, 'referral_bonus');

  -- Dar pontos para o usuário indicado (referred)
  INSERT INTO public.user_points_ledger (user_id, points, reason)
  VALUES (NEW.referred_id, referred_points, 'referred_bonus');

  return NEW;
end;
$function$;

-- Recriar trigger para pontos de missão
CREATE OR REPLACE FUNCTION public.handle_mission_completion_points()
RETURNS trigger
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path TO 'public'
AS $function$
declare
  mission_points int;
begin
  -- Só quando status muda para 'completed'
  IF NEW.status = 'completed' AND (OLD.status IS NULL OR OLD.status != 'completed') THEN
    -- Buscar pontos da missão
    SELECT points INTO mission_points
    FROM public.missions
    WHERE id = NEW.mission_id;

    -- Se encontrou a missão e tem pontos
    IF mission_points IS NOT NULL AND mission_points > 0 THEN
      -- Verificar se já não deu pontos para essa missão
      IF NOT EXISTS (
        SELECT 1
        FROM public.user_points_ledger
        WHERE user_id = NEW.user_id
          AND mission_id = NEW.mission_id
          AND reason = 'mission_completed'
      ) THEN
        -- Adicionar pontos
        INSERT INTO public.user_points_ledger (user_id, points, reason, mission_id)
        VALUES (NEW.user_id, mission_points, 'mission_completed', NEW.mission_id);
      END IF;
    END IF;
  END IF;

  RETURN NEW;
end;
$function$;

-- Garantir que os triggers estão ativos
DROP TRIGGER IF EXISTS on_auth_user_created ON auth.users;
CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE PROCEDURE public.handle_new_user();

DROP TRIGGER IF EXISTS on_referral_created ON public.referrals;
CREATE TRIGGER on_referral_created
  AFTER INSERT ON public.referrals
  FOR EACH ROW EXECUTE PROCEDURE public.handle_new_referral_points();

DROP TRIGGER IF EXISTS on_mission_completed ON public.user_missions;
CREATE TRIGGER on_mission_completed
  AFTER UPDATE ON public.user_missions
  FOR EACH ROW EXECUTE PROCEDURE public.handle_mission_completion_points();

-- Função para processar referência manualmente (caso necessário)
CREATE OR REPLACE FUNCTION public.process_referral_manually(referral_code_param text, new_user_id_param uuid)
RETURNS boolean
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path TO 'public'
AS $function$
declare
  referrer_user_id uuid;
begin
  -- Encontrar o usuário que possui o código de referência
  SELECT id INTO referrer_user_id
  FROM public.profiles
  WHERE referral_code = referral_code_param
  LIMIT 1;
  
  -- Se encontrou o referrer
  IF referrer_user_id IS NOT NULL THEN
    -- Criar registro de referência (se não existe)
    INSERT INTO public.referrals (referrer_id, referred_id)
    VALUES (referrer_user_id, new_user_id_param)
    ON CONFLICT DO NOTHING;
    
    -- Atualizar perfil do usuário referido
    UPDATE public.profiles
    SET referred_by = referrer_user_id
    WHERE id = new_user_id_param;
    
    RETURN true;
  END IF;
  
  RETURN false;
end;
$function$;

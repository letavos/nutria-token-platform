
-- 1) Adicionar campos de wallet ao perfil do usuário
ALTER TABLE public.profiles
  ADD COLUMN IF NOT EXISTS wallet_address text,
  ADD COLUMN IF NOT EXISTS wallet_verified boolean DEFAULT false,
  ADD COLUMN IF NOT EXISTS wallet_signature text,
  ADD COLUMN IF NOT EXISTS wallet_signature_message text,
  ADD COLUMN IF NOT EXISTS wallet_provider text;

-- 2) Garantir unicidade de wallet (um endereço só pode estar vinculado a um perfil)
CREATE UNIQUE INDEX IF NOT EXISTS profiles_wallet_address_unique
  ON public.profiles (wallet_address)
  WHERE wallet_address IS NOT NULL;

-- Observações:
-- - As políticas RLS de UPDATE já permitem que cada usuário atualize seu próprio profile,
--   portanto não é necessário criar novas políticas.
-- - Com esses campos poderemos salvar apenas o endereço (caso o usuário prefira)
--   ou armazenar também uma assinatura (quando disponível).

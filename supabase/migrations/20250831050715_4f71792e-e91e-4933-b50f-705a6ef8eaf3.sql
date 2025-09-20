
-- Create enum types
CREATE TYPE public.app_role AS ENUM ('admin', 'user');
CREATE TYPE public.mission_type AS ENUM ('twitter', 'telegram', 'galxe', 'notion', 'onchain', 'custom');
CREATE TYPE public.mission_status AS ENUM ('pending', 'completed', 'verified');

-- Create profiles table
CREATE TABLE public.profiles (
  id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  username TEXT UNIQUE,
  email TEXT,
  referral_code TEXT UNIQUE DEFAULT encode(gen_random_bytes(6), 'base64'),
  referred_by UUID REFERENCES public.profiles(id),
  total_points INTEGER DEFAULT 0,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT now()
);

-- Create user roles table
CREATE TABLE public.user_roles (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL,
  role app_role NOT NULL,
  UNIQUE (user_id, role)
);

-- Create user points ledger
CREATE TABLE public.user_points_ledger (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES public.profiles(id) ON DELETE CASCADE NOT NULL,
  points INTEGER NOT NULL,
  reason TEXT NOT NULL,
  mission_id UUID,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT now()
);

-- Create missions table
CREATE TABLE public.missions (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  title JSONB NOT NULL, -- {"pt": "Título", "en": "Title"}
  description JSONB NOT NULL,
  type mission_type NOT NULL,
  points INTEGER NOT NULL DEFAULT 0,
  url TEXT,
  verification_data JSONB, -- Store API keys, contract addresses, etc
  is_active BOOLEAN DEFAULT true,
  is_daily BOOLEAN DEFAULT false,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT now()
);

-- Create user missions table (track user progress)
CREATE TABLE public.user_missions (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES public.profiles(id) ON DELETE CASCADE NOT NULL,
  mission_id UUID REFERENCES public.missions(id) ON DELETE CASCADE NOT NULL,
  status mission_status DEFAULT 'pending',
  completed_at TIMESTAMP WITH TIME ZONE,
  last_attempt TIMESTAMP WITH TIME ZONE DEFAULT now(),
  UNIQUE (user_id, mission_id)
);

-- Create referrals table
CREATE TABLE public.referrals (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  referrer_id UUID REFERENCES public.profiles(id) ON DELETE CASCADE NOT NULL,
  referred_id UUID REFERENCES public.profiles(id) ON DELETE CASCADE NOT NULL,
  points_earned INTEGER DEFAULT 0,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT now(),
  UNIQUE (referrer_id, referred_id)
);

-- Create site settings table
CREATE TABLE public.site_settings (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  key TEXT UNIQUE NOT NULL,
  value JSONB NOT NULL,
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT now()
);

-- Create presale settings table
CREATE TABLE public.presale_settings (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  is_active BOOLEAN DEFAULT false,
  title JSONB NOT NULL,
  description JSONB NOT NULL,
  start_date TIMESTAMP WITH TIME ZONE,
  end_date TIMESTAMP WITH TIME ZONE,
  total_supply BIGINT NOT NULL,
  sold_amount BIGINT DEFAULT 0,
  contract_address TEXT,
  contract_abi JSONB,
  rpc_url TEXT,
  chain_id INTEGER,
  use_thirdweb BOOLEAN DEFAULT false,
  thirdweb_client_id TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT now()
);

-- Create presale tokens (tokens that can be used to buy)
CREATE TABLE public.presale_tokens (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  presale_id UUID REFERENCES public.presale_settings(id) ON DELETE CASCADE NOT NULL,
  symbol TEXT NOT NULL,
  name TEXT NOT NULL,
  contract_address TEXT NOT NULL,
  decimals INTEGER NOT NULL DEFAULT 18,
  price_per_token DECIMAL(20,8) NOT NULL, -- Price in USD
  is_active BOOLEAN DEFAULT true,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT now()
);

-- Create presale purchases table
CREATE TABLE public.presale_purchases (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES public.profiles(id) ON DELETE CASCADE NOT NULL,
  presale_id UUID REFERENCES public.presale_settings(id) ON DELETE CASCADE NOT NULL,
  payment_token_id UUID REFERENCES public.presale_tokens(id) NOT NULL,
  amount_paid DECIMAL(20,8) NOT NULL,
  tokens_received DECIMAL(20,8) NOT NULL,
  transaction_hash TEXT,
  status TEXT DEFAULT 'pending', -- pending, completed, failed
  created_at TIMESTAMP WITH TIME ZONE DEFAULT now()
);

-- Create content tables for admin management
CREATE TABLE public.faqs (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  question JSONB NOT NULL,
  answer JSONB NOT NULL,
  order_index INTEGER DEFAULT 0,
  is_active BOOLEAN DEFAULT true,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT now()
);

CREATE TABLE public.benefits (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  title JSONB NOT NULL,
  description JSONB NOT NULL,
  icon TEXT,
  order_index INTEGER DEFAULT 0,
  is_active BOOLEAN DEFAULT true,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT now()
);

CREATE TABLE public.tokenomics (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  label JSONB NOT NULL,
  percentage DECIMAL(5,2) NOT NULL,
  color TEXT NOT NULL,
  order_index INTEGER DEFAULT 0,
  is_active BOOLEAN DEFAULT true,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT now()
);

CREATE TABLE public.roadmap_phases (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  title JSONB NOT NULL,
  description JSONB NOT NULL,
  status TEXT DEFAULT 'upcoming', -- completed, current, upcoming
  icon TEXT,
  order_index INTEGER DEFAULT 0,
  is_active BOOLEAN DEFAULT true,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT now()
);

CREATE TABLE public.nft_collections (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name JSONB NOT NULL,
  description JSONB NOT NULL,
  rarity TEXT NOT NULL, -- normal, gold, sapphire, platinum
  image_url TEXT,
  order_index INTEGER DEFAULT 0,
  is_active BOOLEAN DEFAULT true,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT now()
);

CREATE TABLE public.community_links (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name JSONB NOT NULL,
  url TEXT NOT NULL,
  icon TEXT NOT NULL,
  color TEXT,
  order_index INTEGER DEFAULT 0,
  is_active BOOLEAN DEFAULT true,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT now()
);

-- Enable Row Level Security
ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.user_roles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.user_points_ledger ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.missions ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.user_missions ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.referrals ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.site_settings ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.presale_settings ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.presale_tokens ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.presale_purchases ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.faqs ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.benefits ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.tokenomics ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.roadmap_phases ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.nft_collections ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.community_links ENABLE ROW LEVEL SECURITY;

-- Create security definer function for role checking
CREATE OR REPLACE FUNCTION public.has_role(_user_id UUID, _role app_role)
RETURNS BOOLEAN
LANGUAGE sql
STABLE
SECURITY DEFINER
AS $$
  SELECT EXISTS (
    SELECT 1
    FROM public.user_roles
    WHERE user_id = _user_id
      AND role = _role
  )
$$;

-- Create RLS policies

-- Profiles policies
CREATE POLICY "Users can view their own profile" ON public.profiles
  FOR SELECT USING (auth.uid() = id);

CREATE POLICY "Users can update their own profile" ON public.profiles
  FOR UPDATE USING (auth.uid() = id);

CREATE POLICY "Admins can view all profiles" ON public.profiles
  FOR ALL USING (public.has_role(auth.uid(), 'admin'));

-- User roles policies  
CREATE POLICY "Users can view their own roles" ON public.user_roles
  FOR SELECT USING (auth.uid() = user_id);

CREATE POLICY "Admins can manage all roles" ON public.user_roles
  FOR ALL USING (public.has_role(auth.uid(), 'admin'));

-- User points ledger policies
CREATE POLICY "Users can view their own points" ON public.user_points_ledger
  FOR SELECT USING (user_id = (SELECT id FROM public.profiles WHERE id = auth.uid()));

CREATE POLICY "Admins can manage all points" ON public.user_points_ledger
  FOR ALL USING (public.has_role(auth.uid(), 'admin'));

-- Missions policies (everyone can read, only admins can modify)
CREATE POLICY "Anyone can view active missions" ON public.missions
  FOR SELECT USING (is_active = true);

CREATE POLICY "Admins can manage missions" ON public.missions
  FOR ALL USING (public.has_role(auth.uid(), 'admin'));

-- User missions policies
CREATE POLICY "Users can view their own mission progress" ON public.user_missions
  FOR SELECT USING (user_id = (SELECT id FROM public.profiles WHERE id = auth.uid()));

CREATE POLICY "Users can update their own mission progress" ON public.user_missions
  FOR INSERT WITH CHECK (user_id = (SELECT id FROM public.profiles WHERE id = auth.uid()));

CREATE POLICY "Users can update their mission status" ON public.user_missions
  FOR UPDATE USING (user_id = (SELECT id FROM public.profiles WHERE id = auth.uid()));

CREATE POLICY "Admins can manage all user missions" ON public.user_missions
  FOR ALL USING (public.has_role(auth.uid(), 'admin'));

-- Referrals policies
CREATE POLICY "Users can view their referrals" ON public.referrals
  FOR SELECT USING (
    referrer_id = (SELECT id FROM public.profiles WHERE id = auth.uid()) OR
    referred_id = (SELECT id FROM public.profiles WHERE id = auth.uid())
  );

CREATE POLICY "System can create referrals" ON public.referrals
  FOR INSERT WITH CHECK (true);

CREATE POLICY "Admins can manage referrals" ON public.referrals
  FOR ALL USING (public.has_role(auth.uid(), 'admin'));

-- Content tables policies (public read, admin write)
CREATE POLICY "Anyone can read site settings" ON public.site_settings FOR SELECT USING (true);
CREATE POLICY "Admins can manage site settings" ON public.site_settings FOR ALL USING (public.has_role(auth.uid(), 'admin'));

CREATE POLICY "Anyone can read presale settings" ON public.presale_settings FOR SELECT USING (true);
CREATE POLICY "Admins can manage presale settings" ON public.presale_settings FOR ALL USING (public.has_role(auth.uid(), 'admin'));

CREATE POLICY "Anyone can read presale tokens" ON public.presale_tokens FOR SELECT USING (true);
CREATE POLICY "Admins can manage presale tokens" ON public.presale_tokens FOR ALL USING (public.has_role(auth.uid(), 'admin'));

CREATE POLICY "Users can view their purchases" ON public.presale_purchases
  FOR SELECT USING (user_id = (SELECT id FROM public.profiles WHERE id = auth.uid()));
CREATE POLICY "Users can create purchases" ON public.presale_purchases
  FOR INSERT WITH CHECK (user_id = (SELECT id FROM public.profiles WHERE id = auth.uid()));
CREATE POLICY "Admins can manage all purchases" ON public.presale_purchases
  FOR ALL USING (public.has_role(auth.uid(), 'admin'));

-- Content policies (public read, admin write)
CREATE POLICY "Anyone can read faqs" ON public.faqs FOR SELECT USING (is_active = true);
CREATE POLICY "Admins can manage faqs" ON public.faqs FOR ALL USING (public.has_role(auth.uid(), 'admin'));

CREATE POLICY "Anyone can read benefits" ON public.benefits FOR SELECT USING (is_active = true);
CREATE POLICY "Admins can manage benefits" ON public.benefits FOR ALL USING (public.has_role(auth.uid(), 'admin'));

CREATE POLICY "Anyone can read tokenomics" ON public.tokenomics FOR SELECT USING (is_active = true);
CREATE POLICY "Admins can manage tokenomics" ON public.tokenomics FOR ALL USING (public.has_role(auth.uid(), 'admin'));

CREATE POLICY "Anyone can read roadmap" ON public.roadmap_phases FOR SELECT USING (is_active = true);
CREATE POLICY "Admins can manage roadmap" ON public.roadmap_phases FOR ALL USING (public.has_role(auth.uid(), 'admin'));

CREATE POLICY "Anyone can read nfts" ON public.nft_collections FOR SELECT USING (is_active = true);
CREATE POLICY "Admins can manage nfts" ON public.nft_collections FOR ALL USING (public.has_role(auth.uid(), 'admin'));

CREATE POLICY "Anyone can read community links" ON public.community_links FOR SELECT USING (is_active = true);
CREATE POLICY "Admins can manage community links" ON public.community_links FOR ALL USING (public.has_role(auth.uid(), 'admin'));

-- Create triggers for updated_at timestamps
CREATE OR REPLACE FUNCTION public.handle_updated_at()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = now();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Add triggers
CREATE TRIGGER handle_profiles_updated_at BEFORE UPDATE ON public.profiles FOR EACH ROW EXECUTE FUNCTION public.handle_updated_at();
CREATE TRIGGER handle_missions_updated_at BEFORE UPDATE ON public.missions FOR EACH ROW EXECUTE FUNCTION public.handle_updated_at();
CREATE TRIGGER handle_presale_settings_updated_at BEFORE UPDATE ON public.presale_settings FOR EACH ROW EXECUTE FUNCTION public.handle_updated_at();
CREATE TRIGGER handle_faqs_updated_at BEFORE UPDATE ON public.faqs FOR EACH ROW EXECUTE FUNCTION public.handle_updated_at();
CREATE TRIGGER handle_benefits_updated_at BEFORE UPDATE ON public.benefits FOR EACH ROW EXECUTE FUNCTION public.handle_updated_at();
CREATE TRIGGER handle_tokenomics_updated_at BEFORE UPDATE ON public.tokenomics FOR EACH ROW EXECUTE FUNCTION public.handle_updated_at();
CREATE TRIGGER handle_roadmap_updated_at BEFORE UPDATE ON public.roadmap_phases FOR EACH ROW EXECUTE FUNCTION public.handle_updated_at();
CREATE TRIGGER handle_nfts_updated_at BEFORE UPDATE ON public.nft_collections FOR EACH ROW EXECUTE FUNCTION public.handle_updated_at();
CREATE TRIGGER handle_community_updated_at BEFORE UPDATE ON public.community_links FOR EACH ROW EXECUTE FUNCTION public.handle_updated_at();

-- Function to handle new user registration
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS TRIGGER
LANGUAGE plpgsql
SECURITY DEFINER SET search_path = public
AS $$
BEGIN
  INSERT INTO public.profiles (id, email, username)
  VALUES (
    NEW.id,
    NEW.email,
    COALESCE(NEW.raw_user_meta_data ->> 'username', NEW.email)
  );
  
  -- Give default user role
  INSERT INTO public.user_roles (user_id, role)
  VALUES (NEW.id, 'user');
  
  RETURN NEW;
END;
$$;

-- Trigger for new user registration
CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE PROCEDURE public.handle_new_user();

-- Function to update total points when ledger changes
CREATE OR REPLACE FUNCTION public.update_user_total_points()
RETURNS TRIGGER
LANGUAGE plpgsql
AS $$
BEGIN
  UPDATE public.profiles
  SET total_points = (
    SELECT COALESCE(SUM(points), 0)
    FROM public.user_points_ledger
    WHERE user_id = NEW.user_id
  )
  WHERE id = NEW.user_id;
  
  RETURN NEW;
END;
$$;

-- Trigger to update total points
CREATE TRIGGER update_total_points_trigger
  AFTER INSERT ON public.user_points_ledger
  FOR EACH ROW EXECUTE FUNCTION public.update_user_total_points();

-- Insert initial site settings
INSERT INTO public.site_settings (key, value) VALUES
('site_title', '{"pt": "Nutria Token", "en": "Nutria Token"}'),
('site_description', '{"pt": "O token que alimenta o futuro", "en": "The token that feeds the future"}'),
('site_logo', '"/placeholder.svg"'),
('primary_color', '"#3BA55C"'),
('secondary_color', '"#F7931A"'),
('social_twitter', '"https://twitter.com/nutria_token"'),
('social_telegram', '"https://t.me/nutria_token"'),
('social_discord', '"https://discord.gg/nutria"');

-- Insert sample data
INSERT INTO public.faqs (question, answer, order_index) VALUES
('{"pt": "O que é o Nutria Token?", "en": "What is Nutria Token?"}', '{"pt": "Uma criptomoeda com propósito social", "en": "A cryptocurrency with social purpose"}', 1),
('{"pt": "Como funciona o airdrop?", "en": "How does the airdrop work?"}', '{"pt": "Complete missões para ganhar pontos", "en": "Complete missions to earn points"}', 2);

INSERT INTO public.benefits (title, description, icon, order_index) VALUES
('{"pt": "Combate à Fome", "en": "Fight Hunger"}', '{"pt": "Parte dos lucros alimenta quem mais precisa", "en": "Part of profits feeds those most in need"}', 'heart', 1),
('{"pt": "Baixo Custo", "en": "Low Cost"}', '{"pt": "Taxas reduzidas na rede Polygon", "en": "Reduced fees on Polygon network"}', 'dollar-sign', 2);

INSERT INTO public.tokenomics (label, percentage, color, order_index) VALUES
('{"pt": "Airdrop & Comunidade", "en": "Airdrop & Community"}', 30.00, '#3BA55C', 1),
('{"pt": "Liquidez & Listagens", "en": "Liquidity & Listings"}', 25.00, '#F7931A', 2),
('{"pt": "Desenvolvimento", "en": "Development"}', 20.00, '#6A0DAD', 3),
('{"pt": "Reserva Estratégica", "en": "Strategic Reserve"}', 15.00, '#FFD700', 4),
('{"pt": "Doações Sociais", "en": "Social Donations"}', 10.00, '#E5E4E2', 5);

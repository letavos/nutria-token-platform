
import { Json } from '@/integrations/supabase/types';

export interface LocalizedText {
  pt: string;
  en: string;
}

// Utility function to safely convert Json to LocalizedText
export const jsonToLocalizedText = (json: Json): LocalizedText => {
  if (typeof json === 'object' && json !== null && !Array.isArray(json)) {
    const obj = json as { [key: string]: Json };
    return {
      pt: typeof obj.pt === 'string' ? obj.pt : '',
      en: typeof obj.en === 'string' ? obj.en : ''
    };
  }
  return { pt: '', en: '' };
};

// Utility function to convert LocalizedText to Json
export const localizedTextToJson = (text: LocalizedText): Json => {
  return {
    pt: text.pt,
    en: text.en
  } as Json;
};

export interface FAQ {
  id?: string;
  question: LocalizedText;
  answer: LocalizedText;
  order_index: number;
  is_active: boolean;
  created_at?: string;
  updated_at?: string;
}

export interface Benefit {
  id?: string;
  title: LocalizedText;
  description: LocalizedText;
  icon: string;
  order_index: number;
  is_active: boolean;
  created_at?: string;
  updated_at?: string;
}

export interface TokenomicsItem {
  id?: string;
  label: LocalizedText;
  percentage: number;
  color: string;
  order_index: number;
  is_active: boolean;
  created_at?: string;
  updated_at?: string;
}

export interface RoadmapPhase {
  id?: string;
  title: LocalizedText;
  description: LocalizedText;
  status: string;
  icon?: string;
  order_index: number;
  is_active: boolean;
  created_at?: string;
  updated_at?: string;
}

export interface NFTCollection {
  id?: string;
  name: LocalizedText;
  description: LocalizedText;
  rarity: string;
  image_url?: string;
  order_index: number;
  is_active: boolean;
  created_at?: string;
  updated_at?: string;
}

export interface CommunityLink {
  id?: string;
  name: LocalizedText;
  url: string;
  icon: string;
  color?: string;
  order_index: number;
  is_active: boolean;
  created_at?: string;
  updated_at?: string;
}

export interface Mission {
  id?: string;
  title: LocalizedText;
  description: LocalizedText;
  type: 'twitter' | 'telegram' | 'galxe' | 'notion' | 'onchain' | 'custom';
  points: number;
  url?: string;
  verification_data?: any;
  is_active: boolean;
  is_daily: boolean;
  created_at?: string;
  updated_at?: string;
}

export interface UserProfile {
  id: string;
  username?: string;
  email?: string;
  referral_code?: string;
  referred_by?: string;
  total_points: number;
  created_at: string;
  updated_at: string;
}

export interface PresaleSettings {
  id?: string;
  is_active: boolean;
  title: LocalizedText;
  description: LocalizedText;
  start_date?: string;
  end_date?: string;
  total_supply: number;
  sold_amount: number;
  contract_address?: string;
  contract_abi?: any;
  rpc_url?: string;
  chain_id?: number;
  use_thirdweb: boolean;
  thirdweb_client_id?: string;
  created_at?: string;
  updated_at?: string;
}

export interface PresaleToken {
  id?: string;
  presale_id?: string;
  symbol: string;
  name: string;
  contract_address: string;
  decimals: number;
  price_per_token: number;
  is_active: boolean;
  created_at?: string;
}

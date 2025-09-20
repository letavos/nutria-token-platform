export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export type Database = {
  // Allows to automatically instantiate createClient with right options
  // instead of createClient<Database, { PostgrestVersion: 'XX' }>(URL, KEY)
  __InternalSupabase: {
    PostgrestVersion: "13.0.4"
  }
  public: {
    Tables: {
      benefits: {
        Row: {
          created_at: string | null
          description: Json
          icon: string | null
          id: string
          is_active: boolean | null
          order_index: number | null
          title: Json
          updated_at: string | null
        }
        Insert: {
          created_at?: string | null
          description: Json
          icon?: string | null
          id?: string
          is_active?: boolean | null
          order_index?: number | null
          title: Json
          updated_at?: string | null
        }
        Update: {
          created_at?: string | null
          description?: Json
          icon?: string | null
          id?: string
          is_active?: boolean | null
          order_index?: number | null
          title?: Json
          updated_at?: string | null
        }
        Relationships: []
      }
      community_links: {
        Row: {
          color: string | null
          created_at: string | null
          icon: string
          id: string
          is_active: boolean | null
          name: Json
          order_index: number | null
          updated_at: string | null
          url: string
        }
        Insert: {
          color?: string | null
          created_at?: string | null
          icon: string
          id?: string
          is_active?: boolean | null
          name: Json
          order_index?: number | null
          updated_at?: string | null
          url: string
        }
        Update: {
          color?: string | null
          created_at?: string | null
          icon?: string
          id?: string
          is_active?: boolean | null
          name?: Json
          order_index?: number | null
          updated_at?: string | null
          url?: string
        }
        Relationships: []
      }
      faqs: {
        Row: {
          answer: Json
          created_at: string | null
          id: string
          is_active: boolean | null
          order_index: number | null
          question: Json
          updated_at: string | null
        }
        Insert: {
          answer: Json
          created_at?: string | null
          id?: string
          is_active?: boolean | null
          order_index?: number | null
          question: Json
          updated_at?: string | null
        }
        Update: {
          answer?: Json
          created_at?: string | null
          id?: string
          is_active?: boolean | null
          order_index?: number | null
          question?: Json
          updated_at?: string | null
        }
        Relationships: []
      }
      missions: {
        Row: {
          created_at: string | null
          description: Json
          id: string
          is_active: boolean | null
          is_daily: boolean | null
          points: number
          title: Json
          type: Database["public"]["Enums"]["mission_type"]
          updated_at: string | null
          url: string | null
          verification_data: Json | null
        }
        Insert: {
          created_at?: string | null
          description: Json
          id?: string
          is_active?: boolean | null
          is_daily?: boolean | null
          points?: number
          title: Json
          type: Database["public"]["Enums"]["mission_type"]
          updated_at?: string | null
          url?: string | null
          verification_data?: Json | null
        }
        Update: {
          created_at?: string | null
          description?: Json
          id?: string
          is_active?: boolean | null
          is_daily?: boolean | null
          points?: number
          title?: Json
          type?: Database["public"]["Enums"]["mission_type"]
          updated_at?: string | null
          url?: string | null
          verification_data?: Json | null
        }
        Relationships: []
      }
      nft_collections: {
        Row: {
          created_at: string | null
          description: Json
          id: string
          image_url: string | null
          is_active: boolean | null
          name: Json
          order_index: number | null
          rarity: string
          updated_at: string | null
        }
        Insert: {
          created_at?: string | null
          description: Json
          id?: string
          image_url?: string | null
          is_active?: boolean | null
          name: Json
          order_index?: number | null
          rarity: string
          updated_at?: string | null
        }
        Update: {
          created_at?: string | null
          description?: Json
          id?: string
          image_url?: string | null
          is_active?: boolean | null
          name?: Json
          order_index?: number | null
          rarity?: string
          updated_at?: string | null
        }
        Relationships: []
      }
      presale_purchases: {
        Row: {
          amount_paid: number
          created_at: string | null
          id: string
          payment_token_id: string
          presale_id: string
          status: string | null
          tokens_received: number
          transaction_hash: string | null
          user_id: string
        }
        Insert: {
          amount_paid: number
          created_at?: string | null
          id?: string
          payment_token_id: string
          presale_id: string
          status?: string | null
          tokens_received: number
          transaction_hash?: string | null
          user_id: string
        }
        Update: {
          amount_paid?: number
          created_at?: string | null
          id?: string
          payment_token_id?: string
          presale_id?: string
          status?: string | null
          tokens_received?: number
          transaction_hash?: string | null
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "presale_purchases_payment_token_id_fkey"
            columns: ["payment_token_id"]
            isOneToOne: false
            referencedRelation: "presale_tokens"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "presale_purchases_presale_id_fkey"
            columns: ["presale_id"]
            isOneToOne: false
            referencedRelation: "presale_settings"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "presale_purchases_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      presale_settings: {
        Row: {
          chain_id: number | null
          contract_abi: Json | null
          contract_address: string | null
          created_at: string | null
          description: Json
          end_date: string | null
          id: string
          is_active: boolean | null
          rpc_url: string | null
          sold_amount: number | null
          start_date: string | null
          thirdweb_client_id: string | null
          title: Json
          total_supply: number
          updated_at: string | null
          use_thirdweb: boolean | null
        }
        Insert: {
          chain_id?: number | null
          contract_abi?: Json | null
          contract_address?: string | null
          created_at?: string | null
          description: Json
          end_date?: string | null
          id?: string
          is_active?: boolean | null
          rpc_url?: string | null
          sold_amount?: number | null
          start_date?: string | null
          thirdweb_client_id?: string | null
          title: Json
          total_supply: number
          updated_at?: string | null
          use_thirdweb?: boolean | null
        }
        Update: {
          chain_id?: number | null
          contract_abi?: Json | null
          contract_address?: string | null
          created_at?: string | null
          description?: Json
          end_date?: string | null
          id?: string
          is_active?: boolean | null
          rpc_url?: string | null
          sold_amount?: number | null
          start_date?: string | null
          thirdweb_client_id?: string | null
          title?: Json
          total_supply?: number
          updated_at?: string | null
          use_thirdweb?: boolean | null
        }
        Relationships: []
      }
      presale_tokens: {
        Row: {
          contract_address: string
          created_at: string | null
          decimals: number
          id: string
          is_active: boolean | null
          name: string
          presale_id: string
          price_per_token: number
          symbol: string
        }
        Insert: {
          contract_address: string
          created_at?: string | null
          decimals?: number
          id?: string
          is_active?: boolean | null
          name: string
          presale_id: string
          price_per_token: number
          symbol: string
        }
        Update: {
          contract_address?: string
          created_at?: string | null
          decimals?: number
          id?: string
          is_active?: boolean | null
          name?: string
          presale_id?: string
          price_per_token?: number
          symbol?: string
        }
        Relationships: [
          {
            foreignKeyName: "presale_tokens_presale_id_fkey"
            columns: ["presale_id"]
            isOneToOne: false
            referencedRelation: "presale_settings"
            referencedColumns: ["id"]
          },
        ]
      }
      profiles: {
        Row: {
          created_at: string | null
          email: string | null
          id: string
          referral_code: string | null
          referred_by: string | null
          total_points: number | null
          updated_at: string | null
          username: string | null
          wallet_address: string | null
          wallet_provider: string | null
          wallet_signature: string | null
          wallet_signature_message: string | null
          wallet_verified: boolean | null
        }
        Insert: {
          created_at?: string | null
          email?: string | null
          id: string
          referral_code?: string | null
          referred_by?: string | null
          total_points?: number | null
          updated_at?: string | null
          username?: string | null
          wallet_address?: string | null
          wallet_provider?: string | null
          wallet_signature?: string | null
          wallet_signature_message?: string | null
          wallet_verified?: boolean | null
        }
        Update: {
          created_at?: string | null
          email?: string | null
          id?: string
          referral_code?: string | null
          referred_by?: string | null
          total_points?: number | null
          updated_at?: string | null
          username?: string | null
          wallet_address?: string | null
          wallet_provider?: string | null
          wallet_signature?: string | null
          wallet_signature_message?: string | null
          wallet_verified?: boolean | null
        }
        Relationships: [
          {
            foreignKeyName: "profiles_referred_by_fkey"
            columns: ["referred_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      referrals: {
        Row: {
          created_at: string | null
          id: string
          points_earned: number | null
          referred_id: string
          referrer_id: string
        }
        Insert: {
          created_at?: string | null
          id?: string
          points_earned?: number | null
          referred_id: string
          referrer_id: string
        }
        Update: {
          created_at?: string | null
          id?: string
          points_earned?: number | null
          referred_id?: string
          referrer_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "referrals_referred_id_fkey"
            columns: ["referred_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "referrals_referrer_id_fkey"
            columns: ["referrer_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      roadmap_phases: {
        Row: {
          created_at: string | null
          description: Json
          icon: string | null
          id: string
          is_active: boolean | null
          order_index: number | null
          status: string | null
          title: Json
          updated_at: string | null
        }
        Insert: {
          created_at?: string | null
          description: Json
          icon?: string | null
          id?: string
          is_active?: boolean | null
          order_index?: number | null
          status?: string | null
          title: Json
          updated_at?: string | null
        }
        Update: {
          created_at?: string | null
          description?: Json
          icon?: string | null
          id?: string
          is_active?: boolean | null
          order_index?: number | null
          status?: string | null
          title?: Json
          updated_at?: string | null
        }
        Relationships: []
      }
      site_settings: {
        Row: {
          id: string
          key: string
          updated_at: string | null
          value: Json
        }
        Insert: {
          id?: string
          key: string
          updated_at?: string | null
          value: Json
        }
        Update: {
          id?: string
          key?: string
          updated_at?: string | null
          value?: Json
        }
        Relationships: []
      }
      tokenomics: {
        Row: {
          color: string
          created_at: string | null
          id: string
          is_active: boolean | null
          label: Json
          order_index: number | null
          percentage: number
          updated_at: string | null
        }
        Insert: {
          color: string
          created_at?: string | null
          id?: string
          is_active?: boolean | null
          label: Json
          order_index?: number | null
          percentage: number
          updated_at?: string | null
        }
        Update: {
          color?: string
          created_at?: string | null
          id?: string
          is_active?: boolean | null
          label?: Json
          order_index?: number | null
          percentage?: number
          updated_at?: string | null
        }
        Relationships: []
      }
      user_missions: {
        Row: {
          completed_at: string | null
          id: string
          last_attempt: string | null
          mission_id: string
          status: Database["public"]["Enums"]["mission_status"] | null
          user_id: string
        }
        Insert: {
          completed_at?: string | null
          id?: string
          last_attempt?: string | null
          mission_id: string
          status?: Database["public"]["Enums"]["mission_status"] | null
          user_id: string
        }
        Update: {
          completed_at?: string | null
          id?: string
          last_attempt?: string | null
          mission_id?: string
          status?: Database["public"]["Enums"]["mission_status"] | null
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "user_missions_mission_id_fkey"
            columns: ["mission_id"]
            isOneToOne: false
            referencedRelation: "missions"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "user_missions_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      user_points_ledger: {
        Row: {
          created_at: string | null
          id: string
          mission_id: string | null
          points: number
          reason: string
          user_id: string
        }
        Insert: {
          created_at?: string | null
          id?: string
          mission_id?: string | null
          points: number
          reason: string
          user_id: string
        }
        Update: {
          created_at?: string | null
          id?: string
          mission_id?: string | null
          points?: number
          reason?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "user_points_ledger_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      user_roles: {
        Row: {
          id: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        Insert: {
          id?: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        Update: {
          id?: string
          role?: Database["public"]["Enums"]["app_role"]
          user_id?: string
        }
        Relationships: []
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      has_role: {
        Args: {
          _role: Database["public"]["Enums"]["app_role"]
          _user_id: string
        }
        Returns: boolean
      }
      process_referral_manually: {
        Args: { new_user_id_param: string; referral_code_param: string }
        Returns: boolean
      }
    }
    Enums: {
      app_role: "admin" | "user"
      mission_status: "pending" | "completed" | "verified"
      mission_type:
        | "twitter"
        | "telegram"
        | "galxe"
        | "notion"
        | "onchain"
        | "custom"
    }
    CompositeTypes: {
      [_ in never]: never
    }
  }
}

type DatabaseWithoutInternals = Omit<Database, "__InternalSupabase">

type DefaultSchema = DatabaseWithoutInternals[Extract<keyof Database, "public">]

export type Tables<
  DefaultSchemaTableNameOrOptions extends
    | keyof (DefaultSchema["Tables"] & DefaultSchema["Views"])
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
        DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])
    : never = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
      DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])[TableName] extends {
      Row: infer R
    }
    ? R
    : never
  : DefaultSchemaTableNameOrOptions extends keyof (DefaultSchema["Tables"] &
        DefaultSchema["Views"])
    ? (DefaultSchema["Tables"] &
        DefaultSchema["Views"])[DefaultSchemaTableNameOrOptions] extends {
        Row: infer R
      }
      ? R
      : never
    : never

export type TablesInsert<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Insert: infer I
    }
    ? I
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Insert: infer I
      }
      ? I
      : never
    : never

export type TablesUpdate<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Update: infer U
    }
    ? U
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Update: infer U
      }
      ? U
      : never
    : never

export type Enums<
  DefaultSchemaEnumNameOrOptions extends
    | keyof DefaultSchema["Enums"]
    | { schema: keyof DatabaseWithoutInternals },
  EnumName extends DefaultSchemaEnumNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"]
    : never = never,
> = DefaultSchemaEnumNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"][EnumName]
  : DefaultSchemaEnumNameOrOptions extends keyof DefaultSchema["Enums"]
    ? DefaultSchema["Enums"][DefaultSchemaEnumNameOrOptions]
    : never

export type CompositeTypes<
  PublicCompositeTypeNameOrOptions extends
    | keyof DefaultSchema["CompositeTypes"]
    | { schema: keyof DatabaseWithoutInternals },
  CompositeTypeName extends PublicCompositeTypeNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"]
    : never = never,
> = PublicCompositeTypeNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"][CompositeTypeName]
  : PublicCompositeTypeNameOrOptions extends keyof DefaultSchema["CompositeTypes"]
    ? DefaultSchema["CompositeTypes"][PublicCompositeTypeNameOrOptions]
    : never

export const Constants = {
  public: {
    Enums: {
      app_role: ["admin", "user"],
      mission_status: ["pending", "completed", "verified"],
      mission_type: [
        "twitter",
        "telegram",
        "galxe",
        "notion",
        "onchain",
        "custom",
      ],
    },
  },
} as const

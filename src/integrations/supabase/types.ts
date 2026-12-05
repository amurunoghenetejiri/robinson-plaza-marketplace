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
    PostgrestVersion: "17.1"
  }
  public: {
    Tables: {
      products: {
        Row: {
          brand: string | null
          category: string | null
          compare_at_ngn: number | null
          condition: string | null
          created_at: string
          description: string | null
          id: string
          image_url: string | null
          is_active: boolean
          is_draft: boolean | null
          is_featured: boolean
          name: string
          price_ngn: number
          shop_id: string
          slug: string
          specs: Json | null
          stock: number
          tags: string[] | null
          updated_at: string
          video_url: string | null
        }
        ComputedFields: never
        Insert: {
          brand?: string | null
          category?: string | null
          compare_at_ngn?: number | null
          condition?: string | null
          created_at?: string
          description?: string | null
          id?: string
          image_url?: string | null
          is_active?: boolean
          is_draft?: boolean | null
          is_featured?: boolean
          name: string
          price_ngn: number
          shop_id: string
          slug: string
          specs?: Json | null
          stock?: number
          tags?: string[] | null
          updated_at?: string
          video_url?: string | null
        }
        Update: {
          brand?: string | null
          category?: string | null
          compare_at_ngn?: number | null
          condition?: string | null
          created_at?: string
          description?: string | null
          id?: string
          image_url?: string | null
          is_active?: boolean
          is_draft?: boolean | null
          is_featured?: boolean
          name?: string
          price_ngn?: number
          shop_id?: string
          slug?: string
          specs?: Json | null
          stock?: number
          tags?: string[] | null
          updated_at?: string
          video_url?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "products_shop_id_fkey"
            columns: ["shop_id"]
            isOneToOne: false
            referencedRelation: "shops"
            referencedColumns: ["id"]
          },
        ]
      }
      profiles: {
        Row: {
          avatar_url: string | null
          created_at: string
          email: string | null
          full_name: string | null
          id: string
          phone: string | null
          role: Database["public"]["Enums"]["user_role"]
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          avatar_url?: string | null
          created_at?: string
          email?: string | null
          full_name?: string | null
          id: string
          phone?: string | null
          role?: Database["public"]["Enums"]["user_role"]
          updated_at?: string
        }
        Update: {
          avatar_url?: string | null
          created_at?: string
          email?: string | null
          full_name?: string | null
          id?: string
          phone?: string | null
          role?: Database["public"]["Enums"]["user_role"]
          updated_at?: string
        }
        Relationships: []
      }
      seller_notifications: {
        Row: {
          body: string | null
          created_at: string | null
          id: string
          is_read: boolean | null
          shop_id: string | null
          title: string
        }
        ComputedFields: never
        Insert: {
          body?: string | null
          created_at?: string | null
          id?: string
          is_read?: boolean | null
          shop_id?: string | null
          title: string
        }
        Update: {
          body?: string | null
          created_at?: string | null
          id?: string
          is_read?: boolean | null
          shop_id?: string | null
          title?: string
        }
        Relationships: [
          {
            foreignKeyName: "seller_notifications_shop_id_fkey"
            columns: ["shop_id"]
            isOneToOne: false
            referencedRelation: "shops"
            referencedColumns: ["id"]
          },
        ]
      }
      seller_orders: {
        Row: {
          amount_ngn: number
          created_at: string | null
          customer_name: string | null
          id: string
          product_id: string | null
          product_name: string | null
          shop_id: string | null
          status: string
        }
        ComputedFields: never
        Insert: {
          amount_ngn?: number
          created_at?: string | null
          customer_name?: string | null
          id: string
          product_id?: string | null
          product_name?: string | null
          shop_id?: string | null
          status?: string
        }
        Update: {
          amount_ngn?: number
          created_at?: string | null
          customer_name?: string | null
          id?: string
          product_id?: string | null
          product_name?: string | null
          shop_id?: string | null
          status?: string
        }
        Relationships: [
          {
            foreignKeyName: "seller_orders_shop_id_fkey"
            columns: ["shop_id"]
            isOneToOne: false
            referencedRelation: "shops"
            referencedColumns: ["id"]
          },
        ]
      }
      seller_product_meta: {
        Row: {
          colour: string | null
          is_draft: boolean | null
          product_id: string
          shop_id: string | null
          specs: Json | null
          stock: number
          tags: string[] | null
          updated_at: string | null
          video_url: string | null
        }
        ComputedFields: never
        Insert: {
          colour?: string | null
          is_draft?: boolean | null
          product_id: string
          shop_id?: string | null
          specs?: Json | null
          stock?: number
          tags?: string[] | null
          updated_at?: string | null
          video_url?: string | null
        }
        Update: {
          colour?: string | null
          is_draft?: boolean | null
          product_id?: string
          shop_id?: string | null
          specs?: Json | null
          stock?: number
          tags?: string[] | null
          updated_at?: string | null
          video_url?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "seller_product_meta_shop_id_fkey"
            columns: ["shop_id"]
            isOneToOne: false
            referencedRelation: "shops"
            referencedColumns: ["id"]
          },
        ]
      }
      shops: {
        Row: {
          address: string | null
          banner_image: string | null
          banner_url: string | null
          category: string | null
          cover_url: string | null
          created_at: string
          delivery_fee_ngn: number | null
          description: string | null
          id: string
          instagram_url: string | null
          is_active: boolean
          is_verified: boolean
          logo: string | null
          logo_url: string | null
          name: string
          owner_email: string | null
          owner_id: string | null
          owner_name: string | null
          phone: string | null
          rating: number | null
          section_order: string[] | null
          slug: string
          tiktok_url: string | null
          twitter_url: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          address?: string | null
          banner_image?: string | null
          banner_url?: string | null
          category?: string | null
          cover_url?: string | null
          created_at?: string
          delivery_fee_ngn?: number | null
          description?: string | null
          id?: string
          instagram_url?: string | null
          is_active?: boolean
          is_verified?: boolean
          logo?: string | null
          logo_url?: string | null
          name: string
          owner_email?: string | null
          owner_id?: string | null
          owner_name?: string | null
          phone?: string | null
          rating?: number | null
          section_order?: string[] | null
          slug: string
          tiktok_url?: string | null
          twitter_url?: string | null
          updated_at?: string
        }
        Update: {
          address?: string | null
          banner_image?: string | null
          banner_url?: string | null
          category?: string | null
          cover_url?: string | null
          created_at?: string
          delivery_fee_ngn?: number | null
          description?: string | null
          id?: string
          instagram_url?: string | null
          is_active?: boolean
          is_verified?: boolean
          logo?: string | null
          logo_url?: string | null
          name?: string
          owner_email?: string | null
          owner_id?: string | null
          owner_name?: string | null
          phone?: string | null
          rating?: number | null
          section_order?: string[] | null
          slug?: string
          tiktok_url?: string | null
          twitter_url?: string | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "shops_owner_id_fkey"
            columns: ["owner_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      store_promotions: {
        Row: {
          created_at: string | null
          discount_percent: number | null
          id: string
          shop_id: string | null
          status: string | null
          title: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string | null
          discount_percent?: number | null
          id?: string
          shop_id?: string | null
          status?: string | null
          title: string
        }
        Update: {
          created_at?: string | null
          discount_percent?: number | null
          id?: string
          shop_id?: string | null
          status?: string | null
          title?: string
        }
        Relationships: [
          {
            foreignKeyName: "store_promotions_shop_id_fkey"
            columns: ["shop_id"]
            isOneToOne: false
            referencedRelation: "shops"
            referencedColumns: ["id"]
          },
        ]
      }
      store_settings: {
        Row: {
          banner_url: string | null
          delivery_notes: string | null
          instagram_url: string | null
          logo_url: string | null
          section_order: string[] | null
          shop_id: string
          tiktok_url: string | null
          twitter_url: string | null
          updated_at: string | null
        }
        ComputedFields: never
        Insert: {
          banner_url?: string | null
          delivery_notes?: string | null
          instagram_url?: string | null
          logo_url?: string | null
          section_order?: string[] | null
          shop_id: string
          tiktok_url?: string | null
          twitter_url?: string | null
          updated_at?: string | null
        }
        Update: {
          banner_url?: string | null
          delivery_notes?: string | null
          instagram_url?: string | null
          logo_url?: string | null
          section_order?: string[] | null
          shop_id?: string
          tiktok_url?: string | null
          twitter_url?: string | null
          updated_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "store_settings_shop_id_fkey"
            columns: ["shop_id"]
            isOneToOne: true
            referencedRelation: "shops"
            referencedColumns: ["id"]
          },
        ]
      }
    }
    Views: {
      admin_stats: {
        Row: {
          active_products: number | null
          active_shops: number | null
          admins: number | null
          customers: number | null
          shop_owners: number | null
        }
        ComputedFields: never
        Relationships: []
      }
    }
    Functions: {
      decrease_product_stock: {
        Args: { p_product_id: string; p_qty?: number }
        Returns: undefined
      }
    }
    Enums: {
      user_role: "customer" | "shop_owner" | "admin"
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
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
        DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])
    : never) = never,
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
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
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
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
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
  EnumName extends (DefaultSchemaEnumNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"]
    : never) = never,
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
  CompositeTypeName extends (PublicCompositeTypeNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"]
    : never) = never,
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
      user_role: ["customer", "shop_owner", "admin"],
    },
  },
} as const

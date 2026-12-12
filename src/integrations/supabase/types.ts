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
    PostgrestVersion: "14.18"
  }
  public: {
    Tables: {
      admin_activity_log: {
        Row: {
          action: string
          actor_id: string | null
          created_at: string | null
          id: string
          prior_values: Json | null
          record_id: string | null
          record_type: string
          updated_values: Json | null
        }
        ComputedFields: never
        Insert: {
          action: string
          actor_id?: string | null
          created_at?: string | null
          id?: string
          prior_values?: Json | null
          record_id?: string | null
          record_type: string
          updated_values?: Json | null
        }
        Update: {
          action?: string
          actor_id?: string | null
          created_at?: string | null
          id?: string
          prior_values?: Json | null
          record_id?: string | null
          record_type?: string
          updated_values?: Json | null
        }
        Relationships: []
      }
      cancellation_requests: {
        Row: {
          created_at: string | null
          id: string
          notes: string | null
          order_id: string
          reason: string
          status: string
          user_id: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string | null
          id?: string
          notes?: string | null
          order_id: string
          reason: string
          status?: string
          user_id?: string | null
        }
        Update: {
          created_at?: string | null
          id?: string
          notes?: string | null
          order_id?: string
          reason?: string
          status?: string
          user_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "cancellation_requests_order_id_fkey"
            columns: ["order_id"]
            isOneToOne: true
            referencedRelation: "orders"
            referencedColumns: ["id"]
          },
        ]
      }
      categories: {
        Row: {
          created_at: string | null
          description: string | null
          enabled: boolean
          id: string
          image: string | null
          name: string
          parent_id: string | null
          slug: string
          sort_order: number
          updated_at: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string | null
          description?: string | null
          enabled?: boolean
          id: string
          image?: string | null
          name: string
          parent_id?: string | null
          slug: string
          sort_order?: number
          updated_at?: string | null
        }
        Update: {
          created_at?: string | null
          description?: string | null
          enabled?: boolean
          id?: string
          image?: string | null
          name?: string
          parent_id?: string | null
          slug?: string
          sort_order?: number
          updated_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "categories_parent_id_fkey"
            columns: ["parent_id"]
            isOneToOne: false
            referencedRelation: "categories"
            referencedColumns: ["id"]
          },
        ]
      }
      coupon_usage: {
        Row: {
          coupon_id: string
          created_at: string | null
          customer_key: string
          id: string
          order_id: string
        }
        ComputedFields: never
        Insert: {
          coupon_id: string
          created_at?: string | null
          customer_key: string
          id?: string
          order_id: string
        }
        Update: {
          coupon_id?: string
          created_at?: string | null
          customer_key?: string
          id?: string
          order_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "coupon_usage_coupon_id_fkey"
            columns: ["coupon_id"]
            isOneToOne: false
            referencedRelation: "coupons"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "coupon_usage_order_id_fkey"
            columns: ["order_id"]
            isOneToOne: true
            referencedRelation: "orders"
            referencedColumns: ["id"]
          },
        ]
      }
      coupons: {
        Row: {
          active: boolean
          amount: number
          category_ids: string[] | null
          code: string
          created_at: string | null
          expires_at: string | null
          id: string
          kind: string
          minimum: number
          per_customer_limit: number | null
          product_ids: string[] | null
          usage_limit: number | null
        }
        ComputedFields: never
        Insert: {
          active?: boolean
          amount: number
          category_ids?: string[] | null
          code: string
          created_at?: string | null
          expires_at?: string | null
          id?: string
          kind: string
          minimum?: number
          per_customer_limit?: number | null
          product_ids?: string[] | null
          usage_limit?: number | null
        }
        Update: {
          active?: boolean
          amount?: number
          category_ids?: string[] | null
          code?: string
          created_at?: string | null
          expires_at?: string | null
          id?: string
          kind?: string
          minimum?: number
          per_customer_limit?: number | null
          product_ids?: string[] | null
          usage_limit?: number | null
        }
        Relationships: []
      }
      customer_addresses: {
        Row: {
          address: string
          city: string
          created_at: string | null
          full_name: string
          id: string
          mobile: string
          pincode: string
          state: string
          updated_at: string | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          address: string
          city: string
          created_at?: string | null
          full_name: string
          id?: string
          mobile: string
          pincode: string
          state: string
          updated_at?: string | null
          user_id: string
        }
        Update: {
          address?: string
          city?: string
          created_at?: string | null
          full_name?: string
          id?: string
          mobile?: string
          pincode?: string
          state?: string
          updated_at?: string | null
          user_id?: string
        }
        Relationships: []
      }
      homepage_content: {
        Row: {
          content: NonNullable<Json>
          id: string
          sort_order: number | null
          title: string
          updated_at: string | null
          visible: boolean | null
        }
        ComputedFields: never
        Insert: {
          content?: NonNullable<Json>
          id: string
          sort_order?: number | null
          title: string
          updated_at?: string | null
          visible?: boolean | null
        }
        Update: {
          content?: NonNullable<Json>
          id?: string
          sort_order?: number | null
          title?: string
          updated_at?: string | null
          visible?: boolean | null
        }
        Relationships: []
      }
      inventory: {
        Row: {
          id: string
          low_stock_threshold: number | null
          product_id: string
          quantity: number
          reserved: number
          updated_at: string | null
          variation_id: string | null
        }
        ComputedFields: never
        Insert: {
          id?: string
          low_stock_threshold?: number | null
          product_id: string
          quantity?: number
          reserved?: number
          updated_at?: string | null
          variation_id?: string | null
        }
        Update: {
          id?: string
          low_stock_threshold?: number | null
          product_id?: string
          quantity?: number
          reserved?: number
          updated_at?: string | null
          variation_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "inventory_product_id_fkey"
            columns: ["product_id"]
            isOneToOne: false
            referencedRelation: "products"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "inventory_variation_id_fkey"
            columns: ["variation_id"]
            isOneToOne: true
            referencedRelation: "product_variations"
            referencedColumns: ["id"]
          },
        ]
      }
      inventory_history: {
        Row: {
          actor_id: string | null
          created_at: string | null
          id: string
          inventory_id: string
          quantity_delta: number
          reason: string
        }
        ComputedFields: never
        Insert: {
          actor_id?: string | null
          created_at?: string | null
          id?: string
          inventory_id: string
          quantity_delta: number
          reason: string
        }
        Update: {
          actor_id?: string | null
          created_at?: string | null
          id?: string
          inventory_id?: string
          quantity_delta?: number
          reason?: string
        }
        Relationships: [
          {
            foreignKeyName: "inventory_history_inventory_id_fkey"
            columns: ["inventory_id"]
            isOneToOne: false
            referencedRelation: "inventory"
            referencedColumns: ["id"]
          },
        ]
      }
      newsletter_subscribers: {
        Row: {
          consent: boolean
          created_at: string | null
          email: string
          id: string
          status: string
          updated_at: string | null
        }
        ComputedFields: never
        Insert: {
          consent?: boolean
          created_at?: string | null
          email: string
          id?: string
          status?: string
          updated_at?: string | null
        }
        Update: {
          consent?: boolean
          created_at?: string | null
          email?: string
          id?: string
          status?: string
          updated_at?: string | null
        }
        Relationships: []
      }
      notification_records: {
        Row: {
          channel: string
          created_at: string | null
          event: string
          id: string
          order_id: string | null
          status: string
          user_id: string | null
        }
        ComputedFields: never
        Insert: {
          channel?: string
          created_at?: string | null
          event: string
          id?: string
          order_id?: string | null
          status?: string
          user_id?: string | null
        }
        Update: {
          channel?: string
          created_at?: string | null
          event?: string
          id?: string
          order_id?: string | null
          status?: string
          user_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "notification_records_order_id_fkey"
            columns: ["order_id"]
            isOneToOne: false
            referencedRelation: "orders"
            referencedColumns: ["id"]
          },
        ]
      }
      order_items: {
        Row: {
          category_path: string[]
          id: string
          inventory_id: string | null
          order_id: string
          product_id: string | null
          quantity: number
          snapshot: NonNullable<Json>
          unit_price: number
        }
        ComputedFields: never
        Insert: {
          category_path?: string[]
          id?: string
          inventory_id?: string | null
          order_id: string
          product_id?: string | null
          quantity: number
          snapshot: NonNullable<Json>
          unit_price: number
        }
        Update: {
          category_path?: string[]
          id?: string
          inventory_id?: string | null
          order_id?: string
          product_id?: string | null
          quantity?: number
          snapshot?: NonNullable<Json>
          unit_price?: number
        }
        Relationships: [
          {
            foreignKeyName: "order_items_inventory_id_fkey"
            columns: ["inventory_id"]
            isOneToOne: false
            referencedRelation: "inventory"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "order_items_order_id_fkey"
            columns: ["order_id"]
            isOneToOne: false
            referencedRelation: "orders"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "order_items_product_id_fkey"
            columns: ["product_id"]
            isOneToOne: false
            referencedRelation: "products"
            referencedColumns: ["id"]
          },
        ]
      }
      order_status_history: {
        Row: {
          actor_id: string | null
          created_at: string | null
          id: string
          notes: string | null
          order_id: string
          status: string
        }
        ComputedFields: never
        Insert: {
          actor_id?: string | null
          created_at?: string | null
          id?: string
          notes?: string | null
          order_id: string
          status: string
        }
        Update: {
          actor_id?: string | null
          created_at?: string | null
          id?: string
          notes?: string | null
          order_id?: string
          status?: string
        }
        Relationships: [
          {
            foreignKeyName: "order_status_history_order_id_fkey"
            columns: ["order_id"]
            isOneToOne: false
            referencedRelation: "orders"
            referencedColumns: ["id"]
          },
        ]
      }
      orders: {
        Row: {
          created_at: string | null
          customer: NonNullable<Json>
          discount: number
          guest_token_hash: string
          id: string
          idempotency_key: string
          internal_notes: string | null
          invoice_details: NonNullable<Json>
          order_no: string
          payment_status: string
          reservation_expires_at: string
          reservation_released: boolean | null
          shipping: number
          status: string
          subtotal: number
          tax: number
          total: number
          updated_at: string | null
          user_id: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string | null
          customer: NonNullable<Json>
          discount?: number
          guest_token_hash: string
          id?: string
          idempotency_key: string
          internal_notes?: string | null
          invoice_details?: NonNullable<Json>
          order_no?: string
          payment_status?: string
          reservation_expires_at?: string
          reservation_released?: boolean | null
          shipping?: number
          status?: string
          subtotal: number
          tax?: number
          total: number
          updated_at?: string | null
          user_id?: string | null
        }
        Update: {
          created_at?: string | null
          customer?: NonNullable<Json>
          discount?: number
          guest_token_hash?: string
          id?: string
          idempotency_key?: string
          internal_notes?: string | null
          invoice_details?: NonNullable<Json>
          order_no?: string
          payment_status?: string
          reservation_expires_at?: string
          reservation_released?: boolean | null
          shipping?: number
          status?: string
          subtotal?: number
          tax?: number
          total?: number
          updated_at?: string | null
          user_id?: string | null
        }
        Relationships: []
      }
      payment_verification_records: {
        Row: {
          admin_id: string
          created_at: string | null
          decision: string
          id: string
          notes: string | null
          payment_id: string
        }
        ComputedFields: never
        Insert: {
          admin_id: string
          created_at?: string | null
          decision: string
          id?: string
          notes?: string | null
          payment_id: string
        }
        Update: {
          admin_id?: string
          created_at?: string | null
          decision?: string
          id?: string
          notes?: string | null
          payment_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "payment_verification_records_payment_id_fkey"
            columns: ["payment_id"]
            isOneToOne: false
            referencedRelation: "payments"
            referencedColumns: ["id"]
          },
        ]
      }
      payments: {
        Row: {
          amount: number
          created_at: string | null
          id: string
          method: string
          order_id: string
          reference: string | null
          status: string
          submitted_at: string | null
          verified_at: string | null
        }
        ComputedFields: never
        Insert: {
          amount: number
          created_at?: string | null
          id?: string
          method?: string
          order_id: string
          reference?: string | null
          status?: string
          submitted_at?: string | null
          verified_at?: string | null
        }
        Update: {
          amount?: number
          created_at?: string | null
          id?: string
          method?: string
          order_id?: string
          reference?: string | null
          status?: string
          submitted_at?: string | null
          verified_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "payments_order_id_fkey"
            columns: ["order_id"]
            isOneToOne: true
            referencedRelation: "orders"
            referencedColumns: ["id"]
          },
        ]
      }
      policy_content: {
        Row: {
          body: string
          id: string
          title: string
          updated_at: string | null
        }
        ComputedFields: never
        Insert: {
          body: string
          id: string
          title: string
          updated_at?: string | null
        }
        Update: {
          body?: string
          id?: string
          title?: string
          updated_at?: string | null
        }
        Relationships: []
      }
      product_images: {
        Row: {
          alt: string
          id: string
          product_id: string
          sort_order: number | null
          url: string
        }
        ComputedFields: never
        Insert: {
          alt?: string
          id?: string
          product_id: string
          sort_order?: number | null
          url: string
        }
        Update: {
          alt?: string
          id?: string
          product_id?: string
          sort_order?: number | null
          url?: string
        }
        Relationships: [
          {
            foreignKeyName: "product_images_product_id_fkey"
            columns: ["product_id"]
            isOneToOne: false
            referencedRelation: "products"
            referencedColumns: ["id"]
          },
        ]
      }
      product_variations: {
        Row: {
          attributes: NonNullable<Json>
          enabled: boolean | null
          id: string
          price: number | null
          product_id: string
          sku: string
        }
        ComputedFields: never
        Insert: {
          attributes?: NonNullable<Json>
          enabled?: boolean | null
          id?: string
          price?: number | null
          product_id: string
          sku: string
        }
        Update: {
          attributes?: NonNullable<Json>
          enabled?: boolean | null
          id?: string
          price?: number | null
          product_id?: string
          sku?: string
        }
        Relationships: [
          {
            foreignKeyName: "product_variations_product_id_fkey"
            columns: ["product_id"]
            isOneToOne: false
            referencedRelation: "products"
            referencedColumns: ["id"]
          },
        ]
      }
      products: {
        Row: {
          category_id: string
          colours: string[] | null
          compare_at_price: number | null
          created_at: string | null
          description: string
          id: string
          kind: string
          material: string | null
          name: string
          popularity: number | null
          price: number
          sizes: string[] | null
          sku: string
          slug: string
          tags: string[] | null
          updated_at: string | null
          visible: boolean
        }
        ComputedFields: never
        Insert: {
          category_id: string
          colours?: string[] | null
          compare_at_price?: number | null
          created_at?: string | null
          description?: string
          id: string
          kind?: string
          material?: string | null
          name: string
          popularity?: number | null
          price: number
          sizes?: string[] | null
          sku: string
          slug: string
          tags?: string[] | null
          updated_at?: string | null
          visible?: boolean
        }
        Update: {
          category_id?: string
          colours?: string[] | null
          compare_at_price?: number | null
          created_at?: string | null
          description?: string
          id?: string
          kind?: string
          material?: string | null
          name?: string
          popularity?: number | null
          price?: number
          sizes?: string[] | null
          sku?: string
          slug?: string
          tags?: string[] | null
          updated_at?: string | null
          visible?: boolean
        }
        Relationships: [
          {
            foreignKeyName: "products_category_id_fkey"
            columns: ["category_id"]
            isOneToOne: false
            referencedRelation: "categories"
            referencedColumns: ["id"]
          },
        ]
      }
      refunds: {
        Row: {
          amount: number
          confirmed_by: string | null
          created_at: string | null
          id: string
          payment_id: string
          reference: string | null
          return_id: string
          status: string
          updated_at: string | null
        }
        ComputedFields: never
        Insert: {
          amount: number
          confirmed_by?: string | null
          created_at?: string | null
          id?: string
          payment_id: string
          reference?: string | null
          return_id: string
          status?: string
          updated_at?: string | null
        }
        Update: {
          amount?: number
          confirmed_by?: string | null
          created_at?: string | null
          id?: string
          payment_id?: string
          reference?: string | null
          return_id?: string
          status?: string
          updated_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "refunds_payment_id_fkey"
            columns: ["payment_id"]
            isOneToOne: false
            referencedRelation: "payments"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "refunds_return_id_fkey"
            columns: ["return_id"]
            isOneToOne: false
            referencedRelation: "returns"
            referencedColumns: ["id"]
          },
        ]
      }
      returns: {
        Row: {
          created_at: string | null
          id: string
          notes: string | null
          order_id: string
          order_item_id: string
          reason: string
          status: string
          updated_at: string | null
          user_id: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string | null
          id?: string
          notes?: string | null
          order_id: string
          order_item_id: string
          reason: string
          status?: string
          updated_at?: string | null
          user_id?: string | null
        }
        Update: {
          created_at?: string | null
          id?: string
          notes?: string | null
          order_id?: string
          order_item_id?: string
          reason?: string
          status?: string
          updated_at?: string | null
          user_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "returns_order_id_fkey"
            columns: ["order_id"]
            isOneToOne: false
            referencedRelation: "orders"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "returns_order_item_id_fkey"
            columns: ["order_item_id"]
            isOneToOne: true
            referencedRelation: "order_items"
            referencedColumns: ["id"]
          },
        ]
      }
      reviews: {
        Row: {
          body: string
          created_at: string | null
          id: string
          order_item_id: string
          product_id: string
          rating: number
          status: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          body: string
          created_at?: string | null
          id?: string
          order_item_id: string
          product_id: string
          rating: number
          status?: string
          user_id: string
        }
        Update: {
          body?: string
          created_at?: string | null
          id?: string
          order_item_id?: string
          product_id?: string
          rating?: number
          status?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "reviews_order_item_id_fkey"
            columns: ["order_item_id"]
            isOneToOne: true
            referencedRelation: "order_items"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "reviews_product_id_fkey"
            columns: ["product_id"]
            isOneToOne: false
            referencedRelation: "products"
            referencedColumns: ["id"]
          },
        ]
      }
      shipments: {
        Row: {
          courier: string | null
          created_at: string | null
          estimate_date: string | null
          id: string
          order_id: string
          status: string | null
          tracking_number: string | null
          updated_at: string | null
        }
        ComputedFields: never
        Insert: {
          courier?: string | null
          created_at?: string | null
          estimate_date?: string | null
          id?: string
          order_id: string
          status?: string | null
          tracking_number?: string | null
          updated_at?: string | null
        }
        Update: {
          courier?: string | null
          created_at?: string | null
          estimate_date?: string | null
          id?: string
          order_id?: string
          status?: string | null
          tracking_number?: string | null
          updated_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "shipments_order_id_fkey"
            columns: ["order_id"]
            isOneToOne: true
            referencedRelation: "orders"
            referencedColumns: ["id"]
          },
        ]
      }
      shipping_zones: {
        Row: {
          created_at: string | null
          estimate_max: number | null
          estimate_min: number | null
          fee: number
          free_above: number | null
          id: string
          pincode: string
          serviceable: boolean | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string | null
          estimate_max?: number | null
          estimate_min?: number | null
          fee?: number
          free_above?: number | null
          id?: string
          pincode: string
          serviceable?: boolean | null
        }
        Update: {
          created_at?: string | null
          estimate_max?: number | null
          estimate_min?: number | null
          fee?: number
          free_above?: number | null
          id?: string
          pincode?: string
          serviceable?: boolean | null
        }
        Relationships: []
      }
      store_settings: {
        Row: {
          id: string
          updated_at: string | null
          value: NonNullable<Json>
        }
        ComputedFields: never
        Insert: {
          id?: string
          updated_at?: string | null
          value: NonNullable<Json>
        }
        Update: {
          id?: string
          updated_at?: string | null
          value?: NonNullable<Json>
        }
        Relationships: []
      }
      user_roles: {
        Row: {
          id: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        ComputedFields: never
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
      wishlists: {
        Row: {
          created_at: string | null
          id: string
          product_id: string | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string | null
          id?: string
          product_id?: string | null
          user_id: string
        }
        Update: {
          created_at?: string | null
          id?: string
          product_id?: string | null
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "wishlists_product_id_fkey"
            columns: ["product_id"]
            isOneToOne: false
            referencedRelation: "products"
            referencedColumns: ["id"]
          },
        ]
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      admin_cancellation: {
        Args: { decision: string; notes_input?: string; request_id: string }
        Returns: undefined
      }
      admin_customers: {
        Args: { page_input?: number; search_input?: string }
        Returns: Json
      }
      admin_order_action: {
        Args: {
          action_input: string
          notes_input?: string
          order_id_input: string
        }
        Returns: undefined
      }
      admin_overview: {
        Args: { date_from?: string; date_to?: string }
        Returns: Json
      }
      admin_return_action: {
        Args: {
          notes_input?: string
          return_id_input: string
          status_input: string
        }
        Returns: undefined
      }
      checkout_order: {
        Args: {
          cart: Json
          customer_data: Json
          customer_user?: string
          request_key: string
          token_hash: string
        }
        Returns: Json
      }
      finalize_checkout: {
        Args: {
          cart: Json
          coupon_code?: string
          customer_data: Json
          customer_user?: string
          request_key: string
          token_hash: string
        }
        Returns: Json
      }
      has_role: {
        Args: {
          _role: Database["public"]["Enums"]["app_role"]
          _user_id: string
        }
        Returns: boolean
      }
      record_refund_atomic: {
        Args: {
          amount_input: number
          payment_id_input: string
          reference_input: string
          return_id_input: string
          status_input: string
        }
        Returns: undefined
      }
      release_expired_reservations: {
        Args: Record<PropertyKey, never>
        Returns: undefined
      }
      request_cancellation: {
        Args: {
          customer_user?: string
          order_number: string
          reason_input: string
          token_hash: string
        }
        Returns: undefined
      }
      save_product_atomic: { Args: { payload: Json }; Returns: undefined }
      submit_manual_payment: {
        Args: {
          customer_user?: string
          order_number: string
          reference_id: string
          token_hash: string
        }
        Returns: undefined
      }
      validate_coupon: {
        Args: {
          cart_input: Json
          code_input: string
          customer_key_input?: string
        }
        Returns: Json
      }
    }
    Enums: {
      app_role: "admin" | "user"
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
      app_role: ["admin", "user"],
    },
  },
} as const

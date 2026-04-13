export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export interface Database {
  public: {
    Tables: {
      products: {
        Row: {
          id: string
          name: string
          model: string | null
          brand: string | null
          description: string | null
          price: number | null
          image_url: string | null
          created_at: string
        }
        Insert: {
          id?: string
          name: string
          model?: string | null
          brand?: string | null
          description?: string | null
          price?: number | null
          image_url?: string | null
          created_at?: string
        }
        Update: {
          id?: string
          name?: string
          model?: string | null
          brand?: string | null
          description?: string | null
          price?: number | null
          image_url?: string | null
          created_at?: string
        }
      }
      services: {
        Row: {
          id: string
          title: string
          description: string
          icon: string | null
          created_at: string
        }
        Insert: {
          id?: string
          title: string
          description: string
          icon?: string | null
          created_at?: string
        }
        Update: {
          id?: string
          title?: string
          description?: string
          icon?: string | null
          created_at?: string
        }
      }
      leads: {
        Row: {
          id: string
          name: string
          phone: string
          service_requested: string
          status: 'New' | 'Contacted' | 'Converted'
          created_at: string
        }
        Insert: {
          id?: string
          name: string
          phone: string
          service_requested: string
          status?: 'New' | 'Contacted' | 'Converted'
          created_at?: string
        }
        Update: {
          id?: string
          name?: string
          phone?: string
          service_requested?: string
          status?: 'New' | 'Contacted' | 'Converted'
          created_at?: string
        }
      }
      quotations: {
        Row: {
          id: string
          customer_name: string
          customer_phone: string
          address: string | null
          subtotal: number
          gst: number
          total: number
          created_at: string
        }
        Insert: {
          id?: string
          customer_name: string
          customer_phone: string
          address?: string | null
          subtotal: number
          gst: number
          total: number
          created_at?: string
        }
        Update: {
          id?: string
          customer_name?: string
          customer_phone?: string
          address?: string | null
          subtotal?: number
          gst?: number
          total?: number
          created_at?: string
        }
      }
      quotation_items: {
        Row: {
          id: string
          quote_id: string
          description: string
          model: string | null
          qty: number
          rate: number
        }
        Insert: {
          id?: string
          quote_id: string
          description: string
          model?: string | null
          qty: number
          rate: number
        }
        Update: {
          id?: string
          quote_id?: string
          description?: string
          model?: string | null
          qty?: number
          rate?: number
        }
      }
    }
  }
}

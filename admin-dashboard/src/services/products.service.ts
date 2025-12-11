import { supabase } from './supabase'

export interface Product {
  id: string
  model: string
  brand: string
  description?: string | null
  points_value: number
  recycle_points: number
  image_url?: string | null
  status: 'active' | 'inactive'
  created_at: string
  updated_at: string
}

export interface ProductInsert {
  model: string
  brand: string
  description?: string | null
  points_value: number
  recycle_points: number
  image_url?: string | null
  status?: 'active' | 'inactive'
}

export const productsService = {
  async getAll() {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const table = (supabase as any).from('vape_products')
    const { data, error } = await table
      .select('*')
      .order('created_at', { ascending: false })

    if (error) throw error
    return (data || []) as Product[]
  },

  async create(product: ProductInsert) {
    const payload = normalizeProduct(product)

    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const table = (supabase as any).from('vape_products')
    const { data, error } = await table
      .insert(payload)
      .select()
      .single()

    if (error) throw error
    return data as Product
  },

  async update(id: string, updates: Partial<ProductInsert>) {
    const payload = normalizeProduct(updates)
    console.log('Update payload being sent:', payload)

    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const table = (supabase as any).from('vape_products')
    const { data, error } = await table
      .update(payload)
      .eq('id', id)
      .select()

    console.log('Update response:', { data, error })

    if (error) throw error

    // Handle both single and array responses
    if (Array.isArray(data)) {
      if (data.length > 0) return data[0] as Product
      // If no data returned, fetch the updated product directly
      const { data: fetchedData, error: fetchError } = await table
        .select('*')
        .eq('id', id)
        .maybeSingle()
      
      if (fetchError) throw fetchError
      if (!fetchedData) throw new Error('Product not found after update')
      return fetchedData as Product
    }
    return data as Product
  },

  async deactivate(id: string) {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const table = (supabase as any).from('vape_products')
    const { error } = await table
      .update({ status: 'inactive' })
      .eq('id', id)

    if (error) throw error
  },
}

function normalizeProduct(product: Partial<ProductInsert>) {
  const normalized: Record<string, unknown> = {}
  
  // Only add fields that are explicitly provided
  if ('model' in product) {
    normalized.model = product.model?.trim() || undefined
  }
  if ('brand' in product) {
    normalized.brand = product.brand?.trim() || undefined
  }
  if ('description' in product) {
    // Empty string becomes null, null stays null, otherwise keep the value
    normalized.description = product.description === '' ? null : (product.description === undefined ? undefined : product.description)
  }
  if ('points_value' in product) {
    normalized.points_value = product.points_value
  }
  if ('recycle_points' in product) {
    normalized.recycle_points = product.recycle_points
  }
  if ('status' in product) {
    normalized.status = product.status
  }
  // Skip base64 images - too large for database
  if ('image_url' in product && product.image_url && !product.image_url.startsWith('data:')) {
    normalized.image_url = product.image_url === '' ? null : product.image_url
  }
  
  // Remove undefined values before sending to database
  return Object.fromEntries(
    Object.entries(normalized).filter(([, v]) => v !== undefined)
  )
}

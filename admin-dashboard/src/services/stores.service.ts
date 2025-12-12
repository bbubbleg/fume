import { supabase } from './supabase'
import QRCode from 'qrcode'

export interface Store {
  id: string
  name: string
  address: string
  latitude: number
  longitude: number
  qr_code: string
  phone?: string
  email?: string
  opening_hours?: string | null
  status: 'active' | 'inactive' | 'maintenance'
  image_url?: string
  created_at: string
  updated_at: string
}

export interface StoreInsert {
  name: string
  address: string
  latitude: number
  longitude: number
  phone?: string
  email?: string
  opening_hours?: string | null
}

// ============================================
// CRUD OPERATIONS
// ============================================

export const storesService = {
  /**
   * Obtener todas las tiendas
   */
  async getAll() {
    const { data, error } = await supabase
      .from('stores')
      .select('*')
      .order('created_at', { ascending: false })

    if (error) throw error
    return data as Store[]
  },

  /**
   * Obtener tienda por ID
   */
  async getById(id: string) {
    const { data, error } = await supabase.from('stores').select('*').eq('id', id).single()

    if (error) throw error
    return data as Store
  },

  /**
   * Crear tienda nueva (con QR automático)
   */
  async create(store: StoreInsert) {
    // Generar ID temporal para el QR
    const tempId = crypto.randomUUID()
    const qrCode = `STORE:${tempId}`

    const { data, error } = await supabase
      .from('stores')
      .insert({
        id: tempId,
        ...store,
        qr_code: qrCode,
        status: 'active',
      })
      .select()
      .single()

    if (error) throw error
    return data as Store
  },

  /**
   * Actualizar tienda
   */
  async update(id: string, updates: Partial<StoreInsert>) {
    // Only allow updating specific fields that exist in database
    const allowedFields = [
      'name',
      'address',
      'latitude',
      'longitude',
      'phone',
      'email',
      'opening_hours',
      'image_url',
    ]
    const filteredUpdates: Record<string, string | number | object | null> = {}

    for (const key of allowedFields) {
      if (key in updates) {
        const value = (updates as Record<string, unknown>)[key]
        // Convert empty string to null for nullable fields
        if (value === '') {
          filteredUpdates[key] = null
        } else {
          filteredUpdates[key] = value as string | number | object | null
        }
      }
    }

    console.log('Updating store:', id, 'with:', filteredUpdates)

    const { data, error } = await supabase
      .from('stores')
      .update(filteredUpdates)
      .eq('id', id)
      .select()

    console.log('Update response - data:', data, 'error:', error)

    if (error) {
      console.error('Update error:', error)
      throw error
    }

    // If data is an array with items, return the first element
    if (Array.isArray(data) && data.length > 0) {
      console.log('Returning updated store from response')
      return data[0] as Store
    }

    // If data is not an array, return it
    if (data && !Array.isArray(data)) {
      console.log('Returning updated store (non-array response)')
      return data as Store
    }

    // If update succeeded but empty array returned, fetch the store to confirm update
    console.log('Empty response from update, fetching store to confirm')
    const { data: fetchedData, error: fetchError } = await supabase
      .from('stores')
      .select()
      .eq('id', id)
      .single()

    if (fetchError) {
      console.error('Fetch error:', fetchError)
      throw fetchError
    }

    console.log('Fetched updated store:', fetchedData)
    return fetchedData as Store
  },

  /**
   * Eliminar tienda (soft delete)
   */
  async delete(id: string) {
    const { error } = await supabase.from('stores').update({ status: 'inactive' }).eq('id', id)

    if (error) throw error
  },

  /**
   * Activar tienda (cambiar estado a active)
   */
  async activate(id: string) {
    const { error } = await supabase.from('stores').update({ status: 'active' }).eq('id', id)

    if (error) throw error
  },

  /**
   * Cambiar estado de tienda genéricamente
   */
  async updateStatus(id: string, status: 'active' | 'inactive' | 'maintenance') {
    const { error } = await supabase.from('stores').update({ status }).eq('id', id)

    if (error) throw error
  },

  /**
   * Eliminar permanentemente
   */
  async hardDelete(id: string) {
    const { error } = await supabase.from('stores').delete().eq('id', id)

    if (error) throw error
  },

  /**
   * Generar QR Code como imagen
   */
  async generateQRImage(storeId: string): Promise<string> {
    const qrData = `STORE:${storeId}`

    const qrImage = await QRCode.toDataURL(qrData, {
      width: 400,
      margin: 2,
      color: {
        dark: '#000000',
        light: '#FFFFFF',
      },
    })

    return qrImage
  },

  /**
   * Importar tiendas desde Excel (batch)
   */
  async importBatch(stores: StoreInsert[]) {
    const storesWithQR = stores.map((store) => {
      const id = crypto.randomUUID()
      return {
        id,
        ...store,
        qr_code: `STORE:${id}`,
        status: 'active',
      }
    })

    const { data, error } = await supabase.from('stores').insert(storesWithQR).select()

    if (error) throw error
    return data as Store[]
  },

  /**
   * Buscar tiendas
   */
  async search(query: string) {
    const { data, error } = await supabase
      .from('stores')
      .select('*')
      .or(`name.ilike.%${query}%,address.ilike.%${query}%`)
      .order('name')

    if (error) throw error
    return data as Store[]
  },
}

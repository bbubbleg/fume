import { supabase } from './supabase'

export interface Client {
  id: string
  dni: string
  full_name: string
  phone: string | null
  total_points: number | null
  recycled_count: number | null
  avatar_url: string | null
  status: string | null
  is_new_user: boolean | null
  created_at: string | null
  updated_at: string | null
}

export interface ClientStats {
  totalRecycled: number
  totalPoints: number
  totalWins: number
  lastActivity: string | null
}

export interface ClientActivity {
  id: string
  type: 'recycle' | 'qr_scan' | 'reward_claimed'
  description: string
  points: number | null
  store_name: string | null
  created_at: string
}

export const clientsService = {
  /**
   * Get all clients with their stats
   */
  async getAll(): Promise<Client[]> {
    const { data, error } = await supabase
      .from('profiles')
      .select('*')
      .order('created_at', { ascending: false })

    if (error) throw error
    return (data || []) as Client[]
  },

  /**
   * Get single client by ID
   */
  async getById(id: string): Promise<Client | null> {
    const { data, error } = await supabase
      .from('profiles')
      .select('*')
      .eq('id', id)
      .single()

    if (error) throw error
    return data as Client
  },

  /**
   * Search clients by DNI or name
   */
  async search(query: string): Promise<Client[]> {
    const { data, error } = await supabase
      .from('profiles')
      .select('*')
      .or(`dni.ilike.%${query}%,full_name.ilike.%${query}%`)
      .order('created_at', { ascending: false })

    if (error) throw error
    return (data || []) as Client[]
  },

  /**
   * Get client statistics
   */
  async getClientStats(clientId: string): Promise<ClientStats> {
    // Get recycle logs count and wins
    const { data: recycleLogs } = await supabase
      .from('recycle_logs')
      .select('id, reward_won, created_at')
      .eq('user_id', clientId)

    const totalRecycled = recycleLogs?.length || 0
    const totalWins = recycleLogs?.filter(log => log.reward_won !== null).length || 0
    const lastActivity = recycleLogs?.[0]?.created_at || null

    // Get total points from profile
    const { data: profile } = await supabase
      .from('profiles')
      .select('total_points')
      .eq('id', clientId)
      .single()

    return {
      totalRecycled,
      totalPoints: profile?.total_points || 0,
      totalWins,
      lastActivity
    }
  },

  /**
   * Get client activity history
   */
  async getClientActivity(clientId: string, limit = 20): Promise<ClientActivity[]> {
    const activities: ClientActivity[] = []

    // Get recycle logs
    const { data: recycleLogs } = await supabase
      .from('recycle_logs')
      .select(`
        id,
        created_at,
        reward_won,
        stores (
          name
        ),
        vape_products (
          model,
          brand
        )
      `)
      .eq('user_id', clientId)
      .order('created_at', { ascending: false })
      .limit(limit)

    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    recycleLogs?.forEach((log: any) => {
      const productInfo = log.vape_products 
        ? `${log.vape_products.brand} ${log.vape_products.model}`
        : 'Producto desconocido'
      
      activities.push({
        id: log.id,
        type: 'recycle',
        description: log.reward_won 
          ? `Reciclaje con premio: ${productInfo}` 
          : `Reciclaje: ${productInfo}`,
        points: null,
        store_name: log.stores?.name || null,
        created_at: log.created_at
      })
    })

    // Get QR scans (points)
    const { data: qrScans } = await supabase
      .from('qr_scans')
      .select(`
        id,
        created_at,
        stores (
          name
        )
      `)
      .eq('user_id', clientId)
      .eq('scan_type', 'product')
      .order('created_at', { ascending: false })
      .limit(limit)

    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    qrScans?.forEach((scan: any) => {
      activities.push({
        id: scan.id,
        type: 'qr_scan',
        description: 'Escaneo de QR de producto',
        points: 10, // TODO: Get actual points from product
        store_name: scan.stores?.name || null,
        created_at: scan.created_at
      })
    })

    // Sort all activities by date
    return activities.sort((a, b) => 
      new Date(b.created_at).getTime() - new Date(a.created_at).getTime()
    ).slice(0, limit)
  },

  /**
   * Update client status
   */
  async updateStatus(clientId: string, status: 'active' | 'inactive'): Promise<void> {
    const { error } = await supabase
      .from('profiles')
      .update({ status })
      .eq('id', clientId)

    if (error) throw error
  }
}

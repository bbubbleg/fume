import { supabase } from './supabase'

// ============================================
// TYPES MATCHING DB SCHEMA
// ============================================

export interface StoreStats {
  totalRecycled: number
  totalRewards: number
  activeUsers: number
  inventoryCount: number
}

export interface RewardInventoryItem {
  id: string
  reward_id: string
  quantity: number
  min_quantity_alert: number
  name: string
  points: number
  category: string
}

export interface ActivityItem {
  id: string
  type: 'recycle' | 'reward' | 'user'
  title: string
  description: string
  time: string
  created_at: string
}

export interface StoreRecycleRow {
  id: string
  created_at: string
  user_full_name: string | null
  user_dni: string | null
  product_model: string | null
  product_brand: string | null
  product_image_url: string | null
  won: boolean
  reward_name: string | null
}

// ============================================
// EXTENDED STORE SERVICE
// ============================================

export const storesExtendedService = {
  /**
   * Get comprehensive stats for a store
   */
  async getStoreStats(storeId: string): Promise<StoreStats> {
    try {
      // Get recycling count
      const { count: recycledCount } = await supabase
        .from('recycle_logs')
        .select('*', { count: 'exact', head: true })
        .eq('store_id', storeId)

      // Get rewards claimed count
      const { count: rewardsCount } = await supabase
        .from('rewards_claimed')
        .select('*', { count: 'exact', head: true })
        .eq('store_id', storeId)

      // Get active users (unique scanners)
      const { data: scanData } = await supabase
        .from('qr_scans')
        .select('user_id')
        .eq('store_id', storeId)

      const uniqueUsers = new Set(
        scanData
          ?.filter((s: { user_id: string | null }) => s.user_id !== null)
          .map((s: { user_id: string | null }) => s.user_id as string) || [],
      ).size

      // Get inventory count
      const { count: inventoryCount } = await supabase
        .from('store_reward_inventory')
        .select('*', { count: 'exact', head: true })
        .eq('store_id', storeId)

      return {
        totalRecycled: recycledCount || 0,
        totalRewards: rewardsCount || 0,
        activeUsers: uniqueUsers,
        inventoryCount: inventoryCount || 0,
      }
    } catch (error) {
      console.error('Error fetching store stats:', error)
      return {
        totalRecycled: 0,
        totalRewards: 0,
        activeUsers: 0,
        inventoryCount: 0,
      }
    }
  },

  /**
   * Get reward inventory for a store
   */
  async getStoreInventory(storeId: string): Promise<RewardInventoryItem[]> {
    const { data, error } = await supabase
      .from('store_reward_inventory')
      .select(
        `
        id,
        reward_id,
        quantity,
        min_quantity_alert,
        rewards (
          name,
          points_required,
          type
        )
      `,
      )
      .eq('store_id', storeId)
      .order('quantity', { ascending: true })

    if (error) {
      console.error('Error fetching inventory:', error)
      return []
    }

    const items: RewardInventoryItem[] = []
    data?.forEach((row: Record<string, unknown>) => {
      const item = row as {
        id: string
        reward_id: string | null
        quantity: number | null
        min_quantity_alert: number | null
        rewards: {
          name: string
          points_required: number | null
          type: string
        } | null
      }

      if (item.reward_id && item.quantity !== null) {
        items.push({
          id: item.id,
          reward_id: item.reward_id,
          quantity: item.quantity,
          min_quantity_alert: item.min_quantity_alert || 0,
          name: item.rewards?.name || 'Unknown',
          points: item.rewards?.points_required || 0,
          category: item.rewards?.type || 'other',
        })
      }
    })

    return items
  },

  /**
   * Get recent activity for a store
   */
  async getStoreActivity(storeId: string, limit = 10): Promise<ActivityItem[]> {
    const activities: ActivityItem[] = []

    try {
      // Get recent recycle logs
      const { data: recycleLogs } = await supabase
        .from('recycle_logs')
        .select(
          `
          id,
          created_at,
          profiles (
            full_name
          )
        `,
        )
        .eq('store_id', storeId)
        .order('created_at', { ascending: false })
        .limit(5)

      recycleLogs?.forEach((log: Record<string, unknown>) => {
        const recycleLog = log as {
          id: string
          created_at: string | null
          profiles: { full_name: string } | null
        }

        activities.push({
          id: recycleLog.id,
          type: 'recycle',
          title: 'Vape reciclado',
          description: `Usuario ${recycleLog.profiles?.full_name || 'Anónimo'} depositó un vape desechable`,
          time: formatTimeAgo(recycleLog.created_at || new Date().toISOString()),
          created_at: recycleLog.created_at || new Date().toISOString(),
        })
      })

      // Get recent reward claims
      const { data: rewardClaims } = await supabase
        .from('rewards_claimed')
        .select(
          `
          id,
          claimed_at,
          profiles (
            full_name
          ),
          rewards (
            name
          )
        `,
        )
        .eq('store_id', storeId)
        .order('claimed_at', { ascending: false })
        .limit(5)

      rewardClaims?.forEach((claim: Record<string, unknown>) => {
        const rewardClaim = claim as {
          id: string
          claimed_at: string | null
          profiles: { full_name: string } | null
          rewards: { name: string } | null
        }

        activities.push({
          id: rewardClaim.id,
          type: 'reward',
          title: 'Recompensa canjeada',
          description: `Usuario ${rewardClaim.profiles?.full_name || 'Anónimo'} canjeó ${rewardClaim.rewards?.name || 'una recompensa'}`,
          time: formatTimeAgo(rewardClaim.claimed_at || new Date().toISOString()),
          created_at: rewardClaim.claimed_at || new Date().toISOString(),
        })
      })

      // Get recent QR scans (new users)
      const { data: scans } = await supabase
        .from('qr_scans')
        .select(
          `
          id,
          created_at,
          profiles (
            full_name
          )
        `,
        )
        .eq('store_id', storeId)
        .order('created_at', { ascending: false })
        .limit(5)

      scans?.forEach((scan: Record<string, unknown>) => {
        const qrScan = scan as {
          id: string
          created_at: string | null
          profiles: { full_name: string } | null
        }

        activities.push({
          id: qrScan.id,
          type: 'user',
          title: 'Nueva visita',
          description: `Usuario ${qrScan.profiles?.full_name || 'Anónimo'} escaneó el QR de la tienda`,
          time: formatTimeAgo(qrScan.created_at || new Date().toISOString()),
          created_at: qrScan.created_at || new Date().toISOString(),
        })
      })

      // Sort by date and limit
      return activities
        .sort((a, b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime())
        .slice(0, limit)
    } catch (error) {
      console.error('Error fetching activity:', error)
      return []
    }
  },

  /**
   * Detailed recycle history for a store
   */
  async getStoreRecycleHistory(storeId: string, limit = 50): Promise<StoreRecycleRow[]> {
    try {
      const { data, error } = await supabase
        .from('recycle_logs')
        .select(
          `
          id,
          created_at,
          reward_won,
          profiles (full_name, dni),
          vape_products (model, brand, image_url),
          rewards!recycle_logs_reward_won_fkey (name)
        `,
        )
        .eq('store_id', storeId)
        .order('created_at', { ascending: false })
        .limit(limit)

      if (error) {
        console.error('Error fetching recycle history:', error)
        return []
      }

      const rows: StoreRecycleRow[] = []
      data?.forEach((row: any) => {
        rows.push({
          id: row.id,
          created_at: row.created_at,
          user_full_name: row.profiles?.full_name || null,
          user_dni: row.profiles?.dni || null,
          product_model: row.vape_products?.model || null,
          product_brand: row.vape_products?.brand || null,
          product_image_url: row.vape_products?.image_url || null,
          won: !!row.reward_won,
          reward_name: row.rewards?.name || null,
        })
      })

      return rows
    } catch (error) {
      console.error('Error in getStoreRecycleHistory:', error)
      return []
    }
  },
}

// ============================================
// HELPER FUNCTIONS
// ============================================

function formatTimeAgo(dateString: string): string {
  try {
    const date = new Date(dateString)
    const now = new Date()
    const seconds = Math.floor((now.getTime() - date.getTime()) / 1000)

    if (seconds < 60) return 'Hace unos segundos'
    if (seconds < 3600) return `Hace ${Math.floor(seconds / 60)} minutos`
    if (seconds < 86400) return `Hace ${Math.floor(seconds / 3600)} horas`
    if (seconds < 604800) return `Hace ${Math.floor(seconds / 86400)} días`
    if (seconds < 2592000) return `Hace ${Math.floor(seconds / 604800)} semanas`
    return `Hace ${Math.floor(seconds / 2592000)} meses`
  } catch {
    return 'Recientemente'
  }
}

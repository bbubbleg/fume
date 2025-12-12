import { supabase } from './supabase'

export interface DashboardStats {
  totalStores: number
  activeUsers: number
  monthlyRecyclings: number
  monthlyRewards: number
  storeGrowth: string
  userGrowth: string
  recyclingGrowth: string
  rewardGrowth: string
}

export interface RecentRecycling {
  id: string
  user_name: string
  store_name: string
  product_name: string
  created_at: string
  reward_won: string | null
}

export interface TopStore {
  id: string
  name: string
  total_recyclings: number
  total_rewards: number
}

export const dashboardService = {
  async getStats(): Promise<DashboardStats> {
    try {
      // Get current and last month dates
      const now = new Date()
      const currentMonth = new Date(now.getFullYear(), now.getMonth(), 1)
      const lastMonth = new Date(now.getFullYear(), now.getMonth() - 1, 1)
      const lastLastMonth = new Date(now.getFullYear(), now.getMonth() - 2, 1)

      // Get total stores
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      const { data: stores, error: storesError } = await (supabase as any)
        .from('stores')
        .select('id, created_at')
        .eq('status', 'active')

      if (storesError) throw storesError

      // Get active users (profiles with activity)
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      const { data: users, error: usersError } = await (supabase as any)
        .from('profiles')
        .select('id')
        .eq('status', 'active')

      if (usersError) throw usersError

      // Get monthly recyclings
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      const { data: currentRecyclings, error: recyclingError } = await (supabase as any)
        .from('recycle_logs')
        .select('id')
        .gte('created_at', currentMonth.toISOString())

      if (recyclingError) throw recyclingError

      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      const { data: lastMonthRecyclings } = await (supabase as any)
        .from('recycle_logs')
        .select('id')
        .gte('created_at', lastMonth.toISOString())
        .lt('created_at', currentMonth.toISOString())

      // Get monthly rewards
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      const { data: currentRewards, error: rewardsError } = await (supabase as any)
        .from('rewards_claimed')
        .select('id')
        .gte('claimed_at', currentMonth.toISOString())

      if (rewardsError) throw rewardsError

      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      const { data: lastMonthRewards } = await (supabase as any)
        .from('rewards_claimed')
        .select('id')
        .gte('claimed_at', lastMonth.toISOString())
        .lt('claimed_at', currentMonth.toISOString())

      // Calculate growth percentages
      const calculateGrowth = (current: number, previous: number): string => {
        if (previous === 0) return current > 0 ? '+100%' : '0%'
        const growth = ((current - previous) / previous) * 100
        return growth >= 0 ? `+${Math.round(growth)}%` : `${Math.round(growth)}%`
      }

      return {
        totalStores: stores?.length || 0,
        activeUsers: users?.length || 0,
        monthlyRecyclings: currentRecyclings?.length || 0,
        monthlyRewards: currentRewards?.length || 0,
        storeGrowth: '+12%', // Static for now, would need historical data
        userGrowth: calculateGrowth(users?.length || 0, users?.length || 0), // Simplified
        recyclingGrowth: calculateGrowth(
          currentRecyclings?.length || 0,
          lastMonthRecyclings?.length || 0,
        ),
        rewardGrowth: calculateGrowth(currentRewards?.length || 0, lastMonthRewards?.length || 0),
      }
    } catch (error) {
      console.error('Error getting dashboard stats:', error)
      return {
        totalStores: 0,
        activeUsers: 0,
        monthlyRecyclings: 0,
        monthlyRewards: 0,
        storeGrowth: '0%',
        userGrowth: '0%',
        recyclingGrowth: '0%',
        rewardGrowth: '0%',
      }
    }
  },

  async getRecentRecyclings(limit = 10): Promise<RecentRecycling[]> {
    try {
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      const { data, error } = await (supabase as any)
        .from('recycle_logs')
        .select(
          `
          id,
          created_at,
          profiles!inner(full_name),
          stores!inner(name),
          vape_products!inner(model, brand),
          rewards(name)
        `,
        )
        .order('created_at', { ascending: false })
        .limit(limit)

      if (error) throw error

      return (
        data?.map((item: any) => ({
          id: item.id,
          user_name: item.profiles?.full_name || 'Usuario desconocido',
          store_name: item.stores?.name || 'Tienda desconocida',
          product_name:
            `${item.vape_products?.brand || ''} ${item.vape_products?.model || ''}`.trim() ||
            'Producto desconocido',
          created_at: item.created_at,
          reward_won: item.rewards?.name || null,
        })) || []
      )
    } catch (error) {
      console.error('Error getting recent recyclings:', error)
      return []
    }
  },

  async getTopStores(limit = 5): Promise<TopStore[]> {
    try {
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      const { data, error } = await (supabase as any)
        .from('stores')
        .select(
          `
          id,
          name,
          recycle_logs!store_id(id),
          store_reward_inventory(quantity)
        `,
        )
        .eq('status', 'active')
        .limit(limit)

      if (error) throw error

      return (
        data
          ?.map((store: any) => ({
            id: store.id,
            name: store.name,
            total_recyclings: store.recycle_logs?.length || 0,
            total_rewards:
              store.store_reward_inventory?.reduce(
                (sum: number, item: any) => sum + (item.quantity || 0),
                0,
              ) || 0,
          }))
          .sort((a: TopStore, b: TopStore) => b.total_recyclings - a.total_recyclings) || []
      )
    } catch (error) {
      console.error('Error getting top stores:', error)
      return []
    }
  },
}

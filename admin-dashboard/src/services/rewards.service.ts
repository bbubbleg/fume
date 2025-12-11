import { supabase } from './supabase'

export interface Reward {
  id: string
  type: string
  name: string
  description?: string | null
  value?: string | null
  points_required: number | null
  image_url?: string | null
  status: string | null
  created_at: string | null
  updated_at: string | null
}

export interface RewardInsert {
  type: string
  name: string
  description?: string | null
  value?: string | null
  points_required?: number | null
  image_url?: string | null
  status?: string | null
}

export const rewardsService = {
  async getAll() {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const table = (supabase as any).from('rewards')
    const { data, error } = await table
      .select('*')
      .order('created_at', { ascending: false })

    if (error) throw error
    return (data || []) as Reward[]
  },

  async getById(id: string) {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const table = (supabase as any).from('rewards')
    const { data, error } = await table
      .select('*')
      .eq('id', id)
      .single()

    if (error) throw error
    return data as Reward
  },

  async create(reward: RewardInsert) {
    const payload = normalizeReward(reward)

    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const table = (supabase as any).from('rewards')
    const { data, error } = await table
      .insert(payload)
      .select()
      .single()

    if (error) throw error
    return data as Reward
  },

  async update(id: string, updates: Partial<RewardInsert>) {
    const payload = normalizeReward(updates)

    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const table = (supabase as any).from('rewards')
    const { data, error } = await table
      .update(payload)
      .eq('id', id)
      .select()

    if (error) throw error
    if (Array.isArray(data) && data.length > 0) return data[0] as Reward
    return data as Reward
  },

  async deactivate(id: string) {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const table = (supabase as any).from('rewards')
    const { error } = await table
      .update({ status: 'inactive' })
      .eq('id', id)

    if (error) throw error
  },
}

function normalizeReward(reward: Partial<RewardInsert>) {
  return {
    type: reward.type?.trim(),
    name: reward.name?.trim(),
    description: reward.description === '' ? null : reward.description ?? undefined,
    value: reward.value === '' ? null : reward.value ?? undefined,
    points_required: reward.points_required,
    image_url: reward.image_url === '' ? null : reward.image_url ?? undefined,
    status: reward.status || 'active',
  }
}

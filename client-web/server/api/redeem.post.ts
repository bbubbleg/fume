import { createClient } from '@supabase/supabase-js'

export default defineEventHandler(async (event) => {
  const body = await readBody<{
    rewardId?: string
    storeId?: string
    userId?: string
  }>(event)

  if (!body.rewardId || !body.storeId || !body.userId) {
    throw createError({
      statusCode: 400,
      statusMessage: 'rewardId, storeId, and userId are required',
    })
  }

  const config = useRuntimeConfig()
  const supabaseUrl = config.public.supabase.url
  const serviceRoleKey = config.supabase.serviceKey

  if (!supabaseUrl || !serviceRoleKey) {
    console.error('[REDEEM] Missing config:', {
      supabaseUrl: !!supabaseUrl,
      serviceRoleKey: !!serviceRoleKey,
    })
    throw createError({
      statusCode: 500,
      statusMessage: 'Missing Supabase service credentials',
    })
  }

  // Create admin client with service role
  console.log('[REDEEM] Creating admin client...')
  const admin = createClient(supabaseUrl, serviceRoleKey, {
    auth: {
      autoRefreshToken: false,
      persistSession: false,
    },
  })

  const userId = body.userId
  console.log('[REDEEM] Processing redemption for user:', userId)

  // Load reward to get points required
  const { data: reward, error: rewardError } = await admin
    .from('rewards')
    .select('id, points_required, name')
    .eq('id', body.rewardId)
    .eq('status', 'active')
    .single()
  if (rewardError || !reward) {
    throw createError({
      statusCode: 400,
      statusMessage: 'Recompensa no disponible',
    })
  }

  const pointsNeeded = reward.points_required || 0

  // Load profile
  const { data: profile, error: profileError } = await admin
    .from('profiles')
    .select('total_points')
    .eq('id', userId)
    .single()
  if (profileError || !profile) {
    throw createError({
      statusCode: 400,
      statusMessage: 'Perfil no encontrado',
    })
  }
  if ((profile.total_points || 0) < pointsNeeded) {
    throw createError({
      statusCode: 400,
      statusMessage: 'Puntos insuficientes',
    })
  }

  // Check store inventory
  const { data: inventory, error: invError } = await admin
    .from('store_reward_inventory')
    .select('id, quantity')
    .eq('reward_id', body.rewardId)
    .eq('store_id', body.storeId)
    .single()
  if (invError || !inventory) {
    throw createError({
      statusCode: 400,
      statusMessage: 'Inventario no encontrado para la tienda',
    })
  }
  if ((inventory.quantity || 0) <= 0) {
    throw createError({
      statusCode: 400,
      statusMessage: 'Sin stock en esta tienda',
    })
  }

  const claimedAt = new Date().toISOString()

  // Perform updates sequentially (consider RPC/transaction for stricter consistency)
  const { error: invUpdateError } = await admin
    .from('store_reward_inventory')
    .update({ quantity: (inventory.quantity || 0) - 1 })
    .eq('id', inventory.id)
  if (invUpdateError) {
    throw createError({
      statusCode: 500,
      statusMessage: 'No se pudo actualizar inventario',
    })
  }

  const { error: profileUpdateError } = await admin
    .from('profiles')
    .update({ total_points: (profile.total_points || 0) - pointsNeeded })
    .eq('id', userId)
  if (profileUpdateError) {
    throw createError({
      statusCode: 500,
      statusMessage: 'No se pudo actualizar puntos',
    })
  }

  const { data: claim, error: claimError } = await admin
    .from('rewards_claimed')
    .insert({
      user_id: userId,
      reward_id: body.rewardId,
      store_id: body.storeId,
      claimed_at: claimedAt,
    })
    .select('id, claimed_at')
    .single()
  if (claimError || !claim) {
    throw createError({
      statusCode: 500,
      statusMessage: 'No se pudo registrar el canje',
    })
  }

  return {
    success: true,
    claimedAt,
    rewardName: reward.name,
    pointsSpent: pointsNeeded,
    storeId: body.storeId,
  }
})

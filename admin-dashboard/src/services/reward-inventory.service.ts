import { supabase } from './supabase'

export interface InventoryRecord {
  id: string
  reward_id: string
  store_id: string | null
  quantity: number
  min_quantity_alert: number | null
  updated_at?: string | null
}

async function getInventoryRow(
  rewardId: string,
  storeId: string | null,
): Promise<InventoryRecord | null> {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const table = (supabase as any)
    .from('store_reward_inventory')
    .select('id, reward_id, store_id, quantity, min_quantity_alert, updated_at')
    .eq('reward_id', rewardId)

  const query = storeId ? table.eq('store_id', storeId) : table.is('store_id', null)
  const { data, error } = await query.maybeSingle()

  if (error && error.code !== 'PGRST116') {
    // PGRST116 = no rows
    throw error
  }

  if (!data) return null
  const row = data as InventoryRecord
  return {
    id: row.id,
    reward_id: row.reward_id,
    store_id: row.store_id,
    quantity: row.quantity ?? 0,
    min_quantity_alert: row.min_quantity_alert ?? 0,
    updated_at: row.updated_at,
  }
}

async function upsertInventory(
  rewardId: string,
  storeId: string | null,
  quantityDelta: number,
  minQuantityAlert?: number,
): Promise<InventoryRecord> {
  const existing = await getInventoryRow(rewardId, storeId)
  const newQuantity = (existing?.quantity || 0) + quantityDelta
  if (newQuantity < 0) {
    throw new Error('Cantidad insuficiente para completar la operación')
  }

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const table = (supabase as any).from('store_reward_inventory')

  if (existing) {
    const { data, error } = await table
      .update({
        quantity: newQuantity,
        min_quantity_alert: minQuantityAlert ?? existing.min_quantity_alert ?? 0,
      })
      .eq('id', existing.id)
      .select('id, reward_id, store_id, quantity, min_quantity_alert, updated_at')
      .single()

    if (error) throw error
    return data as InventoryRecord
  }

  const { data, error } = await table
    .insert({
      reward_id: rewardId,
      store_id: storeId,
      quantity: newQuantity,
      min_quantity_alert: minQuantityAlert ?? 0,
    })
    .select('id, reward_id, store_id, quantity, min_quantity_alert, updated_at')
    .single()

  if (error) throw error
  return data as InventoryRecord
}

export const rewardInventoryService = {
  async getGeneralQuantity(rewardId: string): Promise<number> {
    const row = await getInventoryRow(rewardId, null)
    return row?.quantity || 0
  },

  async addToGeneral(rewardId: string, quantity: number, minQuantityAlert?: number) {
    if (quantity <= 0) throw new Error('La cantidad debe ser mayor a cero')
    return upsertInventory(rewardId, null, quantity, minQuantityAlert)
  },

  async adjustStoreInventory(
    rewardId: string,
    storeId: string,
    quantityDelta: number,
    minQuantityAlert?: number,
  ) {
    if (!storeId) throw new Error('Tienda requerida')
    return upsertInventory(rewardId, storeId, quantityDelta, minQuantityAlert)
  },

  async transferFromGeneral(
    rewardId: string,
    storeId: string,
    quantity: number,
    minQuantityAlert?: number,
  ) {
    if (quantity <= 0) throw new Error('La cantidad debe ser mayor a cero')
    const general = await getInventoryRow(rewardId, null)
    const available = general?.quantity || 0
    if (available < quantity) {
      throw new Error('Inventario general insuficiente')
    }

    // decrement general
    await upsertInventory(rewardId, null, -quantity, general?.min_quantity_alert ?? undefined)
    // increment store
    return upsertInventory(rewardId, storeId, quantity, minQuantityAlert)
  },
}

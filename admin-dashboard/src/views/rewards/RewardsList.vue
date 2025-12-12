<template>
  <AdminLayout>
    <div class="page">
      <div class="page-header">
        <h1 class="page-title">Recompensas</h1>
        <button class="btn-primary" @click="openCreate">
          <svg class="btn-icon" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4v16m8-8H4" />
          </svg>
          Nueva recompensa
        </button>
      </div>

      <div v-if="loading" class="loading">
        <div class="spinner" />
        <p>Cargando recompensas...</p>
      </div>

      <div v-else>
        <div class="table-card" v-if="rewards.length > 0">
          <table>
            <thead>
              <tr>
                <th class="col-image">Imagen</th>
                <th>Nombre</th>
                <th>Tipo</th>
                <th>Valor</th>
                <th>Puntos</th>
                <th class="text-center">Inventario General</th>
                <th class="text-center">Total en Tiendas</th>
                <th>Estado</th>
                <th class="text-right">Acciones</th>
              </tr>
            </thead>
            <tbody>
              <tr v-for="reward in rewards" :key="reward.id">
                <td class="col-image">
                  <div v-if="reward.image_url" class="thumbnail">
                    <img :src="reward.image_url" :alt="reward.name" />
                  </div>
                  <div v-else class="thumbnail placeholder">
                    <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                        d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                    </svg>
                  </div>
                </td>
                <td>
                  <div class="cell-main">{{ reward.name }}</div>
                  <div v-if="reward.description" class="cell-sub">{{ reward.description }}</div>
                </td>
                <td class="capitalize">{{ reward.type }}</td>
                <td>{{ reward.value || 'N/A' }}</td>
                <td>{{ reward.points_required ?? 0 }}</td>
                <td class="text-center">
                  <span class="inventory-value">{{ reward.generalInventory || 0 }}</span>
                </td>
                <td class="text-center">
                  <span class="inventory-value">{{ reward.totalStoreInventory || 0 }}</span>
                </td>
                <td>
                  <span :class="statusClass(reward.status)">
                    <span class="dot" />
                    {{ statusText(reward.status) }}
                  </span>
                </td>
                <td class="actions">
                  <button class="action view" title="Ver detalles" @click.stop="viewReward(reward)">
                    <svg fill="none" stroke="currentColor" viewBox="0 0 24 24" class="icon-sm">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                        d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                        d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                    </svg>
                  </button>
                  <button class="action" title="Inventario" @click.stop="openInventory(reward)">
                    <svg fill="none" stroke="currentColor" viewBox="0 0 24 24" class="icon-sm">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                        d="M20 13V7a2 2 0 00-2-2h-2m4 8v2a2 2 0 01-2 2h-2m4-4H4m8 4H8a2 2 0 01-2-2v-2m0 0V7a2 2 0 012-2h4m-6 8h6" />
                    </svg>
                  </button>
                  <button class="action" title="Editar" @click.stop="editReward(reward)">
                    <svg fill="none" stroke="currentColor" viewBox="0 0 24 24" class="icon-sm">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                        d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                    </svg>
                  </button>
                  <button class="action danger" title="Desactivar" @click.stop="deleteReward(reward)">
                    <svg fill="none" stroke="currentColor" viewBox="0 0 24 24" class="icon-sm">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                        d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                    </svg>
                  </button>
                </td>
              </tr>
            </tbody>
          </table>
        </div>

        <div v-else class="empty">
          <p class="empty-title">No hay recompensas registradas</p>
          <p class="empty-sub">Agrega tu primera recompensa para comenzar</p>
          <button class="btn-primary" @click="openCreate">Crear recompensa</button>
        </div>
      </div>

      <RewardFormModal v-if="showModal" :reward="editingReward" @close="closeModal" @saved="handleSaved" />
      <RewardInventoryModal v-if="showInventoryModal && inventoryReward" :reward="inventoryReward" :stores="stores"
        @close="() => { showInventoryModal = false; inventoryReward = null }" @saved="loadRewards" />
    </div>
  </AdminLayout>
</template>

<script setup lang="ts">
import { defineOptions, onMounted, ref } from 'vue'
import { useRouter } from 'vue-router'
import AdminLayout from '@/components/layout/AdminLayout.vue'
import RewardFormModal from '@/components/rewards/RewardFormModal.vue'
import RewardInventoryModal from '@/components/rewards/RewardInventoryModal.vue'
import { rewardsService, type Reward } from '@/services/rewards.service'
import { storesService, type Store } from '@/services/stores.service'
import { rewardInventoryService } from '@/services/reward-inventory.service'
import { supabase } from '@/services/supabase'

interface RewardWithInventory extends Reward {
  generalInventory?: number
  totalStoreInventory?: number
}

defineOptions({
  name: 'RewardsListView'
})

const router = useRouter()
const rewards = ref<RewardWithInventory[]>([])
const loading = ref(true)
const showModal = ref(false)
const showInventoryModal = ref(false)
const editingReward = ref<Reward | null>(null)
const inventoryReward = ref<Reward | null>(null)
const stores = ref<Store[]>([])

onMounted(async () => {
  await Promise.all([loadRewards(), loadStores()])
})

async function loadRewards() {
  loading.value = true
  try {
    const baseRewards = await rewardsService.getAll()

    // Load inventory data for each reward
    const rewardsWithInventory = await Promise.all(
      baseRewards.map(async (reward) => {
        try {
          const generalInventory = await rewardInventoryService.getGeneralQuantity(reward.id)
          const storeInventory = await getStoreInventoryTotal(reward.id)
          return {
            ...reward,
            generalInventory,
            totalStoreInventory: storeInventory
          }
        } catch (error) {
          console.error(`Error loading inventory for reward ${reward.id}:`, error)
          return {
            ...reward,
            generalInventory: 0,
            totalStoreInventory: 0
          }
        }
      })
    )

    rewards.value = rewardsWithInventory
  } catch (error) {
    console.error('Error loading rewards', error)
    alert('No se pudieron cargar las recompensas')
  } finally {
    loading.value = false
  }
}

async function getStoreInventoryTotal(rewardId: string): Promise<number> {
  try {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const { data, error } = await (supabase as any)
      .from('store_reward_inventory')
      .select('quantity')
      .eq('reward_id', rewardId)
      .not('store_id', 'is', null)

    if (error) throw error
    return data?.reduce((sum: number, item: { quantity: number }) => sum + (item.quantity || 0), 0) || 0
  } catch (error) {
    console.error('Error getting store inventory total:', error)
    return 0
  }
}

async function loadStores() {
  try {
    const allStores = await storesService.getAll()
    stores.value = allStores.filter((s) => s.status === 'active')
  } catch (error) {
    console.error('Error loading stores', error)
  }
}

function openCreate() {
  editingReward.value = null
  showModal.value = true
}

function editReward(reward: Reward) {
  editingReward.value = reward
  showModal.value = true
}

function viewReward(reward: Reward) {
  router.push(`/rewards/${reward.id}`)
}

function openInventory(reward: Reward) {
  inventoryReward.value = reward
  showInventoryModal.value = true
}

async function deleteReward(reward: Reward) {
  if (!confirm(`¿Desactivar "${reward.name}"?`)) return

  try {
    await rewardsService.deactivate(reward.id)
    await loadRewards()
  } catch (error) {
    console.error('Error deleting reward', error)
    alert('No se pudo desactivar la recompensa')
  }
}

function closeModal() {
  showModal.value = false
  editingReward.value = null
}

async function handleSaved() {
  closeModal()
  await loadRewards()
}

function statusClass(status: string | null) {
  return status === 'active' ? 'status status-active' : 'status status-inactive'
}

function statusText(status: string | null) {
  if (status === 'active') return 'Activa'
  if (status === 'inactive') return 'Inactiva'
  return 'Desconocido'
}
</script>

<style scoped>
.page {
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
}

.page-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 1.5rem;
}

.page-title {
  font-size: 1.875rem;
  font-weight: 700;
  color: #111827;
  letter-spacing: -0.025em;
  margin: 0;
}

.btn-primary {
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  background: #6366f1;
  color: #fff;
  border: none;
  padding: 0.7rem 1.1rem;
  border-radius: 10px;
  font-weight: 600;
  cursor: pointer;
  transition: background 0.2s ease;
}

.btn-primary:hover {
  background: #4f46e5;
}

.btn-icon {
  width: 1.25rem;
  height: 1.25rem;
}

.loading {
  display: flex;
  gap: 0.75rem;
  align-items: center;
}

.spinner {
  width: 24px;
  height: 24px;
  border: 3px solid #e5e7eb;
  border-top-color: #6366f1;
  border-radius: 50%;
  animation: spin 1s linear infinite;
}

@keyframes spin {
  to {
    transform: rotate(360deg);
  }
}

.table-card {
  background: #fff;
  border-radius: 14px;
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.05);
  overflow: hidden;
}

table {
  width: 100%;
  border-collapse: collapse;
}

th,
td {
  padding: 1rem 1.25rem;
  text-align: left;
  border-bottom: 1px solid #e5e7eb;
}

thead {
  background: #f9fafb;
  color: #6b7280;
  font-weight: 700;
}

tbody tr:hover {
  background: #f8fafc;
}

.cell-main {
  font-weight: 600;
  color: #111827;
}

.cell-sub {
  font-size: 0.875rem;
  color: #6b7280;
}

.status {
  display: inline-flex;
  align-items: center;
  gap: 0.35rem;
  padding: 0.35rem 0.7rem;
  border-radius: 999px;
  font-weight: 600;
  font-size: 0.9rem;
}

.status-active {
  background: #ecfdf3;
  color: #166534;
}

.status-inactive {
  background: #fef2f2;
  color: #b91c1c;
}

.dot {
  width: 8px;
  height: 8px;
  border-radius: 999px;
  background: currentColor;
}

.actions {
  display: flex;
  gap: 0.35rem;
  justify-content: flex-end;
}

.action {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 36px;
  height: 36px;
  border: 1px solid #e5e7eb;
  background: #fff;
  border-radius: 8px;
  cursor: pointer;
  transition: all 0.2s ease;
  color: #6366f1;
}

.action:hover {
  background: #f3f4f6;
  border-color: #d1d5db;
}

.action.danger {
  color: #b91c1c;
}

.action.view {
  color: #10b981;
}

.action.view:hover {
  background: #d1fae5;
  border-color: #a7f3d0;
}

.action.danger:hover {
  background: #fef2f2;
  border-color: #fecdd3;
}

.inventory-value {
  font-weight: 600;
  color: #374151;
  background: #f3f4f6;
  padding: 0.25rem 0.5rem;
  border-radius: 6px;
  display: inline-block;
  min-width: 2rem;
}

.icon-sm {
  width: 18px;
  height: 18px;
  stroke-width: 2.5px;
}

.text-center {
  text-align: center;
}

.empty {
  text-align: center;
  padding: 3rem 1rem;
  background: #fff;
  border-radius: 14px;
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.05);
}

.empty-title {
  font-weight: 700;
  font-size: 1.25rem;
}

.empty-sub {
  color: #6b7280;
  margin: 0.35rem 0 1rem;
}

.text-right {
  text-align: right;
}

.capitalize {
  text-transform: capitalize;
}

.col-image {
  width: 4rem;
  text-align: center;
}

.thumbnail {
  width: 3.5rem;
  height: 3.5rem;
  border-radius: 10px;
  overflow: hidden;
  display: flex;
  align-items: center;
  justify-content: center;
  background: #f3f4f6;
  border: 1px solid #e5e7eb;
  margin: 0 auto;
}

.thumbnail img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.thumbnail.placeholder {
  background: #f9fafb;
  color: #d1d5db;
}

.thumbnail.placeholder svg {
  width: 1.5rem;
  height: 1.5rem;
}
</style>

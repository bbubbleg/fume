<template>
  <AdminLayout>
    <div v-if="loading" class="loading-container">
      <div class="spinner"></div>
      <p class="loading-text">Cargando información...</p>
    </div>

    <div v-else-if="store" class="store-details-page">
      <!-- Header -->
      <div class="page-header">
        <div class="header-left">
          <button @click="goBack" class="back-button">
            <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 19l-7-7 7-7"></path>
            </svg>
          </button>
          <div class="header-info">
            <h1 class="page-title">{{ store.name }}</h1>
            <div style="display: flex; gap: 0.75rem; align-items: center;">
              <span :class="getStatusClass(store.status)">
                <span class="status-dot"></span>
                {{ getStatusText(store.status) }}
              </span>
              <span :class="{
                'status-badge': true,
                'realtime-connected': realtimeStatus === 'connected',
                'realtime-connecting': realtimeStatus === 'connecting',
                'realtime-error': realtimeStatus === 'error',
                'realtime-disconnected': realtimeStatus === 'disconnected',
              }">
                <span class="status-dot"></span>
                <span v-if="realtimeStatus === 'connected'">En vivo</span>
                <span v-else-if="realtimeStatus === 'connecting'">Conectando...</span>
                <span v-else-if="realtimeStatus === 'error'">Error</span>
                <span v-else>Sin conexión</span>
              </span>
            </div>
            <span v-if="lastUpdate" style="font-size: 0.75rem; color: #9ca3af; margin-top: 0.25rem;">
              Última actualización: {{ lastUpdate.toLocaleTimeString('es-HN') }}
            </span>
          </div>
        </div>
        <div class="header-actions">
          <button @click="showQRModal = true" class="header-btn header-btn-secondary">
            <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                d="M12 4v1m6 11h2m-6 0h-2v4m0-11v3m0 0h.01M12 12h4.01M16 20h4M4 12h4m12 0h.01M5 8h2a1 1 0 001-1V5a1 1 0 00-1-1H5a1 1 0 00-1 1v2a1 1 0 001 1zm12 0h2a1 1 0 001-1V5a1 1 0 00-1-1h-2a1 1 0 00-1 1v2a1 1 0 001 1zM5 20h2a1 1 0 001-1v-2a1 1 0 00-1-1H5a1 1 0 00-1 1v2a1 1 0 001 1z">
              </path>
            </svg>
            Ver QR
          </button>
          <button @click="editStore" class="header-btn header-btn-secondary">
            <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z">
              </path>
            </svg>
            Editar
          </button>
        </div>
      </div>

      <!-- Stats Grid -->
      <div class="stats-grid">
        <div class="stat-card">
          <div class="stat-icon stat-icon-green">
            <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                d="M3 6l3 1m0 0l-3 9a5.002 5.002 0 006.001 0M6 7l3 9M6 7l6-2m6 2l3-1m-3 1l-3 9a5.002 5.002 0 006.001 0M18 7l3 9m-3-9l-6-2m0-2v2m0 16V5m0 16H9m3 0h3">
              </path>
            </svg>
          </div>
          <div class="stat-content">
            <div class="stat-value">{{ stats.totalRecycled }}</div>
            <div class="stat-label">Vapes Reciclados</div>
          </div>
        </div>

        <div class="stat-card">
          <div class="stat-icon stat-icon-blue">
            <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z">
              </path>
            </svg>
          </div>
          <div class="stat-content">
            <div class="stat-value">{{ stats.totalRewards }}</div>
            <div class="stat-label">Recompensas Canjeadas</div>
          </div>
        </div>

        <div class="stat-card">
          <div class="stat-icon stat-icon-purple">
            <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z">
              </path>
            </svg>
          </div>
          <div class="stat-content">
            <div class="stat-value">{{ stats.activeUsers }}</div>
            <div class="stat-label">Usuarios Activos</div>
          </div>
        </div>

        <div class="stat-card">
          <div class="stat-icon stat-icon-yellow">
            <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4"></path>
            </svg>
          </div>
          <div class="stat-content">
            <div class="stat-value">{{ stats.inventoryCount }}</div>
            <div class="stat-label">Items en Inventario</div>
          </div>
        </div>
      </div>

      <!-- Content Grid -->
      <div class="content-grid">
        <!-- Store Information -->
        <div class="info-section">
          <div class="section-header">
            <h2 class="section-title">Información General</h2>
          </div>
          <div class="info-content">
            <div class="info-item">
              <div class="info-label">Dirección</div>
              <div class="info-value">{{ store.address }}</div>
            </div>
            <div class="info-item">
              <div class="info-label">Teléfono</div>
              <div class="info-value">{{ store.phone || 'No especificado' }}</div>
            </div>
            <div class="info-item">
              <div class="info-label">Email</div>
              <div class="info-value">{{ store.email || 'No especificado' }}</div>
            </div>
            <div class="info-item">
              <div class="info-label">Horario</div>
              <div class="info-value whitespace-pre-wrap">{{ store.opening_hours || 'No especificado' }}</div>
            </div>
            <div class="info-item">
              <div class="info-label">Coordenadas</div>
              <div class="info-value coords">
                <span>Lat: {{ store.latitude.toFixed(6) }}</span>
                <span>Lng: {{ store.longitude.toFixed(6) }}</span>
              </div>
            </div>
          </div>
        </div>

        <!-- Rewards Inventory -->
        <div class="inventory-section">
          <div class="section-header">
            <h2 class="section-title">Inventario de Recompensas</h2>
            <button class="section-action" @click="openRewardInventoryModal">
              <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4v16m8-8H4"></path>
              </svg>
              Agregar
            </button>
          </div>
          <div class="inventory-list">
            <div v-if="inventory.length === 0" class="empty-inventory">
              <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                  d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4"></path>
              </svg>
              <p>No hay items en inventario</p>
            </div>
            <div v-else v-for="item in inventory" :key="item.id" class="inventory-item">
              <div class="item-icon">🎁</div>
              <div class="item-details">
                <div class="item-name">{{ item.name }}</div>
                <div class="item-meta">{{ item.points }} puntos • {{ item.category }}</div>
              </div>
              <div class="item-stock" :class="{ 'low-stock': item.stock < 10 }">
                <span class="stock-value">{{ item.stock }}</span>
                <span class="stock-label">en stock</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- Recent Activity -->
      <div class="activity-section">
        <div class="section-header">
          <h2 class="section-title">Actividad Reciente</h2>
          <button class="section-action-link">Ver todo</button>
        </div>
        <div class="activity-list">
          <div v-if="recentActivity.length === 0" class="empty-activity">
            <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2">
              </path>
            </svg>
            <p>No hay actividad reciente</p>
          </div>
          <div v-else v-for="activity in recentActivity" :key="activity.id" class="activity-item">
            <div class="activity-icon" :class="`activity-${activity.type}`">
              <svg v-if="activity.type === 'recycle'" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                  d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15">
                </path>
              </svg>
              <svg v-else-if="activity.type === 'reward'" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                  d="M12 8v13m0-13V6a2 2 0 112 2h-2zm0 0V5.5A2.5 2.5 0 109.5 8H12zm-7 4h14M5 12a2 2 0 110-4h14a2 2 0 110 4M5 12v7a2 2 0 002 2h10a2 2 0 002-2v-7">
                </path>
              </svg>
              <svg v-else fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                  d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"></path>
              </svg>
            </div>
            <div class="activity-content">
              <div class="activity-title">{{ activity.title }}</div>
              <div class="activity-description">{{ activity.description }}</div>
            </div>
            <div class="activity-time">{{ activity.time }}</div>
          </div>
        </div>
      </div>
    </div>

    <div v-else class="error-container">
      <p>Tienda no encontrada</p>
      <button @click="goBack" class="btn-primary">Volver a tiendas</button>
    </div>

    <!-- Reward Inventory Modal -->
    <div v-if="showRewardModal" class="modal-overlay" @click.self="showRewardModal = false">
      <div class="modal-card">
        <div class="modal-header">
          <h3>Agregar recompensa a la tienda</h3>
          <button class="btn-close" @click="showRewardModal = false">×</button>
        </div>
        <div class="modal-body">
          <div class="field">
            <label class="field-label">Recompensa</label>
            <select v-model="selectedRewardId" class="input" @change="onRewardChange">
              <option value="">Selecciona una recompensa</option>
              <option v-for="reward in rewardOptions" :key="reward.id" :value="reward.id">{{ reward.name }}</option>
            </select>
          </div>

          <div class="field">
            <label class="field-label">Cantidad</label>
            <input v-model.number="rewardQuantity" type="number" min="1" class="input" />
          </div>

          <div class="field checkbox-row">
            <label class="checkbox">
              <input type="checkbox" v-model="useGeneralInventory" />
              <span>Descontar del inventario general</span>
            </label>
            <span class="general-qty">General disponible: {{ generalAvailable }}</span>
          </div>

          <div v-if="inventoryError" class="alert">{{ inventoryError }}</div>
        </div>
        <div class="modal-footer">
          <button class="btn-secondary" @click="showRewardModal = false">Cancelar</button>
          <button class="btn-primary" @click="saveRewardInventory">Guardar</button>
        </div>
      </div>
    </div>

    <!-- Recycle History Detailed -->
    <div v-if="store" class="activity-section" style="margin-top: 1.5rem;">
      <div class="section-header">
        <h2 class="section-title">Historial de Reciclaje</h2>
      </div>
      <div class="p-4 overflow-x-auto">
        <table class="min-w-full text-sm">
          <thead>
            <tr class="text-left text-gray-600">
              <th class="py-2 pr-4">Fecha</th>
              <th class="py-2 pr-4">Modelo</th>
              <th class="py-2 pr-4">Imagen</th>
              <th class="py-2 pr-4">Recicló</th>
              <th class="py-2 pr-4">Resultado</th>
            </tr>
          </thead>
          <tbody>
            <tr v-if="recycleHistory.length === 0">
              <td colspan="5" class="py-4 text-gray-500">Sin registros de reciclaje</td>
            </tr>
            <tr v-for="row in recycleHistory" :key="row.id" class="border-t">
              <td class="py-2 pr-4">{{ new Date(row.created_at).toLocaleString('es-HN') }}</td>
              <td class="py-2 pr-4">{{ row.product_brand }} {{ row.product_model }}</td>
              <td class="py-2 pr-4">
                <div v-if="row.product_image_url" class="h-10 w-10 bg-gray-100 rounded overflow-hidden">
                  <img :src="row.product_image_url" alt="modelo" class="h-full w-full object-contain" />
                </div>
                <span v-else class="text-gray-400">—</span>
              </td>
              <td class="py-2 pr-4">{{ row.user_full_name || 'Anónimo' }}<span v-if="row.user_dni"> • {{ row.user_dni
                  }}</span></td>
              <td class="py-2 pr-4">
                <span v-if="row.won"
                  class="inline-flex items-center px-2 py-1 rounded-full text-xs font-semibold bg-green-100 text-green-700">Ganó
                  {{ row.reward_name || '' }}</span>
                <span v-else
                  class="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-gray-100 text-gray-700">Sin
                  premio</span>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>

    <!-- Modals -->
    <StoreFormModal v-if="showEditModal && store" :store="store" @close="showEditModal = false" @save="handleSave" />
    <QRCodeModal v-if="showQRModal && store" :store="store" @close="showQRModal = false" />
  </AdminLayout>
</template>

<script setup lang="ts">
import { ref, onMounted, onBeforeUnmount } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { storesService, type Store } from '@/services/stores.service'
import { storesExtendedService, type StoreRecycleRow } from '@/services/stores-extended.service'
import { rewardsService, type Reward } from '@/services/rewards.service'
import { rewardInventoryService } from '@/services/reward-inventory.service'
import AdminLayout from '@/components/layout/AdminLayout.vue'
import StoreFormModal from '@/components/stores/StoreFormModal.vue'
import QRCodeModal from '@/components/stores/QRCodeModal.vue'
import { supabase } from '@/services/supabase'

defineOptions({
  name: 'StoreDetailsView'
})

const route = useRoute()
const router = useRouter()

// State
const store = ref<Store | null>(null)
const loading = ref(true)
const showEditModal = ref(false)
const showQRModal = ref(false)
const showRewardModal = ref(false)

// Mock data - Replace with real API calls
const stats = ref({
  totalRecycled: 0,
  totalRewards: 0,
  activeUsers: 0,
  inventoryCount: 0
})

const inventory = ref<Array<{ id: string; name: string; points: number; category: string; stock: number }>>(
  []
)

const rewardOptions = ref<Reward[]>([])
const selectedRewardId = ref('')
const rewardQuantity = ref<number>(1)
const useGeneralInventory = ref(true)
const generalAvailable = ref<number>(0)
const inventoryError = ref('')

const recentActivity = ref<Array<{ id: string; type: string; title: string; description: string; time: string }>>(
  []
)
const recycleHistory = ref<StoreRecycleRow[]>([])
const realtimeStatus = ref<'connecting' | 'connected' | 'disconnected' | 'error'>('disconnected')
const lastUpdate = ref<Date | null>(null)
let recycleSubscription: any = null

// Lifecycle
onMounted(async () => {
  await Promise.all([loadStore(), loadRewards()])
  if (store.value) {
    console.log('[REALTIME] Setting up subscription for store:', store.value.id)
    realtimeStatus.value = 'connecting'

    recycleSubscription = supabase
      .channel(`store-recycle-${store.value.id}`)
      .on('postgres_changes', { event: '*', schema: 'public', table: 'recycle_logs', filter: `store_id=eq.${store.value.id}` }, async (payload) => {
        console.log('[REALTIME] recycle_logs changed:', payload)
        lastUpdate.value = new Date()
        await loadRecycleHistory(store.value!.id)
        // Also refresh stats when recycle logs change
        await loadStore()
      })
      .on('postgres_changes', { event: '*', schema: 'public', table: 'rewards_claimed', filter: `store_id=eq.${store.value.id}` }, async (payload) => {
        console.log('[REALTIME] rewards_claimed changed:', payload)
        lastUpdate.value = new Date()
        // Refresh stats and activity when rewards are claimed
        await loadStore()
      })
      .on('postgres_changes', { event: '*', schema: 'public', table: 'store_reward_inventory', filter: `store_id=eq.${store.value.id}` }, async (payload) => {
        console.log('[REALTIME] store_reward_inventory changed:', payload)
        lastUpdate.value = new Date()
        // Refresh inventory view on any change
        await reloadInventory()
      })
      .subscribe((status, err) => {
        console.log('[REALTIME] Subscription status:', status, err)
        if (status === 'SUBSCRIBED') {
          realtimeStatus.value = 'connected'
          console.log('[REALTIME] ✓ Successfully subscribed to store changes')
        } else if (status === 'CHANNEL_ERROR' || status === 'TIMED_OUT') {
          realtimeStatus.value = 'error'
          console.error('[REALTIME] ✗ Subscription error:', err)
        } else if (status === 'CLOSED') {
          realtimeStatus.value = 'disconnected'
          console.log('[REALTIME] Connection closed')
        }
      })
  }
})

onBeforeUnmount(() => {
  console.log('[REALTIME] Cleaning up subscription')
  if (recycleSubscription) {
    supabase.removeChannel(recycleSubscription)
    recycleSubscription = null
  }
  realtimeStatus.value = 'disconnected'
})

// Methods
async function loadStore() {
  loading.value = true
  try {
    const storeId = route.params.id as string
    store.value = await storesService.getById(storeId)

    // Load stats, inventory, and activity in parallel
    const [storeStats, storeInventory, storeActivityList] = await Promise.all([
      storesExtendedService.getStoreStats(storeId),
      storesExtendedService.getStoreInventory(storeId),
      storesExtendedService.getStoreActivity(storeId, 10),
    ])

    stats.value = storeStats
    inventory.value = storeInventory.map(item => ({
      ...item,
      stock: item.quantity,
    }))
    recentActivity.value = storeActivityList
    await loadRecycleHistory(storeId)
  } catch (error) {
    console.error('Error loading store:', error)
  } finally {
    loading.value = false
  }
}

async function loadRecycleHistory(storeId: string) {
  recycleHistory.value = await storesExtendedService.getStoreRecycleHistory(storeId, 50)
}

async function loadRewards() {
  try {
    const rewards = await rewardsService.getAll()
    rewardOptions.value = rewards.filter((r) => r.status === 'active')
  } catch (error) {
    console.error('Error loading rewards', error)
  }
}

async function reloadInventory() {
  if (!store.value) return
  const storeInventory = await storesExtendedService.getStoreInventory(store.value.id)
  inventory.value = storeInventory.map((i) => ({
    id: i.id,
    name: i.name,
    points: i.points,
    category: i.category,
    stock: i.quantity,
  }))
}

async function openRewardInventoryModal() {
  inventoryError.value = ''
  rewardQuantity.value = 1
  selectedRewardId.value = ''
  useGeneralInventory.value = true
  generalAvailable.value = 0
  showRewardModal.value = true
}

async function onRewardChange() {
  if (!selectedRewardId.value) {
    generalAvailable.value = 0
    return
  }
  try {
    generalAvailable.value = await rewardInventoryService.getGeneralQuantity(selectedRewardId.value)
  } catch (error) {
    console.error('Error loading general inventory', error)
    generalAvailable.value = 0
  }
}

async function saveRewardInventory() {
  if (!store.value) return
  inventoryError.value = ''
  if (!selectedRewardId.value) {
    inventoryError.value = 'Selecciona una recompensa'
    return
  }
  if (!rewardQuantity.value || rewardQuantity.value <= 0) {
    inventoryError.value = 'Ingresa una cantidad válida'
    return
  }

  try {
    if (useGeneralInventory.value) {
      await rewardInventoryService.transferFromGeneral(selectedRewardId.value, store.value.id, rewardQuantity.value)
    } else {
      await rewardInventoryService.adjustStoreInventory(selectedRewardId.value, store.value.id, rewardQuantity.value)
    }
    await reloadInventory()
    showRewardModal.value = false
  } catch (error) {
    console.error('Error updating inventory', error)
    inventoryError.value = error instanceof Error ? error.message : 'No se pudo actualizar el inventario'
  }
}

function goBack() {
  router.push('/stores')
}

function editStore() {
  showEditModal.value = true
}

async function handleSave() {
  showEditModal.value = false
  await loadStore()
}

// Helpers
const getStatusClass = (status: string) => {
  const classes = {
    active: 'status-badge status-active',
    inactive: 'status-badge status-inactive',
    maintenance: 'status-badge status-maintenance'
  }
  return classes[status as keyof typeof classes] || 'status-badge status-inactive'
}

const getStatusText = (status: string) => {
  const texts = {
    active: 'Activa',
    inactive: 'Inactiva',
    maintenance: 'Mantenimiento'
  }
  return texts[status as keyof typeof texts] || status
}
</script>

<style scoped>
.store-details-page {
  max-width: 1400px;
  margin: 0 auto;
}

/* Loading & Error States */
.loading-container,
.error-container {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  min-height: 60vh;
  gap: 1rem;
}

.spinner {
  animation: spin 1s linear infinite;
  border-radius: 9999px;
  height: 3rem;
  width: 3rem;
  border: 2px solid rgba(99, 102, 241, 0.1);
  border-top-color: #6366f1;
}

.loading-text {
  color: #6b7280;
  font-size: 0.9375rem;
}

@keyframes spin {
  from {
    transform: rotate(0deg);
  }

  to {
    transform: rotate(360deg);
  }
}

/* Page Header */
.page-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 2rem;
  gap: 1rem;
}

.header-left {
  display: flex;
  align-items: center;
  gap: 1rem;
}

.back-button {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 2.5rem;
  height: 2.5rem;
  background: rgba(255, 255, 255, 0.8);
  backdrop-filter: blur(10px);
  border: 1px solid rgba(229, 231, 235, 0.5);
  border-radius: 12px;
  color: #4b5563;
  cursor: pointer;
  transition: all 0.2s ease;
}

.back-button svg {
  width: 1.25rem;
  height: 1.25rem;
}

.back-button:hover {
  background: rgba(249, 250, 251, 0.9);
  transform: translateX(-2px);
}

.header-info {
  display: flex;
  align-items: center;
  gap: 1rem;
}

.page-title {
  font-size: 2rem;
  font-weight: 700;
  color: #111827;
  letter-spacing: -0.025em;
}

.header-actions {
  display: flex;
  gap: 0.75rem;
}

.header-btn {
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.625rem 1.25rem;
  border-radius: 12px;
  font-size: 0.9375rem;
  font-weight: 500;
  border: 1px solid;
  cursor: pointer;
  transition: all 0.2s ease;
}

.header-btn svg {
  width: 1.125rem;
  height: 1.125rem;
}

.header-btn-secondary {
  background: rgba(255, 255, 255, 0.8);
  backdrop-filter: blur(10px);
  border-color: rgba(229, 231, 235, 0.5);
  color: #4b5563;
}

.header-btn-secondary:hover {
  background: rgba(249, 250, 251, 0.9);
  border-color: rgba(209, 213, 219, 0.8);
  transform: translateY(-1px);
  box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1);
}

/* Status Badge */
.status-badge {
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.375rem 0.875rem;
  border-radius: 12px;
  font-size: 0.875rem;
  font-weight: 500;
  background: rgba(243, 244, 246, 0.8);
  backdrop-filter: blur(10px);
}

.status-dot {
  width: 0.5rem;
  height: 0.5rem;
  border-radius: 50%;
}

.status-active {
  background: rgba(209, 250, 229, 0.8);
  color: #065f46;
}

.status-active .status-dot {
  background: #10b981;
  box-shadow: 0 0 0 2px rgba(16, 185, 129, 0.2);
}

.status-inactive {
  background: rgba(243, 244, 246, 0.8);
  color: #4b5563;
}

.status-inactive .status-dot {
  background: #9ca3af;
}

/* Realtime Status Badges */
.realtime-connected {
  background: rgba(209, 250, 229, 0.9);
  color: #065f46;
}

.realtime-connected .status-dot {
  background: #10b981;
  animation: pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite;
}

.realtime-connecting {
  background: rgba(254, 243, 199, 0.9);
  color: #92400e;
}

.realtime-connecting .status-dot {
  background: #f59e0b;
  animation: pulse 1.5s cubic-bezier(0.4, 0, 0.6, 1) infinite;
}

.realtime-error {
  background: rgba(254, 226, 226, 0.9);
  color: #991b1b;
}

.realtime-error .status-dot {
  background: #ef4444;
}

.realtime-disconnected {
  background: rgba(243, 244, 246, 0.9);
  color: #6b7280;
}

.realtime-disconnected .status-dot {
  background: #9ca3af;
}

@keyframes pulse {

  0%,
  100% {
    opacity: 1;
  }

  50% {
    opacity: 0.5;
  }
}

/* Stats Grid */
.stats-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 1.5rem;
  margin-bottom: 2rem;
}

.stat-card {
  display: flex;
  align-items: center;
  gap: 1rem;
  padding: 1.5rem;
  background: rgba(255, 255, 255, 0.7);
  backdrop-filter: blur(20px);
  border: 1px solid rgba(255, 255, 255, 0.3);
  border-radius: 16px;
  box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.05);
}

.stat-icon {
  width: 3rem;
  height: 3rem;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 14px;
}

.stat-icon svg {
  width: 1.5rem;
  height: 1.5rem;
}

.stat-icon-green {
  background: rgba(209, 250, 229, 0.8);
  color: #059669;
}

.stat-icon-blue {
  background: rgba(219, 234, 254, 0.8);
  color: #2563eb;
}

.stat-icon-purple {
  background: rgba(233, 213, 255, 0.8);
  color: #9333ea;
}

.stat-icon-yellow {
  background: rgba(254, 243, 199, 0.8);
  color: #d97706;
}

.stat-content {
  flex: 1;
}

.stat-value {
  font-size: 1.875rem;
  font-weight: 700;
  color: #111827;
  line-height: 1;
}

.stat-label {
  font-size: 0.875rem;
  color: #6b7280;
  margin-top: 0.25rem;
}

/* Content Grid */
.content-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 1.5rem;
  margin-bottom: 2rem;
}

@media (max-width: 1024px) {
  .content-grid {
    grid-template-columns: 1fr;
  }
}

/* Section Styles */
.info-section,
.inventory-section,
.activity-section {
  background: rgba(255, 255, 255, 0.7);
  backdrop-filter: blur(20px);
  border: 1px solid rgba(255, 255, 255, 0.3);
  border-radius: 16px;
  overflow: hidden;
  box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.05);
}

.section-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 1.5rem;
  border-bottom: 1px solid rgba(229, 231, 235, 0.3);
}

.section-title {
  font-size: 1.125rem;
  font-weight: 600;
  color: #111827;
}

.section-action {
  display: inline-flex;
  align-items: center;
  gap: 0.375rem;
  padding: 0.5rem 0.875rem;
  background: rgba(99, 102, 241, 0.95);
  backdrop-filter: blur(10px);
  border: 1px solid rgba(99, 102, 241, 0.3);
  border-radius: 10px;
  color: white;
  font-size: 0.875rem;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.2s ease;
}

.section-action svg {
  width: 1rem;
  height: 1rem;
}

.section-action:hover {
  background: rgba(79, 70, 229, 1);
  transform: translateY(-1px);
  box-shadow: 0 4px 6px -1px rgba(99, 102, 241, 0.3);
}

.section-action-link {
  color: #6366f1;
  font-size: 0.875rem;
  font-weight: 500;
  cursor: pointer;
  transition: color 0.2s ease;
}

.section-action-link:hover {
  color: #4f46e5;
}

/* Info Content */
.info-content {
  padding: 1.5rem;
  display: flex;
  flex-direction: column;
  gap: 1.25rem;
}

.info-item {
  display: flex;
  flex-direction: column;
  gap: 0.375rem;
}

.info-label {
  font-size: 0.8125rem;
  font-weight: 600;
  color: #6b7280;
  text-transform: uppercase;
  letter-spacing: 0.05em;
}

.info-value {
  font-size: 0.9375rem;
  color: #1f2937;
}

.info-value.coords {
  display: flex;
  flex-direction: column;
  gap: 0.25rem;
  font-family: 'SF Mono', 'Monaco', 'Courier New', monospace;
  font-size: 0.875rem;
  color: #6b7280;
}

.whitespace-pre-wrap {
  white-space: pre-wrap;
}

/* Inventory List */
.inventory-list {
  padding: 1rem;
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
}

.empty-inventory,
.empty-activity {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 3rem 1rem;
  color: #9ca3af;
  text-align: center;
}

.empty-inventory svg,
.empty-activity svg {
  width: 3rem;
  height: 3rem;
  margin-bottom: 0.75rem;
}

.inventory-item {
  display: flex;
  align-items: center;
  gap: 1rem;
  padding: 1rem;
  background: rgba(249, 250, 251, 0.5);
  border-radius: 12px;
  transition: background-color 0.2s ease;
}

.inventory-item:hover {
  background: rgba(243, 244, 246, 0.8);
}

.item-icon {
  width: 2.5rem;
  height: 2.5rem;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 1.5rem;
  background: rgba(255, 255, 255, 0.8);
  border-radius: 10px;
}

.item-details {
  flex: 1;
}

.item-name {
  font-weight: 600;
  color: #111827;
  font-size: 0.9375rem;
}

.item-meta {
  font-size: 0.8125rem;
  color: #6b7280;
  margin-top: 0.125rem;
}

.item-stock {
  display: flex;
  flex-direction: column;
  align-items: flex-end;
}

.stock-value {
  font-size: 1.25rem;
  font-weight: 700;
  color: #111827;
}

.stock-label {
  font-size: 0.75rem;
  color: #9ca3af;
}

.low-stock .stock-value {
  color: #ef4444;
}

/* Activity List */
.activity-list {
  padding: 1rem;
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
}

.activity-item {
  display: flex;
  align-items: flex-start;
  gap: 1rem;
  padding: 1rem;
  background: rgba(249, 250, 251, 0.5);
  border-radius: 12px;
  transition: background-color 0.2s ease;
}

.activity-item:hover {
  background: rgba(243, 244, 246, 0.8);
}

.activity-icon {
  width: 2.5rem;
  height: 2.5rem;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 10px;
  flex-shrink: 0;
}

.activity-icon svg {
  width: 1.25rem;
  height: 1.25rem;
}

.activity-recycle {
  background: rgba(209, 250, 229, 0.8);
  color: #059669;
}

.activity-reward {
  background: rgba(219, 234, 254, 0.8);
  color: #2563eb;
}

.activity-user {
  background: rgba(233, 213, 255, 0.8);
  color: #9333ea;
}

.activity-content {
  flex: 1;
}

.activity-title {
  font-weight: 600;
  color: #111827;
  font-size: 0.9375rem;
}

.activity-description {
  font-size: 0.875rem;
  color: #6b7280;
  margin-top: 0.125rem;
}

.activity-time {
  font-size: 0.8125rem;
  color: #9ca3af;
  white-space: nowrap;
}

/* Reward inventory modal */
.modal-overlay {
  position: fixed;
  inset: 0;
  background: rgba(0, 0, 0, 0.45);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 9999;
  padding: 1rem;
}

.modal-card {
  background: #fff;
  border-radius: 14px;
  width: 100%;
  max-width: 520px;
  box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.25);
  display: flex;
  flex-direction: column;
}

.modal-header,
.modal-footer {
  padding: 1rem 1.25rem;
  border-bottom: 1px solid #e5e7eb;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
}

.modal-footer {
  border-top: 1px solid #e5e7eb;
  border-bottom: none;
}

.modal-body {
  padding: 1.25rem;
  display: flex;
  flex-direction: column;
  gap: 1rem;
}

.btn-close {
  background: transparent;
  border: none;
  font-size: 1.2rem;
  cursor: pointer;
  color: #6b7280;
}

.field {
  display: flex;
  flex-direction: column;
  gap: 0.4rem;
}

.field-label {
  font-weight: 600;
  color: #111827;
}

.input {
  border: 1px solid #e5e7eb;
  border-radius: 10px;
  padding: 0.65rem 0.75rem;
  background: #f9fafb;
}

.checkbox-row {
  display: flex;
  align-items: center;
  gap: 0.75rem;
}

.checkbox {
  display: flex;
  align-items: center;
  gap: 0.35rem;
}

.general-qty {
  font-weight: 600;
  color: #4b5563;
}

.alert {
  background: #fef2f2;
  color: #b91c1c;
  border: 1px solid #fecdd3;
  padding: 0.7rem;
  border-radius: 10px;
}

.btn-primary {
  background: #6366f1;
  color: white;
  border: none;
  padding: 0.65rem 1rem;
  border-radius: 10px;
  cursor: pointer;
  font-weight: 600;
}

.btn-secondary {
  background: #f3f4f6;
  color: #111827;
  border: 1px solid #e5e7eb;
  padding: 0.65rem 1rem;
  border-radius: 10px;
  cursor: pointer;
  font-weight: 600;
}
</style>

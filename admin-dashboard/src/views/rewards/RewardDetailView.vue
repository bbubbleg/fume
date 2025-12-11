<template>
  <AdminLayout>
    <div v-if="loading" class="loading-container">
      <div class="spinner"></div>
      <p class="loading-text">Cargando información...</p>
    </div>

    <div v-else-if="reward" class="reward-detail-page">
      <!-- Header -->
      <div class="page-header">
        <div class="header-left">
          <button @click="goBack" class="back-button">
            <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 19l-7-7 7-7"></path>
            </svg>
          </button>
          <div class="header-info">
            <h1 class="page-title">{{ reward.name }}</h1>
            <span :class="statusClass(reward.status)">
              <span class="status-dot"></span>
              {{ statusText(reward.status) }}
            </span>
          </div>
        </div>
        <div class="header-actions">
          <button @click="openInventoryModal" class="header-btn header-btn-primary">
            <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4v16m8-8H4"></path>
            </svg>
            Agregar Inventario
          </button>
          <button @click="editReward" class="header-btn header-btn-secondary">
            <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"></path>
            </svg>
            Editar
          </button>
        </div>
      </div>

      <!-- Content Grid -->
      <div class="content-grid">
        <!-- Reward Information -->
        <div class="info-section">
          <div class="section-header">
            <h2 class="section-title">Información de la Recompensa</h2>
          </div>
          <div class="info-content">
            <div v-if="reward.image_url" class="reward-image">
              <img :src="reward.image_url" :alt="reward.name" />
            </div>
            <div class="info-grid">
              <div class="info-item">
                <div class="info-label">Nombre</div>
                <div class="info-value">{{ reward.name }}</div>
              </div>
              <div class="info-item">
                <div class="info-label">Tipo</div>
                <div class="info-value capitalize">{{ reward.type }}</div>
              </div>
              <div class="info-item">
                <div class="info-label">Valor</div>
                <div class="info-value">{{ reward.value || 'N/A' }}</div>
              </div>
              <div class="info-item">
                <div class="info-label">Puntos Requeridos</div>
                <div class="info-value">{{ reward.points_required || 0 }} pts</div>
              </div>
              <div v-if="reward.description" class="info-item span-full">
                <div class="info-label">Descripción</div>
                <div class="info-value">{{ reward.description }}</div>
              </div>
            </div>
          </div>
        </div>

        <!-- Inventory Summary -->
        <div class="inventory-summary">
          <div class="section-header">
            <h2 class="section-title">Resumen de Inventario</h2>
          </div>
          <div class="summary-cards">
            <div class="summary-card">
              <div class="summary-icon general">
                <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4"></path>
                </svg>
              </div>
              <div class="summary-content">
                <div class="summary-value">{{ generalInventory }}</div>
                <div class="summary-label">Inventario General</div>
              </div>
            </div>
            <div class="summary-card">
              <div class="summary-icon stores">
                <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4"></path>
                </svg>
              </div>
              <div class="summary-content">
                <div class="summary-value">{{ totalStoreInventory }}</div>
                <div class="summary-label">Total en Tiendas</div>
              </div>
            </div>
            <div class="summary-card">
              <div class="summary-icon total">
                <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"></path>
                </svg>
              </div>
              <div class="summary-content">
                <div class="summary-value">{{ generalInventory + totalStoreInventory }}</div>
                <div class="summary-label">Total Disponible</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- Store Inventory Table -->
      <div class="inventory-section">
        <div class="section-header">
          <h2 class="section-title">Inventario por Tienda</h2>
          <button @click="openTransferModal" class="section-action">
            <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 7h12m0 0l-4-4m4 4l-4 4m0 6H4m0 0l4 4m-4-4l4-4"></path>
            </svg>
            Transferir
          </button>
        </div>

        <div v-if="storeInventory.length === 0" class="empty-inventory">
          <div class="empty-icon">
            <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4"></path>
            </svg>
          </div>
          <p class="empty-title">No hay inventario en tiendas</p>
          <p class="empty-subtitle">Usa el botón "Transferir" para asignar recompensas a las tiendas</p>
        </div>

        <div v-else class="inventory-table-card">
          <table class="inventory-table">
            <thead>
              <tr>
                <th>Tienda</th>
                <th>Ubicación</th>
                <th class="text-center">Cantidad</th>
                <th class="text-center">Alerta Mínima</th>
                <th class="text-center">Estado</th>
                <th class="text-right">Acciones</th>
              </tr>
            </thead>
            <tbody>
              <tr v-for="item in storeInventory" :key="item.store_id" :class="{ 'low-stock': item.quantity < (item.min_quantity_alert || 0) }">
                <td>
                  <div class="store-info">
                    <div class="store-name">{{ item.store_name }}</div>
                  </div>
                </td>
                <td class="store-location">{{ item.store_address || 'No especificada' }}</td>
                <td class="text-center">
                  <span class="quantity-badge" :class="{ 'low': item.quantity < (item.min_quantity_alert || 0) }">
                    {{ item.quantity }}
                  </span>
                </td>
                <td class="text-center">{{ item.min_quantity_alert || 0 }}</td>
                <td class="text-center">
                  <span class="status-indicator" :class="item.quantity > 0 ? 'available' : 'empty'">
                    {{ item.quantity > 0 ? 'Disponible' : 'Agotado' }}
                  </span>
                </td>
                <td class="text-right">
                  <button @click="adjustInventory(item)" class="action-btn adjust-btn" title="Ajustar inventario">
                    <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 6V4m0 2a2 2 0 100 4m0-4a2 2 0 110 4m-6 8a2 2 0 100-4m0 4a2 2 0 100 4m0-4v2m0-6V4m6 6v10m6-2a2 2 0 100-4m0 4a2 2 0 100 4m0-4v2m0-6V4"></path>
                    </svg>
                  </button>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>

    <div v-else class="error-container">
      <p>Recompensa no encontrada</p>
      <button @click="goBack" class="btn-primary">Volver a recompensas</button>
    </div>

    <!-- Modals -->
    <RewardFormModal v-if="showEditModal && reward" :reward="reward" @close="showEditModal = false" @saved="handleSaved" />
    <RewardInventoryModal v-if="showInventoryModal && reward" :reward="reward" :stores="stores" @close="showInventoryModal = false" @saved="handleInventorySaved" />
    <TransferModal v-if="showTransferModal && reward" :reward="reward" :stores="stores" @close="showTransferModal = false" @saved="handleInventorySaved" />
    <AdjustInventoryModal v-if="showAdjustModal && reward && adjustingItem" :reward="reward" :store-inventory="adjustingItem" @close="showAdjustModal = false" @saved="handleAdjustSaved" />
  </AdminLayout>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { rewardsService, type Reward } from '@/services/rewards.service'
import { storesService, type Store } from '@/services/stores.service'
import { rewardInventoryService } from '@/services/reward-inventory.service'
import { supabase } from '@/services/supabase'
import AdminLayout from '@/components/layout/AdminLayout.vue'
import RewardFormModal from '@/components/rewards/RewardFormModal.vue'
import RewardInventoryModal from '@/components/rewards/RewardInventoryModal.vue'
import TransferModal from '@/components/rewards/TransferModal.vue'
import AdjustInventoryModal from '@/components/rewards/AdjustInventoryModal.vue'

interface StoreInventoryItem {
  store_id: string
  store_name: string
  store_address: string
  quantity: number
  min_quantity_alert: number | null
}

const route = useRoute()
const router = useRouter()

// State
const reward = ref<Reward | null>(null)
const stores = ref<Store[]>([])
const storeInventory = ref<StoreInventoryItem[]>([])
const generalInventory = ref(0)
const totalStoreInventory = ref(0)
const loading = ref(true)
const showEditModal = ref(false)
const showInventoryModal = ref(false)
const showTransferModal = ref(false)
const showAdjustModal = ref(false)
const adjustingItem = ref<StoreInventoryItem | null>(null)

// Lifecycle
onMounted(async () => {
  await loadReward()
  await loadStores()
  await loadInventoryData()
})

// Methods
async function loadReward() {
  try {
    const rewardId = route.params.id as string
    reward.value = await rewardsService.getById(rewardId)
  } catch (error) {
    console.error('Error loading reward:', error)
  }
}

async function loadStores() {
  try {
    const allStores = await storesService.getAll()
    stores.value = allStores.filter((s) => s.status === 'active')
  } catch (error) {
    console.error('Error loading stores:', error)
  }
}

async function loadInventoryData() {
  if (!reward.value) return
  
  try {
    // Load general inventory
    generalInventory.value = await rewardInventoryService.getGeneralQuantity(reward.value.id)
    
    // Load store inventory with store details
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const { data, error } = await (supabase as any)
      .from('store_reward_inventory')
      .select(`
        store_id,
        quantity,
        min_quantity_alert,
        stores!inner(
          name,
          address
        )
      `)
      .eq('reward_id', reward.value.id)
      .not('store_id', 'is', null)
    
    if (error) throw error
    
    storeInventory.value = data?.map((item: { store_id: string; quantity: number; min_quantity_alert: number | null; stores: { name: string; address: string } }) => ({
      store_id: item.store_id,
      store_name: item.stores.name,
      store_address: item.stores.address,
      quantity: item.quantity || 0,
      min_quantity_alert: item.min_quantity_alert
    })) || []
    
    // Calculate total store inventory
    totalStoreInventory.value = storeInventory.value.reduce((sum, item) => sum + item.quantity, 0)
  } catch (error) {
    console.error('Error loading inventory data:', error)
  } finally {
    loading.value = false
  }
}

function goBack() {
  router.push('/rewards')
}

function editReward() {
  showEditModal.value = true
}

function openInventoryModal() {
  showInventoryModal.value = true
}

function openTransferModal() {
  showTransferModal.value = true
}

function adjustInventory(item: StoreInventoryItem) {
  adjustingItem.value = item
  showAdjustModal.value = true
}

async function handleSaved() {
  showEditModal.value = false
  await loadReward()
}

async function handleInventorySaved() {
  showInventoryModal.value = false
  showTransferModal.value = false
  await loadInventoryData()
}

async function handleAdjustSaved() {
  showAdjustModal.value = false
  adjustingItem.value = null
  await loadInventoryData()
}

// Helpers
const statusClass = (status: string | null) => {
  const classes = {
    active: 'status-badge status-active',
    inactive: 'status-badge status-inactive',
  }
  return classes[status as keyof typeof classes] || 'status-badge status-inactive'
}

const statusText = (status: string | null) => {
  const texts = {
    active: 'Activa',
    inactive: 'Inactiva',
  }
  return texts[status as keyof typeof texts] || status
}
</script>

<style scoped>
.reward-detail-page {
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
  from { transform: rotate(0deg); }
  to { transform: rotate(360deg); }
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
  padding: 0.7rem 1rem;
  border-radius: 10px;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.2s ease;
  border: none;
}

.header-btn svg {
  width: 1.125rem;
  height: 1.125rem;
}

.header-btn-primary {
  background: #6366f1;
  color: #fff;
}

.header-btn-primary:hover {
  background: #4f46e5;
}

.header-btn-secondary {
  background: #f3f4f6;
  color: #374151;
  border: 1px solid #d1d5db;
}

.header-btn-secondary:hover {
  background: #e5e7eb;
}

/* Status Badge */
.status-badge {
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

.status-dot {
  width: 8px;
  height: 8px;
  border-radius: 999px;
  background: currentColor;
}

/* Content Grid */
.content-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 2rem;
  margin-bottom: 2rem;
}

@media (max-width: 1024px) {
  .content-grid {
    grid-template-columns: 1fr;
  }
}

/* Section Styles */
.info-section,
.inventory-summary,
.inventory-section {
  background: #fff;
  border-radius: 14px;
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.05);
  overflow: hidden;
}

.section-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 1.5rem 1.5rem 0;
  margin-bottom: 1.5rem;
}

.section-title {
  font-size: 1.25rem;
  font-weight: 700;
  color: #111827;
}

.section-action {
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  background: #6366f1;
  color: #fff;
  border: none;
  padding: 0.5rem 0.75rem;
  border-radius: 8px;
  font-size: 0.875rem;
  font-weight: 600;
  cursor: pointer;
  transition: background 0.2s ease;
}

.section-action svg {
  width: 1rem;
  height: 1rem;
}

.section-action:hover {
  background: #4f46e5;
}

/* Info Section */
.info-content {
  padding: 0 1.5rem 1.5rem;
}

.reward-image {
  margin-bottom: 1.5rem;
}

.reward-image img {
  width: 100%;
  max-width: 200px;
  height: 150px;
  object-fit: cover;
  border-radius: 10px;
  border: 1px solid #e5e7eb;
}

.info-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 1rem;
}

.info-item {
  display: flex;
  flex-direction: column;
  gap: 0.25rem;
}

.info-item.span-full {
  grid-column: span 2;
}

.info-label {
  font-size: 0.875rem;
  font-weight: 600;
  color: #6b7280;
}

.info-value {
  font-weight: 600;
  color: #111827;
}

.capitalize {
  text-transform: capitalize;
}

/* Summary Cards */
.summary-cards {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 1rem;
  padding: 0 1.5rem 1.5rem;
}

.summary-card {
  display: flex;
  align-items: center;
  gap: 1rem;
  padding: 1rem;
  background: #f9fafb;
  border-radius: 10px;
  border: 1px solid #e5e7eb;
}

.summary-icon {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 2.5rem;
  height: 2.5rem;
  border-radius: 10px;
}

.summary-icon svg {
  width: 1.25rem;
  height: 1.25rem;
  stroke-width: 2.5px;
}

.summary-icon.general {
  background: #ddd6fe;
  color: #6366f1;
}

.summary-icon.stores {
  background: #dbeafe;
  color: #3b82f6;
}

.summary-icon.total {
  background: #d1fae5;
  color: #10b981;
}

.summary-content {
  display: flex;
  flex-direction: column;
  gap: 0.25rem;
}

.summary-value {
  font-size: 1.5rem;
  font-weight: 700;
  color: #111827;
}

.summary-label {
  font-size: 0.875rem;
  color: #6b7280;
}

/* Inventory Section */
.inventory-section {
  grid-column: span 2;
}

.empty-inventory {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 3rem 1.5rem;
  text-align: center;
}

.empty-icon {
  width: 4rem;
  height: 4rem;
  color: #d1d5db;
  margin-bottom: 1rem;
}

.empty-icon svg {
  width: 100%;
  height: 100%;
}

.empty-title {
  font-size: 1.125rem;
  font-weight: 600;
  color: #374151;
  margin-bottom: 0.5rem;
}

.empty-subtitle {
  color: #6b7280;
  margin-bottom: 1.5rem;
}

/* Inventory Table */
.inventory-table-card {
  margin: 0 1.5rem 1.5rem;
  border: 1px solid #e5e7eb;
  border-radius: 10px;
  overflow: hidden;
}

.inventory-table {
  width: 100%;
  border-collapse: collapse;
}

.inventory-table th,
.inventory-table td {
  padding: 1rem;
  text-align: left;
  border-bottom: 1px solid #f3f4f6;
}

.inventory-table th {
  background: #f9fafb;
  font-weight: 600;
  color: #374151;
  font-size: 0.875rem;
}

.inventory-table tbody tr:hover {
  background: #f8fafc;
}

.inventory-table tbody tr.low-stock {
  background: #fef2f2;
}

.store-info {
  display: flex;
  flex-direction: column;
  gap: 0.25rem;
}

.store-name {
  font-weight: 600;
  color: #111827;
}

.store-location {
  color: #6b7280;
  font-size: 0.875rem;
}

.quantity-badge {
  display: inline-block;
  padding: 0.25rem 0.75rem;
  background: #ecfdf5;
  color: #065f46;
  border-radius: 999px;
  font-weight: 600;
  font-size: 0.875rem;
}

.quantity-badge.low {
  background: #fef2f2;
  color: #b91c1c;
}

.status-indicator {
  display: inline-block;
  padding: 0.25rem 0.75rem;
  border-radius: 999px;
  font-weight: 600;
  font-size: 0.875rem;
}

.status-indicator.available {
  background: #ecfdf5;
  color: #065f46;
}

.status-indicator.empty {
  background: #fef2f2;
  color: #b91c1c;
}

.action-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 2rem;
  height: 2rem;
  background: #f3f4f6;
  border: 1px solid #d1d5db;
  border-radius: 6px;
  color: #6b7280;
  cursor: pointer;
  transition: all 0.2s ease;
}

.action-btn svg {
  width: 1rem;
  height: 1rem;
}

.action-btn:hover {
  background: #e5e7eb;
  color: #374151;
}

.text-center {
  text-align: center;
}

.text-right {
  text-align: right;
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
</style>
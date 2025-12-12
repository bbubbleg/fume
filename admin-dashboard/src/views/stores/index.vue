<template>
  <AdminLayout>
    <div class="stores-page">
      <!-- Header -->
      <div class="page-header">
        <div class="header-content">
          <div class="header-icon">
            <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4"></path>
            </svg>
          </div>
          <h1 class="page-title">Gestión de Tiendas</h1>
        </div>
        <div class="header-actions">
          <button @click="showImportModal = true" class="header-btn header-btn-secondary">
            <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12"></path>
            </svg>
            Importar Excel
          </button>
          <button @click="showCreateModal = true" class="header-btn header-btn-primary">
            <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4v16m8-8H4"></path>
            </svg>
            Nueva Tienda
          </button>
        </div>
      </div>

      <!-- Search Bar -->
      <div class="search-container">
        <div class="search-wrapper">
          <svg class="search-icon" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"></path>
          </svg>
          <input 
            v-model="searchQuery" 
            @input="handleSearch" 
            type="text" 
            placeholder="Buscar por nombre, dirección..."
            class="search-input" 
          />
        </div>
      </div>

      <!-- Filters Bar -->
      <div class="filters-container">
        <div class="filters-wrapper">
          <label class="filter-label">Estado</label>
          <select v-model="statusFilter" class="filter-select">
            <option value="all">Todos</option>
            <option value="active">Activas</option>
            <option value="inactive">Inactivas</option>
          </select>
          <button class="filter-reset" @click="resetFilters" title="Limpiar filtros">Limpiar</button>
        </div>
      </div>

      <!-- Loading State -->
      <div v-if="loading" class="loading-state">
        <div class="spinner"></div>
        <p class="loading-text">Cargando tiendas...</p>
      </div>

      <!-- Stores Table -->
      <div v-else class="table-container">
        <div class="table-wrapper">
          <table class="modern-table">
            <thead>
              <tr>
                <th class="col-index">#</th>
                <th>Tienda</th>
                <th>Dirección</th>
                <th>Coordenadas</th>
                <th>Estado</th>
                <th class="text-right">Acciones</th>
              </tr>
              <tr class="column-filters">
                <th></th>
                <th>
                  <input 
                    v-model="nameFilter" 
                    type="text" 
                    placeholder="Filtrar nombre"
                    class="column-filter-input"
                  />
                </th>
                <th>
                  <input 
                    v-model="addressFilter" 
                    type="text" 
                    placeholder="Filtrar dirección"
                    class="column-filter-input"
                  />
                </th>
                <th></th>
                <th></th>
                <th></th>
              </tr>
            </thead>
            <tbody>
              <tr v-for="(store, idx) in filteredStores" :key="store.id" class="table-row" @click="viewStoreDetails(store.id)">
                <td class="col-index">{{ idx + 1 }}</td>
                <td>
                  <div class="store-info">
                    <div class="store-name">{{ store.name }}</div>
                    <div v-if="store.phone" class="store-phone">
                      <svg class="phone-icon" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"></path>
                      </svg>
                      {{ store.phone }}
                    </div>
                  </div>
                </td>
                <td>
                  <div class="address-text">{{ store.address }}</div>
                </td>
                <td class="coords-cell">
                  <div class="coordinates">
                    <div class="coord-line"><span class="coord-label">Lat:</span> {{ store.latitude.toFixed(4) }}</div>
                    <div class="coord-line"><span class="coord-label">Lng:</span> {{ store.longitude.toFixed(4) }}</div>
                  </div>
                </td>
                <td>
                  <span :class="getStatusClass(store.status)">
                    <span class="status-dot"></span>
                    {{ getStatusText(store.status) }}
                  </span>
                </td>
                <td @click.stop>
                  <div class="action-buttons">
                    <button @click="showQRModal(store)" class="action-btn action-btn-qr" title="Ver QR Code">
                      <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4v1m6 11h2m-6 0h-2v4m0-11v3m0 0h.01M12 12h4.01M16 20h4M4 12h4m12 0h.01M5 8h2a1 1 0 001-1V5a1 1 0 00-1-1H5a1 1 0 00-1 1v2a1 1 0 001 1zm12 0h2a1 1 0 001-1V5a1 1 0 00-1-1h-2a1 1 0 00-1 1v2a1 1 0 001 1zM5 20h2a1 1 0 001-1v-2a1 1 0 00-1-1H5a1 1 0 00-1 1v2a1 1 0 001 1z"></path>
                      </svg>
                    </button>
                    <button @click="editStore(store)" class="action-btn action-btn-edit" title="Editar">
                      <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"></path>
                      </svg>
                    </button>
                    <button
                      v-if="store.status === 'active'"
                      @click="toggleStatus(store)"
                      class="action-btn action-btn-deactivate"
                      title="Desactivar"
                    >
                      <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M18 12H6"></path>
                      </svg>
                    </button>
                    <button
                      v-else
                      @click="toggleStatus(store)"
                      class="action-btn action-btn-activate"
                      title="Activar"
                    >
                      <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4v16m8-8H4"></path>
                      </svg>
                    </button>
                  </div>
                </td>
              </tr>
            </tbody>
          </table>
        </div>

        <!-- Empty State -->
        <div v-if="stores.length === 0" class="empty-state">
          <div class="empty-icon">
            <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4"></path>
            </svg>
          </div>
          <p class="empty-title">No hay tiendas registradas</p>
          <p class="empty-description">Comienza agregando tu primera tienda al sistema</p>
          <button @click="showCreateModal = true" class="btn-primary mt-6">
            <svg class="btn-icon" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4v16m8-8H4"></path>
            </svg>
            Crear primera tienda
          </button>
        </div>
      </div>

      <!-- Modal: Create/Edit Store -->
      <StoreFormModal v-if="showCreateModal || editingStore" :store="editingStore" @close="closeModals"
        @save="handleSave" />

      <!-- Modal: Import Excel -->
      <ImportExcelModal v-if="showImportModal" @close="showImportModal = false" @import="handleImport" />

      <!-- Modal: Show QR -->
      <QRCodeModal v-if="selectedStoreQR" :store="selectedStoreQR" @close="selectedStoreQR = null" />
    </div>
  </AdminLayout>
</template>

<script setup lang="ts">
import { ref, onMounted, defineOptions, computed } from 'vue'
import { useRouter } from 'vue-router'
import { storesService, type Store, type StoreInsert } from '@/services/stores.service'
import StoreFormModal from '@/components/stores/StoreFormModal.vue'
import ImportExcelModal from '@/components/stores/ImportExcelModal.vue'
import QRCodeModal from '@/components/stores/QRCodeModal.vue'
import AdminLayout from '@/components/layout/AdminLayout.vue'

defineOptions({
  name: 'StoresView'
})

const router = useRouter()

// State
const stores = ref<Store[]>([])
const loading = ref(true)
const searchQuery = ref('')
const showCreateModal = ref(false)
const showImportModal = ref(false)
const editingStore = ref<Store | null>(null)
const selectedStoreQR = ref<Store | null>(null)

// Filters
const statusFilter = ref<'all' | 'active' | 'inactive'>('all')
const nameFilter = ref('')
const addressFilter = ref('')

// Lifecycle
onMounted(async () => {
  await loadStores()
})

// Methods
async function loadStores() {
  loading.value = true
  try {
    stores.value = await storesService.getAll()
  } catch (error) {
    console.error('Error loading stores:', error)
    alert('Error al cargar tiendas')
  } finally {
    loading.value = false
  }
}

async function handleSearch() {
  if (searchQuery.value.trim() === '') {
    await loadStores()
  } else {
    try {
      stores.value = await storesService.search(searchQuery.value)
    } catch (error) {
      console.error('Error searching:', error)
    }
  }
}

function viewStoreDetails(storeId: string) {
  router.push(`/stores/${storeId}`)
}

function editStore(store: Store) {
  editingStore.value = store
}

async function toggleStatus(store: Store) {
  const newStatus = store.status === 'active' ? 'inactive' : 'active'
  const actionText = newStatus === 'inactive' ? 'desactivar' : 'activar'
  if (!confirm(`¿Desea ${actionText} la tienda "${store.name}"?`)) return

  try {
    await storesService.updateStatus(store.id, newStatus)
    await loadStores()
    alert(`Tienda ${newStatus === 'inactive' ? 'desactivada' : 'activada'}`)
  } catch (error) {
    console.error('Error updating store status:', error)
    alert('Error al actualizar estado de la tienda')
  }
}

function showQRModal(store: Store) {
  selectedStoreQR.value = store
}

function closeModals() {
  showCreateModal.value = false
  editingStore.value = null
}

async function handleSave() {
  closeModals()
  await loadStores()
}

async function handleImport(stores: StoreInsert[]) {
  try {
    await storesService.importBatch(stores)
    showImportModal.value = false
    await loadStores()
    alert(`${stores.length} tiendas importadas exitosamente`)
  } catch (error) {
    console.error('Error importing:', error)
    alert('Error al importar tiendas')
  }
}

// Helpers (exposed to template)
const filteredStores = computed(() => {
  const nameTerm = nameFilter.value.trim().toLowerCase()
  const addressTerm = addressFilter.value.trim().toLowerCase()
  return stores.value.filter((s) => {
    const statusOk = statusFilter.value === 'all' ? true : s.status === statusFilter.value
    const nameOk = nameTerm ? s.name.toLowerCase().includes(nameTerm) : true
    const addressOk = addressTerm ? (s.address ?? '').toLowerCase().includes(addressTerm) : true
    return statusOk && nameOk && addressOk
  })
})

function resetFilters() {
  statusFilter.value = 'all'
  nameFilter.value = ''
  addressFilter.value = ''
}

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
/* Page Header */
.page-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 2rem;
}

.header-content {
  display: flex;
  align-items: center;
  gap: 1rem;
}

.header-icon {
  width: 2.5rem;
  height: 2.5rem;
  display: flex;
  align-items: center;
  justify-content: center;
  background: rgba(99, 102, 241, 0.1);
  border-radius: 12px;
  color: #6366f1;
}

.header-icon svg {
  width: 1.5rem;
  height: 1.5rem;
}

.page-title {
  font-size: 1.875rem;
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

.header-btn-primary {
  background: rgba(99, 102, 241, 0.95);
  backdrop-filter: blur(10px);
  border-color: rgba(99, 102, 241, 0.3);
  color: white;
}

.header-btn-primary:hover {
  background: rgba(79, 70, 229, 1);
  border-color: rgba(79, 70, 229, 0.5);
  transform: translateY(-1px);
  box-shadow: 0 4px 12px -1px rgba(99, 102, 241, 0.4);
}

/* Search Container - Glassmorphism */
.search-container {
  margin-bottom: 1.5rem;
}

.search-wrapper {
  position: relative;
  max-width: 32rem;
}

.search-icon {
  position: absolute;
  left: 1rem;
  top: 50%;
  transform: translateY(-50%);
  width: 1.25rem;
  height: 1.25rem;
  color: #6b7280;
  pointer-events: none;
}

.search-input {
  width: 100%;
  padding: 0.875rem 1rem 0.875rem 3rem;
  background: rgba(255, 255, 255, 0.7);
  backdrop-filter: blur(20px);
  -webkit-backdrop-filter: blur(20px);
  border: 1px solid rgba(255, 255, 255, 0.3);
  border-radius: 14px;
  font-size: 0.9375rem;
  color: #1f2937;
  transition: all 0.2s ease;
  box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.05), 
              0 2px 4px -1px rgba(0, 0, 0, 0.03);
}

.search-input:focus {
  outline: none;
  background: rgba(255, 255, 255, 0.85);
  border-color: rgba(99, 102, 241, 0.3);
  box-shadow: 0 4px 12px -1px rgba(99, 102, 241, 0.1), 
              0 2px 6px -1px rgba(99, 102, 241, 0.05);
}

.search-input::placeholder {
  color: #9ca3af;
}

/* Filters Bar */
.filters-container {
  margin-bottom: 1rem;
}

.filters-wrapper {
  display: inline-flex;
  align-items: center;
  gap: 0.75rem;
  background: rgba(255, 255, 255, 0.7);
  backdrop-filter: blur(12px);
  border: 1px solid rgba(229, 231, 235, 0.7);
  border-radius: 12px;
  padding: 0.5rem 0.75rem;
}

.filter-label {
  font-weight: 600;
  color: #374151;
}

.filter-select {
  appearance: none;
  background: white;
  border: 1px solid #e5e7eb;
  border-radius: 10px;
  padding: 0.4rem 0.6rem;
  color: #1f2937;
}

.filter-reset {
  border: 1px solid #e5e7eb;
  background: #f9fafb;
  color: #4b5563;
  padding: 0.4rem 0.7rem;
  border-radius: 10px;
  cursor: pointer;
}

.filter-reset:hover {
  background: #f3f4f6;
}

/* Column header filters */
.column-filters th {
  padding: 0.5rem;
}

.column-filter-input {
  width: 100%;
  padding: 0.45rem 0.6rem;
  border: 1px solid #e5e7eb;
  border-radius: 10px;
  font-size: 0.9rem;
  color: #111827;
  background: rgba(255, 255, 255, 0.85);
}

/* Loading State */
.loading-state {
  text-align: center;
  padding: 3rem 0;
}

.spinner {
  animation: spin 1s linear infinite;
  border-radius: 9999px;
  height: 3rem;
  width: 3rem;
  border: 2px solid rgba(99, 102, 241, 0.1);
  border-top-color: #6366f1;
  margin: 0 auto;
}

.loading-text {
  color: #6b7280;
  margin-top: 1rem;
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

/* Table Container - Glassmorphism */
.table-container {
  background: rgba(255, 255, 255, 0.7);
  backdrop-filter: blur(20px);
  -webkit-backdrop-filter: blur(20px);
  border: 1px solid rgba(255, 255, 255, 0.3);
  border-radius: 16px;
  overflow: hidden;
  box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.05), 
              0 2px 4px -1px rgba(0, 0, 0, 0.03);
}

.table-wrapper {
  overflow-x: auto;
}

.modern-table {
  width: 100%;
  border-collapse: separate;
  border-spacing: 0;
}

.modern-table thead {
  background: rgba(249, 250, 251, 0.8);
  backdrop-filter: blur(10px);
}

.modern-table th {
  padding: 1rem 1.5rem;
  text-align: left;
  font-size: 0.75rem;
  font-weight: 600;
  color: #6b7280;
  text-transform: uppercase;
  letter-spacing: 0.05em;
  border-bottom: 1px solid rgba(229, 231, 235, 0.5);
}

.modern-table th.text-right {
  text-align: right;
}

.modern-table tbody tr {
  transition: background-color 0.15s ease;
  cursor: pointer;
}

.modern-table tbody tr:hover {
  background-color: rgba(249, 250, 251, 0.5);
}

.modern-table td {
  padding: 1.25rem 1.5rem;
  font-size: 0.9375rem;
  color: #1f2937;
  border-bottom: 1px solid rgba(229, 231, 235, 0.3);
}

.modern-table tbody tr:last-child td {
  border-bottom: none;
}

/* Store Info */
.store-info {
  display: flex;
  flex-direction: column;
  gap: 0.25rem;
}

.store-name {
  font-weight: 600;
  color: #111827;
  font-size: 0.9375rem;
}

.store-phone {
  display: flex;
  align-items: center;
  gap: 0.375rem;
  color: #6b7280;
  font-size: 0.875rem;
}

.phone-icon {
  width: 0.875rem;
  height: 0.875rem;
}

/* Address */
.address-text {
  color: #4b5563;
  font-size: 0.9375rem;
  max-width: 20rem;
}

/* Coordinates */
.coords-cell {
  text-align: center;
}

.coordinates {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.2rem;
  font-size: 0.75rem;
  color: #6b7280;
  font-family: 'SF Mono', 'Monaco', 'Courier New', monospace;
}

.coord-line {
  line-height: 1.25rem;
}

.coord-label {
  color: #9ca3af;
  font-size: 0.8125rem;
}

/* Index column */
.col-index {
  width: 2.5rem;
  text-align: center;
  color: #9ca3af;
  font-size: 0.8125rem;
  font-weight: 500;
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

.status-maintenance {
  background: rgba(254, 243, 199, 0.8);
  color: #92400e;
}

.status-maintenance .status-dot {
  background: #f59e0b;
  box-shadow: 0 0 0 2px rgba(245, 158, 11, 0.2);
}

/* Action Buttons */
.action-buttons {
  display: flex;
  gap: 0.5rem;
  justify-content: flex-end;
}

.action-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 2.25rem;
  height: 2.25rem;
  padding: 0;
  background: rgba(255, 255, 255, 0.8);
  backdrop-filter: blur(10px);
  border: 1px solid rgba(229, 231, 235, 0.5);
  border-radius: 10px;
  cursor: pointer;
  transition: all 0.2s ease;
}

.action-btn svg {
  width: 1.125rem;
  height: 1.125rem;
}

.action-btn-qr {
  color: #6366f1;
}

.action-btn-qr:hover {
  background: rgba(99, 102, 241, 0.1);
  border-color: rgba(99, 102, 241, 0.3);
  transform: translateY(-1px);
  box-shadow: 0 4px 6px -1px rgba(99, 102, 241, 0.15);
}

.action-btn-edit {
  color: #6b7280;
}

.action-btn-edit:hover {
  background: rgba(107, 114, 128, 0.1);
  border-color: rgba(107, 114, 128, 0.3);
  transform: translateY(-1px);
  box-shadow: 0 4px 6px -1px rgba(107, 114, 128, 0.15);
}

.action-btn-delete {
  color: #ef4444;
}

.action-btn-delete:hover {
  background: rgba(239, 68, 68, 0.1);
  border-color: rgba(239, 68, 68, 0.3);
  transform: translateY(-1px);
  box-shadow: 0 4px 6px -1px rgba(239, 68, 68, 0.15);
}

/* Empty State */
.empty-state {
  text-align: center;
  padding: 4rem 2rem;
}

.empty-icon {
  width: 4rem;
  height: 4rem;
  margin: 0 auto 1.5rem;
  padding: 1rem;
  background: rgba(243, 244, 246, 0.8);
  backdrop-filter: blur(10px);
  border-radius: 16px;
  color: #9ca3af;
}

.empty-icon svg {
  width: 100%;
  height: 100%;
}

.empty-title {
  font-size: 1.125rem;
  font-weight: 600;
  color: #111827;
  margin-bottom: 0.5rem;
}

.empty-description {
  font-size: 0.9375rem;
  color: #6b7280;
  max-width: 28rem;
  margin: 0 auto;
}

.btn-icon {
  width: 1.125rem;
  height: 1.125rem;
  margin-right: 0.5rem;
}
</style>

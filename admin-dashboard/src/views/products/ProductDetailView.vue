<template>
  <AdminLayout>
    <div class="page">
      <div class="page-header">
        <router-link to="/products" class="btn-back">
          <svg fill="none" stroke="currentColor" viewBox="0 0 24 24" class="icon-sm">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 19l-7-7 7-7"/>
          </svg>
          Volver
        </router-link>
      </div>

      <div v-if="loading" class="loading">
        <div class="spinner" />
        <p>Cargando producto...</p>
      </div>

      <div v-else-if="product" class="detail-container">
        <div class="detail-header">
          <div v-if="product.image_url" class="product-image">
            <img :src="product.image_url" :alt="product.model" />
          </div>
          <div v-else class="product-image placeholder">
            <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"/>
            </svg>
          </div>

          <div class="product-info">
            <h1 class="product-title">{{ product.model }}</h1>
            <p class="product-brand">{{ product.brand }}</p>
            
            <div class="product-details">
              <div class="detail-item">
                <span class="label">Puntos por compra</span>
                <span class="value">{{ product.points_value ?? 0 }}</span>
              </div>
              <div class="detail-item">
                <span class="label">Puntos por reciclar</span>
                <span class="value">{{ product.recycle_points ?? 0 }}</span>
              </div>
              <div class="detail-item">
                <span class="label">Estado</span>
                <span :class="statusClass(product.status)">
                  <span class="dot" />
                  {{ statusText(product.status) }}
                </span>
              </div>
            </div>

            <div v-if="product.description" class="description">
              <p>{{ product.description }}</p>
            </div>

            <div class="actions">
              <button class="btn-primary" @click="editProduct">
                <svg fill="none" stroke="currentColor" viewBox="0 0 24 24" class="btn-icon">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"/>
                </svg>
                Editar
              </button>
            </div>
          </div>
        </div>

        <!-- Collection Records Section -->
        <div class="inventory-section">
          <div class="section-header">
            <div class="tab-switcher">
              <button 
                :class="['tab-btn', { active: activeTab === 'inventory' }]"
                @click="activeTab = 'inventory'"
              >
                Inventario por Tienda
              </button>
              <button 
                :class="['tab-btn', { active: activeTab === 'collections' }]"
                @click="activeTab = 'collections'"
              >
                Recolecciones
              </button>
            </div>
          </div>

          <!-- Summary Stats -->
          <div class="stats-row">
            <div class="stat-box">
              <div class="stat-label">Total Reciclados</div>
              <div class="stat-value">{{ totalRecycled }}</div>
            </div>
            <div class="stat-box">
              <div class="stat-label">Tiendas Activas</div>
              <div class="stat-value">{{ activeStores }}</div>
            </div>
            <div class="stat-box">
              <div class="stat-label">Esta Semana</div>
              <div class="stat-value">{{ weeklyRecycled }}</div>
            </div>
          </div>

          <!-- Filters -->
          <div class="filters-row">
            <div class="filter-group">
              <label>Tienda</label>
              <div class="search-select">
                <input 
                  v-model="storeSearch" 
                  type="text" 
                  placeholder="Buscar tienda..." 
                  class="filter-input search-input"
                  @focus="showStoreDropdown = true"
                  @blur="hideStoreDropdown"
                />
                <div v-if="showStoreDropdown && filteredStoreList.length > 0" class="dropdown">
                  <div 
                    v-for="store in filteredStoreList" 
                    :key="store.id" 
                    class="dropdown-item"
                    @mousedown="selectStore(store)"
                  >
                    {{ store.name }}
                  </div>
                </div>
              </div>
            </div>
            <div v-if="activeTab === 'collections'" class="filter-group">
              <label>Período</label>
              <select v-model="filters.period" class="filter-select">
                <option value="all">Todo el tiempo</option>
                <option value="today">Hoy</option>
                <option value="week">Esta semana</option>
                <option value="month">Este mes</option>
              </select>
            </div>
            <div v-if="activeTab === 'collections'" class="filter-group">
              <input 
                v-model="filters.search" 
                type="text" 
                placeholder="Buscar por DNI o nombre..." 
                class="filter-input"
              />
            </div>
            <div v-if="filters.store" class="filter-group filter-clear">
              <button class="btn-clear" @click="clearStoreFilter">
                <svg fill="none" stroke="currentColor" viewBox="0 0 24 24" class="icon-sm">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"/>
                </svg>
                Limpiar tienda
              </button>
            </div>
          </div>
          
          <div v-if="loading" class="loading-small">
            <p>Cargando registros...</p>
          </div>

          <!-- Collections Table -->
          <div v-else-if="activeTab === 'collections' && filteredCollections.length > 0" class="collection-table">
            <table>
              <thead>
                <tr>
                  <th>Fecha</th>
                  <th>Tienda</th>
                  <th>Recolector</th>
                  <th class="text-right">Cantidad</th>
                  <th class="text-right">Acciones</th>
                </tr>
              </thead>
              <tbody>
                <tr v-for="record in filteredCollections" :key="record.id">
                  <td>
                    <div class="date-cell">
                      <div class="date-main">{{ formatDate(record.collected_at) }}</div>
                      <div class="date-time">{{ formatTime(record.collected_at) }}</div>
                    </div>
                  </td>
                  <td>{{ record.store_name }}</td>
                  <td>{{ record.collected_by }}</td>
                  <td class="text-right">
                    <span class="quantity-badge">{{ record.quantity }}</span>
                  </td>
                  <td class="text-right">
                    <button class="btn-link" @click="viewCollectionDetails(record.id)">
                      Ver detalles
                    </button>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>

          <div v-else-if="activeTab === 'collections'" class="empty-inventory">
            <p>No hay registros de recolección</p>
          </div>

          <!-- Inventory Table -->
          <div v-if="activeTab === 'inventory' && filteredInventory.length > 0" class="collection-table">
            <table>
              <thead>
                <tr>
                  <th class="sortable" @click="toggleSort('store_name')">
                    <div class="th-content">
                      Tienda
                      <svg v-if="sortConfig.field === 'store_name'" fill="none" stroke="currentColor" viewBox="0 0 24 24" class="sort-icon">
                        <path v-if="sortConfig.direction === 'asc'" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 15l7-7 7 7"/>
                        <path v-else stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7"/>
                      </svg>
                    </div>
                  </th>
                  <th class="text-right sortable" @click="toggleSort('quantity')">
                    <div class="th-content">
                      Pendientes de Recoger
                      <svg v-if="sortConfig.field === 'quantity'" fill="none" stroke="currentColor" viewBox="0 0 24 24" class="sort-icon">
                        <path v-if="sortConfig.direction === 'asc'" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 15l7-7 7 7"/>
                        <path v-else stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7"/>
                      </svg>
                    </div>
                  </th>
                  <th class="sortable" @click="toggleSort('last_collection')">
                    <div class="th-content">
                      Última Recolección
                      <svg v-if="sortConfig.field === 'last_collection'" fill="none" stroke="currentColor" viewBox="0 0 24 24" class="sort-icon">
                        <path v-if="sortConfig.direction === 'asc'" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 15l7-7 7 7"/>
                        <path v-else stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7"/>
                      </svg>
                    </div>
                  </th>
                  <th class="text-right">Acciones</th>
                </tr>
              </thead>
              <tbody>
                <tr v-for="item in filteredInventory" :key="item.store_id">
                  <td>{{ item.store_name }}</td>
                  <td class="text-right">
                    <span class="quantity-badge" :class="{ warning: item.quantity > 50 }">
                      {{ item.quantity }}
                    </span>
                  </td>
                  <td>
                    <span v-if="item.last_collection" class="date-text">
                      {{ formatDate(item.last_collection) }}
                    </span>
                    <span v-else class="no-data">Sin recolecciones</span>
                  </td>
                  <td class="text-right">
                    <button 
                      v-if="item.quantity > 0"
                      class="btn-small"
                      @click="markCollected(item)"
                    >
                      Marcar Recolectado
                    </button>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>

          <div v-else-if="activeTab === 'inventory'" class="empty-inventory">
            <p>No hay inventario pendiente</p>
          </div>
        </div>
      </div>

      <div v-else class="not-found">
        <p>Producto no encontrado</p>
        <router-link to="/productos" class="btn-primary">Volver a productos</router-link>
      </div>

      <!-- Edit Modal -->
      <ProductFormModal
        v-if="showModal"
        :product="product"
        @close="closeModal"
        @saved="handleSaved"
      />
    </div>
  </AdminLayout>
</template>

<script setup lang="ts">
import { computed, onMounted, ref, reactive } from 'vue'
import { useRoute } from 'vue-router'
import AdminLayout from '@/components/layout/AdminLayout.vue'
import ProductFormModal from '@/components/products/ProductFormModal.vue'
import { productsService, type Product } from '@/services/products.service'
import { storesService } from '@/services/stores.service'
import { supabase } from '@/services/supabase'

interface CollectionRecord {
  id: string
  collected_at: string
  client_name: string
  client_dni: string
  store_name: string
  collected_by: string
  quantity: number
}

const route = useRoute()
const product = ref<Product | null>(null)
const loading = ref(true)
const showModal = ref(false)
const collections = ref<CollectionRecord[]>([])
const activeTab = ref<'collections' | 'inventory'>('inventory')
const storeSearch = ref('')
const showStoreDropdown = ref(false)

const filters = reactive({
  store: '',
  period: 'all',
  search: ''
})

const storeInventory = ref<Array<{
  store_id: string
  store_name: string
  quantity: number
  last_collection: string | null
}>>([])

const filteredStoreList = computed(() => {
  if (!storeSearch.value) return uniqueStores.value
  const search = storeSearch.value.toLowerCase()
  return uniqueStores.value.filter(s => 
    s.name.toLowerCase().includes(search)
  )
})

const sortConfig = ref<{ field: 'store_name' | 'quantity' | 'last_collection', direction: 'asc' | 'desc' }>({ field: 'quantity', direction: 'desc' })

const filteredInventory = computed(() => {
  let items = storeInventory.value.filter(s => s.quantity > 0) // Only show stores with pending inventory
  
  if (filters.store) {
    items = items.filter(s => s.store_name === filters.store)
  }
  
  // Apply sorting
  return [...items].sort((a, b) => {
    const direction = sortConfig.value.direction === 'asc' ? 1 : -1
    
    if (sortConfig.value.field === 'store_name') {
      return a.store_name.localeCompare(b.store_name) * direction
    } else if (sortConfig.value.field === 'quantity') {
      return (a.quantity - b.quantity) * direction
    } else if (sortConfig.value.field === 'last_collection') {
      const dateA = a.last_collection ? new Date(a.last_collection).getTime() : 0
      const dateB = b.last_collection ? new Date(b.last_collection).getTime() : 0
      return (dateA - dateB) * direction
    }
    return 0
  })
})

const uniqueStores = computed(() => {
  const stores = new Map()
  collections.value.forEach(c => {
    if (!stores.has(c.store_name)) {
      stores.set(c.store_name, { id: c.store_name, name: c.store_name })
    }
  })
  return Array.from(stores.values())
})

const totalRecycled = computed(() => {
  return collections.value.reduce((sum, c) => sum + c.quantity, 0)
})

const activeStores = computed(() => {
  return uniqueStores.value.length
})

const weeklyRecycled = computed(() => {
  const weekAgo = new Date()
  weekAgo.setDate(weekAgo.getDate() - 7)
  return collections.value
    .filter(c => new Date(c.collected_at) >= weekAgo)
    .reduce((sum, c) => sum + c.quantity, 0)
})

const filteredCollections = computed(() => {
  return collections.value.filter(c => {
    if (filters.store && c.store_name !== filters.store) return false
    if (filters.search && !c.client_name.toLowerCase().includes(filters.search.toLowerCase()) && !c.client_dni.includes(filters.search)) return false
    
    if (filters.period !== 'all') {
      const date = new Date(c.collected_at)
      const now = new Date()
      
      if (filters.period === 'today') {
        if (date.toDateString() !== now.toDateString()) return false
      } else if (filters.period === 'week') {
        const weekAgo = new Date()
        weekAgo.setDate(weekAgo.getDate() - 7)
        if (date < weekAgo) return false
      } else if (filters.period === 'month') {
        const monthAgo = new Date()
        monthAgo.setMonth(monthAgo.getMonth() - 1)
        if (date < monthAgo) return false
      }
    }
    
    return true
  })
})

const productId = computed(() => route.params.id as string)

onMounted(loadProductDetail)

async function loadProductDetail() {
  try {
    loading.value = true
    const products = await productsService.getAll()
    product.value = products.find(p => p.id === productId.value) || null
    
    if (product.value) {
      await loadStoreInventory()
    }
  } catch (err) {
    console.error('Error loading product:', err)
  } finally {
    loading.value = false
  }
}

async function loadStoreInventory() {
  if (!product.value?.id) return
  
  try {
    // Fetch real stores from database (only active)
    const stores = (await storesService.getAll()).filter((s) => s.status === 'active')
    
    // Fetch recycled inventory per store for this product
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const { data: inventoryData, error: inventoryError } = await (supabase as any)
      .from('store_recycle_inventory')
      .select('store_id, quantity, last_updated')
      .eq('product_id', product.value.id)
    
    if (inventoryError) {
      console.error('Error loading inventory:', inventoryError)
    }

    // Build inventory array from real stores and inventory data
    storeInventory.value = stores.map(store => {
      const inventoryRecord = inventoryData?.find((inv: { store_id: string; quantity: number; last_updated: string | null }) => inv.store_id === store.id)
      return {
        store_id: store.id,
        store_name: store.name,
        quantity: inventoryRecord?.quantity || 0,
        last_collection: inventoryRecord?.last_updated || null
      }
    })

    // TODO: Fetch real collection history from recycle_logs table
    // For now, keeping empty or mock minimal data
    collections.value = []
  } catch (err) {
    console.error('Error loading collections:', err)
  }
}

function editProduct() {
  showModal.value = true
}

function closeModal() {
  showModal.value = false
}

async function handleSaved() {
  console.log('Product saved, reloading detail...')
  showModal.value = false
  loading.value = true
  await loadProductDetail()
  loading.value = false
}

function selectStore(store: { id: string; name: string }) {
  filters.store = store.name
  storeSearch.value = store.name
  showStoreDropdown.value = false
}

function hideStoreDropdown() {
  setTimeout(() => {
    showStoreDropdown.value = false
  }, 200)
}

function clearStoreFilter() {
  filters.store = ''
  storeSearch.value = ''
}

function markCollected(item: { store_id: string; store_name: string; quantity: number }) {
  // TODO: Implement collection recording modal
  const confirmed = confirm(`¿Marcar ${item.quantity} vapes como recolectados de ${item.store_name}?`)
  if (confirmed) {
    console.log('Recording collection:', item)
    // Here you would:
    // 1. Create recycle_log entry with collected_by = current admin
    // 2. Update store_product_inventory to decrement quantity
    // 3. Refresh inventory display
    alert('Función en desarrollo: Se registrará la recolección')
  }
}

function toggleSort(field: 'store_name' | 'quantity' | 'last_collection') {
  if (sortConfig.value.field === field) {
    sortConfig.value.direction = sortConfig.value.direction === 'asc' ? 'desc' : 'asc'
  } else {
    sortConfig.value.field = field
    sortConfig.value.direction = field === 'quantity' ? 'desc' : 'asc'
  }
}

function viewCollectionDetails(collectionId: string) {
  // TODO: Navigate to detailed view showing individual client recycling records
  console.log('View collection details:', collectionId)
  alert('Función en desarrollo: Mostrará los clientes que participaron en esta recolección')
}

function formatDate(dateString: string) {
  const date = new Date(dateString)
  return date.toLocaleDateString('es-HN', {
    year: 'numeric',
    month: 'short',
    day: 'numeric'
  })
}

function formatTime(dateString: string) {
  const date = new Date(dateString)
  return date.toLocaleTimeString('es-HN', {
    hour: '2-digit',
    minute: '2-digit'
  })
}

function statusClass(status: string | null | undefined) {
  const baseClass = 'status'
  return {
    [baseClass]: true,
    'status-active': status === 'active',
    'status-inactive': status === 'inactive'
  }
}

function statusText(status: string | null | undefined) {
  return status === 'active' ? 'Activo' : 'Inactivo'
}
</script>

<style scoped>
.page {
  max-width: 1200px;
  margin: 0 auto;
}

.page-header {
  margin-bottom: 2rem;
}

.btn-back {
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  color: #6366f1;
  text-decoration: none;
  font-weight: 600;
  padding: 0.5rem 1rem;
  border-radius: 8px;
  transition: all 0.2s ease;
}

.btn-back:hover {
  background: #f3f4f6;
}

.detail-container {
  display: flex;
  flex-direction: column;
  gap: 2rem;
}

.detail-header {
  display: grid;
  grid-template-columns: 300px 1fr;
  gap: 2rem;
  background: #fff;
  border-radius: 14px;
  padding: 2rem;
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.05);
}

.product-image {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 100%;
  height: 300px;
  border-radius: 12px;
  background: #f9fafb;
  border: 1px solid #e5e7eb;
  overflow: hidden;
}

.product-image img {
  max-width: 100%;
  max-height: 100%;
  object-fit: contain;
}

.product-image.placeholder {
  color: #d1d5db;
}

.product-image.placeholder svg {
  width: 60px;
  height: 60px;
}

.product-info {
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
}

.product-title {
  font-size: 2rem;
  font-weight: 700;
  color: #111827;
  margin: 0;
}

.product-brand {
  font-size: 1.1rem;
  color: #6b7280;
  margin: 0;
}

.product-details {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 1rem;
  padding: 1rem 0;
  border-top: 1px solid #e5e7eb;
  border-bottom: 1px solid #e5e7eb;
}

.detail-item {
  display: flex;
  flex-direction: column;
  gap: 0.25rem;
}

.detail-item .label {
  font-size: 0.875rem;
  color: #6b7280;
  font-weight: 600;
}

.detail-item .value {
  font-size: 1.5rem;
  font-weight: 700;
  color: #111827;
}

.description {
  color: #4b5563;
  line-height: 1.6;
}

.description p {
  margin: 0;
}

.actions {
  display: flex;
  gap: 1rem;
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

.inventory-section {
  background: #fff;
  border-radius: 14px;
  padding: 2rem;
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.05);
}

.section-title {
  font-size: 1.5rem;
  font-weight: 700;
  color: #111827;
  margin: 0 0 1.5rem 0;
}

.inventory-table {
  overflow-x: auto;
}

.inventory-table table {
  width: 100%;
  border-collapse: collapse;
}

.inventory-table th,
.inventory-table td {
  padding: 1rem 1.25rem;
  text-align: left;
  border-bottom: 1px solid #e5e7eb;
}

.inventory-table th {
  background: #f9fafb;
  font-weight: 600;
  color: #111827;
}

.inventory-table tr:hover {
  background: #f9fafb;
}

.inventory-table .text-right {
  text-align: right;
}

.badge {
  display: inline-block;
  background: #dbeafe;
  color: #0369a1;
  padding: 0.25rem 0.75rem;
  border-radius: 9999px;
  font-weight: 600;
  font-size: 0.875rem;
}

.btn-small {
  background: #6366f1;
  color: #fff;
  border: none;
  padding: 0.5rem 1rem;
  border-radius: 8px;
  font-weight: 600;
  font-size: 0.875rem;
  cursor: pointer;
  transition: background 0.2s ease;
}

.btn-small:hover {
  background: #4f46e5;
}

.empty-inventory {
  text-align: center;
  padding: 2rem;
  color: #6b7280;
}

.status {
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.25rem 0.75rem;
  border-radius: 9999px;
  font-weight: 600;
  font-size: 0.875rem;
}

.status-active {
  background: #dcfce7;
  color: #166534;
}

.status-inactive {
  background: #fee2e2;
  color: #991b1b;
}

.dot {
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: currentColor;
  display: inline-block;
}

.loading {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  min-height: 400px;
  gap: 1rem;
}

.loading-small {
  text-align: center;
  padding: 2rem;
  color: #6b7280;
}

.spinner {
  width: 40px;
  height: 40px;
  border: 4px solid #e5e7eb;
  border-top-color: #6366f1;
  border-radius: 50%;
  animation: spin 1s linear infinite;
}

@keyframes spin {
  to {
    transform: rotate(360deg);
  }
}

.not-found {
  text-align: center;
  padding: 3rem 1rem;
  background: #fff;
  border-radius: 14px;
}

.icon-sm {
  width: 18px;
  height: 18px;
}

.section-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 1.5rem;
  gap: 1rem;
}

.tab-switcher {
  display: flex;
  gap: 0.5rem;
  background: #f3f4f6;
  padding: 0.25rem;
  border-radius: 10px;
}

.tab-btn {
  padding: 0.5rem 1rem;
  border: none;
  background: transparent;
  color: #6b7280;
  font-weight: 600;
  font-size: 0.875rem;
  border-radius: 8px;
  cursor: pointer;
  transition: all 0.2s ease;
}

.tab-btn:hover {
  color: #374151;
}

.tab-btn.active {
  background: white;
  color: #6366f1;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
}

.btn-primary-small {
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  background: #6366f1;
  color: white;
  padding: 0.5rem 1rem;
  border-radius: 8px;
  font-weight: 600;
  font-size: 0.875rem;
  border: none;
  cursor: pointer;
  transition: background 0.2s ease;
}

.btn-primary-small:hover {
  background: #4f46e5;
}

.stats-row {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 1rem;
  margin-bottom: 1.5rem;
}

.stat-box {
  background: #f9fafb;
  padding: 1.25rem;
  border-radius: 10px;
  border: 1px solid #e5e7eb;
}

.stat-label {
  font-size: 0.875rem;
  color: #6b7280;
  font-weight: 600;
  margin-bottom: 0.5rem;
}

.stat-value {
  font-size: 2rem;
  font-weight: 700;
  color: #111827;
}

.filters-row {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 1rem;
  margin-bottom: 1.5rem;
  background: #f9fafb;
  padding: 1rem;
  border-radius: 10px;
}

.filter-group {
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
}

.filter-group label {
  font-size: 0.875rem;
  font-weight: 600;
  color: #374151;
}

.filter-select,
.filter-input {
  width: 100%;
  padding: 0.5rem 0.75rem;
  border-radius: 8px;
  border: 1px solid #d1d5db;
  background: white;
  font-size: 0.875rem;
}

.filter-select:focus,
.filter-input:focus {
  outline: none;
  border-color: #6366f1;
}

.search-select {
  position: relative;
}

.search-input {
  padding-right: 2rem;
}

.dropdown {
  position: absolute;
  top: 100%;
  left: 0;
  right: 0;
  background: white;
  border: 1px solid #d1d5db;
  border-radius: 8px;
  margin-top: 0.25rem;
  max-height: 200px;
  overflow-y: auto;
  box-shadow: 0 10px 15px -3px rgba(0, 0, 0, 0.1);
  z-index: 10;
}

.dropdown-item {
  padding: 0.75rem 1rem;
  cursor: pointer;
  transition: background 0.15s ease;
}

.dropdown-item:hover {
  background: #f3f4f6;
}

.filter-clear {
  display: flex;
  align-items: flex-end;
}

.btn-clear {
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.5rem 0.75rem;
  background: #fee2e2;
  color: #991b1b;
  border: none;
  border-radius: 8px;
  font-size: 0.875rem;
  font-weight: 600;
  cursor: pointer;
  transition: background 0.2s ease;
}

.btn-clear:hover {
  background: #fecaca;
}

.collection-table {
  background: white;
  border-radius: 10px;
  overflow: hidden;
  border: 1px solid #e5e7eb;
}

.collection-table table {
  width: 100%;
  border-collapse: collapse;
}

.collection-table th,
.collection-table td {
  padding: 1rem 1.25rem;
  text-align: left;
  border-bottom: 1px solid #e5e7eb;
}

.collection-table th {
  background: #f9fafb;
  font-weight: 600;
  color: #374151;
  font-size: 0.875rem;
}

.collection-table th.sortable {
  cursor: pointer;
  user-select: none;
  transition: background 0.2s ease;
}

.collection-table th.sortable:hover {
  background: #f3f4f6;
}

.th-content {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  justify-content: flex-start;
}

.text-right .th-content {
  justify-content: flex-end;
}

.sort-icon {
  width: 14px;
  height: 14px;
  color: #6366f1;
}

.btn-link {
  background: none;
  border: none;
  color: #6366f1;
  cursor: pointer;
  font-size: 0.875rem;
  font-weight: 500;
  padding: 0.25rem 0.5rem;
  text-decoration: underline;
  transition: color 0.2s ease;
}

.btn-link:hover {
  color: #4f46e5;
}

.collection-table tbody tr:hover {
  background: #f9fafb;
}

.collection-table tbody tr:last-child td {
  border-bottom: none;
}

.date-cell {
  display: flex;
  flex-direction: column;
  gap: 0.25rem;
}

.date-main {
  font-weight: 600;
  color: #111827;
}

.date-time {
  font-size: 0.875rem;
  color: #6b7280;
}

.client-cell {
  display: flex;
  flex-direction: column;
  gap: 0.25rem;
}

.client-name {
  font-weight: 600;
  color: #111827;
}

.client-dni {
  font-size: 0.875rem;
  font-family: 'Monaco', 'Courier New', monospace;
  color: #6b7280;
}

.quantity-badge {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  background: #dbeafe;
  color: #0369a1;
  padding: 0.25rem 0.75rem;
  border-radius: 9999px;
  font-weight: 700;
  min-width: 40px;
}

.quantity-badge.warning {
  background: #fed7aa;
  color: #ea580c;
}

.date-text {
  color: #6b7280;
  font-size: 0.875rem;
}

.no-data {
  color: #9ca3af;
  font-size: 0.875rem;
  font-style: italic;
}
</style>

<template>
  <AdminLayout>
    <div class="stores-page">
      <!-- Header -->
      <div class="page-header">
        <h1 class="text-3xl font-bold text-gray-900">🏪 Gestión de Tiendas</h1>
        <div class="flex gap-3">
          <button @click="showImportModal = true" class="btn-secondary">
            📥 Importar Excel
          </button>
          <button @click="showCreateModal = true" class="btn-primary">
            ➕ Nueva Tienda
          </button>
        </div>
      </div>

      <!-- Search Bar -->
      <div class="search-bar mb-6">
        <input v-model="searchQuery" @input="handleSearch" type="text" placeholder="Buscar tiendas..."
          class="input-field" />
      </div>

      <!-- Loading State -->
      <div v-if="loading" class="text-center py-12">
        <div class="spinner"></div>
        <p class="text-gray-600 mt-4">Cargando tiendas...</p>
      </div>

      <!-- Stores Table -->
      <div v-else class="card">
        <table class="table">
          <thead>
            <tr>
              <th>Nombre</th>
              <th>Dirección</th>
              <th>Ubicación</th>
              <th>QR Code</th>
              <th>Estado</th>
              <th>Acciones</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="store in stores" :key="store.id">
              <td>
                <div class="font-semibold">{{ store.name }}</div>
                <div v-if="store.phone" class="text-sm text-gray-600">
                  📞 {{ store.phone }}
                </div>
              </td>
              <td>{{ store.address }}</td>
              <td>
                <div class="text-sm">
                  <div>Lat: {{ store.latitude }}</div>
                  <div>Lng: {{ store.longitude }}</div>
                </div>
              </td>
              <td>
                <button @click="showQRModal(store)" class="btn-sm btn-secondary">
                  Ver QR
                </button>
              </td>
              <td>
                <span :class="getStatusBadge(store.status)">
                  {{ getStatusText(store.status) }}
                </span>
              </td>
              <td>
                <div class="flex gap-2">
                  <button @click="editStore(store)" class="btn-sm btn-secondary" title="Editar">
                    ✏️
                  </button>
                  <button @click="deleteStore(store)" class="btn-sm btn-danger" title="Eliminar">
                    🗑️
                  </button>
                </div>
              </td>
            </tr>
          </tbody>
        </table>

        <!-- Empty State -->
        <div v-if="stores.length === 0" class="text-center py-12">
          <p class="text-gray-600 text-lg">No hay tiendas registradas</p>
          <button @click="showCreateModal = true" class="btn-primary mt-4">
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
import { ref, onMounted, defineOptions } from 'vue'
import { storesService, type Store, type StoreInsert } from '@/services/stores.service'
import StoreFormModal from '@/components/stores/StoreFormModal.vue'
import ImportExcelModal from '@/components/stores/ImportExcelModal.vue'
import QRCodeModal from '@/components/stores/QRCodeModal.vue'
import AdminLayout from '@/components/layout/AdminLayout.vue'

defineOptions({
  name: 'StoresView'
})

// State
const stores = ref<Store[]>([])
const loading = ref(true)
const searchQuery = ref('')
const showCreateModal = ref(false)
const showImportModal = ref(false)
const editingStore = ref<Store | null>(null)
const selectedStoreQR = ref<Store | null>(null)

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

function editStore(store: Store) {
  editingStore.value = store
}

async function deleteStore(store: Store) {
  if (!confirm(`¿Eliminar tienda "${store.name}"?`)) return

  try {
    await storesService.delete(store.id)
    await loadStores()
    alert('Tienda eliminada')
  } catch (error) {
    console.error('Error deleting store:', error)
    alert('Error al eliminar tienda')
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

// Helpers
function getStatusBadge(status: string) {
  const badges = {
    active: 'badge badge-success',
    inactive: 'badge badge-danger',
    maintenance: 'badge badge-warning'
  }
  return badges[status as keyof typeof badges] || 'badge badge-gray'
}

function getStatusText(status: string) {
  const texts = {
    active: 'Activa',
    inactive: 'Inactiva',
    maintenance: 'Mantenimiento'
  }
  return texts[status as keyof typeof texts] || status
}
</script>

<style scoped>
.page-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 2rem;
}

.search-bar input {
  width: 100%;
  max-width: 28rem;
}

.spinner {
  animation: spin 1s linear infinite;
  border-radius: 9999px;
  height: 3rem;
  width: 3rem;
  border-bottom-width: 2px;
  border-color: #16a34a;
  margin-left: auto;
  margin-right: auto;
}

@keyframes spin {
  from {
    transform: rotate(0deg);
  }

  to {
    transform: rotate(360deg);
  }
}

.btn-sm {
  padding: 0.25rem 0.75rem;
  font-size: 0.875rem;
  line-height: 1.25rem;
}
</style>

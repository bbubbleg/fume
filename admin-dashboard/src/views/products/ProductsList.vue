<template>
  <AdminLayout>
    <div class="page">
      <div class="page-header">
        <h1 class="page-title">Productos</h1>
        <button class="btn-primary" @click="openCreate">
          <svg class="btn-icon" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4v16m8-8H4"/>
          </svg>
          Nuevo producto
        </button>
      </div>

      <div v-if="loading" class="loading">
        <div class="spinner" />
        <p>Cargando productos...</p>
      </div>

      <div v-else>
        <div class="table-card" v-if="products.length > 0">
          <table>
            <thead>
              <tr>
                <th class="col-image">Imagen</th>
                <th>Modelo</th>
                <th>Marca</th>
                <th>Puntos</th>
                <th>Estado</th>
                <th class="text-right">Acciones</th>
              </tr>
            </thead>
            <tbody>
              <tr v-for="product in products" :key="product.id">
                <td class="col-image">
                  <div v-if="product.image_url" class="thumbnail">
                    <img :src="product.image_url" :alt="product.model" />
                  </div>
                  <div v-else class="thumbnail placeholder">
                    <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"/>
                    </svg>
                  </div>
                </td>
                <td>
                  <router-link :to="`/products/${product.id}`" class="cell-link">
                    <div class="cell-main">{{ product.model }}</div>
                    <div v-if="product.description" class="cell-sub">{{ product.description }}</div>
                  </router-link>
                </td>
                <td>{{ product.brand }}</td>
                <td>
                  <div class="points">
                    <span class="badge">Compra: {{ product.points_value ?? 0 }}</span>
                    <span class="badge badge-gray">Reciclar: {{ product.recycle_points ?? 0 }}</span>
                  </div>
                </td>
                <td>
                  <span :class="statusClass(product.status)">
                    <span class="dot" />
                    {{ statusText(product.status) }}
                  </span>
                </td>
                <td class="actions">
                  <button class="action" title="Editar" @click.stop="editProduct(product)">
                    <svg fill="none" stroke="currentColor" viewBox="0 0 24 24" class="icon-sm">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"/>
                    </svg>
                  </button>
                  <button class="action danger" title="Desactivar" @click.stop="deleteProduct(product)">
                    <svg fill="none" stroke="currentColor" viewBox="0 0 24 24" class="icon-sm">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"/>
                    </svg>
                  </button>
                </td>
              </tr>
            </tbody>
          </table>
        </div>

        <div v-else class="empty">
          <p class="empty-title">No hay productos registrados</p>
          <p class="empty-sub">Agrega tu primer producto para comenzar</p>
          <button class="btn-primary" @click="openCreate">Crear producto</button>
        </div>
      </div>

      <ProductFormModal
        v-if="showModal"
        :product="editingProduct"
        @close="closeModal"
        @saved="handleSaved"
      />
    </div>
  </AdminLayout>
</template>

<script setup lang="ts">
import { defineOptions, onMounted, ref } from 'vue'
import AdminLayout from '@/components/layout/AdminLayout.vue'
import ProductFormModal from '@/components/products/ProductFormModal.vue'
import { productsService, type Product } from '@/services/products.service'

defineOptions({
  name: 'ProductsListView'
})

const products = ref<Product[]>([])
const loading = ref(true)
const showModal = ref(false)
const editingProduct = ref<Product | null>(null)

onMounted(loadProducts)

async function loadProducts() {
  loading.value = true
  try {
    products.value = await productsService.getAll()
  } catch (error) {
    console.error('Error loading products', error)
    alert('No se pudieron cargar los productos')
  } finally {
    loading.value = false
  }
}

function openCreate() {
  editingProduct.value = null
  showModal.value = true
}

function editProduct(product: Product) {
  editingProduct.value = product
  showModal.value = true
}

async function deleteProduct(product: Product) {
  if (!confirm(`¿Desactivar "${product.model}"?`)) return

  try {
    await productsService.deactivate(product.id)
    await loadProducts()
  } catch (error) {
    console.error('Error deleting product', error)
    alert('No se pudo desactivar el producto')
  }
}

function closeModal() {
  showModal.value = false
  editingProduct.value = null
}

async function handleSaved() {
  closeModal()
  await loadProducts()
}

function statusClass(status: string | null) {
  return status === 'active' ? 'status status-active' : 'status status-inactive'
}

function statusText(status: string | null) {
  if (status === 'active') return 'Activo'
  if (status === 'inactive') return 'Inactivo'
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

.points {
  display: flex;
  gap: 0.4rem;
  flex-wrap: wrap;
}

.badge {
  display: inline-flex;
  align-items: center;
  gap: 0.25rem;
  padding: 0.35rem 0.6rem;
  border-radius: 999px;
  background: rgba(99, 102, 241, 0.12);
  color: #4338ca;
  font-weight: 600;
  font-size: 0.875rem;
}

.badge-gray {
  background: #eef2ff;
  color: #4b5563;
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

.col-image {
  width: 80px;
  text-align: center;
}

.thumbnail {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 60px;
  height: 60px;
  border-radius: 8px;
  background: #f9fafb;
  border: 1px solid #e5e7eb;
  overflow: hidden;
}

.thumbnail img {
  width: 100%;
  height: 100%;
  object-fit: contain;
}

.thumbnail.placeholder {
  color: #d1d5db;
}

.thumbnail.placeholder svg {
  width: 28px;
  height: 28px;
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

.action.danger:hover {
  background: #fef2f2;
  border-color: #fecdd3;
}

.icon-sm {
  width: 18px;
  height: 18px;
  stroke-width: 2.5px;
}

.cell-link {
  text-decoration: none;
  color: inherit;
  display: block;
  transition: all 0.2s ease;
}

.cell-link:hover .cell-main {
  color: #6366f1;
  font-weight: 600;
}

.cell-main {
  font-weight: 600;
  color: #111827;
  cursor: pointer;
}

.cell-sub {
  font-size: 0.875rem;
  color: #6b7280;
  margin-top: 0.25rem;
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
</style>

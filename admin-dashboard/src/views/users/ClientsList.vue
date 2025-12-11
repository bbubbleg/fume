<template>
  <AdminLayout>
    <div class="page">
      <div class="page-header">
        <h1 class="page-title">Clientes</h1>
        <div class="search-box">
          <input
            v-model="searchQuery"
            type="text"
            placeholder="Buscar por DNI o nombre..."
            class="search-input"
            @input="handleSearch"
          />
          <svg class="search-icon" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"/>
          </svg>
        </div>
      </div>

      <div v-if="loading" class="loading">
        <div class="spinner" />
        <p>Cargando clientes...</p>
      </div>

      <div v-else>
        <div class="table-card" v-if="clients.length > 0">
          <table>
            <thead>
              <tr>
                <th>DNI</th>
                <th>Nombre</th>
                <th>Teléfono</th>
                <th>Puntos</th>
                <th>Reciclados</th>
                <th>Estado</th>
                <th>Registrado</th>
                <th class="text-right">Acciones</th>
              </tr>
            </thead>
            <tbody>
              <tr v-for="client in clients" :key="client.id" @click="viewClient(client.id)" class="clickable-row">
                <td>
                  <span class="dni">{{ client.dni }}</span>
                </td>
                <td>
                  <div class="client-info">
                    <div class="client-avatar" v-if="client.avatar_url">
                      <img :src="client.avatar_url" :alt="client.full_name" />
                    </div>
                    <div class="client-avatar placeholder" v-else>
                      <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"/>
                      </svg>
                    </div>
                    <span class="client-name">{{ client.full_name }}</span>
                  </div>
                </td>
                <td>{{ client.phone || '—' }}</td>
                <td>
                  <span class="badge badge-points">{{ client.total_points || 0 }}</span>
                </td>
                <td>
                  <span class="badge badge-recycled">{{ client.recycled_count || 0 }}</span>
                </td>
                <td>
                  <span :class="statusClass(client.status)">
                    <span class="dot" />
                    {{ statusText(client.status) }}
                  </span>
                </td>
                <td>
                  <span class="date">{{ formatDate(client.created_at) }}</span>
                </td>
                <td class="actions" @click.stop>
                  <button class="action" title="Ver detalles" @click="viewClient(client.id)">
                    <svg fill="none" stroke="currentColor" viewBox="0 0 24 24" class="icon-sm">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"/>
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"/>
                    </svg>
                  </button>
                  <button 
                    class="action" 
                    :class="client.status === 'active' ? 'danger' : 'success'"
                    :title="client.status === 'active' ? 'Desactivar' : 'Activar'"
                    @click="toggleStatus(client)"
                  >
                    <svg v-if="client.status === 'active'" fill="none" stroke="currentColor" viewBox="0 0 24 24" class="icon-sm">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M18.364 18.364A9 9 0 005.636 5.636m12.728 12.728A9 9 0 015.636 5.636m12.728 12.728L5.636 5.636"/>
                    </svg>
                    <svg v-else fill="none" stroke="currentColor" viewBox="0 0 24 24" class="icon-sm">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"/>
                    </svg>
                  </button>
                </td>
              </tr>
            </tbody>
          </table>
        </div>

        <div v-else class="empty">
          <svg class="empty-icon" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z"/>
          </svg>
          <p class="empty-title">No hay clientes registrados</p>
          <p class="empty-sub">Los clientes aparecerán aquí cuando se registren</p>
        </div>
      </div>
    </div>
  </AdminLayout>
</template>

<script setup lang="ts">
import { onMounted, ref } from 'vue'
import { useRouter } from 'vue-router'
import AdminLayout from '@/components/layout/AdminLayout.vue'
import { clientsService, type Client } from '@/services/clients.service'

const router = useRouter()
const clients = ref<Client[]>([])
const loading = ref(true)
const searchQuery = ref('')

onMounted(loadClients)

async function loadClients() {
  try {
    loading.value = true
    clients.value = await clientsService.getAll()
  } catch (err) {
    console.error('Error loading clients:', err)
  } finally {
    loading.value = false
  }
}

async function handleSearch() {
  if (searchQuery.value.trim().length >= 2) {
    try {
      clients.value = await clientsService.search(searchQuery.value.trim())
    } catch (err) {
      console.error('Error searching clients:', err)
    }
  } else if (searchQuery.value.trim().length === 0) {
    loadClients()
  }
}

function viewClient(clientId: string) {
  router.push(`/clients/${clientId}`)
}

async function toggleStatus(client: Client) {
  try {
    const newStatus = client.status === 'active' ? 'inactive' : 'active'
    await clientsService.updateStatus(client.id, newStatus)
    await loadClients()
  } catch (err) {
    console.error('Error toggling client status:', err)
  }
}

function statusClass(status: string | null | undefined) {
  return {
    status: true,
    'status-active': status === 'active',
    'status-inactive': status === 'inactive'
  }
}

function statusText(status: string | null | undefined) {
  return status === 'active' ? 'Activo' : 'Inactivo'
}

function formatDate(dateString: string | null) {
  if (!dateString) return '—'
  const date = new Date(dateString)
  return date.toLocaleDateString('es-HN', { 
    year: 'numeric', 
    month: 'short', 
    day: 'numeric' 
  })
}
</script>

<style scoped>
.page {
  max-width: 1400px;
  margin: 0 auto;
}

.page-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 1.5rem;
  gap: 2rem;
}

.page-title {
  font-size: 1.875rem;
  font-weight: 700;
  color: #111827;
  letter-spacing: -0.025em;
  margin: 0;
}

.search-box {
  position: relative;
  flex: 1;
  max-width: 400px;
}

.search-input {
  width: 100%;
  padding: 0.7rem 1rem 0.7rem 2.5rem;
  border: 1px solid #d1d5db;
  border-radius: 10px;
  font-size: 0.95rem;
  transition: all 0.2s ease;
}

.search-input:focus {
  outline: none;
  border-color: #6366f1;
  box-shadow: 0 0 0 3px rgba(99, 102, 241, 0.1);
}

.search-icon {
  position: absolute;
  left: 0.75rem;
  top: 50%;
  transform: translateY(-50%);
  width: 1.25rem;
  height: 1.25rem;
  color: #9ca3af;
  pointer-events: none;
}

.loading {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  min-height: 400px;
  gap: 1rem;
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

.table-card {
  background: #fff;
  border-radius: 14px;
  overflow: hidden;
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.05);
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

th {
  background: #f9fafb;
  font-weight: 600;
  color: #111827;
  font-size: 0.875rem;
  text-transform: uppercase;
  letter-spacing: 0.05em;
}

.clickable-row {
  cursor: pointer;
  transition: background 0.2s ease;
}

.clickable-row:hover {
  background: #f8fafc;
}

.dni {
  font-family: 'Monaco', 'Courier New', monospace;
  font-weight: 600;
  color: #4f46e5;
  background: #eef2ff;
  padding: 0.25rem 0.5rem;
  border-radius: 4px;
  font-size: 0.875rem;
}

.client-info {
  display: flex;
  align-items: center;
  gap: 0.75rem;
}

.client-avatar {
  width: 40px;
  height: 40px;
  border-radius: 50%;
  overflow: hidden;
  background: #f3f4f6;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}

.client-avatar img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.client-avatar.placeholder {
  color: #9ca3af;
}

.client-avatar.placeholder svg {
  width: 24px;
  height: 24px;
}

.client-name {
  font-weight: 600;
  color: #111827;
}

.badge {
  display: inline-block;
  padding: 0.25rem 0.75rem;
  border-radius: 9999px;
  font-weight: 600;
  font-size: 0.875rem;
}

.badge-points {
  background: #dbeafe;
  color: #0369a1;
}

.badge-recycled {
  background: #dcfce7;
  color: #166534;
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

.date {
  color: #6b7280;
  font-size: 0.875rem;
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

.action.danger:hover {
  background: #fef2f2;
  border-color: #fecdd3;
}

.action.success {
  color: #16a34a;
}

.action.success:hover {
  background: #f0fdf4;
  border-color: #bbf7d0;
}

.icon-sm {
  width: 18px;
  height: 18px;
  stroke-width: 2.5px;
}

.empty {
  text-align: center;
  padding: 4rem 1rem;
  background: #fff;
  border-radius: 14px;
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.05);
}

.empty-icon {
  width: 80px;
  height: 80px;
  color: #d1d5db;
  margin: 0 auto 1.5rem;
}

.empty-title {
  font-weight: 700;
  font-size: 1.25rem;
  color: #111827;
  margin: 0 0 0.5rem;
}

.empty-sub {
  color: #6b7280;
  margin: 0;
}

.text-right {
  text-align: right;
}
</style>

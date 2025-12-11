<template>
  <AdminLayout>
    <div class="page">
      <div class="page-header">
        <router-link to="/clients" class="btn-back">
          <svg fill="none" stroke="currentColor" viewBox="0 0 24 24" class="icon-sm">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 19l-7-7 7-7"/>
          </svg>
          Volver
        </router-link>
      </div>

      <div v-if="loading" class="loading">
        <div class="spinner" />
        <p>Cargando cliente...</p>
      </div>

      <div v-else-if="client" class="detail-container">
        <!-- Client Header -->
        <div class="client-header">
          <div class="avatar-section">
            <div class="avatar-large" v-if="client.avatar_url">
              <img :src="client.avatar_url" :alt="client.full_name" />
            </div>
            <div class="avatar-large placeholder" v-else>
              <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"/>
              </svg>
            </div>
          </div>

          <div class="client-main-info">
            <h1 class="client-title">{{ client.full_name }}</h1>
            <div class="client-meta">
              <div class="meta-item">
                <span class="meta-label">DNI:</span>
                <span class="dni">{{ client.dni }}</span>
              </div>
              <div class="meta-item" v-if="client.phone">
                <span class="meta-label">Teléfono:</span>
                <span>{{ client.phone }}</span>
              </div>
              <div class="meta-item">
                <span class="meta-label">Estado:</span>
                <span :class="statusClass(client.status)">
                  <span class="dot" />
                  {{ statusText(client.status) }}
                </span>
              </div>
            </div>
          </div>
        </div>

        <!-- Stats Cards -->
        <div class="stats-grid">
          <div class="stat-card">
            <div class="stat-icon points">
              <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z"/>
              </svg>
            </div>
            <div class="stat-content">
              <div class="stat-label">Puntos Totales</div>
              <div class="stat-value">{{ stats.totalPoints }}</div>
            </div>
          </div>

          <div class="stat-card">
            <div class="stat-icon recycled">
              <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"/>
              </svg>
            </div>
            <div class="stat-content">
              <div class="stat-label">Vapes Reciclados</div>
              <div class="stat-value">{{ stats.totalRecycled }}</div>
            </div>
          </div>

          <div class="stat-card">
            <div class="stat-icon wins">
              <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v13m0-13V6a2 2 0 112 2h-2zm0 0V5.5A2.5 2.5 0 109.5 8H12zm-7 4h14M5 12a2 2 0 110-4h14a2 2 0 110 4M5 12v7a2 2 0 002 2h10a2 2 0 002-2v-7"/>
              </svg>
            </div>
            <div class="stat-content">
              <div class="stat-label">Premios Ganados</div>
              <div class="stat-value">{{ stats.totalWins }}</div>
            </div>
          </div>

          <div class="stat-card">
            <div class="stat-icon activity">
              <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"/>
              </svg>
            </div>
            <div class="stat-content">
              <div class="stat-label">Última Actividad</div>
              <div class="stat-value-small">{{ formatLastActivity(stats.lastActivity) }}</div>
            </div>
          </div>
        </div>

        <!-- Activity History -->
        <div class="activity-section">
          <h2 class="section-title">Historial de Actividad</h2>
          
          <div v-if="activityLoading" class="loading-small">
            <p>Cargando actividad...</p>
          </div>

          <div v-else-if="activities.length > 0" class="activity-list">
            <div v-for="activity in activities" :key="activity.id" class="activity-item">
              <div class="activity-icon" :class="activity.type">
                <svg v-if="activity.type === 'recycle'" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"/>
                </svg>
                <svg v-else-if="activity.type === 'qr_scan'" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4v1m6 11h2m-6 0h-2v4m0-11v3m0 0h.01M12 12h4.01M16 20h4M4 12h4m12 0h.01M5 8h2a1 1 0 001-1V5a1 1 0 00-1-1H5a1 1 0 00-1 1v2a1 1 0 001 1zm12 0h2a1 1 0 001-1V5a1 1 0 00-1-1h-2a1 1 0 00-1 1v2a1 1 0 001 1zM5 20h2a1 1 0 001-1v-2a1 1 0 00-1-1H5a1 1 0 00-1 1v2a1 1 0 001 1z"/>
                </svg>
                <svg v-else fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v13m0-13V6a2 2 0 112 2h-2zm0 0V5.5A2.5 2.5 0 109.5 8H12zm-7 4h14M5 12a2 2 0 110-4h14a2 2 0 110 4M5 12v7a2 2 0 002 2h10a2 2 0 002-2v-7"/>
                </svg>
              </div>
              <div class="activity-content">
                <div class="activity-description">{{ activity.description }}</div>
                <div class="activity-meta">
                  <span v-if="activity.store_name">{{ activity.store_name }}</span>
                  <span class="activity-date">{{ formatActivityDate(activity.created_at) }}</span>
                </div>
              </div>
              <div v-if="activity.points" class="activity-points">
                +{{ activity.points }}
              </div>
            </div>
          </div>

          <div v-else class="empty-activity">
            <p>No hay actividad registrada</p>
          </div>
        </div>
      </div>

      <div v-else class="not-found">
        <p>Cliente no encontrado</p>
        <router-link to="/clients" class="btn-primary">Volver a clientes</router-link>
      </div>
    </div>
  </AdminLayout>
</template>

<script setup lang="ts">
import { onMounted, ref } from 'vue'
import { useRoute } from 'vue-router'
import AdminLayout from '@/components/layout/AdminLayout.vue'
import { clientsService, type Client, type ClientStats, type ClientActivity } from '@/services/clients.service'

const route = useRoute()
const client = ref<Client | null>(null)
const stats = ref<ClientStats>({
  totalRecycled: 0,
  totalPoints: 0,
  totalWins: 0,
  lastActivity: null
})
const activities = ref<ClientActivity[]>([])
const loading = ref(true)
const activityLoading = ref(true)

const clientId = route.params.id as string

onMounted(loadClientDetail)

async function loadClientDetail() {
  try {
    loading.value = true
    client.value = await clientsService.getById(clientId)
    
    if (client.value) {
      // Load stats and activity in parallel
      const [statsData, activitiesData] = await Promise.all([
        clientsService.getClientStats(clientId),
        clientsService.getClientActivity(clientId)
      ])
      
      stats.value = statsData
      activities.value = activitiesData
    }
  } catch (err) {
    console.error('Error loading client:', err)
  } finally {
    loading.value = false
    activityLoading.value = false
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

function formatLastActivity(dateString: string | null) {
  if (!dateString) return 'Sin actividad'
  
  const date = new Date(dateString)
  const now = new Date()
  const diffMs = now.getTime() - date.getTime()
  const diffMins = Math.floor(diffMs / 60000)
  const diffHours = Math.floor(diffMs / 3600000)
  const diffDays = Math.floor(diffMs / 86400000)
  
  if (diffMins < 60) return `Hace ${diffMins} min`
  if (diffHours < 24) return `Hace ${diffHours} h`
  if (diffDays === 1) return 'Ayer'
  if (diffDays < 7) return `Hace ${diffDays} días`
  
  return date.toLocaleDateString('es-HN', { month: 'short', day: 'numeric' })
}

function formatActivityDate(dateString: string) {
  const date = new Date(dateString)
  return date.toLocaleString('es-HN', {
    month: 'short',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit'
  })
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

.client-header {
  display: flex;
  gap: 2rem;
  background: #fff;
  border-radius: 14px;
  padding: 2rem;
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.05);
}

.avatar-section {
  flex-shrink: 0;
}

.avatar-large {
  width: 120px;
  height: 120px;
  border-radius: 50%;
  overflow: hidden;
  background: #f3f4f6;
  display: flex;
  align-items: center;
  justify-content: center;
  border: 4px solid #e5e7eb;
}

.avatar-large img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.avatar-large.placeholder {
  color: #d1d5db;
}

.avatar-large.placeholder svg {
  width: 60px;
  height: 60px;
}

.client-main-info {
  flex: 1;
}

.client-title {
  font-size: 2rem;
  font-weight: 700;
  color: #111827;
  margin: 0 0 1rem;
}

.client-meta {
  display: flex;
  flex-wrap: wrap;
  gap: 2rem;
}

.meta-item {
  display: flex;
  align-items: center;
  gap: 0.5rem;
}

.meta-label {
  font-weight: 600;
  color: #6b7280;
}

.dni {
  font-family: 'Monaco', 'Courier New', monospace;
  font-weight: 600;
  color: #4f46e5;
  background: #eef2ff;
  padding: 0.25rem 0.5rem;
  border-radius: 4px;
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
}

.stats-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 1.5rem;
}

.stat-card {
  background: #fff;
  border-radius: 14px;
  padding: 1.5rem;
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.05);
  display: flex;
  gap: 1rem;
}

.stat-icon {
  width: 60px;
  height: 60px;
  border-radius: 12px;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}

.stat-icon svg {
  width: 32px;
  height: 32px;
}

.stat-icon.points {
  background: #dbeafe;
  color: #0369a1;
}

.stat-icon.recycled {
  background: #dcfce7;
  color: #166534;
}

.stat-icon.wins {
  background: #fef3c7;
  color: #d97706;
}

.stat-icon.activity {
  background: #f3e8ff;
  color: #7c3aed;
}

.stat-content {
  flex: 1;
}

.stat-label {
  font-size: 0.875rem;
  color: #6b7280;
  font-weight: 600;
  margin-bottom: 0.25rem;
}

.stat-value {
  font-size: 2rem;
  font-weight: 700;
  color: #111827;
}

.stat-value-small {
  font-size: 1.125rem;
  font-weight: 600;
  color: #111827;
}

.activity-section {
  background: #fff;
  border-radius: 14px;
  padding: 2rem;
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.05);
}

.section-title {
  font-size: 1.5rem;
  font-weight: 700;
  color: #111827;
  margin: 0 0 1.5rem;
}

.activity-list {
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
}

.activity-item {
  display: flex;
  align-items: center;
  gap: 1rem;
  padding: 1rem;
  background: #f9fafb;
  border-radius: 10px;
  transition: background 0.2s ease;
}

.activity-item:hover {
  background: #f3f4f6;
}

.activity-icon {
  width: 40px;
  height: 40px;
  border-radius: 8px;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}

.activity-icon svg {
  width: 20px;
  height: 20px;
}

.activity-icon.recycle {
  background: #dcfce7;
  color: #166534;
}

.activity-icon.qr_scan {
  background: #dbeafe;
  color: #0369a1;
}

.activity-icon.reward_claimed {
  background: #fef3c7;
  color: #d97706;
}

.activity-content {
  flex: 1;
}

.activity-description {
  font-weight: 600;
  color: #111827;
  margin-bottom: 0.25rem;
}

.activity-meta {
  display: flex;
  gap: 1rem;
  font-size: 0.875rem;
  color: #6b7280;
}

.activity-points {
  font-weight: 700;
  font-size: 1.125rem;
  color: #0369a1;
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

.empty-activity {
  text-align: center;
  padding: 2rem;
  color: #6b7280;
}

.not-found {
  text-align: center;
  padding: 3rem 1rem;
  background: #fff;
  border-radius: 14px;
}

.btn-primary {
  display: inline-block;
  background: #6366f1;
  color: #fff;
  padding: 0.75rem 1.25rem;
  border-radius: 10px;
  font-weight: 600;
  text-decoration: none;
  margin-top: 1rem;
}

.icon-sm {
  width: 18px;
  height: 18px;
}

.activity-date {
  font-size: 0.875rem;
}
</style>

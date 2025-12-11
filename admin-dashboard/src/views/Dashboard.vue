<template>
  <AdminLayout>
    <div class="dashboard">
      <!-- Header -->
      <div class="mb-8">
        <h1 class="text-3xl font-bold text-gray-900 dark:text-white mb-2">
          🌿 Dashboard VapeRecycle
        </h1>
        <p class="text-gray-600 dark:text-gray-400">
          Bienvenido al panel de administración
        </p>
      </div>

      <!-- Stats Cards -->
      <div v-if="loading" class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <div v-for="i in 4" :key="i" class="rounded-lg border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 p-6 shadow-sm animate-pulse">
          <div class="flex items-center justify-between">
            <div class="flex-1">
              <div class="h-4 bg-gray-200 dark:bg-gray-700 rounded w-24 mb-2"></div>
              <div class="h-8 bg-gray-200 dark:bg-gray-700 rounded w-16 mb-2"></div>
              <div class="h-3 bg-gray-200 dark:bg-gray-700 rounded w-20"></div>
            </div>
            <div class="w-14 h-14 bg-gray-200 dark:bg-gray-700 rounded-full"></div>
          </div>
        </div>
      </div>

      <div v-else class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <div class="rounded-lg border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 p-6 shadow-sm">
          <div class="flex items-center justify-between">
            <div>
              <p class="text-sm font-medium text-gray-600 dark:text-gray-400">Total Tiendas</p>
              <p class="text-3xl font-bold text-gray-900 dark:text-white mt-2">{{ stats.totalStores }}</p>
              <p class="text-sm text-green-600 mt-1">{{ stats.storeGrowth }} vs mes anterior</p>
            </div>
            <div class="rounded-full bg-green-100 dark:bg-green-900/20 p-3">
              <svg class="w-8 h-8 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                  d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4">
                </path>
              </svg>
            </div>
          </div>
        </div>

        <div class="rounded-lg border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 p-6 shadow-sm">
          <div class="flex items-center justify-between">
            <div>
              <p class="text-sm font-medium text-gray-600 dark:text-gray-400">Usuarios Activos</p>
              <p class="text-3xl font-bold text-gray-900 dark:text-white mt-2">{{ stats.activeUsers }}</p>
              <p class="text-sm text-green-600 mt-1">{{ stats.userGrowth }} vs mes anterior</p>
            </div>
            <div class="rounded-full bg-blue-100 dark:bg-blue-900/20 p-3">
              <svg class="w-8 h-8 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                  d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z">
                </path>
              </svg>
            </div>
          </div>
        </div>

        <div class="rounded-lg border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 p-6 shadow-sm">
          <div class="flex items-center justify-between">
            <div>
              <p class="text-sm font-medium text-gray-600 dark:text-gray-400">Reciclajes del Mes</p>
              <p class="text-3xl font-bold text-gray-900 dark:text-white mt-2">{{ stats.monthlyRecyclings }}</p>
              <p class="text-sm text-green-600 mt-1">{{ stats.recyclingGrowth }} vs mes anterior</p>
            </div>
            <div class="rounded-full bg-emerald-100 dark:bg-emerald-900/20 p-3">
              <svg class="w-8 h-8 text-emerald-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                  d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15">
                </path>
              </svg>
            </div>
          </div>
        </div>

        <div class="rounded-lg border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 p-6 shadow-sm">
          <div class="flex items-center justify-between">
            <div>
              <p class="text-sm font-medium text-gray-600 dark:text-gray-400">Recompensas Canjeadas</p>
              <p class="text-3xl font-bold text-gray-900 dark:text-white mt-2">{{ stats.monthlyRewards }}</p>
              <p class="text-sm text-green-600 mt-1">{{ stats.rewardGrowth }} vs mes anterior</p>
            </div>
            <div class="rounded-full bg-purple-100 dark:bg-purple-900/20 p-3">
              <svg class="w-8 h-8 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                  d="M12 8v13m0-13V6a2 2 0 112 2h-2zm0 0V5.5A2.5 2.5 0 109.5 8H12zm-7 4h14M5 12a2 2 0 110-4h14a2 2 0 110 4M5 12v7a2 2 0 002 2h10a2 2 0 002-2v-7">
                </path>
              </svg>
            </div>
          </div>
        </div>
      </div>

      <!-- Recent Activity -->
      <div class="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <!-- Recent Recyclings -->
        <div class="rounded-lg border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 p-6 shadow-sm">
          <div class="flex items-center justify-between mb-4">
            <h3 class="text-lg font-semibold text-gray-900 dark:text-white">
              Reciclajes Recientes
            </h3>
            <router-link to="/reports/recycling" class="text-sm text-blue-600 hover:text-blue-500">
              Ver todos
            </router-link>
          </div>
          
          <div v-if="loading" class="space-y-3">
            <div v-for="i in 3" :key="i" class="animate-pulse">
              <div class="flex items-center space-x-3">
                <div class="w-10 h-10 bg-gray-200 dark:bg-gray-700 rounded-full"></div>
                <div class="flex-1 space-y-2">
                  <div class="h-4 bg-gray-200 dark:bg-gray-700 rounded w-3/4"></div>
                  <div class="h-3 bg-gray-200 dark:bg-gray-700 rounded w-1/2"></div>
                </div>
              </div>
            </div>
          </div>
          
          <div v-else-if="recentRecyclings.length === 0" class="text-center py-8 text-gray-500 dark:text-gray-400">
            <div class="w-12 h-12 mx-auto mb-3 text-gray-400">
              <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"></path>
              </svg>
            </div>
            <p>No hay reciclajes recientes</p>
          </div>
          
          <div v-else class="space-y-3">
            <div v-for="recycling in recentRecyclings" :key="recycling.id" class="flex items-center space-x-3 p-3 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-800/50">
              <div class="w-10 h-10 bg-green-100 dark:bg-green-900/20 rounded-full flex items-center justify-center">
                <svg class="w-5 h-5 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"></path>
                </svg>
              </div>
              <div class="flex-1 min-w-0">
                <p class="text-sm font-medium text-gray-900 dark:text-white truncate">
                  {{ recycling.user_name }} recicló {{ recycling.product_name }}
                </p>
                <p class="text-xs text-gray-500 dark:text-gray-400">
                  {{ recycling.store_name }} • {{ formatTimeAgo(recycling.created_at) }}
                  <span v-if="recycling.reward_won" class="text-purple-600"> • 🎁 {{ recycling.reward_won }}</span>
                </p>
              </div>
            </div>
          </div>
        </div>

        <!-- Top Stores -->
        <div class="rounded-lg border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 p-6 shadow-sm">
          <div class="flex items-center justify-between mb-4">
            <h3 class="text-lg font-semibold text-gray-900 dark:text-white">
              Tiendas Más Activas
            </h3>
            <router-link to="/stores" class="text-sm text-blue-600 hover:text-blue-500">
              Ver todas
            </router-link>
          </div>
          
          <div v-if="loading" class="space-y-3">
            <div v-for="i in 3" :key="i" class="animate-pulse">
              <div class="flex items-center justify-between">
                <div class="flex items-center space-x-3">
                  <div class="w-8 h-8 bg-gray-200 dark:bg-gray-700 rounded"></div>
                  <div class="h-4 bg-gray-200 dark:bg-gray-700 rounded w-24"></div>
                </div>
                <div class="h-4 bg-gray-200 dark:bg-gray-700 rounded w-16"></div>
              </div>
            </div>
          </div>
          
          <div v-else-if="topStores.length === 0" class="text-center py-8 text-gray-500 dark:text-gray-400">
            <div class="w-12 h-12 mx-auto mb-3 text-gray-400">
              <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4"></path>
              </svg>
            </div>
            <p>No hay datos disponibles</p>
          </div>
          
          <div v-else class="space-y-3">
            <div v-for="(store, index) in topStores" :key="store.id" class="flex items-center justify-between p-3 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-800/50">
              <div class="flex items-center space-x-3">
                <div class="w-8 h-8 bg-blue-100 dark:bg-blue-900/20 rounded flex items-center justify-center text-sm font-bold text-blue-600">
                  {{ index + 1 }}
                </div>
                <div>
                  <p class="text-sm font-medium text-gray-900 dark:text-white">{{ store.name }}</p>
                  <p class="text-xs text-gray-500 dark:text-gray-400">{{ store.total_rewards }} recompensas</p>
                </div>
              </div>
              <div class="text-right">
                <p class="text-sm font-bold text-gray-900 dark:text-white">{{ store.total_recyclings }}</p>
                <p class="text-xs text-gray-500 dark:text-gray-400">reciclajes</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </AdminLayout>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'
import AdminLayout from '@/components/layout/AdminLayout.vue'
import { dashboardService, type DashboardStats, type RecentRecycling, type TopStore } from '@/services/dashboard.service'

defineOptions({
  name: 'DashboardView'
})

const stats = ref<DashboardStats>({
  totalStores: 0,
  activeUsers: 0,
  monthlyRecyclings: 0,
  monthlyRewards: 0,
  storeGrowth: '0%',
  userGrowth: '0%',
  recyclingGrowth: '0%',
  rewardGrowth: '0%'
})

const recentRecyclings = ref<RecentRecycling[]>([])
const topStores = ref<TopStore[]>([])
const loading = ref(true)

onMounted(async () => {
  await loadDashboardData()
})

async function loadDashboardData() {
  loading.value = true
  try {
    const [dashboardStats, recyclings, stores] = await Promise.all([
      dashboardService.getStats(),
      dashboardService.getRecentRecyclings(5),
      dashboardService.getTopStores(5)
    ])
    
    stats.value = dashboardStats
    recentRecyclings.value = recyclings
    topStores.value = stores
  } catch (error) {
    console.error('Error loading dashboard data:', error)
  } finally {
    loading.value = false
  }
}

function formatTimeAgo(dateString: string): string {
  const date = new Date(dateString)
  const now = new Date()
  const diffInMinutes = Math.floor((now.getTime() - date.getTime()) / (1000 * 60))
  
  if (diffInMinutes < 1) return 'Ahora'
  if (diffInMinutes < 60) return `Hace ${diffInMinutes} min`
  if (diffInMinutes < 1440) return `Hace ${Math.floor(diffInMinutes / 60)} h`
  return `Hace ${Math.floor(diffInMinutes / 1440)} días`
}
</script>

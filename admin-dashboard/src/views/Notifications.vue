<template>
  <AdminLayout>
    <div class="mx-auto max-w-4xl">
      <!-- Header -->
      <div class="flex items-center justify-between mb-8">
        <div>
          <h1 class="text-2xl font-bold text-gray-900 dark:text-white">
            Notificaciones
          </h1>
          <p class="mt-2 text-gray-600 dark:text-gray-400">
            Gestiona todas tus notificaciones del sistema.
          </p>
        </div>
        <div class="flex space-x-3">
          <button
            @click="markAllAsRead"
            :disabled="!hasUnread"
            class="px-4 py-2 text-sm font-medium rounded-lg transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            :class="hasUnread ? 'text-blue-600 border border-blue-600 hover:bg-blue-50 dark:hover:bg-blue-900/20' : 'text-gray-400 border border-gray-300 dark:border-gray-600'"
          >
            Marcar todas como leídas
          </button>
          <button
            @click="loadNotifications"
            class="px-4 py-2 text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 rounded-lg transition-colors flex items-center space-x-2"
          >
            <svg v-if="loading" class="animate-spin w-4 h-4" fill="none" viewBox="0 0 24 24">
              <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
              <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
            </svg>
            <span>{{ loading ? 'Actualizando...' : 'Actualizar' }}</span>
          </button>
        </div>
      </div>

      <!-- Filters -->
      <div class="flex flex-wrap gap-2 mb-6">
        <button
          v-for="filter in filters"
          :key="filter.key"
          @click="activeFilter = filter.key"
          class="px-3 py-2 text-sm font-medium rounded-lg transition-colors"
          :class="activeFilter === filter.key ? 'bg-blue-600 text-white' : 'bg-gray-200 text-gray-700 hover:bg-gray-300 dark:bg-gray-700 dark:text-gray-300 dark:hover:bg-gray-600'"
        >
          {{ filter.label }}
          <span v-if="filter.count > 0" class="ml-2 px-2 py-1 text-xs rounded-full"
            :class="activeFilter === filter.key ? 'bg-white/20' : 'bg-gray-300 dark:bg-gray-600'"
          >
            {{ filter.count }}
          </span>
        </button>
      </div>

      <!-- Notifications List -->
      <div class="space-y-4">
        <!-- Loading State -->
        <div v-if="loading" class="space-y-4">
          <div v-for="i in 5" :key="i" class="bg-white dark:bg-gray-900 rounded-lg border border-gray-200 dark:border-gray-800 p-6 animate-pulse">
            <div class="flex items-start space-x-4">
              <div class="w-3 h-3 bg-gray-200 dark:bg-gray-700 rounded-full mt-1"></div>
              <div class="flex-1 space-y-3">
                <div class="h-4 bg-gray-200 dark:bg-gray-700 rounded w-3/4"></div>
                <div class="h-3 bg-gray-200 dark:bg-gray-700 rounded w-1/2"></div>
                <div class="h-3 bg-gray-200 dark:bg-gray-700 rounded w-1/4"></div>
              </div>
            </div>
          </div>
        </div>

        <!-- Empty State -->
        <div v-else-if="filteredNotifications.length === 0" class="text-center py-12">
          <div class="w-16 h-16 mx-auto mb-4 text-gray-400">
            <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 17h5l-5 5v-5zM9 9H4l5-5v5zM15 17h5l-5 5v-5z" />
            </svg>
          </div>
          <h3 class="text-lg font-medium text-gray-900 dark:text-white mb-2">
            No hay notificaciones
          </h3>
          <p class="text-gray-600 dark:text-gray-400">
            {{ getEmptyStateMessage() }}
          </p>
        </div>

        <!-- Notifications -->
        <div v-else>
          <div 
            v-for="notification in filteredNotifications" 
            :key="notification.id"
            @click="handleNotificationClick(notification)"
            class="bg-white dark:bg-gray-900 rounded-lg border border-gray-200 dark:border-gray-800 p-6 cursor-pointer transition-all hover:shadow-md"
            :class="{
              'bg-blue-50 dark:bg-blue-900/20 border-blue-200 dark:border-blue-800': !notification.read,
              'opacity-75': notification.read
            }"
          >
            <div class="flex items-start space-x-4">
              <!-- Status Indicator -->
              <div 
                class="w-3 h-3 rounded-full mt-1 flex-shrink-0"
                :class="{
                  'bg-blue-500': notification.type === 'info',
                  'bg-green-500': notification.type === 'success',
                  'bg-yellow-500': notification.type === 'warning',
                  'bg-red-500': notification.type === 'error'
                }"
              ></div>

              <!-- Content -->
              <div class="flex-1 min-w-0">
                <div class="flex items-start justify-between">
                  <div class="flex-1">
                    <h3 class="text-sm font-medium text-gray-900 dark:text-white mb-1">
                      {{ notification.title }}
                    </h3>
                    <p class="text-sm text-gray-600 dark:text-gray-400 mb-2">
                      {{ notification.message }}
                    </p>
                    <div class="flex items-center space-x-4 text-xs text-gray-500 dark:text-gray-400">
                      <span>{{ formatTimeAgo(notification.created_at) }}</span>
                      <span class="capitalize">{{ notification.type }}</span>
                    </div>
                  </div>
                  
                  <!-- Unread Badge -->
                  <div v-if="!notification.read" class="w-2 h-2 bg-blue-500 rounded-full ml-4 flex-shrink-0"></div>
                </div>
              </div>

              <!-- Actions -->
              <div class="flex items-center space-x-2 opacity-0 group-hover:opacity-100 transition-opacity">
                <button
                  v-if="!notification.read"
                  @click.stop="markAsRead(notification)"
                  class="p-1 text-gray-400 hover:text-gray-600 dark:hover:text-gray-300"
                  title="Marcar como leída"
                >
                  <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7" />
                  </svg>
                </button>
                <button
                  @click.stop="deleteNotification(notification)"
                  class="p-1 text-gray-400 hover:text-red-500"
                  title="Eliminar"
                >
                  <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                  </svg>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- Load More -->
      <div v-if="!loading && filteredNotifications.length > 0" class="mt-8 text-center">
        <button
          @click="loadMore"
          class="px-6 py-3 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 dark:bg-gray-800 dark:text-gray-300 dark:border-gray-600 dark:hover:bg-gray-700 transition-colors"
        >
          Cargar más notificaciones
        </button>
      </div>
    </div>
  </AdminLayout>
</template>

<script setup lang="ts">
import { ref, computed, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { defineOptions } from 'vue'
import AdminLayout from '@/components/layout/AdminLayout.vue'
import { userService, type Notification } from '@/services/user.service'

defineOptions({
  name: 'NotificationsView'
})

const router = useRouter()
const loading = ref(false)
const notifications = ref<Notification[]>([])
const activeFilter = ref('all')

const filters = computed(() => [
  { key: 'all', label: 'Todas', count: notifications.value.length },
  { key: 'unread', label: 'No leídas', count: notifications.value.filter(n => !n.read).length },
  { key: 'info', label: 'Información', count: notifications.value.filter(n => n.type === 'info').length },
  { key: 'warning', label: 'Advertencias', count: notifications.value.filter(n => n.type === 'warning').length },
  { key: 'success', label: 'Éxito', count: notifications.value.filter(n => n.type === 'success').length },
  { key: 'error', label: 'Errores', count: notifications.value.filter(n => n.type === 'error').length }
])

const filteredNotifications = computed(() => {
  if (activeFilter.value === 'all') return notifications.value
  if (activeFilter.value === 'unread') return notifications.value.filter(n => !n.read)
  return notifications.value.filter(n => n.type === activeFilter.value)
})

const hasUnread = computed(() => 
  notifications.value.some(n => !n.read)
)

onMounted(async () => {
  await loadNotifications()
})

async function loadNotifications() {
  loading.value = true
  try {
    notifications.value = await userService.getNotifications(50) // Load more for this page
  } catch (error) {
    console.error('Error loading notifications:', error)
  } finally {
    loading.value = false
  }
}

async function markAsRead(notification: Notification) {
  try {
    await userService.markNotificationAsRead(notification.id)
    const index = notifications.value.findIndex(n => n.id === notification.id)
    if (index !== -1) {
      notifications.value[index].read = true
    }
  } catch (error) {
    console.error('Error marking notification as read:', error)
  }
}

async function markAllAsRead() {
  try {
    const unreadNotifications = notifications.value.filter(n => !n.read)
    await Promise.all(
      unreadNotifications.map(n => userService.markNotificationAsRead(n.id))
    )
    
    // Update local state
    notifications.value = notifications.value.map(n => ({ ...n, read: true }))
  } catch (error) {
    console.error('Error marking all notifications as read:', error)
  }
}

function deleteNotification(notification: Notification) {
  // Remove from local state (in real app, would call API)
  const index = notifications.value.findIndex(n => n.id === notification.id)
  if (index !== -1) {
    notifications.value.splice(index, 1)
  }
}

function handleNotificationClick(notification: Notification) {
  if (!notification.read) {
    markAsRead(notification)
  }
  
  if (notification.action_url) {
    router.push(notification.action_url)
  }
}

function loadMore() {
  // In a real app, this would load more notifications from the API
  console.log('Loading more notifications...')
}

function getEmptyStateMessage(): string {
  switch (activeFilter.value) {
    case 'unread':
      return 'No tienes notificaciones sin leer'
    case 'info':
      return 'No hay notificaciones informativas'
    case 'warning':
      return 'No hay advertencias'
    case 'success':
      return 'No hay notificaciones de éxito'
    case 'error':
      return 'No hay notificaciones de error'
    default:
      return 'Cuando tengas notificaciones, aparecerán aquí'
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

<style scoped>
.group:hover .group-hover\:opacity-100 {
  opacity: 1;
}
</style>
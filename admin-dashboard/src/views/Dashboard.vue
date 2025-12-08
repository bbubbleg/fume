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
      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <div class="rounded-lg border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 p-6 shadow-sm">
          <div class="flex items-center justify-between">
            <div>
              <p class="text-sm font-medium text-gray-600 dark:text-gray-400">Total Tiendas</p>
              <p class="text-3xl font-bold text-gray-900 dark:text-white mt-2">{{ stats.stores }}</p>
              <p class="text-sm text-green-600 mt-1">+12% vs mes anterior</p>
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
              <p class="text-3xl font-bold text-gray-900 dark:text-white mt-2">{{ stats.users }}</p>
              <p class="text-sm text-green-600 mt-1">+24% vs mes anterior</p>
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
              <p class="text-3xl font-bold text-gray-900 dark:text-white mt-2">{{ stats.recyclings }}</p>
              <p class="text-sm text-green-600 mt-1">+45% vs mes anterior</p>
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
              <p class="text-3xl font-bold text-gray-900 dark:text-white mt-2">{{ stats.rewards }}</p>
              <p class="text-sm text-green-600 mt-1">+18% vs mes anterior</p>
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
          <h3 class="text-lg font-semibold text-gray-900 dark:text-white mb-4">
            Reciclajes Recientes
          </h3>
          <div class="text-center py-8 text-gray-500 dark:text-gray-400">
            <p>No hay reciclajes recientes</p>
          </div>
        </div>

        <!-- Top Stores -->
        <div class="rounded-lg border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 p-6 shadow-sm">
          <h3 class="text-lg font-semibold text-gray-900 dark:text-white mb-4">
            Tiendas Más Activas
          </h3>
          <div class="text-center py-8 text-gray-500 dark:text-gray-400">
            <p>No hay datos disponibles</p>
          </div>
        </div>
      </div>
    </div>
  </AdminLayout>
</template>

<script setup lang="ts">
import { defineOptions, ref } from 'vue'
import AdminLayout from '@/components/layout/AdminLayout.vue'

defineOptions({
  name: 'DashboardView'
})

const stats = ref({
  stores: 0,
  users: 0,
  recyclings: 0,
  rewards: 0
})
</script>

<template>
  <AdminLayout>
    <div class="rewards-page">
      <div class="page-header">
        <h1 class="text-3xl font-bold text-gray-900 dark:text-white">🎁 Recompensas</h1>
        <button class="btn-primary">
          ➕ Nueva Recompensa
        </button>
      </div>

      <div class="text-center py-12">
        <p class="text-gray-500 dark:text-gray-400">Módulo de recompensas en construcción...</p>
      </div>
    </div>
  </AdminLayout>
</template>

<script setup lang="ts">
import { defineOptions } from 'vue'
import AdminLayout from '@/components/layout/AdminLayout.vue'

defineOptions({
  name: 'RewardsListView'
})
</script>

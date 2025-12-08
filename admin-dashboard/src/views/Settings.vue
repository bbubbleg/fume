<template>
  <AdminLayout>
    <div class="settings-page">
      <div class="page-header">
        <h1 class="text-3xl font-bold text-gray-900 dark:text-white">⚙️ Configuración</h1>
      </div>

      <div class="text-center py-12">
        <p class="text-gray-500 dark:text-gray-400">Módulo de configuración en construcción...</p>
      </div>
    </div>
  </AdminLayout>
</template>

<script setup lang="ts">
import { defineOptions } from 'vue'
import AdminLayout from '@/components/layout/AdminLayout.vue'

defineOptions({
  name: 'SettingsView'
})
</script>

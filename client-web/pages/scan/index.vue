<template>
  <div class="min-h-screen bg-gray-50 flex items-center justify-center px-4">
    <div class="max-w-lg w-full bg-white rounded-2xl shadow-2xl p-8 text-center">
      <h1 class="text-2xl font-bold text-gray-900 mb-4">Resultado</h1>
      <div v-if="state">
        <div v-if="state.won" class="mb-6">
          <div class="text-6xl mb-4">🎉</div>
          <h3 class="text-3xl font-bold text-green-600 mb-2">¡Ganaste!</h3>
          <p class="text-gray-700 mb-3">Has ganado: <span class="font-semibold">{{ state.reward?.name }}</span></p>
          <p class="text-sm text-gray-600 mb-2">{{ state.reward?.description }}</p>
          <div class="mt-2 p-3 bg-green-50 border border-green-200 rounded">
            <p class="text-sm text-green-700">Has acumulado <span class="font-semibold">{{ state.pointsEarned }}</span>
              puntos</p>
            <p class="text-xs text-green-700">Regalos: {{ state.giftsWon }}</p>
          </div>
        </div>
        <div v-else class="mb-6">
          <div class="text-6xl mb-4">🍀</div>
          <h3 class="text-2xl font-bold text-gray-900 mb-2">Intenta de nuevo</h3>
          <p class="text-gray-600 mb-2">{{ state.message }}</p>
          <div class="mt-2 p-3 bg-blue-50 border border-blue-200 rounded">
            <p class="text-sm text-blue-700">No ganaste un regalo esta vez, pero acumulaste <span
                class="font-semibold">{{ state.pointsEarned }}</span> puntos</p>
            <p class="text-xs text-blue-700">Regalos: {{ state.giftsWon }}</p>
          </div>
        </div>
        <div class="mt-6 grid grid-cols-2 gap-3">
          <NuxtLink to="/dashboard" class="py-3 rounded-lg bg-blue-600 text-white font-semibold hover:bg-blue-700">
            Regresar a inicio</NuxtLink>
          <button class="py-3 rounded-lg border border-gray-300 text-gray-700 hover:bg-gray-50"
            @click="() => window.print()">Guardar / Captura</button>
        </div>
      </div>
      <div v-else>
        <p class="text-gray-600">No hay resultado para mostrar.</p>
        <NuxtLink to="/dashboard" class="mt-4 inline-block py-2 px-4 rounded-lg bg-blue-600 text-white">Ir al inicio
        </NuxtLink>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { onMounted, ref } from 'vue'

interface Reward { name?: string; description?: string }
const state = ref<{ won: boolean; reward?: Reward; message: string } | null>(null)

onMounted(() => {
  try {
    const raw = sessionStorage.getItem('scan_result')
    if (raw) {
      state.value = JSON.parse(raw)
    }
  } catch { }
})
</script>
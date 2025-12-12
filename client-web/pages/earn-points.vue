<template>
  <div class="min-h-screen bg-white">
    <!-- Header -->
    <section class="border-b border-gray-200 py-16 md:py-20">
      <div class="container mx-auto px-4">
        <h1 class="text-5xl md:text-6xl font-light tracking-tight mb-6 text-gray-900">
          Ganar Puntos
        </h1>
        <p class="text-xl text-gray-700 leading-relaxed font-light max-w-2xl">
          Escanea QR de productos vape y acumula puntos en tu perfil.
        </p>
      </div>
    </section>

    <!-- Scanner Section -->
    <section class="py-16 md:py-24">
      <div class="container mx-auto px-4 max-w-2xl">
        <div class="bg-gray-50 rounded-lg p-8">
          <h2 class="text-2xl font-light mb-6 text-gray-900">Escanea un Código QR</h2>
          
          <div class="space-y-4">
            <div>
              <label class="block text-sm font-light text-gray-700 mb-2">Tu DNI</label>
              <input 
                v-model="dni"
                type="text" 
                placeholder="0801-1990-12345"
                class="w-full px-4 py-3 border border-gray-300 rounded-lg font-light focus:outline-none focus:ring-2 focus:ring-gray-900"
              />
            </div>
            
            <button 
              class="w-full px-6 py-3 bg-gray-900 text-white rounded-lg hover:bg-gray-800 transition font-light"
            >
              📱 Iniciar Cámara
            </button>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'

const dni = ref('')

useHead({ title: 'Ganar Puntos - FUMÉ' })
</script>

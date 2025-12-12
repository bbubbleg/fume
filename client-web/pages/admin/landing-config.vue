<template>
  <div class="min-h-screen bg-gray-50">
    <div class="container mx-auto px-4 py-12">
      <div class="mb-8">
        <h1 class="text-4xl font-light text-gray-900 mb-2">Configurar Página de Inicio</h1>
        <p class="text-gray-600 font-light">Edita el contenido y las imágenes de tu página de inicio</p>
      </div>

      <div class="bg-white rounded-lg shadow-sm p-8 border border-gray-200">
        <!-- Hero Image Section -->
        <div class="mb-12 pb-12 border-b border-gray-200">
          <h2 class="text-2xl font-light text-gray-900 mb-6">Imagen Principal</h2>
          <div class="space-y-4">
            <div class="h-64 bg-gray-100 rounded-lg border border-gray-300 flex items-center justify-center">
              <span class="text-gray-400">Área para previsualizar imagen</span>
            </div>
            <div>
              <label class="block text-sm font-semibold text-gray-700 mb-2">URL de la imagen</label>
              <input type="text" v-model="heroImageUrl" placeholder="https://..."
                class="w-full px-4 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:border-gray-900" />
            </div>
            <div>
              <label class="block text-sm font-semibold text-gray-700 mb-2">Texto alternativo</label>
              <input type="text" v-model="heroAlt" placeholder="Descripción de la imagen"
                class="w-full px-4 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:border-gray-900" />
            </div>
          </div>
        </div>

        <!-- Sections Text Content -->
        <div class="space-y-12">
          <!-- Problema Section -->
          <div class="pb-12 border-b border-gray-200">
            <h3 class="text-2xl font-light text-gray-900 mb-4">Sección: PROBLEMA</h3>
            <div class="space-y-4">
              <div>
                <label class="block text-sm font-semibold text-gray-700 mb-2">Párrafo 1</label>
                <textarea v-model="problemText" rows="3"
                  class="w-full px-4 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:border-gray-900"></textarea>
              </div>
              <div>
                <label class="block text-sm font-semibold text-gray-700 mb-2">Párrafo 2</label>
                <textarea v-model="problemText2" rows="3"
                  class="w-full px-4 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:border-gray-900"></textarea>
              </div>
            </div>
          </div>

          <!-- Solución Section -->
          <div class="pb-12 border-b border-gray-200">
            <h3 class="text-2xl font-light text-gray-900 mb-4">Sección: SOLUCIÓN</h3>
            <div class="space-y-4">
              <div>
                <label class="block text-sm font-semibold text-gray-700 mb-2">Párrafo 1</label>
                <textarea v-model="solutionText" rows="3"
                  class="w-full px-4 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:border-gray-900"></textarea>
              </div>
              <div>
                <label class="block text-sm font-semibold text-gray-700 mb-2">Párrafo 2</label>
                <textarea v-model="solutionText2" rows="3"
                  class="w-full px-4 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:border-gray-900"></textarea>
              </div>
            </div>
          </div>

          <!-- Rewards Section -->
          <div class="pb-12 border-b border-gray-200">
            <h3 class="text-2xl font-light text-gray-900 mb-4">Sección: GANÁ RECICLANDO</h3>
            <div class="space-y-4">
              <div>
                <label class="block text-sm font-semibold text-gray-700 mb-2">Párrafo 1</label>
                <textarea v-model="rewardsText" rows="3"
                  class="w-full px-4 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:border-gray-900"></textarea>
              </div>
              <div>
                <label class="block text-sm font-semibold text-gray-700 mb-2">Párrafo 2</label>
                <textarea v-model="rewardsText2" rows="3"
                  class="w-full px-4 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:border-gray-900"></textarea>
              </div>
            </div>
          </div>
        </div>

        <!-- Action Buttons -->
        <div class="flex gap-4 pt-8">
          <button @click="saveChanges"
            class="bg-gray-900 hover:bg-gray-800 text-white font-light py-2 px-8 rounded transition-all duration-200">
            Guardar Cambios
          </button>
          <button @click="resetChanges"
            class="bg-white hover:bg-gray-50 text-gray-900 font-light py-2 px-8 rounded border border-gray-300 transition-all duration-200">
            Cancelar
          </button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useRouter } from '#app'

const router = useRouter()

// Form state
const heroImageUrl = ref('')
const heroAlt = ref('Programa de reciclaje FUMÉ')
const problemText = ref('Otros fabricantes de cigarrillos electrónicos no brindan a los consumidores instrucciones claras...')
const problemText2 = ref('Un vaporizador, al igual que un teléfono celular...')
const solutionText = ref('FUMÉ colocará cajas de reciclaje en todos los puntos de venta...')
const solutionText2 = ref('La empresa de reciclaje especializada recolectarán las cajas...')
const rewardsText = ref('¡Ganá reciclando con nosotros!...')
const rewardsText2 = ref('El lanzamiento de este nuevo programa de reciclaje...')

// Save changes (would call API in real implementation)
const saveChanges = () => {
  // TODO: Call API to save landing page configuration
  console.log('Saving landing page configuration:', {
    heroImageUrl: heroImageUrl.value,
    heroAlt: heroAlt.value,
    problemText: problemText.value,
    problemText2: problemText2.value,
    solutionText: solutionText.value,
    solutionText2: solutionText2.value,
    rewardsText: rewardsText.value,
    rewardsText2: rewardsText2.value
  })
  alert('Cambios guardados exitosamente')
}

// Reset changes
const resetChanges = () => {
  router.back()
}
</script>

<style scoped>
textarea {
  resize: vertical;
  font-family: inherit;
}
</style>

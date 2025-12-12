<template>
  <AdminLayout>
    <div class="p-6">
      <div class="mb-6">
        <h1 class="text-3xl font-bold text-gray-900">Configurar Página de Inicio</h1>
        <p class="text-gray-600 mt-2">Gestiona la imagen principal y contenido de la landing page</p>
      </div>

      <!-- Loading state -->
      <div v-if="loading" class="flex justify-center items-center h-96">
        <div class="text-gray-600">Cargando...</div>
      </div>

      <!-- Main content -->
      <div v-else class="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <!-- Upload Section -->
        <div class="lg:col-span-2">
          <div class="bg-white rounded-lg shadow-md p-6">
            <h2 class="text-xl font-semibold mb-4">Imagen Principal (Hero)</h2>

            <!-- Current Image Preview -->
            <div class="mb-6">
              <label class="block text-sm font-medium text-gray-700 mb-2">Vista Previa Actual</label>
              <div
                class="w-full h-64 bg-gray-100 rounded-lg border-2 border-dashed border-gray-300 flex items-center justify-center overflow-hidden">
                <img v-if="currentImage" :src="currentImage" alt="Hero" class="w-full h-full object-cover" />
                <div v-else class="text-center text-gray-400">
                  <svg class="w-12 h-12 mx-auto mb-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                      d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z">
                    </path>
                  </svg>
                  <p>Sin imagen</p>
                </div>
              </div>
            </div>

            <!-- File Upload -->
            <div class="mb-6">
              <label class="block text-sm font-medium text-gray-700 mb-2">Seleccionar Nueva Imagen</label>
              <div
                class="relative border-2 border-dashed border-gray-300 rounded-lg p-6 text-center hover:border-blue-500 transition-colors cursor-pointer"
                @click="$refs.fileInput.click()">
                <input ref="fileInput" type="file" accept="image/*" class="hidden" @change="handleFileSelect" />
                <svg class="w-12 h-12 mx-auto mb-2 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4v16m8-8H4"></path>
                </svg>
                <p class="text-gray-600">Haz clic para seleccionar o arrastra una imagen</p>
                <p class="text-xs text-gray-500 mt-1">PNG, JPG, GIF (máximo 5MB)</p>
              </div>
            </div>

            <!-- Image URL Alternative -->
            <div class="mb-6">
              <label class="block text-sm font-medium text-gray-700 mb-2">O ingresa una URL</label>
              <input v-model="imageUrl" type="text" placeholder="https://ejemplo.com/imagen.jpg"
                class="w-full px-4 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500" />
            </div>

            <!-- Text Content -->
            <div class="mb-6 pt-6 border-t">
              <h3 class="text-lg font-semibold mb-4">Texto Alternativo</h3>
              <input v-model="heroAlt" type="text" placeholder="Descripción de la imagen para accesibilidad"
                class="w-full px-4 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500" />
            </div>

            <!-- Save Button -->
            <button @click="saveHeroImage" :disabled="saving"
              class="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 px-4 rounded-lg disabled:opacity-50 transition-colors">
              {{ saving ? 'Guardando...' : 'Guardar Imagen' }}
            </button>
          </div>
        </div>

        <!-- Info Sidebar -->
        <div class="lg:col-span-1">
          <div class="bg-blue-50 border border-blue-200 rounded-lg p-6">
            <h3 class="text-lg font-semibold text-blue-900 mb-4">Información</h3>
            <div class="space-y-3 text-sm text-blue-800">
              <div>
                <strong>Tamaño recomendado:</strong>
                <p>1200 x 800 píxeles</p>
              </div>
              <div>
                <strong>Formato:</strong>
                <p>JPEG, PNG o GIF</p>
              </div>
              <div>
                <strong>Tamaño máximo:</strong>
                <p>5 MB</p>
              </div>
              <div>
                <strong>Posición:</strong>
                <p>Lado derecho del hero en desktop</p>
              </div>
            </div>
          </div>

          <!-- Current Config Info -->
          <div class="bg-gray-50 border border-gray-200 rounded-lg p-6 mt-4">
            <h3 class="text-lg font-semibold text-gray-900 mb-4">Configuración Actual</h3>
            <div class="space-y-2 text-sm text-gray-600">
              <p><strong>Última actualización:</strong> {{ lastUpdated }}</p>
              <p><strong>URL actual:</strong></p>
              <p class="text-xs break-all bg-white p-2 rounded border border-gray-200">{{ currentImage || 'Sin imagen'
                }}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  </AdminLayout>
</template>

<script setup lang="ts">
import { onMounted, ref } from 'vue'
import { useRouter } from 'vue-router'

const router = useRouter()
const fileInput = ref<HTMLInputElement>()
const loading = ref(false)
const saving = ref(false)

const currentImage = ref<string>('')
const imageUrl = ref<string>('')
const heroAlt = ref<string>('Programa de reciclaje FUMÉ')
const lastUpdated = ref<string>('Nunca')

// Handle file selection
const handleFileSelect = (event: Event) => {
  const target = event.target as HTMLInputElement
  const file = target.files?.[0]

  if (!file) return

  // Validate file
  if (file.size > 5 * 1024 * 1024) {
    alert('El archivo es demasiado grande (máximo 5MB)')
    return
  }

  if (!file.type.startsWith('image/')) {
    alert('Por favor selecciona una imagen válida')
    return
  }

  // Create preview
  const reader = new FileReader()
  reader.onload = (e) => {
    imageUrl.value = e.target?.result as string
  }
  reader.readAsDataURL(file)
}

// Save hero image
const saveHeroImage = async () => {
  if (!imageUrl.value) {
    alert('Por favor selecciona una imagen')
    return
  }

  saving.value = true
  try {
    // TODO: Implement API call to save to Supabase
    // Example:
    // await landingPageService.updateHeroImage({
    //   imageUrl: imageUrl.value,
    //   altText: heroAlt.value
    // })

    currentImage.value = imageUrl.value
    lastUpdated.value = new Date().toLocaleDateString('es-ES')

    alert('Imagen guardada exitosamente')
  } catch (error) {
    console.error('Error al guardar imagen:', error)
    alert('Error al guardar la imagen')
  } finally {
    saving.value = false
  }
}

// Load initial data
onMounted(async () => {
  loading.value = true
  try {
    // TODO: Implement API call to fetch current landing page config
    // Example:
    // const config = await landingPageService.getConfig()
    // currentImage.value = config.heroImage
    // heroAlt.value = config.heroAlt
  } catch (error) {
    console.error('Error al cargar configuración:', error)
  } finally {
    loading.value = false
  }
})
</script>

<style scoped>
/* Add custom styles if needed */
</style>

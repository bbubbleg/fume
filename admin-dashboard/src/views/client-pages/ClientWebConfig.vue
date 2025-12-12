<template>
  <AdminLayout>
    <!-- Header -->
    <div class="mb-8">
      <h1 class="text-3xl font-bold text-gray-900 mb-2">Página Web Cliente</h1>
      <p class="text-gray-600">Administra todo el contenido, imágenes y configuración de la página de inicio</p>
    </div>

    <!-- Tabs -->
    <div class="mb-6 flex gap-4 border-b border-gray-200">
      <button @click="activeTab = 'hero'" :class="[
        'px-4 py-3 font-medium border-b-2 transition-colors',
        activeTab === 'hero'
          ? 'text-blue-600 border-blue-600'
          : 'text-gray-600 border-transparent hover:text-gray-900'
      ]">
        Hero Section
      </button>
      <button @click="activeTab = 'content'" :class="[
        'px-4 py-3 font-medium border-b-2 transition-colors',
        activeTab === 'content'
          ? 'text-blue-600 border-blue-600'
          : 'text-gray-600 border-transparent hover:text-gray-900'
      ]">
        Contenido
      </button>
    </div>

    <!-- Loading State -->
    <div v-if="loading" class="flex justify-center items-center py-12">
      <div class="text-center">
        <div class="inline-block animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600 mb-4"></div>
        <p class="text-gray-600">Cargando configuración...</p>
      </div>
    </div>

    <!-- Error State -->
    <div v-if="error" class="mb-6 p-4 bg-red-50 border border-red-200 rounded-lg">
      <p class="text-red-800">{{ error }}</p>
    </div>

    <!-- Hero Section Tab -->
    <div v-if="activeTab === 'hero' && !loading" class="grid grid-cols-1 lg:grid-cols-3 gap-8">
      <!-- Image Upload -->
      <div class="lg:col-span-2">
        <div class="bg-white rounded-lg shadow-sm p-6">
          <h2 class="text-lg font-semibold text-gray-900 mb-4">Imagen Principal (Hero)</h2>

          <!-- Image Preview -->
          <div class="mb-6 bg-gray-100 rounded-lg h-64 flex items-center justify-center overflow-hidden">
            <img v-if="formData.hero_image_url" :src="formData.hero_image_url" :alt="formData.hero_alt_text"
              class="w-full h-full object-cover" />
            <div v-else class="text-center text-gray-400">
              <svg class="w-16 h-16 mx-auto mb-2 opacity-50" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                  d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
              </svg>
              <p class="text-sm">Sin imagen</p>
            </div>
          </div>

          <!-- File Upload Area -->
          <div
            class="relative border-2 border-dashed border-gray-300 rounded-lg p-6 text-center hover:border-blue-500 transition-colors cursor-pointer bg-gray-50 hover:bg-blue-50"
            @click="$refs.fileInput.click()" @dragover.prevent="dragOver = true" @dragleave.prevent="dragOver = false"
            @drop.prevent="handleFileDrop" :class="{ 'border-blue-500 bg-blue-50': dragOver }">
            <input ref="fileInput" type="file" accept="image/*" class="hidden" @change="handleFileSelect" />
            <svg class="w-12 h-12 mx-auto mb-2 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" />
            </svg>
            <p class="text-gray-700 font-medium">Haz clic para seleccionar o arrastra una imagen</p>
            <p class="text-xs text-gray-500 mt-1">PNG, JPG, GIF (máximo 5MB)</p>
          </div>

          <!-- URL Alternative -->
          <div class="mt-6">
            <label class="block text-sm font-medium text-gray-700 mb-2">O usa una URL directa</label>
            <input v-model="formData.hero_image_url" type="url" placeholder="https://ejemplo.com/imagen.jpg"
              class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent" />
          </div>

          <!-- Alt Text -->
          <div class="mt-4">
            <label class="block text-sm font-medium text-gray-700 mb-2">Texto Alternativo (Accesibilidad)</label>
            <input v-model="formData.hero_alt_text" type="text" placeholder="Descripción de la imagen"
              class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent" />
          </div>
        </div>
      </div>

      <!-- Info Sidebar -->
      <div class="lg:col-span-1">
        <div class="bg-blue-50 border border-blue-200 rounded-lg p-4 sticky top-4">
          <h3 class="font-semibold text-blue-900 mb-3">Especificaciones</h3>
          <ul class="space-y-2 text-sm text-blue-800">
            <li><strong>Tamaño recomendado:</strong> 1200 × 800 px</li>
            <li><strong>Formatos:</strong> JPEG, PNG, GIF, WebP</li>
            <li><strong>Tamaño máximo:</strong> 5 MB</li>
            <li><strong>Posición:</strong> Lado derecho del hero section</li>
            <li><strong>Resolución:</strong> 2× para pantallas retina</li>
          </ul>

          <hr class="my-4 border-blue-200" />

          <div class="text-xs text-blue-700">
            <p class="font-medium mb-1">Última actualización:</p>
            <p v-if="formData.updated_at">{{ formatDate(formData.updated_at) }}</p>
            <p v-else class="text-blue-600">Nunca actualizado</p>
          </div>
        </div>
      </div>
    </div>

    <!-- Content Tab -->
    <div v-if="activeTab === 'content' && !loading" class="space-y-8">
      <!-- PROBLEMA Section -->
      <div class="bg-white rounded-lg shadow-sm p-6">
        <h2 class="text-lg font-semibold text-gray-900 mb-4">Sección: PROBLEMA</h2>
        <div class="space-y-4">
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-2">Primer párrafo</label>
            <textarea v-model="formData.problem_text_1" rows="3"
              class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"></textarea>
            <p class="text-xs text-gray-500 mt-1">{{ formData.problem_text_1.length }} caracteres</p>
          </div>
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-2">Segundo párrafo</label>
            <textarea v-model="formData.problem_text_2" rows="3"
              class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"></textarea>
            <p class="text-xs text-gray-500 mt-1">{{ formData.problem_text_2.length }} caracteres</p>
          </div>
        </div>
      </div>

      <!-- SOLUCIÓN Section -->
      <div class="bg-white rounded-lg shadow-sm p-6">
        <h2 class="text-lg font-semibold text-gray-900 mb-4">Sección: SOLUCIÓN</h2>
        <div class="space-y-4">
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-2">Primer párrafo</label>
            <textarea v-model="formData.solution_text_1" rows="3"
              class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"></textarea>
            <p class="text-xs text-gray-500 mt-1">{{ formData.solution_text_1.length }} caracteres</p>
          </div>
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-2">Segundo párrafo</label>
            <textarea v-model="formData.solution_text_2" rows="3"
              class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"></textarea>
            <p class="text-xs text-gray-500 mt-1">{{ formData.solution_text_2.length }} caracteres</p>
          </div>
        </div>
      </div>

      <!-- GANÁ RECICLANDO Section -->
      <div class="bg-white rounded-lg shadow-sm p-6">
        <h2 class="text-lg font-semibold text-gray-900 mb-4">Sección: GANÁ RECICLANDO</h2>
        <div class="space-y-4">
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-2">Primer párrafo</label>
            <textarea v-model="formData.rewards_text_1" rows="3"
              class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"></textarea>
            <p class="text-xs text-gray-500 mt-1">{{ formData.rewards_text_1.length }} caracteres</p>
          </div>
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-2">Segundo párrafo</label>
            <textarea v-model="formData.rewards_text_2" rows="3"
              class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"></textarea>
            <p class="text-xs text-gray-500 mt-1">{{ formData.rewards_text_2.length }} caracteres</p>
          </div>
        </div>
      </div>
    </div>

    <!-- Action Buttons -->
    <div v-if="!loading" class="mt-8 flex gap-4 sticky bottom-0 bg-white py-4 border-t border-gray-200 -mx-6 px-6">
      <button @click="handleReset" :disabled="saving"
        class="px-6 py-2 border border-gray-300 rounded-lg text-gray-700 font-medium hover:bg-gray-50 transition-colors disabled:opacity-50 disabled:cursor-not-allowed">
        Descartar cambios
      </button>
      <button @click="handleSave" :disabled="saving || !hasChanges" :class="[
        'px-6 py-2 rounded-lg text-white font-medium transition-colors',
        saving || !hasChanges
          ? 'bg-gray-400 cursor-not-allowed opacity-50'
          : 'bg-blue-600 hover:bg-blue-700'
      ]">
        <span v-if="saving" class="flex items-center gap-2">
          <span class="inline-block animate-spin rounded-full h-4 w-4 border-b-2 border-white"></span>
          Guardando...
        </span>
        <span v-else>{{ hasChanges ? 'Guardar cambios' : 'Sin cambios' }}</span>
      </button>
    </div>
  </AdminLayout>
</template>

<script setup lang="ts">
import { onMounted, ref, computed } from 'vue'
import AdminLayout from '@/components/layout/AdminLayout.vue'
import { landingPageService } from '@/services/landing-page.service'

interface LandingPageConfig {
  hero_image_url: string | null
  hero_alt_text: string
  problem_text_1: string
  problem_text_2: string
  solution_text_1: string
  solution_text_2: string
  rewards_text_1: string
  rewards_text_2: string
  updated_at: string
}

const activeTab = ref<'hero' | 'content'>('hero')
const loading = ref(true)
const saving = ref(false)
const error = ref('')
const dragOver = ref(false)
const fileInput = ref<HTMLInputElement>()

const initialData = ref<LandingPageConfig | null>(null)
const formData = ref<LandingPageConfig>({
  hero_image_url: null,
  hero_alt_text: '',
  problem_text_1: '',
  problem_text_2: '',
  solution_text_1: '',
  solution_text_2: '',
  rewards_text_1: '',
  rewards_text_2: '',
  updated_at: '',
})

// Computed property to detect changes
const hasChanges = computed(() => {
  if (!initialData.value) return false
  return JSON.stringify(formData.value) !== JSON.stringify(initialData.value)
})

const handleFileSelect = async (event: Event) => {
  const target = event.target as HTMLInputElement
  const file = target.files?.[0]
  if (!file) return

  try {
    await processFile(file)
  } catch (err) {
    error.value = 'Error al procesar la imagen'
    console.error(err)
  }
}

const handleFileDrop = async (event: DragEvent) => {
  dragOver.value = false
  const files = event.dataTransfer?.files
  if (!files?.[0]) return

  try {
    await processFile(files[0])
  } catch (err) {
    error.value = 'Error al procesar la imagen'
    console.error(err)
  }
}

const processFile = async (file: File) => {
  // Validate file
  if (file.size > 5 * 1024 * 1024) {
    error.value = 'La imagen no debe exceder 5MB'
    return
  }

  if (!file.type.startsWith('image/')) {
    error.value = 'El archivo debe ser una imagen'
    return
  }

  // For now, create a local preview
  const reader = new FileReader()
  reader.onload = (e) => {
    formData.value.hero_image_url = e.target?.result as string
  }
  reader.readAsDataURL(file)
  error.value = ''
}

const handleSave = async () => {
  saving.value = true
  error.value = ''

  try {
    await landingPageService.updateConfig(formData.value)
    initialData.value = { ...formData.value }
    // Success notification could go here
  } catch (err) {
    error.value = 'Error al guardar los cambios'
    console.error(err)
  } finally {
    saving.value = false
  }
}

const handleReset = () => {
  if (initialData.value) {
    formData.value = { ...initialData.value }
    error.value = ''
  }
}

const formatDate = (dateString: string) => {
  const date = new Date(dateString)
  return date.toLocaleDateString('es-ES', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  })
}

onMounted(async () => {
  try {
    const config = await landingPageService.getConfig()
    formData.value = config
    initialData.value = { ...config }
  } catch (err) {
    error.value = 'Error al cargar la configuración'
    console.error(err)
  } finally {
    loading.value = false
  }
}
)
</script>

<style scoped>
textarea {
  font-family: inherit;
  resize: vertical;
}

textarea:focus {
  outline: none;
}
</style>

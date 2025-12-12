<template>
  <AdminLayout>
    <!-- Header -->
    <div class="mb-8">
      <h1 class="text-3xl font-bold text-gray-900 mb-2">Página "Sobre Nosotros"</h1>
      <p class="text-gray-600">Administra todo el contenido de la página "Sobre Nosotros"</p>
    </div>

    <!-- Loading State -->
    <div v-if="loading" class="flex justify-center items-center py-12">
      <div class="text-center">
        <div class="inline-block animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600 mb-4"></div>
        <p class="text-gray-600">Cargando contenido...</p>
      </div>
    </div>

    <!-- Error State -->
    <div v-if="error" class="mb-6 p-4 bg-red-50 border border-red-200 rounded-lg">
      <p class="text-red-800">{{ error }}</p>
    </div>

    <!-- Content Sections -->
    <div v-if="!loading" class="space-y-8">
      <!-- Mission Section -->
      <div class="bg-white rounded-lg shadow-sm p-6">
        <h2 class="text-lg font-semibold text-gray-900 mb-4">Nuestra Misión</h2>
        <div>
          <textarea v-model="formData.mission" rows="3"
            class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            placeholder="Describe la misión de la empresa"></textarea>
          <p class="text-xs text-gray-500 mt-1">{{ formData.mission.length }} caracteres</p>
        </div>
      </div>

      <!-- Values Section -->
      <div class="bg-white rounded-lg shadow-sm p-6">
        <h2 class="text-lg font-semibold text-gray-900 mb-4">Nuestros Valores</h2>
        <div>
          <label class="block text-sm font-medium text-gray-700 mb-2">Lista de valores (uno por línea)</label>
          <textarea v-model="valuesText" rows="5"
            class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            placeholder="Sostenibilidad ambiental&#10;Transparencia&#10;Innovación"></textarea>
          <p class="text-xs text-gray-500 mt-1">{{ formData.values.length }} valores</p>
        </div>
      </div>

      <!-- About Section -->
      <div class="bg-white rounded-lg shadow-sm p-6">
        <h2 class="text-lg font-semibold text-gray-900 mb-4">¿Quiénes Somos?</h2>
        <div>
          <textarea v-model="formData.about" rows="5"
            class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            placeholder="Describe la empresa y su historia"></textarea>
          <p class="text-xs text-gray-500 mt-1">{{ formData.about.length }} caracteres</p>
        </div>
      </div>

      <!-- Contact Section -->
      <div class="bg-white rounded-lg shadow-sm p-6">
        <h2 class="text-lg font-semibold text-gray-900 mb-4">Información de Contacto</h2>
        <div class="space-y-4">
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-2">Email</label>
            <input v-model="formData.contact.email" type="email" placeholder="contacto@ejemplo.com"
              class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent" />
          </div>
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-2">Teléfono</label>
            <input v-model="formData.contact.phone" type="tel" placeholder="+504 1234 5678"
              class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent" />
          </div>
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-2">Dirección</label>
            <input v-model="formData.contact.address" type="text" placeholder="San Pedro Sula, Honduras"
              class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent" />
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

interface AboutContent {
  mission: string
  values: string[]
  about: string
  contact: {
    email: string
    phone: string
    address: string
  }
  updated_at?: string
}

const loading = ref(true)
const saving = ref(false)
const error = ref('')

const initialData = ref<AboutContent | null>(null)
const formData = ref<AboutContent>({
  mission: 'Facilitar la eliminación responsable y segura de dispositivos electrónicos mediante un programa de reciclaje accesible, seguro y remunerador que beneficie tanto al medio ambiente como a nuestros usuarios.',
  values: [
    'Sostenibilidad ambiental en cada acción',
    'Transparencia en nuestros procesos',
    'Innovación tecnológica continua',
    'Inclusión comunitaria',
  ],
  about: 'FUMÉ nace de la necesidad de crear una solución integral para el reciclaje de dispositivos electrónicos en América Central. Trabajamos directamente con tiendas minoristas y centros de distribución para ofrecer un sistema conveniente y rewarding.',
  contact: {
    email: 'contacto@fumé.com',
    phone: '+504 1234 5678',
    address: 'San Pedro Sula, Honduras',
  },
})

// Computed property for values textarea
const valuesText = computed({
  get: () => formData.value.values.join('\n'),
  set: (val: string) => {
    formData.value.values = val
      .split('\n')
      .map(v => v.trim())
      .filter(v => v.length > 0)
  }
})

// Computed property to detect changes
const hasChanges = computed(() => {
  if (!initialData.value) return false
  return JSON.stringify(formData.value) !== JSON.stringify(initialData.value)
})

const handleSave = async () => {
  saving.value = true
  error.value = ''

  // Validate
  if (!formData.value.mission.trim()) {
    error.value = 'La misión es obligatoria'
    saving.value = false
    return
  }

  if (formData.value.values.length === 0) {
    error.value = 'Debe agregar al menos un valor'
    saving.value = false
    return
  }

  if (!formData.value.about.trim()) {
    error.value = 'El texto "¿Quiénes Somos?" es obligatorio'
    saving.value = false
    return
  }

  if (!formData.value.contact.email.trim()) {
    error.value = 'El email es obligatorio'
    saving.value = false
    return
  }

  try {
    // TODO: Implement actual save to Supabase
    // await aboutPageService.updateContent(formData.value)
    initialData.value = { ...formData.value, values: [...formData.value.values] }
    // Success - could add toast notification here
  } catch (err) {
    error.value = 'Error al guardar los cambios'
    console.error(err)
  } finally {
    saving.value = false
  }
}

const handleReset = () => {
  if (initialData.value) {
    formData.value = {
      ...initialData.value,
      values: [...initialData.value.values],
      contact: { ...initialData.value.contact }
    }
    error.value = ''
  }
}

onMounted(async () => {
  try {
    // TODO: Fetch from Supabase
    // const data = await aboutPageService.getContent()
    // formData.value = data
    initialData.value = {
      ...formData.value,
      values: [...formData.value.values],
      contact: { ...formData.value.contact }
    }
  } catch (err) {
    error.value = 'Error al cargar el contenido'
    console.error(err)
  } finally {
    loading.value = false
  }
})
</script>

<style scoped>
textarea {
  font-family: inherit;
  resize: vertical;
}

textarea:focus,
input:focus {
  outline: none;
}
</style>

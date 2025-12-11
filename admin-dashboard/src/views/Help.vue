<template>
  <AdminLayout>
    <div class="mx-auto max-w-4xl">
      <!-- Header -->
      <div class="mb-8">
        <h1 class="text-2xl font-bold text-gray-900 dark:text-white">
          Centro de Ayuda
        </h1>
        <p class="mt-2 text-gray-600 dark:text-gray-400">
          Encuentra respuestas a tus preguntas y guías sobre el uso del sistema.
        </p>
      </div>

      <!-- Search Bar -->
      <div class="mb-8">
        <div class="relative">
          <input
            v-model="searchQuery"
            type="text"
            placeholder="Buscar artículos de ayuda..."
            class="w-full px-4 py-3 pl-12 pr-4 border border-gray-300 dark:border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 dark:bg-gray-800 dark:text-white"
          />
          <svg class="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
          </svg>
        </div>
      </div>

      <!-- Quick Actions -->
      <div class="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <div class="bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 rounded-lg p-6 cursor-pointer hover:bg-blue-100 dark:hover:bg-blue-900/30 transition-colors">
          <div class="w-12 h-12 bg-blue-600 rounded-lg flex items-center justify-center mb-4">
            <svg class="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8.228 9c.549-1.165 2.03-2 3.772-2 2.21 0 4 1.343 4 3 0 1.4-1.278 2.575-3.006 2.907-.542.104-.994.54-.994 1.093m0 3h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          </div>
          <h3 class="font-semibold text-gray-900 dark:text-white mb-2">Preguntas Frecuentes</h3>
          <p class="text-sm text-gray-600 dark:text-gray-400">Respuestas rápidas a las consultas más comunes</p>
        </div>

        <div class="bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800 rounded-lg p-6 cursor-pointer hover:bg-green-100 dark:hover:bg-green-900/30 transition-colors">
          <div class="w-12 h-12 bg-green-600 rounded-lg flex items-center justify-center mb-4">
            <svg class="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.746 0 3.332.477 4.5 1.253v13C19.832 18.477 18.246 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
            </svg>
          </div>
          <h3 class="font-semibold text-gray-900 dark:text-white mb-2">Guías de Uso</h3>
          <p class="text-sm text-gray-600 dark:text-gray-400">Tutoriales paso a paso para usar el sistema</p>
        </div>

        <div class="bg-purple-50 dark:bg-purple-900/20 border border-purple-200 dark:border-purple-800 rounded-lg p-6 cursor-pointer hover:bg-purple-100 dark:hover:bg-purple-900/30 transition-colors">
          <div class="w-12 h-12 bg-purple-600 rounded-lg flex items-center justify-center mb-4">
            <svg class="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 8l7.89 4.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
            </svg>
          </div>
          <h3 class="font-semibold text-gray-900 dark:text-white mb-2">Contactar Soporte</h3>
          <p class="text-sm text-gray-600 dark:text-gray-400">Envía tu consulta directamente a nuestro equipo</p>
        </div>
      </div>

      <!-- FAQ Section -->
      <div class="bg-white dark:bg-gray-900 rounded-lg border border-gray-200 dark:border-gray-800 shadow-sm">
        <div class="p-6 border-b border-gray-200 dark:border-gray-800">
          <h2 class="text-lg font-semibold text-gray-900 dark:text-white">
            Preguntas Frecuentes
          </h2>
        </div>
        <div class="divide-y divide-gray-200 dark:divide-gray-800">
          <div v-for="(faq, index) in filteredFAQs" :key="index" class="p-6">
            <button
              @click="faq.isOpen = !faq.isOpen"
              class="flex items-center justify-between w-full text-left"
            >
              <h3 class="font-medium text-gray-900 dark:text-white">{{ faq.question }}</h3>
              <svg
                class="w-5 h-5 text-gray-500 transition-transform"
                :class="{ 'rotate-180': faq.isOpen }"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7" />
              </svg>
            </button>
            <div v-if="faq.isOpen" class="mt-4 text-gray-600 dark:text-gray-400">
              <p>{{ faq.answer }}</p>
            </div>
          </div>
        </div>
      </div>

      <!-- Contact Support -->
      <div class="mt-8 bg-gray-50 dark:bg-gray-800 rounded-lg p-6 text-center">
        <h3 class="text-lg font-semibold text-gray-900 dark:text-white mb-2">
          ¿No encontraste lo que buscabas?
        </h3>
        <p class="text-gray-600 dark:text-gray-400 mb-4">
          Nuestro equipo de soporte está aquí para ayudarte
        </p>
        <button class="px-6 py-3 bg-blue-600 text-white font-medium rounded-lg hover:bg-blue-700 transition-colors">
          Contactar Soporte
        </button>
      </div>
    </div>
  </AdminLayout>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'
import { defineOptions } from 'vue'
import AdminLayout from '@/components/layout/AdminLayout.vue'

defineOptions({
  name: 'HelpView'
})

const searchQuery = ref('')

const faqs = ref([
  {
    question: '¿Cómo agregar una nueva tienda al sistema?',
    answer: 'Para agregar una nueva tienda, ve a la sección "Tiendas" en el menú lateral y haz clic en "Agregar Tienda". Completa la información requerida incluyendo nombre, ubicación y datos de contacto.',
    isOpen: false
  },
  {
    question: '¿Cómo gestionar el inventario de recompensas?',
    answer: 'En la sección "Recompensas" puedes ver el inventario actual de cada tienda. Usa el botón "Acciones" para transferir stock entre tiendas o ajustar cantidades. El sistema te alertará cuando el stock esté bajo.',
    isOpen: false
  },
  {
    question: '¿Cómo ver los reportes de reciclaje?',
    answer: 'Los reportes están disponibles en el dashboard principal y en la sección "Reportes". Puedes filtrar por fechas, tiendas específicas y tipos de actividad para obtener información detallada.',
    isOpen: false
  },
  {
    question: '¿Qué significan las notificaciones de stock bajo?',
    answer: 'Cuando una recompensa en una tienda alcanza el mínimo configurado, el sistema envía una notificación. Puedes ajustar estos umbrales en la configuración de cada recompensa.',
    isOpen: false
  },
  {
    question: '¿Cómo cambiar mi contraseña?',
    answer: 'Ve a tu perfil haciendo clic en tu nombre en la esquina superior derecha, luego selecciona "Mi Perfil" y en la sección de seguridad encontrarás la opción para cambiar tu contraseña.',
    isOpen: false
  },
  {
    question: '¿Cómo funciona la ruleta de reciclaje?',
    answer: 'Los clientes escanean el código QR de la tienda, llenan un formulario de reciclaje y participan en una ruleta digital. Si ganan, se les otorga una recompensa del inventario promocional de la tienda.',
    isOpen: false
  }
])

const filteredFAQs = computed(() => {
  if (!searchQuery.value) return faqs.value
  return faqs.value.filter(faq => 
    faq.question.toLowerCase().includes(searchQuery.value.toLowerCase()) ||
    faq.answer.toLowerCase().includes(searchQuery.value.toLowerCase())
  )
})
</script>
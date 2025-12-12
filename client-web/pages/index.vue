<template>
  <div class="min-h-screen bg-white flex flex-col">
    <!-- Hero Section with Image -->
    <section class="relative py-20 md:py-32 overflow-hidden border-b border-gray-200">
      <div class="container mx-auto px-4">
        <div class="grid md:grid-cols-2 gap-12 items-center">
          <!-- Hero Content -->
          <div>
            <h1 class="text-5xl md:text-6xl font-light tracking-tight mb-6 text-gray-900">
              HAZ LA DIFERENCIA
            </h1>
            <p class="text-lg text-gray-700 leading-relaxed mb-8 font-light">
              FUMÉ es una marca comprometida con la protección del medio ambiente a través de este programa de reciclaje
              que permitirá la eliminación fácil y segura de todas las piezas y componentes de nuestros dispositivos.
            </p>
            <div class="flex flex-col sm:flex-row gap-4">
              <NuxtLink to="/earn-points" class="btn-primary text-center px-8 py-3">
                Ganar Puntos
              </NuxtLink>
              <NuxtLink to="/stores" class="btn-secondary text-center px-8 py-3">
                Encontrar Tienda
              </NuxtLink>
            </div>
          </div>
          <!-- Hero Image Placeholder -->
          <div class="hidden md:block relative h-96 bg-gray-100 rounded-lg overflow-hidden border border-gray-200">
            <!-- Show image if URL exists and not in error state -->
            <div v-if="heroImage && !imageError" class="w-full h-full">
              <img :src="heroImage" :alt="heroAlt" class="w-full h-full object-cover" @error="onImageError"
                @load="onImageLoad" />
            </div>
            <!-- Show error if image failed to load -->
            <div v-else-if="imageError && heroImage"
              class="absolute inset-0 flex items-center justify-center text-red-400 text-center px-4">
              <div>
                <span class="text-sm block mb-2">Error cargando imagen</span>
                <span class="text-xs text-gray-500">{{ heroImage }}</span>
              </div>
            </div>
            <!-- Show loading state while fetching config -->
            <div v-else-if="imageLoading"
              class="absolute inset-0 flex items-center justify-center text-gray-400 text-center px-4">
              <span class="text-sm">Cargando imagen...</span>
            </div>
            <!-- Show placeholder if no image URL configured -->
            <div v-else class="absolute inset-0 flex items-center justify-center text-gray-400 text-center px-4">
              <span class="text-sm">Imagen del programa (administrable desde panel)</span>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Main Content -->
    <div class="flex-1 container mx-auto px-4 py-20">
      <!-- PROBLEMA Section -->
      <section class="mb-20 py-16 border-b border-gray-200">
        <div class="max-w-3xl mx-auto">
          <h2 class="text-4xl font-light tracking-tight text-gray-900 mb-10 text-center">PROBLEMA</h2>
          <p class="text-lg text-gray-700 mb-6 leading-relaxed font-light">
            {{ problemText }}
          </p>
          <p class="text-lg text-gray-700 leading-relaxed font-light">
            {{ problemText2 }}
          </p>
        </div>
      </section>

      <!-- SOLUCIÓN Section -->
      <section class="mb-20 py-16 border-b border-gray-200">
        <div class="max-w-3xl mx-auto">
          <h2 class="text-4xl font-light tracking-tight text-gray-900 mb-10 text-center">SOLUCIÓN</h2>
          <p class="text-lg text-gray-700 leading-relaxed mb-6 font-light">
            {{ solutionText }}
          </p>
          <p class="text-lg text-gray-700 leading-relaxed font-light">
            {{ solutionText2 }}
          </p>
        </div>
      </section>

      <!-- CÓMO FUNCIONA Section -->
      <section class="mb-20 py-16 border-b border-gray-200">
        <div class="max-w-3xl mx-auto">
          <h2 class="text-4xl font-light tracking-tight text-gray-900 mb-12 text-center">CÓMO FUNCIONA</h2>
          <ol class="space-y-8">
            <li class="flex gap-6">
              <div class="flex-shrink-0">
                <div class="flex items-center justify-center h-10 w-10 rounded-full bg-gray-900 text-white font-light">1
                </div>
              </div>
              <div class="pt-1">
                <h3 class="text-lg font-light text-gray-900">Encuentra la tienda</h3>
                <p class="text-gray-700 font-light">Localiza el punto de venta FUMÉ más cercano a ti.</p>
              </div>
            </li>
            <li class="flex gap-6">
              <div class="flex-shrink-0">
                <div class="flex items-center justify-center h-10 w-10 rounded-full bg-gray-900 text-white font-light">2
                </div>
              </div>
              <div class="pt-1">
                <h3 class="text-lg font-light text-gray-900">Escanea el QR</h3>
                <p class="text-gray-700 font-light">Escanea el código QR de la tienda con tu dispositivo móvil.</p>
              </div>
            </li>
            <li class="flex gap-6">
              <div class="flex-shrink-0">
                <div class="flex items-center justify-center h-10 w-10 rounded-full bg-gray-900 text-white font-light">3
                </div>
              </div>
              <div class="pt-1">
                <h3 class="text-lg font-light text-gray-900">Llena el formulario</h3>
                <p class="text-gray-700 font-light">Completa tus datos y selecciona el producto que reciclas.</p>
              </div>
            </li>
            <li class="flex gap-6">
              <div class="flex-shrink-0">
                <div class="flex items-center justify-center h-10 w-10 rounded-full bg-gray-900 text-white font-light">4
                </div>
              </div>
              <div class="pt-1">
                <h3 class="text-lg font-light text-gray-900">Gana premios</h3>
                <p class="text-gray-700 font-light">Juega la ruleta y gana premios instantáneos o acumula puntos.</p>
              </div>
            </li>
          </ol>
        </div>
      </section>

      <!-- GANA RECICLANDO Section -->
      <section class="py-16 border-b border-gray-200">
        <div class="max-w-3xl mx-auto">
          <h2 class="text-4xl font-light tracking-tight text-gray-900 mb-10 text-center">Ganá Reciclando con FUMÉ</h2>
          <p class="text-lg text-gray-700 leading-relaxed mb-6 font-light">
            {{ rewardsText }}
          </p>
          <p class="text-lg text-gray-700 leading-relaxed font-light">
            {{ rewardsText2 }}
          </p>
        </div>
      </section>
    </div>

    <!-- Footer -->
    <footer class="border-t border-gray-200 bg-white">
      <div class="container mx-auto px-4 py-16">
        <div class="grid md:grid-cols-4 gap-12 mb-12">
          <!-- Brand -->
          <div>
            <h3 class="text-xl font-light text-gray-900 mb-4">FUMÉ</h3>
            <p class="text-sm text-gray-600 font-light">Programa de reciclaje comprometido con la sostenibilidad.</p>
          </div>
          <!-- Links -->
          <div>
            <h4 class="text-sm font-semibold text-gray-900 mb-4">PROGRAMA</h4>
            <ul class="space-y-2">
              <li>
                <NuxtLink to="/" class="text-sm text-gray-600 hover:text-gray-900 font-light">Inicio</NuxtLink>
              </li>
              <li>
                <NuxtLink to="/about" class="text-sm text-gray-600 hover:text-gray-900 font-light">Sobre Nosotros
                </NuxtLink>
              </li>
              <li>
                <NuxtLink to="/earn-points" class="text-sm text-gray-600 hover:text-gray-900 font-light">Ganar Puntos
                </NuxtLink>
              </li>
              <li>
                <NuxtLink to="/stores" class="text-sm text-gray-600 hover:text-gray-900 font-light">Tiendas</NuxtLink>
              </li>
            </ul>
          </div>
          <!-- Account -->
          <div>
            <h4 class="text-sm font-semibold text-gray-900 mb-4">CUENTA</h4>
            <ul class="space-y-2">
              <li>
                <NuxtLink to="/auth/register" class="text-sm text-gray-600 hover:text-gray-900 font-light">Registrarse
                </NuxtLink>
              </li>
              <li>
                <NuxtLink to="/auth/login" class="text-sm text-gray-600 hover:text-gray-900 font-light">Iniciar Sesión
                </NuxtLink>
              </li>

            </ul>
          </div>
          <!-- Legal -->
          <div>
            <h4 class="text-sm font-semibold text-gray-900 mb-4">LEGAL</h4>
            <ul class="space-y-2">
              <li><a href="#" class="text-sm text-gray-600 hover:text-gray-900 font-light">Privacidad</a></li>
              <li><a href="#" class="text-sm text-gray-600 hover:text-gray-900 font-light">Términos</a></li>
              <li><a href="#" class="text-sm text-gray-600 hover:text-gray-900 font-light">Contacto</a></li>
            </ul>
          </div>
        </div>
        <div class="border-t border-gray-200 pt-8">
          <p class="text-sm text-gray-600 text-center font-light">
            © 2024 FUMÉ. Todos los derechos reservados. | El consumo de productos de tabaco está prohibido para menores
            de 21 años.
          </p>
        </div>
      </div>
    </footer>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { useHead } from '#app'
import { useLandingPageConfig } from '~/composables/useLandingPageConfig'

useHead({
  title: 'FUMÉ - Haz la Diferencia',
  meta: [
    {
      name: 'description',
      content: 'Recicla vapes con FUMÉ, gana recompensas y protege el ambiente. Programa de reciclaje con ruleta de premios.'
    }
  ]
})

const { getConfig } = useLandingPageConfig()

// Default content - fallback values
const heroImage = ref<string | null>(null)
const heroAlt = ref('Programa de reciclaje FUMÉ')
const problemText = ref('Otros fabricantes de cigarrillos electrónicos no brindan a los consumidores instrucciones claras sobre cómo manejar adecuadamente los desechos de los cigarrillos electrónicos. Dejan la responsabilidad de descubrir cómo deshacerse de los cigarrillos electrónicos de manera segura al consumidor.')
const problemText2 = ref('Un vaporizador, al igual que un teléfono celular, contiene una placa de circuito conteniendo Aluminio y Litio. Debido a esto, los cigarrillos electrónicos desechables no deben tirarse a la basura.')
const solutionText = ref('FUMÉ colocará cajas de reciclaje en todos los puntos de venta, en la cual nuestros clientes podrán colocar sus FUMÉs vacíos para ser reciclados.')
const solutionText2 = ref('La empresa de reciclaje especializada recolectarán las cajas conteniendo las baterías, y de ellas separarán el cobalto, sales de litio, acero inoxidable, cobre, aluminio y plástico.')
const rewardsText = ref('¡Ganá reciclando con nosotros! Por cada FUMÉ o cigarro electrónico que recicles, recibirás una oportunidad para ganar premios al instante en nuestra ruleta interactiva o acumular puntos para canjear recompensas.')
const rewardsText2 = ref('El lanzamiento de este nuevo programa de reciclaje es una solución proactiva para tratar de proteger el medio ambiente contra los desechos plásticos, peligrosos y electrónicos presentes en los dispositivos.')
const imageLoading = ref(false)
const imageError = ref(false)

function onImageLoad() {
  imageLoading.value = false
  imageError.value = false
}

function onImageError() {
  imageLoading.value = false
  imageError.value = true
}

// Load config from Supabase only on client side
onMounted(async () => {
  imageLoading.value = true
  try {
    const config = await getConfig()
    if (config) {
      heroImage.value = config.hero_image_url
      heroAlt.value = config.hero_alt_text
      problemText.value = config.problem_text_1
      problemText2.value = config.problem_text_2
      solutionText.value = config.solution_text_1
      solutionText2.value = config.solution_text_2
      rewardsText.value = config.rewards_text_1
      rewardsText2.value = config.rewards_text_2

      // Si no hay imagen, quitar el loading
      if (!heroImage.value) {
        imageLoading.value = false
      }
    } else {
      imageLoading.value = false
    }
  } catch (error) {
    imageLoading.value = false
    // Fallback to default values already set
  }
})
</script>

<style scoped>
.btn-primary {
  @apply bg-gray-900 hover:bg-gray-800 text-white font-light py-3 px-8 rounded transition-all duration-200;
}

.btn-secondary {
  @apply bg-white hover:bg-gray-50 text-gray-900 font-light py-3 px-8 rounded border border-gray-300 transition-all duration-200;
}
</style>

<template>
  <div class="container mx-auto px-4 py-8">
    <div class="max-w-2xl mx-auto">
      <!-- Progress Steps -->
      <div class="mb-8">
        <div class="flex items-center justify-between">
          <div class="flex items-center">
            <div
              class="w-8 h-8 bg-blue-600 text-white rounded-full flex items-center justify-center text-sm font-medium">1
            </div>
            <span class="ml-2 text-sm font-medium text-blue-600">Información</span>
          </div>
          <div class="flex-1 mx-4 h-0.5 bg-gray-200"></div>
          <div class="flex items-center">
            <div
              class="w-8 h-8 bg-gray-200 text-gray-600 rounded-full flex items-center justify-center text-sm font-medium">
              2</div>
            <span class="ml-2 text-sm font-medium text-gray-600">Ruleta</span>
          </div>
          <div class="flex-1 mx-4 h-0.5 bg-gray-200"></div>
          <div class="flex items-center">
            <div
              class="w-8 h-8 bg-gray-200 text-gray-600 rounded-full flex items-center justify-center text-sm font-medium">
              3</div>
            <span class="ml-2 text-sm font-medium text-gray-600">Resultado</span>
          </div>
        </div>
      </div>

      <!-- Store Information -->
      <div v-if="store" class="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-6">
        <div class="flex items-center">
          <div class="w-10 h-10 bg-blue-600 rounded-full flex items-center justify-center mr-3">
            <span class="text-white text-lg">🏪</span>
          </div>
          <div>
            <h3 class="font-semibold text-blue-900">{{ store.name }}</h3>
            <p class="text-sm text-blue-700">{{ store.location }}</p>
          </div>
        </div>
      </div>

      <!-- Form -->
      <div v-if="step === 1" class="bg-white rounded-xl shadow-lg p-6">
        <h2 class="text-2xl font-bold text-gray-900 mb-6">📝 Información de Reciclaje</h2>

        <form @submit.prevent="submitForm" class="space-y-6">
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-2">
              DNI *
            </label>
            <input v-model="form.dni" type="text" required
              class="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="12345678" />
          </div>

          <div>
            <label class="block text-sm font-medium text-gray-700 mb-2">
              Nombre Completo *
            </label>
            <input v-model="form.fullName" type="text" required
              class="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="Tu nombre completo" />
          </div>

          <div>
            <label class="block text-sm font-medium text-gray-700 mb-2">
              Teléfono
            </label>
            <input v-model="form.phone" type="tel"
              class="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="+1 234 567 8900" />
          </div>

          <div>
            <label class="block text-sm font-medium text-gray-700 mb-2">
              Modelo/Marca del Vape *
            </label>
            <select v-model="form.productId" required
              class="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500">
              <option value="">Selecciona el modelo</option>
              <option v-for="product in products" :key="product.id" :value="product.id">
                {{ product.brand }} - {{ product.model }}
              </option>
            </select>
          </div>

          <div class="bg-gray-50 border border-gray-200 rounded-lg p-4">
            <div class="flex items-start">
              <input id="terms" v-model="form.acceptTerms" type="checkbox" required
                class="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded mt-1" />
              <label for="terms" class="ml-2 text-sm text-gray-700">
                Acepto los términos y condiciones del programa de reciclaje y confirmo que
                estoy entregando este vape para su reciclaje responsable.
              </label>
            </div>
          </div>

          <button type="submit" :disabled="loading" class="w-full btn-primary py-3 flex items-center justify-center">
            <svg v-if="loading" class="animate-spin -ml-1 mr-3 h-5 w-5 text-white" fill="none" viewBox="0 0 24 24">
              <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
              <path class="opacity-75" fill="currentColor"
                d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z">
              </path>
            </svg>
            {{ loading ? 'Procesando...' : '🎰 Continuar a la Ruleta' }}
          </button>
        </form>

        <div v-if="error" class="mt-4 bg-red-50 border border-red-200 rounded-lg p-3">
          <p class="text-sm text-red-600">{{ error }}</p>
        </div>
      </div>

      <!-- Roulette -->
      <div v-if="step === 2" class="bg-white rounded-xl shadow-lg p-6 text-center">
        <h2 class="text-2xl font-bold text-gray-900 mb-6">🎰 ¡Hora de la Ruleta!</h2>

        <div class="relative mx-auto mb-8" style="width: 300px; height: 300px;">
          <!-- Roulette Wheel -->
          <div class="roulette-wheel w-full h-full rounded-full border-8 border-blue-600 relative overflow-hidden"
            :class="{ 'spinning': isSpinning }" :style="`transform: rotate(${rotation}deg)`">
            <!-- Win Section (50%) -->
            <div class="absolute top-0 left-1/2 w-1/2 h-1/2 bg-green-400 origin-bottom-left"
              style="transform: rotate(0deg);"></div>
            <div class="absolute top-0 left-1/2 w-1/2 h-1/2 bg-green-500 origin-bottom-left"
              style="transform: rotate(90deg);"></div>
            <!-- Lose Section (50%) -->
            <div class="absolute top-0 left-1/2 w-1/2 h-1/2 bg-red-400 origin-bottom-left"
              style="transform: rotate(180deg);"></div>
            <div class="absolute top-0 left-1/2 w-1/2 h-1/2 bg-red-500 origin-bottom-left"
              style="transform: rotate(270deg);"></div>

            <!-- Labels -->
            <div class="absolute top-6 left-1/2 transform -translate-x-1/2 text-white font-bold text-sm">¡GANASTE!</div>
            <div class="absolute bottom-6 left-1/2 transform -translate-x-1/2 text-white font-bold text-sm">Sigue
              intentando</div>
            <div class="absolute top-1/2 left-6 transform -translate-y-1/2 -rotate-90 text-white font-bold text-sm">
              ¡GANASTE!</div>
            <div class="absolute top-1/2 right-6 transform -translate-y-1/2 rotate-90 text-white font-bold text-sm">
              Sigue intentando</div>
          </div>

          <!-- Pointer -->
          <div class="absolute top-0 left-1/2 transform -translate-x-1/2 -translate-y-2">
            <div class="w-4 h-8 bg-blue-600 clip-triangle"></div>
          </div>
        </div>

        <button v-if="!hasSpun" @click="spinRoulette" :disabled="isSpinning" class="btn-primary text-xl px-12 py-4">
          {{ isSpinning ? '🎪 Girando...' : '🎯 ¡GIRAR RULETA!' }}
        </button>

        <div v-if="hasSpun && !isSpinning" class="space-y-4">
          <div class="text-6xl mb-4">
            {{ rouletteResult.won ? '🎉' : '😔' }}
          </div>
          <h3 class="text-2xl font-bold" :class="rouletteResult.won ? 'text-green-600' : 'text-gray-600'">
            {{ rouletteResult.won ? '¡FELICITACIONES!' : '¡Gracias por reciclar!' }}
          </h3>
          <p class="text-gray-600 mb-6">
            {{ resultMessage }}
          </p>

          <div v-if="rouletteResult.won && rouletteResult.reward"
            class="bg-green-50 border border-green-200 rounded-lg p-4 mb-6">
            <h4 class="font-semibold text-green-800 mb-2">🎁 Tu Premio:</h4>
            <p class="text-green-700">{{ rouletteResult.reward.name }}</p>
          </div>

          <button @click="finishProcess" class="btn-primary">
            ✅ Finalizar
          </button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
interface Store {
  id: string
  name: string
  location: string
}

interface Product {
  id: string
  brand: string
  model: string
}

interface RouletteResult {
  won: boolean
  reward?: {
    id: string
    name: string
  }
}

const route = useRoute()
const storeId = route.query.store as string

const step = ref(1)
const loading = ref(false)
const error = ref('')
const store = ref<Store | null>(null)
const products = ref<Product[]>([])
const isSpinning = ref(false)
const hasSpun = ref(false)
const rotation = ref(0)
const rouletteResult = ref<RouletteResult>({ won: false })

const form = reactive({
  dni: '',
  fullName: '',
  phone: '',
  productId: '',
  acceptTerms: false
})

const resultMessage = computed(() => {
  return rouletteResult.value.won
    ? 'Has ganado un premio. Ve al mostrador a reclamarlo.'
    : 'No ganaste esta vez, pero cada vape reciclado ayuda al planeta.'
})

// Load store and products data
onMounted(async () => {
  if (!storeId) {
    error.value = 'ID de tienda no válido'
    return
  }

  try {
    loading.value = true

    // Load store information
    const storeResponse = await $fetch(`/api/stores/${storeId}`)
    store.value = storeResponse.data

    // Load available products
    const productsResponse = await $fetch('/api/products')
    products.value = productsResponse.data
  } catch (err) {
    error.value = 'Error cargando información de la tienda'
    console.error('Error loading data:', err)
  } finally {
    loading.value = false
  }
})

async function submitForm() {
  loading.value = true
  error.value = ''

  try {
    // Validate form
    if (!form.dni || !form.fullName || !form.productId) {
      throw new Error('Por favor completa todos los campos requeridos')
    }

    // Here you would normally save to database
    // For now, just simulate API call
    await new Promise(resolve => setTimeout(resolve, 1000))

    step.value = 2
  } catch (err) {
    error.value = (err as Error).message || 'Error al procesar el formulario'
  } finally {
    loading.value = false
  }
}

async function spinRoulette() {
  isSpinning.value = true

  // Random spin between 3-6 full rotations plus random final position
  const spins = 3 + Math.random() * 3
  const finalPosition = Math.random() * 360
  rotation.value += (spins * 360) + finalPosition

  // Simulate spinning time
  setTimeout(async () => {
    isSpinning.value = false
    hasSpun.value = true

    try {
      // Determine if user won (50% chance)
      const won = Math.random() < 0.5

      if (won) {
        // Fetch available reward for this store
        const rewardResponse = await $fetch('/api/rewards/available', {
          query: { store_id: storeId }
        })

        if (rewardResponse.data) {
          rouletteResult.value = {
            won: true,
            reward: rewardResponse.data
          }
        } else {
          // No rewards available, user "loses"
          rouletteResult.value = { won: false }
        }
      } else {
        rouletteResult.value = { won: false }
      }

      // Save recycle log to database
      await saveRecycleLog()
    } catch (err) {
      console.error('Error processing roulette result:', err)
      // Fallback to no win if API fails
      rouletteResult.value = { won: false }
      await saveRecycleLog()
    }
  }, 3000)
}

async function saveRecycleLog() {
  try {
    const recycleData = {
      store_id: storeId,
      product_id: form.productId,
      user_dni: form.dni,
      user_name: form.fullName,
      user_phone: form.phone || null,
      won_prize: rouletteResult.value.won,
      reward_id: rouletteResult.value.reward?.id || null
    }

    const response = await $fetch('/api/recycle', {
      method: 'POST',
      body: recycleData
    })

    console.log('Recycle log saved:', response)
  } catch (err) {
    console.error('Error saving recycle log:', err)
    // Don't throw error to user, just log it
  }
}

function finishProcess() {
  // Redirect to success page or home
  navigateTo('/')
}
</script>

<style scoped>
.roulette-wheel {
  transition: transform 3s cubic-bezier(0.17, 0.67, 0.12, 0.99);
}

.spinning {
  animation: none;
}

.clip-triangle {
  clip-path: polygon(50% 0%, 0% 100%, 100% 100%);
}
</style>
<template>
  <div class="min-h-screen bg-gray-50">
    <main class="max-w-4xl mx-auto px-4 py-8">
      <!-- Loading -->
      <div v-if="loading" class="text-center py-12">
        <div class="inline-block">
          <svg class="animate-spin h-12 w-12 text-blue-600" xmlns="http://www.w3.org/2000/svg" fill="none"
            viewBox="0 0 24 24">
            <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
            <path class="opacity-75" fill="currentColor"
              d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z">
            </path>
          </svg>
        </div>
      </div>

      <!-- Store Header -->
      <div v-else-if="store && profile" class="mb-8">
        <div class="bg-white rounded-xl shadow-lg p-6">
          <h1 class="text-3xl font-bold text-gray-900 mb-2">{{ store.name }}</h1>
          <p class="text-gray-600">{{ store.address }}</p>
          <p class="text-sm text-gray-500 mt-2">Hola, {{ profile.full_name }} • {{ profile.total_points || 0 }} puntos
          </p>
        </div>

        <!-- Action Selection -->
        <div v-if="!actionSelected" class="mt-6 space-y-4">
          <h2 class="text-2xl font-bold text-gray-900">¿Qué deseas hacer?</h2>

          <button @click="selectAction('redeem')"
            class="w-full py-6 px-6 bg-gradient-to-r from-blue-600 to-blue-700 text-white rounded-xl font-bold hover:from-blue-700 hover:to-blue-800 transition text-lg flex items-center justify-center shadow-lg">
            <svg class="w-6 h-6 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                d="M12 8v13m0-13V6a2 2 0 112 2h-2zm0 0V5.5A2.5 2.5 0 109.5 8H12zm-7 4h14M5 12a2 2 0 110-4h14a2 2 0 110 4M5 12v7a2 2 0 002 2h10a2 2 0 002-2v-7" />
            </svg>
            Canjear Puntos
          </button>

          <button @click="selectAction('recycle')"
            class="w-full py-6 px-6 bg-gradient-to-r from-green-600 to-emerald-600 text-white rounded-xl font-bold hover:from-green-700 hover:to-emerald-700 transition text-lg flex items-center justify-center shadow-lg">
            <svg class="w-6 h-6 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 14l-7 7m0 0l-7-7m7 7V3" />
            </svg>
            Reciclar Vape
          </button>

          <NuxtLink to="/dashboard"
            class="block w-full py-3 px-4 border-2 border-gray-300 text-gray-700 rounded-xl font-semibold hover:bg-gray-50 transition text-center">
            Volver al inicio
          </NuxtLink>
        </div>

        <!-- Redeem: Reward Selection -->
        <div v-else-if="actionSelected === 'redeem'" class="mt-6">
          <button @click="actionSelected = ''" class="mb-4 text-blue-600 hover:text-blue-700 flex items-center">
            <svg class="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 19l-7-7 7-7" />
            </svg>
            Volver
          </button>

          <h2 class="text-2xl font-bold text-gray-900 mb-6">Selecciona una Recompensa</h2>

          <div v-if="rewardsLoading" class="text-center py-8">
            <svg class="animate-spin h-8 w-8 text-blue-600 mx-auto" xmlns="http://www.w3.org/2000/svg" fill="none"
              viewBox="0 0 24 24">
              <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
              <path class="opacity-75" fill="currentColor"
                d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z">
              </path>
            </svg>
          </div>

          <div v-else-if="storeRewards.length === 0" class="text-center py-12 bg-white rounded-xl shadow p-6">
            <p class="text-gray-500 mb-4">No hay recompensas disponibles en esta tienda</p>
          </div>

          <div v-else class="grid grid-cols-1 md:grid-cols-2 gap-4">
            <button v-for="item in storeRewards" :key="item.id" @click="performRedeem(item.rewards)"
              :disabled="!profile || (profile.total_points || 0) < (item.rewards?.points_required || 0) || redeeming || item.quantity <= 0"
              class="p-6 bg-white border-2 rounded-xl text-left transition hover:border-blue-400 hover:shadow-lg disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:border-gray-200 disabled:hover:shadow-none">
              <div v-if="item.rewards?.image_url"
                class="mb-3 h-32 bg-gray-100 rounded-lg overflow-hidden flex items-center justify-center">
                <img :src="item.rewards.image_url" :alt="item.rewards.name" class="w-full h-full object-cover" />
              </div>
              <div v-else class="mb-3 h-32 bg-gray-100 rounded-lg flex items-center justify-center">
                <svg class="w-8 h-8 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                    d="M12 8v13m0-13V6a2 2 0 112 2h-2zm0 0V5.5A2.5 2.5 0 109.5 8H12zm-7 4h14M5 12a2 2 0 110-4h14a2 2 0 110 4M5 12v7a2 2 0 002 2h10a2 2 0 002-2v-7">
                  </path>
                </svg>
              </div>

              <h4 class="font-bold text-gray-900 mb-1">{{ item.rewards?.name }}</h4>
              <p class="text-xs text-gray-600 mb-2 line-clamp-2">{{ item.rewards?.description || 'Recompensa disponible'
                }}</p>

              <div class="flex items-center justify-between text-sm mb-2">
                <span :class="{ 'text-green-600': item.quantity > 0, 'text-red-600': item.quantity === 0 }">
                  📦 {{ item.quantity }} disponible{{ item.quantity !== 1 ? 's' : '' }}
                </span>
                <span class="font-bold text-blue-600">{{ item.rewards?.points_required }} pts</span>
              </div>

              <div class="flex items-center justify-between text-xs gap-2">
                <span v-if="item.quantity === 0"
                  class="inline-flex items-center px-2 py-1 rounded bg-red-100 text-red-700">Sin stock</span>
                <span v-else class="inline-flex items-center px-2 py-1 rounded bg-green-100 text-green-700">En
                  stock</span>
                <span v-if="profile && (profile.total_points || 0) < (item.rewards?.points_required || 0)"
                  class="inline-flex items-center px-2 py-1 rounded bg-yellow-100 text-yellow-700">Necesitas {{
                    (item.rewards?.points_required || 0) - (profile.total_points || 0) }} pts</span>
              </div>
            </button>
          </div>
        </div>

        <!-- Recycle: Product Selection -->
        <div v-else-if="actionSelected === 'recycle'" class="mt-6">
          <button @click="actionSelected = ''" class="mb-4 text-green-600 hover:text-green-700 flex items-center">
            <svg class="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 19l-7-7 7-7" />
            </svg>
            Volver
          </button>

          <h2 class="text-2xl font-bold text-gray-900 mb-6">Recicla tu Vape</h2>

          <div class="bg-white rounded-xl shadow-lg p-6 mb-6">
            <label for="dni" class="block text-sm font-medium text-gray-700 mb-2">DNI (13 dígitos)</label>
            <input id="dni" v-model="recycleFormData.dni" type="text" placeholder="0801199900001"
              :disabled="recycleLoading" maxlength="13"
              class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent" />
          </div>

          <div class="bg-white rounded-xl shadow-lg p-6">
            <label class="block text-sm font-medium text-gray-700 mb-3">Selecciona el Vape que Estás Reciclando</label>

            <div v-if="productsLoading" class="text-center py-8">
              <svg class="animate-spin h-8 w-8 text-green-600 mx-auto" xmlns="http://www.w3.org/2000/svg" fill="none"
                viewBox="0 0 24 24">
                <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
                <path class="opacity-75" fill="currentColor"
                  d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z">
                </path>
              </svg>
            </div>

            <div v-else-if="recycleProducts.length === 0" class="text-center py-8">
              <p class="text-gray-500">No hay productos disponibles</p>
            </div>

            <div v-else class="grid grid-cols-2 md:grid-cols-3 gap-4 mb-6">
              <button v-for="product in recycleProducts" :key="product.id" type="button"
                @click="recycleFormData.productId = product.id" :class="{
                  'p-3 border-2 rounded-lg transition text-center': true,
                  'border-green-500 bg-green-50': recycleFormData.productId === product.id,
                  'border-gray-200 hover:border-green-300': recycleFormData.productId !== product.id,
                }">
                <div v-if="product.image_url"
                  class="mb-2 h-28 bg-gray-100 rounded overflow-hidden flex items-center justify-center">
                  <img :src="product.image_url" :alt="product.model" class="h-full w-full object-contain" />
                </div>
                <div v-else class="mb-2 h-28 bg-gray-100 rounded flex items-center justify-center">
                  <svg class="w-6 h-6 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                      d="M19 14l-7 7m0 0l-7-7m7 7V3" />
                  </svg>
                </div>

                <p class="text-xs font-semibold text-gray-900">{{ product.brand }}</p>
                <p class="text-xs text-gray-600">{{ product.model }}</p>

                <div v-if="recycleFormData.productId === product.id" class="mt-2">
                  <svg class="w-5 h-5 text-green-600 mx-auto" fill="currentColor" viewBox="0 0 20 20">
                    <path fill-rule="evenodd"
                      d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                      clip-rule="evenodd" />
                  </svg>
                </div>
              </button>
            </div>

            <div v-if="recycleError" class="p-3 bg-red-50 border border-red-200 rounded-lg text-sm text-red-600 mb-4">
              {{ recycleError }}
            </div>

            <button @click="submitRecycle"
              :disabled="recycleLoading || !recycleFormData.dni.trim() || !recycleFormData.productId || productsLoading"
              class="w-full py-3 px-4 bg-green-600 text-white rounded-lg font-bold hover:bg-green-700 transition disabled:bg-gray-400 disabled:cursor-not-allowed flex items-center justify-center">
              <svg v-if="recycleLoading" class="animate-spin -ml-1 mr-2 h-4 w-4" xmlns="http://www.w3.org/2000/svg"
                fill="none" viewBox="0 0 24 24">
                <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
                <path class="opacity-75" fill="currentColor"
                  d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z">
                </path>
              </svg>
              {{ recycleLoading ? 'Procesando...' : 'Participar en la Rifa' }}
            </button>
          </div>
        </div>
      </div>

      <div v-else class="text-center py-12">
        <p class="text-gray-500">No se pudo cargar la información de la tienda</p>
        <NuxtLink to="/dashboard" class="mt-4 inline-block py-2 px-4 rounded-lg bg-blue-600 text-white">Ir al inicio
        </NuxtLink>
      </div>
    </main>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { useRoute } from 'vue-router'
import { getSupabaseClient } from '~/services/supabase'

const route = useRoute()
const supabase = getSupabaseClient()
const storeId = route.params.id as string

const loading = ref(true)
const store = ref<any>(null)
const profile = ref<any>(null)
const actionSelected = ref('')
const storeRewards = ref<any[]>([])
const rewardsLoading = ref(false)
const redeeming = ref(false)
const recycleProducts = ref<any[]>([])
const productsLoading = ref(false)
const recycleLoading = ref(false)
const recycleFormData = ref({ dni: '', productId: '' })
const recycleError = ref('')

onMounted(async () => {
  await loadData()
})

async function loadData() {
  loading.value = true
  try {
    if (!supabase) throw new Error('Supabase not initialized')

    // Load store
    const { data: storeData, error: storeError } = await supabase
      .from('stores')
      .select('*')
      .eq('id', storeId)
      .eq('status', 'active')
      .single()

    if (storeError || !storeData) {
      throw new Error('Tienda no encontrada')
    }
    store.value = storeData

    // Load profile
    const { data: { session } } = await supabase.auth.getSession()
    console.log('[STORE] Session status:', session ? 'Authenticated' : 'Not authenticated')
    console.log('[STORE] User ID:', session?.user?.id)

    if (session?.user) {
      const { data: profileData } = await supabase
        .from('profiles')
        .select('*')
        .eq('id', session.user.id)
        .single()
      profile.value = profileData
      recycleFormData.value.dni = profileData?.dni || ''
      console.log('[STORE] Profile loaded:', profileData?.full_name)
    } else {
      console.warn('[STORE] No authenticated session - user may need to log in')
    }
  } catch (err: any) {
    console.error('Error loading data:', err)
  } finally {
    loading.value = false
  }
}

async function selectAction(action: string) {
  console.log('[ACTION] Selected action:', action)
  actionSelected.value = action

  if (action === 'redeem') {
    console.log('[ACTION] Loading rewards for redeem...')
    await loadStoreRewards()
  } else if (action === 'recycle') {
    console.log('[ACTION] Loading products for recycle...')
    await loadRecycleProducts()
  }
}

async function loadStoreRewards() {
  rewardsLoading.value = true
  try {
    if (!supabase) throw new Error('Supabase not initialized')

    console.log('[REWARDS] Loading rewards for store:', storeId)

    const { data, error } = await supabase
      .from('store_reward_inventory')
      .select('id, reward_id, quantity, rewards(id, name, description, image_url, points_required)')
      .eq('store_id', storeId)
      .order('created_at', { ascending: true })

    console.log('[REWARDS] Query result:', { data, error })

    if (error) throw error

    const filteredRewards = (data || []).filter(item => !!item.rewards)
    console.log('[REWARDS] Filtered rewards:', filteredRewards)

    storeRewards.value = filteredRewards
  } catch (err: any) {
    console.error('[REWARDS] Error loading rewards:', err)
  } finally {
    rewardsLoading.value = false
  }
}

async function loadRecycleProducts() {
  productsLoading.value = true
  try {
    if (!supabase) throw new Error('Supabase not initialized')
    const { data, error } = await supabase
      .from('vape_products')
      .select('id, model, brand, image_url, recycle_points')
      .eq('status', 'active')
      .order('brand', { ascending: true })

    if (error) throw error
    recycleProducts.value = data || []
  } catch (err: any) {
    console.error('Error loading products:', err)
  } finally {
    productsLoading.value = false
  }
}

async function performRedeem(reward: any) {
  if (!reward || !profile.value) return
  redeeming.value = true
  try {
    if (!supabase) throw new Error('Supabase not initialized')
    const { data: { session } } = await supabase.auth.getSession()
    if (!session?.user || !session.access_token) throw new Error('No authenticated user')

    const pointsSpent = reward.points_required || 0

    const response = await fetch('/api/redeem', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        rewardId: reward.id,
        storeId,
        userId: session.user.id
      }),
    })

    if (!response.ok) {
      const payload = await response.json().catch(() => ({}))
      throw new Error(payload?.statusMessage || 'No se pudo canjear')
    }

    const payload = await response.json()
    profile.value.total_points = Math.max(0, (profile.value.total_points || 0) - pointsSpent)

    // Navigate to result
    if (typeof window !== 'undefined') {
      sessionStorage.setItem('scan_result', JSON.stringify({
        won: true,
        reward: { name: reward.name, description: reward.description },
        message: `¡Canjeaste ${reward.name}!`,
        pointsEarned: 0,
        giftsWon: 1,
      }))
      window.location.href = '/scan'
    }
  } catch (err: any) {
    alert('Error al canjear recompensa: ' + err.message)
    console.error(err)
  } finally {
    redeeming.value = false
  }
}

async function submitRecycle() {
  recycleError.value = ''
  if (!recycleFormData.value.dni.trim()) {
    recycleError.value = 'El DNI es obligatorio'
    return
  }
  if (!recycleFormData.value.productId.trim()) {
    recycleError.value = 'Debes seleccionar un producto'
    return
  }

  recycleLoading.value = true
  try {
    if (!supabase) throw new Error('Supabase not initialized')
    const { data: { session } } = await supabase.auth.getSession()

    let userId: string
    if (session?.user) {
      userId = session.user.id
    } else {
      const { data: existingProfile } = await supabase
        .from('profiles')
        .select('id')
        .eq('dni', recycleFormData.value.dni.trim())
        .maybeSingle()

      if (existingProfile) {
        userId = existingProfile.id
      } else {
        const newUserId = crypto.randomUUID()
        const { error: createError } = await supabase
          .from('profiles')
          .insert({
            id: newUserId,
            dni: recycleFormData.value.dni.trim(),
            full_name: 'Guest User',
            email: `guest-${recycleFormData.value.dni}@fumerecycle.local`,
            total_points: 0,
            status: 'active',
          })
        if (createError) throw createError
        userId = newUserId
      }
    }

    const { data: product, error: productError } = await supabase
      .from('vape_products')
      .select('id, points_value, recycle_points, brand, model')
      .eq('id', recycleFormData.value.productId.trim())
      .single()

    if (productError || !product) throw new Error('Producto no encontrado')

    // Roulette: pick from store inventory with quantity > 0 or nothing
    const { data: storeRewardsData } = await supabase
      .from('store_reward_inventory')
      .select('reward_id, quantity, rewards(*)')
      .eq('store_id', storeId)
      .gt('quantity', 0)

    const eligibleRewards = (storeRewardsData || []).filter(r => r.rewards)

    // Add "no prize" option (50% chance to win nothing)
    const won = eligibleRewards.length > 0 && Math.random() < 0.5
    let rewardWon: any = null

    if (won && eligibleRewards.length > 0) {
      const randomIndex = Math.floor(Math.random() * eligibleRewards.length)
      const picked = eligibleRewards[randomIndex]
      rewardWon = picked.rewards

      // Decrement inventory
      await supabase
        .from('store_reward_inventory')
        .update({ quantity: (picked.quantity || 1) - 1 })
        .eq('store_id', storeId)
        .eq('reward_id', picked.reward_id)
    }

    // Log recycle
    await supabase.from('recycle_logs').insert({
      user_id: userId,
      store_id: storeId,
      product_id: product.id,
      reward_won: rewardWon?.id || null,
      action_type: won ? 'roulette_win' : 'roulette_loss',
      created_at: new Date().toISOString(),
    })

    // Update points
    const pointsEarned = product.recycle_points || 0
    const { data: currentProfile } = await supabase
      .from('profiles')
      .select('total_points')
      .eq('id', userId)
      .single()

    const newPoints = (currentProfile?.total_points || 0) + pointsEarned
    await supabase.from('profiles').update({ total_points: newPoints }).eq('id', userId)

    // Log points history
    await supabase.from('points_history').insert({
      user_id: userId,
      points_delta: pointsEarned,
      reason: won ? 'roulette_win' : 'recycled',
      created_at: new Date().toISOString(),
    })

    // Navigate to result with delay
    setTimeout(() => {
      if (typeof window !== 'undefined') {
        sessionStorage.setItem('scan_result', JSON.stringify({
          won,
          reward: rewardWon ? { name: rewardWon.name, description: rewardWon.description } : undefined,
          message: won ? `¡Ganaste ${rewardWon?.name}!` : 'No ganaste esta vez, intenta de nuevo',
          pointsEarned,
          giftsWon: rewardWon ? 1 : 0,
        }))
        window.location.href = '/scan'
      }
    }, 1200)
  } catch (err: any) {
    recycleError.value = err.message || 'Error al procesar reciclaje'
    console.error(err)
    recycleLoading.value = false
  }
}
</script>

<style scoped>
.line-clamp-2 {
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}
</style>

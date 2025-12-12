<template>
  <div class="min-h-screen bg-gray-50">
    <!-- Main Content -->
    <main class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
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

      <!-- Profile & Points Card -->
      <div v-else-if="profile" class="mb-8">
        <!-- Welcome Header with FUMÉ branding -->
        <div class="bg-white rounded-xl shadow-lg p-6 mb-6">
          <div class="flex items-center justify-between">
            <div>
              <div class="flex items-center space-x-1 mb-2">
                <span class="text-2xl font-bold text-gray-900 tracking-wider">F</span>
                <span class="text-2xl font-bold text-gray-700 tracking-wider">U</span>
                <span class="text-2xl font-bold text-gray-600 tracking-wider">M</span>
                <span class="text-2xl font-bold text-blue-600 tracking-wider">É</span>
              </div>
              <h1 class="text-3xl font-bold text-gray-900 mb-2">Hola, {{ profile.full_name }}</h1>
              <p class="text-gray-600">Bienvenido a tu perfil de reciclaje</p>
            </div>
          </div>
        </div>

        <!-- Points Progress Card -->
        <div class="bg-white rounded-xl shadow-lg p-8 mb-6 border border-gray-200">
          <div class="flex items-center justify-between mb-8">
            <div>
              <p class="text-gray-600 text-sm uppercase tracking-wide mb-1">Puntos Acumulados</p>
              <div class="text-5xl font-bold text-gray-900">{{ profile.total_points || 0 }}</div>
            </div>
          </div>

          <!-- Progress Bar with Markers -->
          <div class="relative mb-4">
            <!-- Bar background -->
            <div class="h-3 bg-gray-200 rounded-full relative overflow-hidden">
              <!-- Filled portion -->
              <div :style="{ width: (Math.min((profile.total_points || 0) / 200, 1) * 100) + '%' }"
                class="h-full bg-gradient-to-r from-blue-500 to-blue-600 rounded-full transition-all duration-500">
              </div>
            </div>

            <!-- Milestone markers -->
            <div class="absolute top-0 left-0 w-full h-3 flex justify-between">
              <div v-for="point in [50, 100, 150, 200]" :key="point" :style="{ left: (point / 200 * 100) + '%' }"
                class="absolute w-0.5 h-3 bg-white"></div>
            </div>
          </div>

          <!-- Point labels -->
          <div class="relative flex justify-between text-xs text-gray-600 mb-8 px-1">
            <span class="font-medium">0</span>
            <span class="font-medium">50</span>
            <span class="font-medium">100</span>
            <span class="font-medium">150</span>
            <span class="font-medium">200</span>
          </div>

          <!-- Milestones -->
          <div class="grid grid-cols-3 gap-4 mb-6">
            <div v-for="milestone in rewardMilestones" :key="milestone.points" :class="{
              'text-center p-4 rounded-lg border-2 transition': true,
              'border-blue-500 bg-blue-50': (profile.total_points || 0) >= milestone.points,
              'border-gray-200 bg-gray-50': (profile.total_points || 0) < milestone.points,
            }">
              <div class="text-2xl mb-1">{{ milestone.emoji }}</div>
              <div :class="{
                'text-sm font-semibold': true,
                'text-blue-600': (profile.total_points || 0) >= milestone.points,
                'text-gray-500': (profile.total_points || 0) < milestone.points,
              }">{{ milestone.points }} pts</div>
              <div :class="{
                'text-xs': true,
                'text-blue-600': (profile.total_points || 0) >= milestone.points,
                'text-gray-500': (profile.total_points || 0) < milestone.points,
              }">{{ milestone.label }}</div>
            </div>
          </div>

          <!-- Canjear Puntos Button -->
          <button @click="() => { selectedStoreId = ''; startStoreScanner() }"
            :disabled="!profile || (profile.total_points || 0) < 1 || redeeming"
            class="w-full py-4 px-6 bg-gradient-to-r from-blue-600 to-blue-700 text-white rounded-lg font-bold hover:from-blue-700 hover:to-blue-800 transition disabled:from-gray-400 disabled:to-gray-400 disabled:cursor-not-allowed flex items-center justify-center text-lg">
            <svg class="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                d="M3 4a1 1 0 011-1h4l1 2h6l1-2h4a1 1 0 011 1v16a1 1 0 01-1 1H4a1 1 0 01-1-1V4z" />
            </svg>
            Canjear Puntos
          </button>
        </div>

        <!-- QR Code Scanner Card -->
        <div class="bg-white rounded-xl shadow-lg p-6 mb-6">
          <h2 class="text-2xl font-bold text-gray-900 mb-4">Acumula Puntos</h2>
          <p class="text-gray-600 mb-6">
            Ingresa el código único de tu producto para acumular puntos. Cada producto tiene un código impreso en la
            caja.
          </p>

          <form @submit.prevent="submitCode" class="space-y-4">
            <div>
              <label for="qrCode" class="block text-sm font-medium text-gray-700 mb-2">
                Código del Producto
              </label>
              <input id="qrCode" v-model="qrCodeInput" type="text" required :disabled="submitting"
                class="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-lg"
                placeholder="Ej: QR12345678" />
            </div>

            <button type="submit" :disabled="submitting || !qrCodeInput.trim()"
              class="w-full py-3 px-6 bg-blue-600 text-white rounded-lg font-semibold hover:bg-blue-700 transition disabled:bg-gray-400 disabled:cursor-not-allowed flex items-center justify-center">
              <svg v-if="submitting" class="animate-spin -ml-1 mr-3 h-5 w-5 text-white"
                xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
                <path class="opacity-75" fill="currentColor"
                  d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z">
                </path>
              </svg>
              {{ submitting ? 'Verificando...' : 'Canjear Código' }}
            </button>
          </form>
        </div>
      </div>

      <!-- Tabs -->
      <div v-if="!loading" class="bg-white rounded-xl shadow-lg overflow-hidden">
        <div class="border-b border-gray-200">
          <div class="flex overflow-x-auto">
            <button v-for="tab in tabs" :key="tab" @click="activeTab = tab" :class="{
              'flex-1 px-6 py-4 text-center font-semibold border-b-2 transition whitespace-nowrap': true,
              'border-blue-600 text-blue-600': activeTab === tab,
              'border-transparent text-gray-600 hover:text-gray-900': activeTab !== tab,
            }">
              {{ tabLabels[tab] }}
            </button>
          </div>
        </div>

        <!-- Tab Content -->
        <div class="p-6">
          <!-- Rewards Tab (Display Only) -->
          <div v-if="activeTab === 'rewards'">
            <h3 class="text-2xl font-bold text-gray-900 mb-4">Catálogo de Recompensas</h3>
            <p class="text-gray-600 mb-6">
              Mira las recompensas disponibles. Usa el botón "Canjear Puntos" en tu perfil para comenzar el proceso de
              canje.
            </p>

            <div v-if="rewards.length === 0" class="text-center py-12">
              <p class="text-gray-500">No hay recompensas disponibles en este momento</p>
            </div>

            <div v-else class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              <div v-for="reward in rewards" :key="reward.id"
                class="bg-white border-2 border-gray-200 rounded-xl p-6 hover:border-blue-400 transition">
                <!-- Reward Image -->
                <div v-if="reward.image_url"
                  class="mb-4 h-40 bg-gray-100 rounded-lg overflow-hidden flex items-center justify-center">
                  <img :src="reward.image_url" :alt="reward.name" class="w-full h-full object-cover" />
                </div>
                <div v-else class="mb-4 h-40 bg-gray-100 rounded-lg flex items-center justify-center">
                  <svg class="w-12 h-12 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                      d="M12 8v13m0-13V6a2 2 0 112 2h-2zm0 0V5.5A2.5 2.5 0 109.5 8H12zm-7 4h14M5 12a2 2 0 110-4h14a2 2 0 110 4M5 12v7a2 2 0 002 2h10a2 2 0 002-2v-7">
                    </path>
                  </svg>
                </div>

                <!-- Reward Info -->
                <h4 class="text-lg font-bold text-gray-900 mb-2">{{ reward.name }}</h4>
                <p class="text-sm text-gray-600 mb-4 line-clamp-2">{{ reward.description || 'Recompensa disponible' }}
                </p>

                <!-- Points Required -->
                <div class="p-3 bg-blue-50 rounded-lg border border-blue-200">
                  <div class="flex items-center justify-between">
                    <span class="text-sm font-medium text-gray-700">Puntos necesarios:</span>
                    <span class="text-xl font-bold text-blue-600">{{ reward.points_required }}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <!-- Recycling History Tab -->
          <div v-if="activeTab === 'recycling'">
            <h3 class="text-2xl font-bold text-gray-900 mb-4">Historial de Reciclaje</h3>
            <p class="text-gray-600 mb-6">Aquí puedes ver todos los vapes que has reciclado en nuestros puntos de
              recolección.</p>

            <div v-if="recycleLogs.length === 0" class="text-center py-12">
              <svg class="w-16 h-16 text-gray-400 mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                  d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10">
                </path>
              </svg>
              <p class="text-gray-500">Aún no has reciclado ningún vape. ¡Empieza hoy y gana puntos!</p>
            </div>

            <div v-else class="space-y-4">
              <div v-for="log in recycleLogs" :key="log.id"
                class="bg-gradient-to-r from-green-50 to-emerald-50 rounded-xl p-5 border-2 border-green-200">
                <div class="flex items-start justify-between">
                  <div class="flex-1">
                    <h4 class="font-bold text-gray-900 text-lg">{{ log.vape_products?.brand }} {{
                      log.vape_products?.model }}</h4>
                    <p class="text-sm text-gray-600 mt-1 flex items-center">
                      <svg class="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                          d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"></path>
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                          d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"></path>
                      </svg>
                      {{ log.stores?.name || 'Tienda desconocida' }}
                    </p>
                    <p class="text-xs text-gray-500 mt-2">{{ formatDate(log.created_at) }}</p>
                  </div>
                  <div class="text-right ml-4">
                    <div v-if="log.reward_won"
                      class="inline-flex items-center px-3 py-1 rounded-full text-sm font-bold bg-green-600 text-white">
                      🎉 Ganaste
                    </div>
                    <div v-else
                      class="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-gray-200 text-gray-700">
                      Sin premio
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <!-- Claimed Rewards Tab -->
          <div v-if="activeTab === 'claimed'">
            <h3 class="text-2xl font-bold text-gray-900 mb-4">Recompensas Canjeadas</h3>
            <p class="text-gray-600 mb-6">Historial de todas las recompensas que has canjeado con tus puntos.</p>

            <div v-if="claimedRewards.length === 0" class="text-center py-12">
              <svg class="w-16 h-16 text-gray-400 mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                  d="M12 8v13m0-13V6a2 2 0 112 2h-2zm0 0V5.5A2.5 2.5 0 109.5 8H12zm-7 4h14M5 12a2 2 0 110-4h14a2 2 0 110 4M5 12v7a2 2 0 002 2h10a2 2 0 002-2v-7">
                </path>
              </svg>
              <p class="text-gray-500">Aún no has canjeado ninguna recompensa</p>
            </div>

            <div v-else class="space-y-4">
              <div v-for="claim in claimedRewards" :key="claim.id"
                class="bg-gradient-to-r from-purple-50 to-pink-50 rounded-xl p-5 border-2 border-purple-200">
                <div class="flex items-start justify-between">
                  <div class="flex-1">
                    <h4 class="font-bold text-gray-900 text-lg">{{ claim.rewards?.name }}</h4>
                    <p class="text-sm text-gray-600 mt-1">{{ claim.rewards?.description }}</p>
                    <p class="text-xs text-gray-500 mt-2">{{ formatDate(claim.claimed_at) }}</p>
                  </div>
                  <div class="text-right ml-4">
                    <div class="text-2xl font-bold text-purple-600">-{{ claim.rewards?.points_required }} pts</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>

    <!-- Redemption Confirmation Modal -->
    <div v-if="redemptionModalVisible && redemptionDetails"
      class="fixed inset-0 z-40 flex items-center justify-center bg-black bg-opacity-50 px-4">
      <div class="bg-white rounded-2xl shadow-2xl max-w-md w-full p-6 relative">
        <button class="absolute top-3 right-3 text-gray-400 hover:text-gray-600" @click="redemptionModalVisible = false"
          aria-label="Cerrar">
          <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>

        <div class="text-center mb-4">
          <div class="inline-flex items-center justify-center w-16 h-16 rounded-full bg-blue-50 text-blue-600 mb-4">
            <svg class="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7" />
            </svg>
          </div>
          <h3 class="text-xl font-bold text-gray-900">Recompensa canjeada</h3>
          <p class="text-gray-600 mt-1">Guarda esta constancia como comprobante</p>
        </div>

        <div class="space-y-3 text-sm text-gray-700">
          <div class="flex justify-between">
            <span class="font-medium">Recompensa</span>
            <span class="text-gray-900">{{ redemptionDetails.rewardName }}</span>
          </div>
          <div class="flex justify-between">
            <span class="font-medium">Puntos utilizados</span>
            <span class="text-blue-600 font-semibold">-{{ redemptionDetails.pointsSpent }} pts</span>
          </div>
          <div class="flex justify-between">
            <span class="font-medium">Fecha y hora</span>
            <span>{{ formatDateTime(redemptionDetails.claimedAt) }}</span>
          </div>
        </div>

        <div class="mt-6 flex gap-3">
          <button class="flex-1 py-3 rounded-lg border border-gray-300 text-gray-700 hover:bg-gray-50"
            @click="redemptionModalVisible = false">
            Cerrar
          </button>
          <button class="flex-1 py-3 rounded-lg bg-blue-600 text-white font-semibold hover:bg-blue-700"
            @click="() => window.print()">
            Guardar / Captura
          </button>
        </div>
      </div>
    </div>

    <!-- Success Toast -->
    <div v-if="successMessage"
      class="fixed bottom-4 right-4 bg-green-500 text-white px-6 py-4 rounded-lg shadow-xl z-50 flex items-center space-x-3">
      <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
          d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"></path>
      </svg>
      <span>{{ successMessage }}</span>
    </div>

    <!-- Error Toast -->
    <div v-if="errorMessage"
      class="fixed bottom-4 right-4 bg-red-500 text-white px-6 py-4 rounded-lg shadow-xl z-50 flex items-center space-x-3">
      <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
          d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path>
      </svg>
      <span>{{ errorMessage }}</span>
    </div>

    <!-- Store Scan Modal -->
    <div v-if="storeScanModalVisible"
      class="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50 px-4">
      <div class="bg-white rounded-2xl shadow-2xl max-w-lg w-full p-6 relative">
        <button class="absolute top-3 right-3 text-gray-400 hover:text-gray-600"
          @click="() => { storeScanModalVisible = false; stopStoreScanner() }" aria-label="Cerrar">
          <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>

        <h3 class="text-xl font-bold text-gray-900 mb-2">Escanea el QR de la tienda</h3>
        <p class="text-sm text-gray-600 mb-4">Apunta la cámara al código de tienda.</p>

        <div id="store-qr-scanner"
          class="w-full h-64 bg-gray-100 rounded-lg overflow-hidden flex items-center justify-center">
          <span class="text-gray-500 text-sm">Iniciando cámara…</span>
        </div>

        <p v-if="storeScanError" class="mt-3 text-sm text-red-600">{{ storeScanError }}</p>
      </div>
    </div>

    <!-- Select Reward Modal -->
    <div v-if="selectRewardModalVisible"
      class="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50 px-4">
      <div class="bg-white rounded-2xl shadow-2xl max-w-2xl w-full p-6 relative max-h-[90vh] overflow-y-auto">
        <button class="absolute top-3 right-3 text-gray-400 hover:text-gray-600"
          @click="selectRewardModalVisible = false" aria-label="Cerrar">
          <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>

        <h3 class="text-2xl font-bold text-gray-900 mb-2">Selecciona una Recompensa</h3>
        <p class="text-gray-600 mb-6">
          Tienda: <span class="font-bold">{{ selectedStoreInfo?.name }}</span><br>
          Estas son las recompensas disponibles en la tienda seleccionada.
        </p>

        <div v-if="selectRewardLoading" class="text-center py-8">
          <svg class="animate-spin h-8 w-8 text-blue-600 mx-auto" xmlns="http://www.w3.org/2000/svg" fill="none"
            viewBox="0 0 24 24">
            <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
            <path class="opacity-75" fill="currentColor"
              d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z">
            </path>
          </svg>
        </div>

        <div v-else-if="storeRewardInventory.length === 0" class="text-center py-12">
          <p class="text-gray-500 mb-4">No hay recompensas disponibles en esta tienda en este momento</p>
          <button @click="() => { selectRewardModalVisible = false; chooseRecycle() }"
            class="inline-flex items-center px-4 py-2 bg-green-600 text-white rounded-lg font-semibold hover:bg-green-700 transition">
            <svg class="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 14l-7 7m0 0l-7-7m7 7V3" />
            </svg>
            Reciclar en su lugar
          </button>
        </div>

        <div v-else class="grid grid-cols-1 md:grid-cols-2 gap-4">
          <button v-for="item in storeRewardInventory" :key="item.id" @click="performRedeem(item.rewards)"
            :disabled="!profile || (profile.total_points || 0) < (item.rewards?.points_required || 0) || redeeming || item.quantity <= 0"
            class="p-4 border-2 rounded-xl text-left transition hover:border-blue-400 hover:bg-blue-50 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:border-gray-200 disabled:hover:bg-white">
            <!-- Reward Image -->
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

            <!-- Availability and Points -->
            <div class="flex items-center justify-between text-sm">
              <span :class="{ 'text-green-600': item.quantity > 0, 'text-red-600': item.quantity === 0 }">
                📦 {{ item.quantity }} disponible{{ item.quantity !== 1 ? 's' : '' }}
              </span>
              <span class="font-bold text-blue-600">{{ item.rewards?.points_required }} pts</span>
            </div>
            <!-- Hints -->
            <div class="mt-2 flex items-center justify-between text-xs">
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
    </div>

    <!-- Action Selection Modal (Canjear or Recycle) -->
    <div v-if="actionModalVisible"
      class="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50 px-4">
      <div class="bg-white rounded-2xl shadow-2xl max-w-lg w-full p-8">
        <h2 class="text-3xl font-bold text-gray-900 mb-2">¿Qué deseas hacer?</h2>
        <p class="text-gray-600 mb-2">Tienda: <span class="font-bold">{{ selectedStoreInfo?.name }}</span></p>
        <p class="text-gray-600 mb-8">Ubicación: {{ selectedStoreInfo?.address }}</p>

        <div class="space-y-4">
          <!-- Canjear Button -->
          <button @click="chooseRedeem"
            class="w-full py-4 px-6 bg-gradient-to-r from-blue-600 to-blue-700 text-white rounded-lg font-bold hover:from-blue-700 hover:to-blue-800 transition text-lg flex items-center justify-center">
            <svg class="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                d="M12 8v13m0-13V6a2 2 0 112 2h-2zm0 0V5.5A2.5 2.5 0 109.5 8H12zm-7 4h14M5 12a2 2 0 110-4h14a2 2 0 110 4M5 12v7a2 2 0 002 2h10a2 2 0 002-2v-7" />
            </svg>
            Canjear Puntos
          </button>

          <!-- Recycle Button -->
          <button @click="chooseRecycle"
            class="w-full py-4 px-6 bg-gradient-to-r from-green-600 to-emerald-600 text-white rounded-lg font-bold hover:from-green-700 hover:to-emerald-700 transition text-lg flex items-center justify-center">
            <svg class="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 14l-7 7m0 0l-7-7m7 7V3" />
            </svg>
            Reciclar Vape
          </button>

          <!-- Cancel Button -->
          <button @click="() => { actionModalVisible = false; selectedStoreId = '' }"
            class="w-full py-2 px-4 border border-gray-300 text-gray-700 rounded-lg font-semibold hover:bg-gray-50 transition">
            Cancelar
          </button>
        </div>
      </div>
    </div>

    <!-- Recycle Form Modal -->
    <div v-if="recycleModalVisible"
      class="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50 px-4">
      <div class="bg-white rounded-2xl shadow-2xl max-w-2xl w-full p-6 relative max-h-[90vh] overflow-y-auto">
        <button class="absolute top-3 right-3 text-gray-400 hover:text-gray-600" @click="recycleModalVisible = false"
          aria-label="Cerrar">
          <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>

        <h3 class="text-2xl font-bold text-gray-900 mb-1">Recicla tu Vape</h3>
        <p class="text-gray-600 mb-6">Tienda: <span class="font-bold">{{ selectedStoreInfo?.name }}</span></p>

        <!-- DNI Input -->
        <div class="mb-6">
          <label for="dni" class="block text-sm font-medium text-gray-700 mb-2">
            DNI (13 dígitos)
          </label>
          <input id="dni" v-model="recycleFormData.dni" type="text" placeholder="0801199900001"
            :disabled="recycleLoading" maxlength="13"
            class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent" />
        </div>

        <!-- Product Selection -->
        <div class="mb-6">
          <label class="block text-sm font-medium text-gray-700 mb-3">
            Selecciona el Vape que Estás Reciclando
          </label>

          <div v-if="recycleProductsLoading" class="text-center py-8">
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

          <div v-else class="grid grid-cols-2 md:grid-cols-3 gap-4">
            <button v-for="product in recycleProducts" :key="product.id" type="button"
              @click="recycleFormData.productId = product.id" :class="{
                'p-3 border-2 rounded-lg transition text-center': true,
                'border-green-500 bg-green-50': recycleFormData.productId === product.id,
                'border-gray-200 hover:border-green-300': recycleFormData.productId !== product.id,
              }">
              <!-- Product Image -->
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

              <!-- Product Info -->
              <p class="text-xs font-semibold text-gray-900">{{ product.brand }}</p>
              <p class="text-xs text-gray-600">{{ product.model }}</p>

              <!-- Selected Checkmark -->
              <div v-if="recycleFormData.productId === product.id" class="mt-2">
                <svg class="w-5 h-5 text-green-600 mx-auto" fill="currentColor" viewBox="0 0 20 20">
                  <path fill-rule="evenodd"
                    d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                    clip-rule="evenodd" />
                </svg>
              </div>
            </button>
          </div>
        </div>

        <!-- Error Message -->
        <div v-if="recycleError" class="p-3 bg-red-50 border border-red-200 rounded-lg text-sm text-red-600 mb-4">
          {{ recycleError }}
        </div>

        <!-- Submit Button -->
        <button @click="submitRecycle"
          :disabled="recycleLoading || !recycleFormData.dni.trim() || !recycleFormData.productId || recycleProductsLoading"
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

    <!-- Roulette Result Modal -->
    <div v-if="rouletteResultVisible"
      class="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50 px-4">
      <div class="bg-white rounded-2xl shadow-2xl max-w-lg w-full p-8 text-center">
        <div v-if="rouletteResult?.won" class="mb-6">
          <div class="text-6xl mb-4">🎉</div>
          <h3 class="text-3xl font-bold text-green-600 mb-2">¡Ganaste!</h3>
          <p class="text-gray-600 mb-4">{{ rouletteResult.message }}</p>
          <div v-if="rouletteResult.reward" class="p-4 bg-green-50 rounded-lg border-2 border-green-200 mb-4">
            <p class="font-bold text-gray-900">{{ rouletteResult.reward.name }}</p>
            <p class="text-sm text-gray-600">{{ rouletteResult.reward.description }}</p>
          </div>
        </div>

        <div v-else class="mb-6">
          <div class="text-6xl mb-4">🍀</div>
          <h3 class="text-2xl font-bold text-gray-900 mb-2">Intenta de Nuevo</h3>
          <p class="text-gray-600">{{ rouletteResult?.message }}</p>
        </div>

        <button @click="() => { rouletteResultVisible = false; selectedStoreId = '' }"
          class="w-full py-3 px-4 bg-blue-600 text-white rounded-lg font-bold hover:bg-blue-700 transition">
          Regresar a inicio
        </button>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted, onBeforeUnmount, nextTick } from 'vue'
import { getSupabaseClient } from '~/services/supabase'

definePageMeta({
  middleware: 'auth'
})

const supabase = getSupabaseClient()

interface Profile {
  id: string
  dni: string
  full_name: string
  email: string
  total_points: number | null
  status: string | null
  created_at: string | null
}

interface Reward {
  id: string
  name: string
  description: string | null
  points_required: number | null
  image_url: string | null
  type: string
  status: string | null
}

interface Store {
  id: string
  name: string
}

interface RecycleLog {
  id: string
  created_at: string
  reward_won: string | null
  vape_products: { brand: string; model: string } | null
  stores: { name: string } | null
}

interface ClaimedReward {
  id: string
  claimed_at: string
  rewards: { name: string; description: string | null; points_required: number | null } | null
}

const profile = ref<Profile | null>(null)
const rewards = ref<Reward[]>([])
const recycleLogs = ref<RecycleLog[]>([])
const claimedRewards = ref<ClaimedReward[]>([])
const stores = ref<Store[]>([])
const loading = ref(true)
const redeeming = ref(false)
const submitting = ref(false)
const qrCodeInput = ref('')
const selectedStoreId = ref('')
const storeScanModalVisible = ref(false)
const storeScanError = ref('')
const pendingReward = ref<Reward | null>(null)
let storeQrInstance: any = null
const activeTab = ref('rewards')
const successMessage = ref('')
const errorMessage = ref('')
const redemptionModalVisible = ref(false)
const redemptionDetails = ref<{ rewardName: string; claimedAt: string; pointsSpent: number } | null>(null)
const selectRewardModalVisible = ref(false)
const storeRewardInventory = ref<Array<{ id: string; reward_id: string; quantity: number; rewards: any }>>([])
const selectRewardLoading = ref(false)
const actionModalVisible = ref(false)
const selectedStoreInfo = ref<Store | null>(null)
const recycleModalVisible = ref(false)
const recycleFormData = ref({ dni: '', productId: '' })
const recycleLoading = ref(false)
const recycleError = ref('')
const recycleProducts = ref<Array<{ id: string; model: string; brand: string; image_url: string | null }>>([])
const recycleProductsLoading = ref(false)
const rouletteResultVisible = ref(false)
const rouletteResult = ref<{ won: boolean; reward?: any; message: string } | null>(null)

const tabs = ['rewards', 'recycling', 'claimed']
const tabLabels: Record<string, string> = {
  rewards: 'Catálogo de Recompensas',
  recycling: 'Historial de Reciclaje',
  claimed: 'Recompensas Canjeadas',
}

const rewardMilestones = [
  { points: 50, label: 'Bronce', emoji: '🥉' },
  { points: 100, label: 'Plata', emoji: '🥈' },
  { points: 200, label: 'Oro', emoji: '🥇' },
]

const nextMilestone = computed(() => {
  const currentPoints = profile.value?.total_points || 0
  for (const milestone of rewardMilestones) {
    if (currentPoints < milestone.points) {
      return milestone.points
    }
  }
  return 500 // Max milestone
})

const progressPercentage = computed(() => {
  const currentPoints = profile.value?.total_points || 0
  const target = nextMilestone.value
  return Math.min((currentPoints / target) * 100, 100)
})

function formatDate(dateString: string | null) {
  if (!dateString) return 'Desconocida'
  const date = new Date(dateString)
  return date.toLocaleDateString('es-HN', { year: 'numeric', month: 'long', day: 'numeric' })
}

function formatDateTime(dateString: string) {
  const date = new Date(dateString)
  return date.toLocaleString('es-HN', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  })
}

async function loadProfile() {
  try {
    if (!supabase) throw new Error('Supabase not initialized')
    const { data: { session } } = await supabase.auth.getSession()
    if (!session?.user) throw new Error('No authenticated user')

    const { data, error } = await supabase
      .from('profiles')
      .select('*')
      .eq('id', session.user.id)
      .single()

    if (error) throw error
    profile.value = data as Profile
  } catch (err: any) {
    showError('Error al cargar el perfil')
    console.error(err)
  }
}

async function loadRewards() {
  try {
    if (!supabase) throw new Error('Supabase not initialized')
    const { data, error } = await supabase
      .from('rewards')
      .select('*')
      .eq('status', 'active')
      .order('points_required', { ascending: true })

    if (error) throw error
    rewards.value = (data || []) as Reward[]
  } catch (err: any) {
    showError('Error al cargar recompensas')
    console.error(err)
  }
}

async function loadStores() {
  try {
    if (!supabase) throw new Error('Supabase not initialized')
    const { data, error } = await supabase
      .from('stores')
      .select('id, name')
      .eq('status', 'active')
      .order('name', { ascending: true })

    if (error) throw error
    stores.value = (data || []) as Store[]
    if (!selectedStoreId.value && stores.value.length > 0) {
      selectedStoreId.value = stores.value[0].id
    }
  } catch (err: any) {
    showError('Error al cargar tiendas')
    console.error(err)
  }
}

async function startStoreScanner() {
  storeScanError.value = ''
  storeScanModalVisible.value = true

  try {
    if (typeof window === 'undefined') return

    if (storeQrInstance) {
      await storeQrInstance.stop().catch(() => { })
      storeQrInstance.clear()
    }

    const { Html5Qrcode } = await import('html5-qrcode')
    await nextTick()

    storeQrInstance = new Html5Qrcode('store-qr-scanner')
    const cameras = await Html5Qrcode.getCameras()
    if (!cameras || cameras.length === 0) {
      throw new Error('No se encontró cámara disponible')
    }

    await storeQrInstance.start(
      cameras[0].id,
      { fps: 10, qrbox: { width: 250, height: 250 } },
      async (decodedText: string) => {
        try {
          // Try multiple QR formats:
          // 1. STORE:{id} (admin-generated format)
          // 2. fume://store/{id}
          // 3. store/{id}
          // 4. Plain UUID (store ID)

          let storeId: string | null = null

          // Try STORE:{id} format (admin-dashboard generated)
          let match = decodedText.match(/STORE:(.+)/)
          if (match && match[1]) {
            storeId = match[1].trim()
          }

          // Try fume://store/{id} format
          if (!storeId) {
            match = decodedText.match(/fume:\/\/store\/(.+)/)
            if (match && match[1]) {
              storeId = match[1].trim()
            }
          }

          // Try store/{id} format
          if (!storeId) {
            match = decodedText.match(/store\/(.+)/)
            if (match && match[1]) {
              storeId = match[1].trim()
            }
          }

          // Try plain UUID (assumes it's a valid store ID)
          if (!storeId && /^[0-9a-f-]{36}$/.test(decodedText.trim())) {
            storeId = decodedText.trim()
          }

          // Fallback: treat entire string as store ID
          if (!storeId) {
            storeId = decodedText.trim()
          }

          if (!storeId) {
            throw new Error('No se pudo extraer el ID de la tienda del código QR')
          }

          // Validate store exists
          const { data } = await supabase!
            .from('stores')
            .select('id')
            .eq('id', storeId)
            .eq('status', 'active')
            .maybeSingle()

          if (!data) {
            throw new Error('Tienda no encontrada o inactiva')
          }

          await stopStoreScanner()
          storeScanModalVisible.value = false

          // Navigate to dedicated store action page
          window.location.href = `/store/${storeId}`
        } catch (err: any) {
          storeScanError.value = err.message || 'Error al leer el código'
        }
      },
      () => {
        // Ignore decode errors
      },
    )
  } catch (err: any) {
    storeScanError.value = err.message || 'No se pudo iniciar la cámara'
  }
}

async function stopStoreScanner() {
  if (storeQrInstance) {
    try {
      await storeQrInstance.stop()
      storeQrInstance.clear()
    } catch (err) {
      console.error(err)
    }
    storeQrInstance = null
  }
}

async function loadRecycleLogs() {
  try {
    if (!supabase) throw new Error('Supabase not initialized')
    const { data: { session } } = await supabase.auth.getSession()
    if (!session?.user) return

    const { data, error } = await supabase
      .from('recycle_logs')
      .select('id, created_at, reward_won, vape_products(brand, model), stores(name)')
      .eq('user_id', session.user.id)
      .order('created_at', { ascending: false })
      .limit(20)

    if (error) throw error
    recycleLogs.value = (data || []) as RecycleLog[]
  } catch (err: any) {
    showError('Error al cargar historial de reciclaje')
    console.error(err)
  }
}

async function loadClaimedRewards() {
  try {
    if (!supabase) throw new Error('Supabase not initialized')
    const { data: { session } } = await supabase.auth.getSession()
    if (!session?.user) return

    const { data, error } = await supabase
      .from('rewards_claimed')
      .select('id, claimed_at, rewards(name, description, points_required)')
      .eq('user_id', session.user.id)
      .order('claimed_at', { ascending: false })
      .limit(20)

    if (error) throw error
    claimedRewards.value = (data || []) as ClaimedReward[]
  } catch (err: any) {
    showError('Error al cargar recompensas canjeadas')
    console.error(err)
  }
}

async function submitCode() {
  if (!qrCodeInput.value.trim()) return

  submitting.value = true
  try {
    if (!supabase) throw new Error('Supabase not initialized')
    const { data: { session } } = await supabase.auth.getSession()
    if (!session?.user) throw new Error('No authenticated user')

    // Verify QR code exists and hasn't been scanned
    const { data: qrCode, error: qrError } = await supabase
      .from('product_qr_codes')
      .select('*')
      .eq('qr_code_unique', qrCodeInput.value.trim())
      .eq('status', 'active')
      .single()

    if (qrError || !qrCode) {
      throw new Error('Código inválido o ya fue utilizado')
    }

    // Mark QR as scanned
    const { error: updateError } = await supabase
      .from('product_qr_codes')
      .update({ status: 'scanned' })
      .eq('id', qrCode.id)

    if (updateError) throw updateError

    // Get product points
    const { data: product, error: productError } = await supabase
      .from('vape_products')
      .select('points_value')
      .eq('id', qrCode.product_id)
      .single()

    if (productError) throw productError

    const pointsEarned = product.points_value || 0

    // Update user points
    const newPoints = (profile.value?.total_points || 0) + pointsEarned
    const { error: pointsError } = await supabase
      .from('profiles')
      .update({ total_points: newPoints })
      .eq('id', session.user.id)

    if (pointsError) throw pointsError

    // Log the scan
    await supabase.from('qr_scans').insert({
      user_id: session.user.id,
      qr_code_id: qrCode.id,
      scanned_at: new Date().toISOString(),
    })

    // Update local state
    if (profile.value) {
      profile.value.total_points = newPoints
    }

    qrCodeInput.value = ''
    showSuccess(`¡Código canjeado! Has ganado ${pointsEarned} puntos`)
  } catch (err: any) {
    showError(err.message || 'Error al canjear código')
    console.error(err)
  } finally {
    submitting.value = false
  }
}

async function redeemReward(reward?: Reward) {
  if (!profile.value || (profile.value.total_points || 0) < 1) {
    showError('No tienes puntos para canjear')
    return
  }

  // If no store selected, start scanner
  if (!selectedStoreId.value) {
    await startStoreScanner()
    return
  }

  // If a specific reward was passed, redeem it
  if (reward) {
    if ((profile.value.total_points || 0) < (reward.points_required || 0)) {
      showError('No tienes suficientes puntos')
      return
    }
    await performRedeem(reward)
    return
  }

  // Otherwise, show the reward selector for the selected store
  await showRewardSelector()
}

async function loadStoreInfo(storeId: string) {
  try {
    if (!supabase) throw new Error('Supabase not initialized')
    const { data, error } = await supabase
      .from('stores')
      .select('*')
      .eq('id', storeId)
      .single()

    if (error) throw error
    selectedStoreInfo.value = data as Store
  } catch (err: any) {
    showError('Error al cargar información de la tienda')
    console.error(err)
  }
}

async function chooseRedeem() {
  actionModalVisible.value = false
  await showRewardSelector()
}

async function chooseRecycle() {
  actionModalVisible.value = false
  recycleModalVisible.value = true
  // Prefill DNI if logged-in profile has one
  recycleFormData.value = { dni: (profile.value?.dni || ''), productId: '' }
  recycleError.value = ''

  // Load available products
  await loadRecycleProducts()
}

async function loadRecycleProducts() {
  recycleProductsLoading.value = true
  try {
    if (!supabase) throw new Error('Supabase not initialized')
    const { data, error } = await supabase
      .from('vape_products')
      .select('id, model, brand, image_url')
      .eq('status', 'active')
      .order('brand', { ascending: true })

    if (error) throw error
    recycleProducts.value = (data || []) as any
  } catch (err: any) {
    showError('Error al cargar productos')
    console.error(err)
  } finally {
    recycleProductsLoading.value = false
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
      // User is logged in - use their ID
      userId = session.user.id
    } else {
      // User not logged in - check if DNI exists
      const { data: existingProfile } = await supabase
        .from('profiles')
        .select('id')
        .eq('dni', recycleFormData.value.dni.trim())
        .maybeSingle()

      if (existingProfile) {
        userId = existingProfile.id
      } else {
        // Create new profile with DNI only (no email/password)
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

    // Get product info - we already have the ID from selection
    const { data: product, error: productError } = await supabase
      .from('vape_products')
      .select('id, points_value, recycle_points, brand, model')
      .eq('id', recycleFormData.value.productId.trim())
      .single()

    if (productError || !product) {
      throw new Error('Producto no encontrado')
    }

    // Random roulette: 50% chance to win
    const won = Math.random() < 0.5
    let rewardWon: any = null

    if (won) {
      // Get a random reward from store inventory with quantity > 0
      const { data: storeRewards } = await supabase!
        .from('store_reward_inventory')
        .select('reward_id, rewards(*)')
        .eq('store_id', selectedStoreId.value)
        .gt('quantity', 0)

      if (storeRewards && storeRewards.length > 0) {
        const randomIndex = Math.floor(Math.random() * storeRewards.length)
        const picked = storeRewards[randomIndex]
        rewardWon = picked.rewards
        // Decrement store inventory for the won reward
        await supabase
          .from('store_reward_inventory')
          .update({ quantity: (picked.quantity || 1) - 1 })
          .eq('store_id', selectedStoreId.value)
          .eq('reward_id', picked.reward_id)
      }
    }

    // Create recycle log
    const { error: logError } = await supabase
      .from('recycle_logs')
      .insert({
        user_id: userId,
        store_id: selectedStoreId.value,
        product_id: product.id,
        reward_won: rewardWon?.id || null,
        action_type: won ? 'roulette_win' : 'roulette_loss',
        created_at: new Date().toISOString(),
      })

    if (logError) throw logError

    // Update user points: always add recycle_points regardless of win
    {
      const pointsEarned = product.recycle_points || 0
      const { data: currentProfile } = await supabase
        .from('profiles')
        .select('total_points')
        .eq('id', userId)
        .single()

      const newPoints = (currentProfile?.total_points || 0) + pointsEarned
      await supabase
        .from('profiles')
        .update({ total_points: newPoints })
        .eq('id', userId)

      // Log points history
      await supabase.from('points_history').insert({
        user_id: userId,
        points_delta: pointsEarned,
        reason: won ? 'roulette_win' : 'recycled',
        created_at: new Date().toISOString(),
      })

      // Update local state if current user recycled
      if (profile.value && profile.value.id === userId) {
        profile.value.total_points = newPoints
      }
    }

    // Show result with a short spin animation delay, then navigate to persistent result page
    recycleModalVisible.value = false
    setTimeout(() => {
      const pointsEarned = product.recycle_points || 0
      const resultPayload = {
        won,
        reward: rewardWon ? { name: rewardWon.name, description: rewardWon.description } : undefined,
        message: won ? `¡Ganaste ${rewardWon?.name}!` : 'No ganaste esta vez, intenta de nuevo',
        pointsEarned,
        giftsWon: rewardWon ? 1 : 0,
      }
      if (typeof window !== 'undefined') {
        sessionStorage.setItem('scan_result', JSON.stringify(resultPayload))
        window.location.href = '/scan'
      }
    }, 1200)
  } catch (err: any) {
    recycleError.value = err.message || 'Error al procesar reciclaje'
    console.error(err)
  } finally {
    recycleLoading.value = false
  }
}

async function showRewardSelector() {
  selectRewardLoading.value = true
  selectRewardModalVisible.value = true

  try {
    if (!supabase || !selectedStoreId.value) throw new Error('No store selected')

    // Get inventory items with rewards (show even if quantity is 0)
    const { data, error } = await supabase
      .from('store_reward_inventory')
      .select('id, reward_id, quantity, rewards(id, name, description, image_url, points_required)')
      .eq('store_id', selectedStoreId.value)
      .order('created_at', { ascending: true })

    if (error) throw error
    // Show all items that have an associated reward; mark unavailable by quantity
    const items = (data || []).filter(item => !!item.rewards)
    storeRewardInventory.value = items as any
  } catch (err: any) {
    showError('Error al cargar recompensas de la tienda')
    console.error(err)
    selectRewardModalVisible.value = false
  } finally {
    selectRewardLoading.value = false
  }
}

async function performRedeem(reward: Reward) {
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
        Authorization: `Bearer ${session.access_token}`,
      },
      body: JSON.stringify({ rewardId: reward.id, storeId: selectedStoreId.value }),
    })

    if (!response.ok) {
      const payload = await response.json().catch(() => ({}))
      throw new Error(payload?.statusMessage || 'No se pudo canjear')
    }

    const payload = await response.json()
    const claimedAt = payload.claimedAt || new Date().toISOString()

    // Update local state
    profile.value!.total_points = Math.max(0, (profile.value!.total_points || 0) - pointsSpent)
    await loadClaimedRewards()

    redemptionDetails.value = {
      rewardName: reward.name || 'Recompensa',
      claimedAt,
      pointsSpent,
    }
    redemptionModalVisible.value = true
    selectRewardModalVisible.value = false
    showSuccess(`¡Recompensa canjeada en la tienda!`)
  } catch (err: any) {
    showError('Error al canjear recompensa')
    console.error(err)
  } finally {
    redeeming.value = false
  }
}

function showSuccess(message: string) {
  successMessage.value = message
  setTimeout(() => (successMessage.value = ''), 4000)
}

function showError(message: string) {
  errorMessage.value = message
  setTimeout(() => (errorMessage.value = ''), 4000)
}

onMounted(async () => {
  loading.value = true
  await Promise.all([loadProfile(), loadRewards(), loadStores(), loadRecycleLogs(), loadClaimedRewards()])
  loading.value = false
})

onBeforeUnmount(async () => {
  await stopStoreScanner()
})
</script>

<style scoped>
.line-clamp-2 {
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}
</style>

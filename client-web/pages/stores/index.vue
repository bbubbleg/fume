<template>
  <div class="min-h-screen bg-white">
    <!-- Header -->
    <section class="border-b border-gray-200 py-16 md:py-20">
      <div class="container mx-auto px-4">
        <h1 class="text-5xl md:text-6xl font-light tracking-tight mb-6 text-gray-900">
          Encuentra una Tienda
        </h1>
        <p class="text-xl text-gray-700 leading-relaxed font-light max-w-2xl">
          Localiza las tiendas cercanas para reciclar tus vapes.
        </p>
      </div>
    </section>

    <!-- Locator Section -->
    <section class="py-16 md:py-24">
      <div class="container mx-auto px-4">
        <div class="grid md:grid-cols-2 gap-8">
          <!-- List -->
          <div>
            <h2 class="text-2xl font-light mb-6 text-gray-900">Tiendas Disponibles</h2>
            <div v-if="loading" class="text-center py-8">
              <p class="text-gray-600 font-light">Cargando tiendas...</p>
            </div>
            <div v-else-if="stores.length > 0" class="max-h-96 overflow-y-auto pr-2 space-y-3">
              <div v-for="store in stores" :key="store.id" @click="selectStore(store)"
                class="p-4 border transition cursor-pointer rounded-lg" :class="selectedStore?.id === store.id
                  ? 'border-blue-600 bg-blue-50'
                  : 'border-gray-200 hover:border-gray-900'">
                <h3 class="font-light text-gray-900">{{ store.name }}</h3>
                <p class="text-sm text-gray-600 font-light">{{ store.address }}</p>
                <p v-if="store.phone" class="text-xs text-gray-500 font-light mt-1">{{ store.phone }}</p>
              </div>
            </div>
            <div v-else class="text-center py-8">
              <p class="text-gray-600 font-light">No hay tiendas disponibles</p>
            </div>
          </div>

          <!-- Map -->
          <div ref="mapContainer" class="bg-gray-100 rounded-lg h-96 overflow-hidden"></div>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted, watch, nextTick } from 'vue'
import { getSupabaseClient } from '@/services/supabase'

useHead({ title: 'Tiendas - FUMÉ' })

interface Store {
  id: string
  name: string
  address: string
  latitude: number
  longitude: number
  phone?: string
  status?: string
}

const stores = ref<Store[]>([])
const selectedStore = ref<Store | null>(null)
const loading = ref(false)
const mapContainer = ref<HTMLDivElement | null>(null)
let map: any = null
let markers: { [key: string]: any } = {}

onMounted(async () => {
  await loadStores()
  await initMap()
})

watch(selectedStore, async (newStore) => {
  if (newStore && map) {
    // Pan to selected store
    map.setView([newStore.latitude, newStore.longitude], 15)

    // Highlight marker
    Object.keys(markers).forEach((storeId) => {
      if (storeId === newStore.id) {
        markers[storeId].openPopup()
        markers[storeId].setIcon(createCustomIcon(true))
      } else {
        markers[storeId].closePopup()
        markers[storeId].setIcon(createCustomIcon(false))
      }
    })
  }
})

async function loadStores() {
  loading.value = true
  try {
    const supabase = getSupabaseClient()
    if (!supabase) {
      console.error('Supabase client not available')
      return
    }

    const { data, error } = await supabase
      .from('stores')
      .select('id, name, address, latitude, longitude, phone, status')
      .eq('status', 'active')
      .order('name', { ascending: true })

    if (error) {
      console.error('Error loading stores:', error)
      return
    }

    stores.value = data || []
    if (stores.value.length > 0) {
      selectedStore.value = stores.value[0]
    }
  } catch (err) {
    console.error('Error:', err)
  } finally {
    loading.value = false
  }
}

async function initMap() {
  // Dynamically load Leaflet
  if (!window.L) {
    const leafletLink = document.createElement('link')
    leafletLink.rel = 'stylesheet'
    leafletLink.href = 'https://cdn.jsdelivr.net/npm/leaflet@1.9.4/dist/leaflet.min.css'
    document.head.appendChild(leafletLink)

    const leafletScript = document.createElement('script')
    leafletScript.src = 'https://cdn.jsdelivr.net/npm/leaflet@1.9.4/dist/leaflet.min.js'
    leafletScript.onload = () => createMap()
    document.body.appendChild(leafletScript)
  } else {
    createMap()
  }
}

async function createMap() {
  await nextTick()

  if (!mapContainer.value) return

  // Center on first store or default location (Center America)
  const centerLat = stores.value[0]?.latitude || 15
  const centerLng = stores.value[0]?.longitude || -90

  map = window.L.map(mapContainer.value).setView([centerLat, centerLng], 13)

  window.L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
    attribution: '© OpenStreetMap contributors',
    maxZoom: 19,
  }).addTo(map)

  // Add markers for each store
  stores.value.forEach((store) => {
    const marker = window.L.marker([store.latitude, store.longitude], {
      icon: createCustomIcon(false),
    })
      .bindPopup(`<strong>${store.name}</strong><br>${store.address}`)
      .on('click', () => selectStore(store))
      .addTo(map)

    markers[store.id] = marker
  })
}

function createCustomIcon(isSelected: boolean) {
  // Create a custom SVG icon
  const svgString = `
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 40 60" width="40" height="60">
      <path d="M20 0C8.95 0 0 8.95 0 20c0 15 20 40 20 40s20-25 20-40c0-11.05-8.95-20-20-20Z" fill="${isSelected ? '#1e40af' : '#000000'}"/>
      <text x="20" y="28" font-family="Arial, sans-serif" font-size="12" font-weight="bold" fill="white" text-anchor="middle">FUMÉ</text>
    </svg>
  `

  const svgBlob = new Blob([svgString], { type: 'image/svg+xml' })
  const svgUrl = URL.createObjectURL(svgBlob)

  return window.L.icon({
    iconUrl: svgUrl,
    iconSize: [40, 60],
    iconAnchor: [20, 60],
    popupAnchor: [0, -60],
  })
}

function selectStore(store: Store) {
  selectedStore.value = store
}
</script>

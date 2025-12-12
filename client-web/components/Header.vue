<template>
  <header class="border-b border-gray-200 bg-white sticky top-0 z-50">
    <div class="container mx-auto px-4 py-4">
      <div class="flex items-center justify-between">
        <!-- Logo -->
        <NuxtLink to="/" class="text-2xl font-light text-gray-900 tracking-tight">
          FUMÉ
        </NuxtLink>

        <!-- Desktop Navigation -->
        <nav class="hidden md:flex items-center gap-8">
          <NuxtLink to="/" class="text-sm font-light text-gray-600 hover:text-gray-900 transition-colors">
            Inicio
          </NuxtLink>
          <NuxtLink to="/stores" class="text-sm font-light text-gray-600 hover:text-gray-900 transition-colors">
            Tiendas
          </NuxtLink>
          <NuxtLink to="/scan" class="text-sm font-light text-gray-600 hover:text-gray-900 transition-colors">
            Escanear
          </NuxtLink>
          <NuxtLink to="/about" class="text-sm font-light text-gray-600 hover:text-gray-900 transition-colors">
            Sobre Nosotros
          </NuxtLink>
          <NuxtLink v-if="isAuthenticated" to="/dashboard"
            class="text-sm font-light text-gray-600 hover:text-gray-900 transition-colors">
            Mi Perfil
          </NuxtLink>
        </nav>

        <!-- Auth Section -->
        <div class="flex items-center gap-4">
          <template v-if="isAuthenticated">
            <button @click="handleLogout"
              class="text-sm font-light text-gray-600 hover:text-gray-900 transition-colors">
              Cerrar Sesión
            </button>
          </template>
          <template v-else>
            <NuxtLink to="/auth/login"
              class="hidden sm:block text-sm font-light text-gray-600 hover:text-gray-900 transition-colors">
              Iniciar Sesión
            </NuxtLink>
            <NuxtLink to="/auth/register"
              class="text-sm font-light bg-gray-900 text-white px-4 py-2 rounded hover:bg-gray-800 transition-colors">
              Registrarse
            </NuxtLink>
          </template>

          <!-- Mobile Menu Button -->
          <button @click="menuOpen = !menuOpen" class="md:hidden text-gray-900">
            <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16"></path>
            </svg>
          </button>
        </div>
      </div>

      <!-- Mobile Navigation -->
      <nav v-if="menuOpen" class="md:hidden pt-4 border-t border-gray-200 mt-4">
        <div class="flex flex-col gap-4">
          <NuxtLink to="/" class="text-sm font-light text-gray-600 hover:text-gray-900">Inicio</NuxtLink>
          <NuxtLink to="/stores" class="text-sm font-light text-gray-600 hover:text-gray-900">Tiendas</NuxtLink>
          <NuxtLink to="/scan" class="text-sm font-light text-gray-600 hover:text-gray-900">Escanear</NuxtLink>
          <NuxtLink to="/about" class="text-sm font-light text-gray-600 hover:text-gray-900">Sobre Nosotros</NuxtLink>
          <NuxtLink v-if="isAuthenticated" to="/dashboard" class="text-sm font-light text-gray-600 hover:text-gray-900">
            Mi
            Perfil</NuxtLink>
          <template v-if="isAuthenticated">
            <button @click="handleLogout" class="text-left text-sm font-light text-gray-600 hover:text-gray-900">Cerrar
              Sesión</button>
          </template>
          <template v-else>
            <NuxtLink to="/auth/login" class="text-sm font-light text-gray-600 hover:text-gray-900">Iniciar Sesión
            </NuxtLink>
          </template>
        </div>
      </nav>
    </div>
  </header>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { getSupabaseClient } from '~/services/supabase'

const menuOpen = ref(false)
const isAuthenticated = ref(false)
const supabase = getSupabaseClient()

async function checkAuth() {
  if (!supabase) return
  const { data: { session } } = await supabase.auth.getSession()
  isAuthenticated.value = !!session
}

async function handleLogout() {
  if (!supabase) return
  await supabase.auth.signOut()
  isAuthenticated.value = false
  await navigateTo('/')
}

onMounted(() => {
  checkAuth()
  // Listen for auth state changes
  if (supabase) {
    supabase.auth.onAuthStateChange((event, session) => {
      isAuthenticated.value = !!session
    })
  }
})
</script>

<style scoped>
header {
  animation: slideDown 0.3s ease-out;
}

@keyframes slideDown {
  from {
    transform: translateY(-100%);
  }

  to {
    transform: translateY(0);
  }
}
</style>

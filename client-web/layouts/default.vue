<template>
  <div class="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
    <!-- Navigation Header -->
    <nav class="bg-white shadow-sm border-b">
      <div class="container mx-auto px-4">
        <div class="flex items-center justify-between h-16">
          <!-- FUMÉ Logo -->
          <NuxtLink to="/" class="flex items-center space-x-2">
            <div class="flex items-center space-x-1">
              <span class="text-2xl font-bold text-gray-900 tracking-wider">F</span>
              <span class="text-2xl font-bold text-gray-700 tracking-wider">U</span>
              <span class="text-2xl font-bold text-gray-600 tracking-wider">M</span>
              <span class="text-2xl font-bold text-blue-600 tracking-wider">É</span>
            </div>
            <!-- Smoke effect -->
            <div class="ml-2 opacity-30">
              <svg class="w-4 h-4 text-gray-400" fill="currentColor" viewBox="0 0 24 24">
                <path
                  d="M12 2C13.1 2 14 2.9 14 4C14 5.1 13.1 6 12 6C10.9 6 10 5.1 10 4C10 2.9 10.9 2 12 2ZM21 9V7L15 13L13.5 7.5C13.1 6.4 12 5.8 10.9 6.2C9.8 6.6 9.2 7.7 9.6 8.8L11.1 13.3L6.8 9H3V11H5.8L8.1 13.3L6.6 17.8C6.2 18.9 6.8 20 7.9 20.4C9 20.8 10.1 20.2 10.5 19.1L12 14.6L15.9 17.5V16.5C15.9 15.1 17.1 14 18.5 14C19.9 14 21 15.1 21 16.5S19.9 19 18.5 19H17V21H18.5C21 21 23 19 23 16.5S21 12 18.5 12C17.6 12 16.8 12.4 16.2 13L21 9Z" />
              </svg>
            </div>
          </NuxtLink>

          <!-- Navigation Links -->
          <div class="hidden md:flex items-center space-x-8">
            <NuxtLink to="/" class="text-gray-700 hover:text-blue-600 font-medium transition-colors">
              Inicio
            </NuxtLink>
            <NuxtLink to="/stores" class="text-gray-700 hover:text-blue-600 font-medium transition-colors">
              Tiendas
            </NuxtLink>
            <NuxtLink to="/rewards" class="text-gray-700 hover:text-blue-600 font-medium transition-colors">
              Recompensas
            </NuxtLink>
            <NuxtLink to="/scan" class="text-gray-700 hover:text-blue-600 font-medium transition-colors">
              Escanear
            </NuxtLink>
          </div>

          <!-- User Menu / Auth -->
          <div class="flex items-center space-x-4">
            <template v-if="user">
              <NuxtLink to="/dashboard" class="text-gray-700 hover:text-blue-600 font-medium transition-colors">
                Dashboard
              </NuxtLink>
              <NuxtLink to="/profile"
                class="flex items-center space-x-2 text-gray-700 hover:text-blue-600 transition-colors">
                <img :src="user.avatar_url || '/images/default-avatar.png'" :alt="user.full_name"
                  class="w-8 h-8 rounded-full">
                <span class="font-medium">{{ user.full_name }}</span>
              </NuxtLink>
            </template>
            <template v-else>
              <NuxtLink to="/auth/login" class="text-gray-700 hover:text-blue-600 font-medium transition-colors">
                Iniciar Sesión
              </NuxtLink>
              <NuxtLink to="/auth/register" class="btn-primary text-sm px-4 py-2">
                Registrarse
              </NuxtLink>
            </template>
          </div>

          <!-- Mobile menu button -->
          <button @click="mobileMenuOpen = !mobileMenuOpen"
            class="md:hidden p-2 rounded-md text-gray-700 hover:text-blue-600">
            <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path v-if="!mobileMenuOpen" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                d="M4 6h16M4 12h16M4 18h16" />
              <path v-else stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        <!-- Mobile Menu -->
        <div v-if="mobileMenuOpen" class="md:hidden pb-4 border-t border-gray-200 mt-4 pt-4">
          <div class="flex flex-col space-y-4">
            <NuxtLink to="/" class="text-gray-700 hover:text-blue-600 font-medium transition-colors">
              Inicio
            </NuxtLink>
            <NuxtLink to="/stores" class="text-gray-700 hover:text-blue-600 font-medium transition-colors">
              Tiendas
            </NuxtLink>
            <NuxtLink to="/rewards" class="text-gray-700 hover:text-blue-600 font-medium transition-colors">
              Recompensas
            </NuxtLink>
            <NuxtLink to="/scan" class="text-gray-700 hover:text-blue-600 font-medium transition-colors">
              Escanear
            </NuxtLink>
            <template v-if="user">
              <NuxtLink to="/dashboard" class="text-gray-700 hover:text-blue-600 font-medium transition-colors">
                Dashboard
              </NuxtLink>
              <NuxtLink to="/profile" class="text-gray-700 hover:text-blue-600 font-medium transition-colors">
                Mi Perfil
              </NuxtLink>
            </template>
            <template v-else>
              <NuxtLink to="/auth/login" class="text-gray-700 hover:text-blue-600 font-medium transition-colors">
                Iniciar Sesión
              </NuxtLink>
              <NuxtLink to="/auth/register" class="btn-primary text-sm px-4 py-2 inline-block">
                Registrarse
              </NuxtLink>
            </template>
          </div>
        </div>
      </div>
    </nav>

    <!-- Main Content -->
    <main>
      <slot />
    </main>

    <!-- Footer -->
    <footer class="bg-gray-900 text-white py-12 mt-16">
      <div class="container mx-auto px-4">
        <div class="grid md:grid-cols-4 gap-8">
          <div>
            <div class="flex items-center space-x-1 mb-4">
              <span class="text-2xl font-bold text-white tracking-wider">F</span>
              <span class="text-2xl font-bold text-gray-300 tracking-wider">U</span>
              <span class="text-2xl font-bold text-gray-400 tracking-wider">M</span>
              <span class="text-2xl font-bold text-blue-400 tracking-wider">É</span>
            </div>
            <p class="text-gray-400">
              Recicla tus vapes, gana recompensas y ayuda al planeta con cada participación.
            </p>
          </div>

          <div>
            <h3 class="font-semibold mb-4">Programa</h3>
            <ul class="space-y-2 text-gray-400">
              <li><a href="#" class="hover:text-white transition-colors">Cómo funciona</a></li>
              <li><a href="#" class="hover:text-white transition-colors">Recompensas</a></li>
              <li><a href="#" class="hover:text-white transition-colors">Tiendas participantes</a></li>
              <li><a href="#" class="hover:text-white transition-colors">Términos y condiciones</a></li>
            </ul>
          </div>

          <div>
            <h3 class="font-semibold mb-4">Soporte</h3>
            <ul class="space-y-2 text-gray-400">
              <li><a href="#" class="hover:text-white transition-colors">Centro de ayuda</a></li>
              <li><a href="#" class="hover:text-white transition-colors">Contacto</a></li>
              <li><a href="#" class="hover:text-white transition-colors">Reportar problema</a></li>
              <li><a href="#" class="hover:text-white transition-colors">FAQ</a></li>
            </ul>
          </div>

          <div>
            <h3 class="font-semibold mb-4">Síguenos</h3>
            <div class="flex space-x-4">
              <a href="#" class="text-gray-400 hover:text-white transition-colors">
                <svg class="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                  <path
                    d="M24 4.557c-.883.392-1.832.656-2.828.775 1.017-.609 1.798-1.574 2.165-2.724-.951.564-2.005.974-3.127 1.195-.897-.957-2.178-1.555-3.594-1.555-3.179 0-5.515 2.966-4.797 6.045-4.091-.205-7.719-2.165-10.148-5.144-1.29 2.213-.669 5.108 1.523 6.574-.806-.026-1.566-.247-2.229-.616-.054 2.281 1.581 4.415 3.949 4.89-.693.188-1.452.232-2.224.084.626 1.956 2.444 3.379 4.6 3.419-2.07 1.623-4.678 2.348-7.29 2.04 2.179 1.397 4.768 2.212 7.548 2.212 9.142 0 14.307-7.721 13.995-14.646.962-.695 1.797-1.562 2.457-2.549z" />
                </svg>
              </a>
              <a href="#" class="text-gray-400 hover:text-white transition-colors">
                <svg class="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                  <path
                    d="M12.017 0C5.396 0 .029 5.367.029 11.987c0 5.079 3.158 9.417 7.618 11.174-.105-.949-.199-2.403.041-3.439.219-.937 1.219-5.160 1.219-5.160s-.219-.438-.219-1.085c0-1.016.590-1.775 1.324-1.775.624 0 .925.468.925 1.028 0 .627-.399 1.565-.606 2.434-.172.729.365 1.322 1.083 1.322 1.301 0 2.301-1.373 2.301-3.353 0-1.753-1.260-2.98-3.057-2.98-2.082 0-3.306 1.562-3.306 3.176 0 .628.242 1.302.545 1.667.060.073.069.137.051.211-.056.234-.181.924-.206 1.053-.033.168-.107.202-.247.122-1.397-.651-2.273-2.694-2.273-4.330 0-3.535 2.568-6.784 7.402-6.784 3.887 0 6.912 2.771 6.912 6.476 0 3.862-2.434 6.969-5.814 6.969-1.135 0-2.204-.591-2.568-1.378l-.700 2.669c-.253.975-.938 2.197-1.396 2.944C8.672 23.761 10.292 24.001 12.017 24.001c6.624 0 11.990-5.367 11.990-11.988C24.007 5.367 18.641.001 12.017.001z" />
                </svg>
              </a>
              <a href="#" class="text-gray-400 hover:text-white transition-colors">
                <svg class="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                  <path
                    d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
                </svg>
              </a>
            </div>
          </div>
        </div>

        <div class="border-t border-gray-800 mt-8 pt-8 text-center text-gray-400">
          <p>&copy; 2025 FUMÉ. Todos los derechos reservados. | Reciclaje responsable para un futuro sostenible.</p>
        </div>
      </div>
    </footer>
  </div>
</template>

<script setup lang="ts">
const mobileMenuOpen = ref(false)
const user = ref(null) // TODO: Get from auth composable

// TODO: Add auth state management
</script>

<style scoped>
@keyframes smoke {
  0% {
    opacity: 0.3;
    transform: translateY(0);
  }

  50% {
    opacity: 0.1;
    transform: translateY(-2px);
  }

  100% {
    opacity: 0.3;
    transform: translateY(0);
  }
}

.smoke-animation {
  animation: smoke 3s ease-in-out infinite;
}
</style>
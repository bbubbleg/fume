<template>
  <div class="min-h-screen flex">
    <!-- Left Side - Form -->
    <div class="w-full lg:w-1/2 flex items-center justify-center p-8 bg-white dark:bg-gray-900">
      <div class="w-full max-w-md">
        <!-- Back to Dashboard Link -->
        <router-link to="/"
          class="inline-flex items-center text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white mb-12 transition-colors">
          <svg class="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 19l-7-7 7-7"></path>
          </svg>
          Back to dashboard
        </router-link>

        <!-- Title -->
        <div class="mb-8">
          <h1 class="text-4xl font-bold text-gray-900 dark:text-white mb-3">Sign In</h1>
          <p class="text-gray-600 dark:text-gray-400">
            Enter your email and password to sign in!
          </p>
        </div>

        <!-- Social Login Buttons -->
        <div class="flex gap-4 mb-6">
          <button type="button"
            class="flex-1 flex items-center justify-center gap-3 px-4 py-3 bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl hover:bg-gray-100 dark:hover:bg-gray-750 transition-colors text-gray-700 dark:text-gray-300 font-medium">
            <svg class="w-5 h-5" viewBox="0 0 24 24">
              <path fill="currentColor"
                d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
              <path fill="currentColor"
                d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
              <path fill="currentColor"
                d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" />
              <path fill="currentColor"
                d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" />
            </svg>
            Sign in with Google
          </button>
          <button type="button"
            class="flex items-center justify-center gap-3 px-4 py-3 bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl hover:bg-gray-100 dark:hover:bg-gray-750 transition-colors text-gray-700 dark:text-gray-300 font-medium">
            <svg class="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
              <path
                d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
            </svg>
          </button>
        </div>

        <!-- Divider -->
        <div class="relative mb-6">
          <div class="absolute inset-0 flex items-center">
            <div class="w-full border-t border-gray-200 dark:border-gray-700"></div>
          </div>
          <div class="relative flex justify-center text-sm">
            <span class="px-4 bg-white dark:bg-gray-900 text-gray-500 dark:text-gray-400">Or</span>
          </div>
        </div>

        <!-- Login Form -->
        <form @submit.prevent="handleLogin" class="space-y-5">
          <div>
            <label class="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
              Email<span class="text-red-500">*</span>
            </label>
            <input v-model="email" type="email" required placeholder="mail@example.com"
              class="w-full px-4 py-3 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-gray-900 dark:text-white placeholder-gray-400 transition-all" />
          </div>

          <div>
            <label class="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
              Password<span class="text-red-500">*</span>
            </label>
            <div class="relative">
              <input v-model="password" :type="showPassword ? 'text' : 'password'" required
                placeholder="Min. 8 characters"
                class="w-full px-4 py-3 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-gray-900 dark:text-white placeholder-gray-400 transition-all pr-12" />
              <button type="button" @click="showPassword = !showPassword"
                class="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 dark:hover:text-gray-300">
                <svg v-if="!showPassword" class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                    d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"></path>
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                    d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z">
                  </path>
                </svg>
                <svg v-else class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                    d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.88 9.88l-3.29-3.29m7.532 7.532l3.29 3.29M3 3l3.59 3.59m0 0A9.953 9.953 0 0112 5c4.478 0 8.268 2.943 9.543 7a10.025 10.025 0 01-4.132 5.411m0 0L21 21">
                  </path>
                </svg>
              </button>
            </div>
          </div>

          <div class="flex items-center justify-between">
            <label class="flex items-center cursor-pointer">
              <input v-model="rememberMe" type="checkbox"
                class="w-4 h-4 text-blue-600 bg-white dark:bg-gray-800 border-gray-300 dark:border-gray-600 rounded focus:ring-blue-500 focus:ring-2" />
              <span class="ml-2 text-sm text-gray-700 dark:text-gray-300">Keep me logged in</span>
            </label>
            <a href="#"
              class="text-sm text-blue-600 hover:text-blue-700 dark:text-blue-500 dark:hover:text-blue-400 font-medium">
              Forgot password?
            </a>
          </div>

          <button type="submit" :disabled="loading"
            class="w-full py-3 px-4 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-xl transition-colors disabled:opacity-50 disabled:cursor-not-allowed shadow-lg shadow-blue-500/30">
            <span v-if="loading" class="flex items-center justify-center">
              <svg class="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none"
                viewBox="0 0 24 24">
                <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
                <path class="opacity-75" fill="currentColor"
                  d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z">
                </path>
              </svg>
              Signing in...
            </span>
            <span v-else>Sign In</span>
          </button>

          <div v-if="error"
            class="p-4 bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-xl">
            <p class="text-sm text-red-600 dark:text-red-400">{{ error }}</p>
          </div>
        </form>

        <p class="mt-8 text-center text-sm text-gray-600 dark:text-gray-400">
          Don't have an account?
          <a href="#"
            class="text-blue-600 hover:text-blue-700 dark:text-blue-500 dark:hover:text-blue-400 font-semibold">
            Sign Up
          </a>
        </p>

        <!-- Demo Credentials Info -->
        <div class="mt-8 p-4 bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 rounded-xl">
          <p class="text-sm font-semibold text-blue-900 dark:text-blue-300 mb-2">🔐 Demo Credentials:</p>
          <div class="text-xs text-blue-800 dark:text-blue-400 space-y-1">
            <p><strong>Email:</strong> admin@fumerecycle.com</p>
            <p><strong>Password:</strong> admin123</p>
          </div>
        </div>
      </div>
    </div>

    <!-- Right Side - Branding -->
    <div
      class="hidden lg:flex lg:w-1/2 bg-gradient-to-br from-blue-600 via-blue-700 to-indigo-900 items-center justify-center p-12 relative overflow-hidden">
      <!-- Decorative circles -->
      <div class="absolute top-20 right-20 w-72 h-72 bg-blue-500/20 rounded-full blur-3xl"></div>
      <div class="absolute bottom-20 left-20 w-96 h-96 bg-indigo-500/20 rounded-full blur-3xl"></div>

      <!-- Smoke Effects -->
      <div class="absolute top-10 right-10 smoke-1">
        <svg class="w-16 h-16 text-white/20" fill="currentColor" viewBox="0 0 24 24">
          <path
            d="M12 2C13.1 2 14 2.9 14 4C14 5.1 13.1 6 12 6C10.9 6 10 5.1 10 4C10 2.9 10.9 2 12 2ZM21 9V7L15 13L13.5 7.5C13.1 6.4 12 5.8 10.9 6.2C9.8 6.6 9.2 7.7 9.6 8.8L11.1 13.3L6.8 9H3V11H5.8L8.1 13.3L6.6 17.8C6.2 18.9 6.8 20 7.9 20.4C9 20.8 10.1 20.2 10.5 19.1L12 14.6L15.9 17.5V16.5C15.9 15.1 17.1 14 18.5 14C19.9 14 21 15.1 21 16.5S19.9 19 18.5 19H17V21H18.5C21 21 23 19 23 16.5S21 12 18.5 12C17.6 12 16.8 12.4 16.2 13L21 9Z" />
        </svg>
      </div>
      <div class="absolute top-32 right-32 smoke-2">
        <svg class="w-12 h-12 text-white/15" fill="currentColor" viewBox="0 0 24 24">
          <path
            d="M12 2C13.1 2 14 2.9 14 4C14 5.1 13.1 6 12 6C10.9 6 10 5.1 10 4C10 2.9 10.9 2 12 2ZM21 9V7L15 13L13.5 7.5C13.1 6.4 12 5.8 10.9 6.2C9.8 6.6 9.2 7.7 9.6 8.8L11.1 13.3L6.8 9H3V11H5.8L8.1 13.3L6.6 17.8C6.2 18.9 6.8 20 7.9 20.4C9 20.8 10.1 20.2 10.5 19.1L12 14.6L15.9 17.5V16.5C15.9 15.1 17.1 14 18.5 14C19.9 14 21 15.1 21 16.5S19.9 19 18.5 19H17V21H18.5C21 21 23 19 23 16.5S21 12 18.5 12C17.6 12 16.8 12.4 16.2 13L21 9Z" />
        </svg>
      </div>
      <div class="absolute bottom-32 right-20 smoke-3">
        <svg class="w-20 h-20 text-white/10" fill="currentColor" viewBox="0 0 24 24">
          <path
            d="M12 2C13.1 2 14 2.9 14 4C14 5.1 13.1 6 12 6C10.9 6 10 5.1 10 4C10 2.9 10.9 2 12 2ZM21 9V7L15 13L13.5 7.5C13.1 6.4 12 5.8 10.9 6.2C9.8 6.6 9.2 7.7 9.6 8.8L11.1 13.3L6.8 9H3V11H5.8L8.1 13.3L6.6 17.8C6.2 18.9 6.8 20 7.9 20.4C9 20.8 10.1 20.2 10.5 19.1L12 14.6L15.9 17.5V16.5C15.9 15.1 17.1 14 18.5 14C19.9 14 21 15.1 21 16.5S19.9 19 18.5 19H17V21H18.5C21 21 23 19 23 16.5S21 12 18.5 12C17.6 12 16.8 12.4 16.2 13L21 9Z" />
        </svg>
      </div>

      <div class="relative z-10 text-center">
        <!-- FUMÉ Logo -->
        <div class="mb-8">
          <div class="flex items-center justify-center space-x-2 mb-4">
            <!-- F -->
            <span class="text-6xl font-bold text-white tracking-wider drop-shadow-lg">F</span>
            <!-- U -->
            <span class="text-6xl font-bold text-blue-100 tracking-wider drop-shadow-lg">U</span>
            <!-- M -->
            <span class="text-6xl font-bold text-blue-200 tracking-wider drop-shadow-lg">M</span>
            <!-- É -->
            <span class="text-6xl font-bold text-blue-300 tracking-wider drop-shadow-lg">É</span>
          </div>
        </div>

        <h2 class="text-4xl font-bold text-white mb-4">FumeRecycle</h2>
        <p class="text-xl text-blue-100 mb-2">Admin Dashboard</p>
        <p class="text-blue-200 max-w-md mx-auto">
          Manage your recycling stores, users, and rewards in one powerful platform
        </p>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { useRouter } from 'vue-router'

const router = useRouter()
const email = ref('')
const password = ref('')
const loading = ref(false)
const error = ref('')
const showPassword = ref(false)
const rememberMe = ref(false)

async function handleLogin() {
  loading.value = true
  error.value = ''

  try {
    // Demo credentials check
    if (email.value === 'admin@fumerecycle.com' && password.value === 'admin123') {
      // Placeholder: Store token and redirect
      localStorage.setItem('supabase.auth.token', 'demo-admin-token')
      router.push('/')
    } else {
      error.value = 'Invalid credentials. Please use the demo credentials shown below.'
    }
  } catch (err) {
    error.value = 'Error al iniciar sesión'
    console.error(err)
  } finally {
    loading.value = false
  }
}
</script>

<style scoped>
/* Smoke animations */
@keyframes float-smoke-1 {
  0% {
    opacity: 0.2;
    transform: translateY(0) translateX(0) rotate(0deg);
  }

  33% {
    opacity: 0.1;
    transform: translateY(-15px) translateX(5px) rotate(5deg);
  }

  66% {
    opacity: 0.15;
    transform: translateY(-5px) translateX(-3px) rotate(-3deg);
  }

  100% {
    opacity: 0.2;
    transform: translateY(0) translateX(0) rotate(0deg);
  }
}

@keyframes float-smoke-2 {
  0% {
    opacity: 0.15;
    transform: translateY(0) translateX(0) rotate(0deg);
  }

  50% {
    opacity: 0.05;
    transform: translateY(-20px) translateX(-8px) rotate(-8deg);
  }

  100% {
    opacity: 0.15;
    transform: translateY(0) translateX(0) rotate(0deg);
  }
}

@keyframes float-smoke-3 {
  0% {
    opacity: 0.1;
    transform: translateY(0) translateX(0) rotate(0deg);
  }

  25% {
    opacity: 0.05;
    transform: translateY(-10px) translateX(3px) rotate(3deg);
  }

  75% {
    opacity: 0.08;
    transform: translateY(-25px) translateX(-5px) rotate(-5deg);
  }

  100% {
    opacity: 0.1;
    transform: translateY(0) translateX(0) rotate(0deg);
  }
}

.smoke-1 {
  animation: float-smoke-1 8s ease-in-out infinite;
}

.smoke-2 {
  animation: float-smoke-2 12s ease-in-out infinite;
  animation-delay: 2s;
}

.smoke-3 {
  animation: float-smoke-3 10s ease-in-out infinite;
  animation-delay: 4s;
}
</style>

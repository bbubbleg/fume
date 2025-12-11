<template>
  <div class="relative" ref="dropdownRef">
    <button
      class="flex items-center text-gray-700 dark:text-gray-400"
      @click.prevent="toggleDropdown"
    >
      <span v-if="loading" class="mr-3 overflow-hidden rounded-full h-11 w-11 bg-gray-200 dark:bg-gray-700 animate-pulse"></span>
      <span v-else class="mr-3 overflow-hidden rounded-full h-11 w-11">
        <img 
          :key="avatarKey"
          :src="getAvatarUrl()" 
          :alt="userProfile?.full_name || 'User'"
          class="w-full h-full object-cover"
        />
      </span>

      <span v-if="loading" class="block mr-1 h-4 w-16 bg-gray-200 dark:bg-gray-700 rounded animate-pulse"></span>
      <span v-else class="block mr-1 font-medium text-theme-sm">{{ userProfile?.full_name || 'Admin' }}</span>

      <ChevronDownIcon :class="{ 'rotate-180': dropdownOpen }" />
    </button>

    <!-- Dropdown Start -->
    <div
      v-if="dropdownOpen"
      class="absolute right-0 mt-[17px] flex w-[260px] flex-col rounded-2xl border border-gray-200 bg-white p-3 shadow-theme-lg dark:border-gray-800 dark:bg-gray-dark"
    >
      <div>
        <div v-if="loading" class="space-y-2">
          <div class="h-4 bg-gray-200 dark:bg-gray-700 rounded w-32 animate-pulse"></div>
          <div class="h-3 bg-gray-200 dark:bg-gray-700 rounded w-40 animate-pulse"></div>
        </div>
        <div v-else>
          <span class="block font-medium text-gray-700 text-theme-sm dark:text-gray-400">
            {{ userProfile?.full_name || 'Administrador' }}
          </span>
          <span class="mt-0.5 block text-theme-xs text-gray-500 dark:text-gray-400">
            {{ userProfile?.email || 'admin@fumerecycle.com' }}
          </span>
          <span class="mt-1 inline-block px-2 py-1 text-xs bg-green-100 text-green-800 rounded-full dark:bg-green-900/20 dark:text-green-400">
            {{ userProfile?.role || 'Admin' }}
          </span>
        </div>
      </div>

      <ul class="flex flex-col gap-1 pt-4 pb-3 border-b border-gray-200 dark:border-gray-800">
        <li v-for="item in menuItems" :key="item.href">
          <router-link
            :to="item.href"
            class="flex items-center gap-3 px-3 py-2 font-medium text-gray-700 rounded-lg group text-theme-sm hover:bg-gray-100 hover:text-gray-700 dark:text-gray-400 dark:hover:bg-white/5 dark:hover:text-gray-300"
          >
            <!-- SVG icon would go here -->
            <component
              :is="item.icon"
              class="text-gray-500 group-hover:text-gray-700 dark:group-hover:text-gray-300"
            />
            {{ item.text }}
          </router-link>
        </li>
      </ul>
      <router-link
        to="/signin"
        @click="signOut"
        class="flex items-center gap-3 px-3 py-2 mt-3 font-medium text-gray-700 rounded-lg group text-theme-sm hover:bg-gray-100 hover:text-gray-700 dark:text-gray-400 dark:hover:bg-white/5 dark:hover:text-gray-300"
      >
        <LogoutIcon
          class="text-gray-500 group-hover:text-gray-700 dark:group-hover:text-gray-300"
        />
        Cerrar sesión
      </router-link>
    </div>
    <!-- Dropdown End -->
  </div>
</template>

<script setup>
import { UserCircleIcon, ChevronDownIcon, LogoutIcon, SettingsIcon, InfoCircleIcon } from '@/icons'
import { RouterLink, useRouter } from 'vue-router'
import { ref, onMounted, onUnmounted } from 'vue'
import { userService } from '@/services/user.service'

const router = useRouter()
const dropdownOpen = ref(false)
const dropdownRef = ref(null)
const userProfile = ref(null)
const loading = ref(true)
const avatarKey = ref(Date.now()) // Force avatar refresh

const menuItems = [
  { href: '/profile', icon: UserCircleIcon, text: 'Mi Perfil' },
  { href: '/settings', icon: SettingsIcon, text: 'Configuración' },
  { href: '/help', icon: InfoCircleIcon, text: 'Ayuda' },
]

const toggleDropdown = () => {
  dropdownOpen.value = !dropdownOpen.value
}

const closeDropdown = () => {
  dropdownOpen.value = false
}

async function loadUserProfile() {
  loading.value = true
  try {
    userProfile.value = await userService.getUserProfile()
  } catch (error) {
    console.error('Error loading user profile:', error)
  } finally {
    loading.value = false
  }
}

const signOut = async () => {
  try {
    await userService.signOut()
    router.push('/login')
  } catch (error) {
    console.error('Error signing out:', error)
  }
  closeDropdown()
}

const handleClickOutside = (event) => {
  if (dropdownRef.value && !dropdownRef.value.contains(event.target)) {
    closeDropdown()
  }
}

function getAvatarUrl() {
  // Check localStorage first for most recent upload
  const storedAvatarUrl = localStorage.getItem('user_avatar_url')
  console.log('UserMenu getAvatarUrl - localStorage avatar:', storedAvatarUrl)
  console.log('UserMenu getAvatarUrl - userProfile avatar:', userProfile.value?.avatar_url)
  
  if (storedAvatarUrl) {
    console.log('UserMenu using stored avatar URL:', storedAvatarUrl)
    // Add cache busting parameter
    const urlWithCacheBust = storedAvatarUrl + (storedAvatarUrl.includes('?') ? '&' : '?') + 'cb=' + Date.now()
    return urlWithCacheBust
  }
  
  // Fallback to profile data or default
  const fallbackUrl = userProfile.value?.avatar_url || '/images/user/owner.jpg'
  console.log('UserMenu using fallback URL:', fallbackUrl)
  return fallbackUrl
}

// Listen for storage changes to refresh avatar
function handleStorageChange(e) {
  if (e.key === 'user_avatar_url') {
    avatarKey.value = Date.now() // Force re-render
  }
}

onMounted(() => {
  document.addEventListener('click', handleClickOutside)
  window.addEventListener('storage', handleStorageChange)
  loadUserProfile()
})

onUnmounted(() => {
  document.removeEventListener('click', handleClickOutside)
  window.removeEventListener('storage', handleStorageChange)
})
</script>

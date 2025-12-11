<template>
  <AdminLayout>
    <div class="mx-auto max-w-4xl">
      <!-- Header -->
      <div class="mb-8">
        <h1 class="text-2xl font-bold text-gray-900 dark:text-white">
          Mi Perfil
        </h1>
        <p class="mt-2 text-gray-600 dark:text-gray-400">
          Gestiona tu información personal y configuración de cuenta.
        </p>
      </div>

      <div class="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <!-- Profile Card -->
        <div class="lg:col-span-1">
          <div class="bg-white dark:bg-gray-900 rounded-lg border border-gray-200 dark:border-gray-800 p-6 shadow-sm">
            <div class="text-center">
              <!-- Avatar -->
              <div class="relative mx-auto mb-4 w-24 h-24">
                <img
                  :key="avatarKey"
                  :src="getAvatarUrl()"
                  :alt="userProfile?.full_name || 'Usuario'"
                  class="w-24 h-24 rounded-full object-cover border-4 border-gray-200 dark:border-gray-700"
                />
                <button
                  @click="showAvatarModal = true"
                  class="absolute bottom-0 right-0 bg-blue-600 hover:bg-blue-700 text-white p-2 rounded-full shadow-lg transition-colors"
                >
                  <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z" />
                  </svg>
                </button>
              </div>

              <!-- User Info -->
              <h3 class="text-xl font-semibold text-gray-900 dark:text-white mb-2">
                {{ userProfile?.full_name || 'Administrador' }}
              </h3>
              <p class="text-gray-600 dark:text-gray-400 mb-2">
                {{ userProfile?.email || 'admin@fumerecycle.com' }}
              </p>
              <div class="inline-flex items-center px-3 py-1 rounded-full text-sm bg-green-100 text-green-800 dark:bg-green-900/20 dark:text-green-400">
                <div class="w-2 h-2 bg-green-500 rounded-full mr-2"></div>
                {{ userProfile?.role || 'Administrador' }}
              </div>
            </div>

            <!-- Stats -->
            <div class="mt-6 grid grid-cols-2 gap-4 text-center">
              <div class="bg-gray-50 dark:bg-gray-800 rounded-lg p-3">
                <div class="text-2xl font-bold text-gray-900 dark:text-white">{{ stats.totalSessions }}</div>
                <div class="text-sm text-gray-600 dark:text-gray-400">Sesiones</div>
              </div>
              <div class="bg-gray-50 dark:bg-gray-800 rounded-lg p-3">
                <div class="text-2xl font-bold text-gray-900 dark:text-white">{{ stats.lastLoginDays }}</div>
                <div class="text-sm text-gray-600 dark:text-gray-400">Días activo</div>
              </div>
            </div>

            <!-- Debug button (temporary) -->
            <div class="mt-4">
              <button @click="debugAvatarInfo" class="w-full px-3 py-2 text-sm bg-red-100 text-red-800 rounded-lg hover:bg-red-200 transition-colors">
                🐛 Debug Avatar Info
              </button>
            </div>
          </div>
        </div>

        <!-- Profile Form -->
        <div class="lg:col-span-2">
          <div class="bg-white dark:bg-gray-900 rounded-lg border border-gray-200 dark:border-gray-800 p-6 shadow-sm">
            <div class="flex items-center justify-between mb-6">
              <h2 class="text-lg font-semibold text-gray-900 dark:text-white">
                Información Personal
              </h2>
              <button
                @click="toggleEdit"
                class="px-4 py-2 text-sm font-medium rounded-lg transition-colors"
                :class="isEditing ? 'bg-gray-200 text-gray-700 hover:bg-gray-300 dark:bg-gray-700 dark:text-gray-300 dark:hover:bg-gray-600' : 'bg-blue-600 text-white hover:bg-blue-700'"
              >
                {{ isEditing ? 'Cancelar' : 'Editar' }}
              </button>
            </div>

            <form @submit.prevent="handleSubmit" class="space-y-6">
              <!-- Full Name -->
              <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    Nombre completo
                  </label>
                  <input
                    v-model="formData.full_name"
                    type="text"
                    :disabled="!isEditing"
                    class="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 dark:bg-gray-800 dark:text-white disabled:bg-gray-50 dark:disabled:bg-gray-800 disabled:text-gray-500"
                    placeholder="Ingresa tu nombre completo"
                  />
                </div>

                <div>
                  <label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    Email
                  </label>
                  <input
                    v-model="formData.email"
                    type="email"
                    disabled
                    class="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-gray-50 dark:bg-gray-800 dark:text-gray-400 text-gray-500"
                  />
                  <p class="mt-1 text-xs text-gray-500 dark:text-gray-400">
                    El email no se puede cambiar
                  </p>
                </div>
              </div>

              <!-- Role & Created Date -->
              <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    Rol
                  </label>
                  <input
                    :value="userProfile?.role || 'Administrador'"
                    disabled
                    class="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-gray-50 dark:bg-gray-800 dark:text-gray-400 text-gray-500"
                  />
                </div>

                <div>
                  <label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    Miembro desde
                  </label>
                  <input
                    :value="formatDate(userProfile?.created_at)"
                    disabled
                    class="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-gray-50 dark:bg-gray-800 dark:text-gray-400 text-gray-500"
                  />
                </div>
              </div>

              <!-- Last Login -->
              <div>
                <label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Último acceso
                </label>
                <input
                  :value="formatDate(userProfile?.last_sign_in) || 'Nunca'"
                  disabled
                  class="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-gray-50 dark:bg-gray-800 dark:text-gray-400 text-gray-500"
                />
              </div>

              <!-- Submit Button -->
              <div v-if="isEditing" class="flex justify-end space-x-3">
                <button
                  type="button"
                  @click="toggleEdit"
                  class="px-4 py-2 text-sm font-medium text-gray-700 bg-gray-200 hover:bg-gray-300 rounded-lg transition-colors dark:bg-gray-700 dark:text-gray-300 dark:hover:bg-gray-600"
                >
                  Cancelar
                </button>
                <button
                  type="submit"
                  :disabled="submitting"
                  class="px-4 py-2 text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 rounded-lg transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center space-x-2"
                >
                  <svg v-if="submitting" class="animate-spin -ml-1 mr-3 h-4 w-4 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                    <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
                    <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                  </svg>
                  <span>{{ submitting ? 'Guardando...' : 'Guardar cambios' }}</span>
                </button>
              </div>

              <!-- Error/Success Messages -->
              <div v-if="error" class="p-3 bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-lg">
                <p class="text-sm text-red-600 dark:text-red-400">{{ error }}</p>
              </div>
              <div v-if="success" class="p-3 bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800 rounded-lg">
                <p class="text-sm text-green-600 dark:text-green-400">{{ success }}</p>
              </div>
            </form>
          </div>
        </div>
      </div>

      <!-- Security Section -->
      <div class="mt-8">
        <div class="bg-white dark:bg-gray-900 rounded-lg border border-gray-200 dark:border-gray-800 p-6 shadow-sm">
          <h2 class="text-lg font-semibold text-gray-900 dark:text-white mb-4">
            Seguridad
          </h2>
          <div class="space-y-4">
            <div class="flex items-center justify-between p-4 bg-gray-50 dark:bg-gray-800 rounded-lg">
              <div>
                <h3 class="font-medium text-gray-900 dark:text-white">Cambiar contraseña</h3>
                <p class="text-sm text-gray-600 dark:text-gray-400">Actualiza tu contraseña regularmente por seguridad</p>
              </div>
              <button 
                @click="showPasswordModal = true"
                class="px-4 py-2 text-sm font-medium text-blue-600 hover:text-blue-700 border border-blue-600 hover:border-blue-700 rounded-lg transition-colors"
              >
                Cambiar
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Avatar Modal -->
    <div v-if="showAvatarModal" class="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div class="bg-white dark:bg-gray-900 rounded-lg p-6 w-full max-w-md mx-4">
        <h3 class="text-lg font-semibold text-gray-900 dark:text-white mb-4">Cambiar foto de perfil</h3>
        
        <div class="space-y-4">
          <!-- Current Avatar Preview -->
          <div class="text-center">
            <img
              :key="avatarKey"
              :src="getAvatarUrl()"
              :alt="userProfile?.full_name || 'Usuario'"
              class="w-24 h-24 rounded-full object-cover border-4 border-gray-200 dark:border-gray-700 mx-auto mb-2"
            />
            <p class="text-sm text-gray-600 dark:text-gray-400">Imagen actual</p>
          </div>
          
          <!-- File Upload -->
          <div>
            <label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              Seleccionar nueva imagen
            </label>
            <input
              ref="avatarInput"
              type="file"
              accept="image/jpeg,image/png,image/gif,image/webp"
              @change="handleAvatarSelect"
              class="block w-full text-sm text-gray-500 dark:text-gray-400 file:mr-4 file:py-2 file:px-4 file:rounded-lg file:border-0 file:text-sm file:font-semibold file:bg-blue-50 file:text-blue-700 hover:file:bg-blue-100 dark:file:bg-blue-900/20 dark:file:text-blue-400"
            />
            <p class="mt-1 text-xs text-gray-500 dark:text-gray-400">
              PNG, JPG, GIF o WebP. Máximo 5MB.
            </p>
          </div>
          
          <!-- Preview New Image -->
          <div v-if="avatarPreview" class="text-center">
            <img
              :src="avatarPreview"
              alt="Vista previa"
              class="w-24 h-24 rounded-full object-cover border-4 border-blue-200 dark:border-blue-700 mx-auto mb-2"
            />
            <p class="text-sm text-blue-600 dark:text-blue-400">Vista previa</p>
          </div>
          
          <!-- Error Message -->
          <div v-if="avatarError" class="p-3 bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-lg">
            <p class="text-sm text-red-600 dark:text-red-400">{{ avatarError }}</p>
          </div>
        </div>
        
        <div class="flex justify-end space-x-3 mt-6">
          <button
            @click="cancelAvatarUpload"
            :disabled="uploadingAvatar"
            class="px-4 py-2 text-sm font-medium text-gray-700 bg-gray-200 hover:bg-gray-300 rounded-lg transition-colors dark:bg-gray-700 dark:text-gray-300 dark:hover:bg-gray-600 disabled:opacity-50"
          >
            Cancelar
          </button>
          <button
            v-if="selectedAvatarFile"
            @click="uploadAvatar"
            :disabled="uploadingAvatar"
            class="px-4 py-2 text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 rounded-lg transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center space-x-2"
          >
            <svg v-if="uploadingAvatar" class="animate-spin -ml-1 mr-3 h-4 w-4 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
              <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
              <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
            </svg>
            <span>{{ uploadingAvatar ? 'Subiendo...' : 'Guardar imagen' }}</span>
          </button>
        </div>
      </div>
    </div>

    <!-- Password Modal -->
    <div v-if="showPasswordModal" class="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div class="bg-white dark:bg-gray-900 rounded-lg p-6 w-full max-w-md mx-4">
        <h3 class="text-lg font-semibold text-gray-900 dark:text-white mb-4">Cambiar contraseña</h3>
        <p class="text-sm text-gray-600 dark:text-gray-400 mb-4">
          Esta funcionalidad estará disponible próximamente.
        </p>
        <div class="flex justify-end space-x-3">
          <button
            @click="showPasswordModal = false"
            class="px-4 py-2 text-sm font-medium text-gray-700 bg-gray-200 hover:bg-gray-300 rounded-lg transition-colors dark:bg-gray-700 dark:text-gray-300 dark:hover:bg-gray-600"
          >
            Cerrar
          </button>
        </div>
      </div>
    </div>
  </AdminLayout>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { defineOptions } from 'vue'
import AdminLayout from '@/components/layout/AdminLayout.vue'
import { userService, type UserProfile } from '@/services/user.service'

defineOptions({
  name: 'ProfileView'
})

const userProfile = ref<UserProfile | null>(null)
const isEditing = ref(false)
const submitting = ref(false)
const error = ref('')
const success = ref('')
const showAvatarModal = ref(false)
const showPasswordModal = ref(false)
const selectedAvatarFile = ref<File | null>(null)
const avatarPreview = ref('')
const uploadingAvatar = ref(false)
const avatarError = ref('')
const avatarInput = ref<HTMLInputElement | null>(null)
const avatarKey = ref(Date.now()) // Force avatar refresh

const formData = ref({
  full_name: '',
  email: ''
})

const stats = ref({
  totalSessions: 0,
  lastLoginDays: 0
})

function getAvatarUrl(): string {
  // Check localStorage first for most recent upload
  const storedAvatarUrl = localStorage.getItem('user_avatar_url')
  console.log('Profile getAvatarUrl - localStorage avatar:', storedAvatarUrl)
  console.log('Profile getAvatarUrl - userProfile avatar:', userProfile.value?.avatar_url)
  
  if (storedAvatarUrl) {
    console.log('Profile using stored avatar URL:', storedAvatarUrl)
    // Add cache busting parameter
    const urlWithCacheBust = storedAvatarUrl + (storedAvatarUrl.includes('?') ? '&' : '?') + 'cb=' + Date.now()
    return urlWithCacheBust
  }
  
  // Fallback to profile data or default
  const fallbackUrl = userProfile.value?.avatar_url || '/images/user/owner.jpg'
  console.log('Profile using fallback URL:', fallbackUrl)
  return fallbackUrl
}

onMounted(async () => {
  await loadUserProfile()
})

async function loadUserProfile() {
  try {
    userProfile.value = await userService.getUserProfile()
    if (userProfile.value) {
      formData.value = {
        full_name: userProfile.value.full_name || '',
        email: userProfile.value.email
      }
      
      // Calculate stats
      try {
        const createdDate = new Date(userProfile.value.created_at)
        const now = new Date()
        if (!isNaN(createdDate.getTime())) {
          stats.value.lastLoginDays = Math.max(1, Math.floor((now.getTime() - createdDate.getTime()) / (1000 * 60 * 60 * 24)))
        } else {
          stats.value.lastLoginDays = 1
        }
        stats.value.totalSessions = Math.floor(Math.random() * 50) + 10 // Mock data for now
      } catch (error) {
        stats.value.lastLoginDays = 1
        stats.value.totalSessions = 10
      }
    }
  } catch (err) {
    error.value = 'Error al cargar el perfil'
    console.error('Error loading profile:', err)
  }
}

function toggleEdit() {
  isEditing.value = !isEditing.value
  error.value = ''
  success.value = ''
  
  if (!isEditing.value && userProfile.value) {
    // Reset form data if canceling
    formData.value = {
      full_name: userProfile.value.full_name || '',
      email: userProfile.value.email
    }
  }
}

async function handleSubmit() {
  if (!formData.value.full_name.trim()) {
    error.value = 'El nombre es obligatorio'
    return
  }

  submitting.value = true
  error.value = ''
  success.value = ''

  try {
    await userService.updateProfile({
      full_name: formData.value.full_name.trim()
    })
    
    // Update local state
    if (userProfile.value) {
      userProfile.value.full_name = formData.value.full_name.trim()
    }
    
    success.value = 'Perfil actualizado correctamente'
    isEditing.value = false
    
    // Clear success message after 3 seconds
    setTimeout(() => {
      success.value = ''
    }, 3000)
  } catch (err) {
    error.value = 'Error al actualizar el perfil'
    console.error('Error updating profile:', err)
  } finally {
    submitting.value = false
  }
}

function formatDate(dateString: string | undefined): string {
  if (!dateString) return 'No disponible'
  try {
    const date = new Date(dateString)
    if (isNaN(date.getTime())) return 'No disponible'
    return date.toLocaleDateString('es-ES', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    })
  } catch (error) {
    return 'No disponible'
  }
}

function handleAvatarSelect(event: Event) {
  const input = event.target as HTMLInputElement
  const file = input.files?.[0]
  
  if (!file) return
  
  // Validate file type
  const allowedTypes = ['image/jpeg', 'image/png', 'image/gif', 'image/webp']
  if (!allowedTypes.includes(file.type)) {
    avatarError.value = 'Por favor selecciona una imagen válida (JPG, PNG, GIF o WebP)'
    return
  }
  
  // Validate file size (5MB max)
  const maxSize = 5 * 1024 * 1024
  if (file.size > maxSize) {
    avatarError.value = 'La imagen debe ser menor a 5MB'
    return
  }
  
  avatarError.value = ''
  selectedAvatarFile.value = file
  
  // Create preview
  const reader = new FileReader()
  reader.onload = (e) => {
    avatarPreview.value = e.target?.result as string
  }
  reader.readAsDataURL(file)
}

async function uploadAvatar() {
  if (!selectedAvatarFile.value || !userProfile.value) return
  
  uploadingAvatar.value = true
  avatarError.value = ''
  
  try {
    const avatarUrl = await userService.uploadAvatar(selectedAvatarFile.value, userProfile.value.id)
    
    // Update user profile with new avatar
    await userService.updateProfile({
      avatar_url: avatarUrl
    })
    
    // Update local state
    userProfile.value.avatar_url = avatarUrl
    
    // Force reload user profile to ensure latest data
    await loadUserProfile()
    
    // Force avatar refresh in UI
    avatarKey.value = Date.now()
    
    success.value = 'Imagen de perfil actualizada correctamente'
    cancelAvatarUpload()
    
    // Clear success message after 3 seconds
    setTimeout(() => {
      success.value = ''
    }, 3000)
  } catch (err) {
    avatarError.value = err instanceof Error ? err.message : 'Error al subir la imagen'
  } finally {
    uploadingAvatar.value = false
  }
}

function cancelAvatarUpload() {
  showAvatarModal.value = false
  selectedAvatarFile.value = null
  avatarPreview.value = ''
  avatarError.value = ''
  
  // Clear file input
  if (avatarInput.value) {
    avatarInput.value.value = ''
  }
}

function debugAvatarInfo() {
  console.log('=== AVATAR DEBUG INFO ===')
  console.log('localStorage user_avatar_url:', localStorage.getItem('user_avatar_url'))
  console.log('userProfile.avatar_url:', userProfile.value?.avatar_url)
  console.log('Current getAvatarUrl() result:', getAvatarUrl())
  console.log('avatarKey.value:', avatarKey.value)
  
  // Show alert with the info
  const storedUrl = localStorage.getItem('user_avatar_url')
  alert(`Avatar Debug:
localStorage: ${storedUrl || 'null'}
userProfile: ${userProfile.value?.avatar_url || 'undefined'}
getAvatarUrl(): ${getAvatarUrl()}`)
}
</script>

<style scoped>
/* Add any custom styles if needed */
</style>
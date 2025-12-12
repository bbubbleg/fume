<template>
  <div class="min-h-screen flex items-center justify-center px-4">
    <div class="max-w-md w-full space-y-8 bg-white p-8 rounded-xl shadow-lg">
      <!-- Logo -->
      <div class="text-center">
        <div class="flex items-center justify-center space-x-1 mb-4">
          <span class="text-4xl font-bold text-gray-900 tracking-wider">F</span>
          <span class="text-4xl font-bold text-gray-700 tracking-wider">U</span>
          <span class="text-4xl font-bold text-gray-600 tracking-wider">M</span>
          <span class="text-4xl font-bold text-blue-600 tracking-wider">É</span>
        </div>
        <h2 class="text-2xl font-bold text-gray-900">Crear Cuenta</h2>
        <p class="mt-2 text-gray-600">
          Únete a FUMÉ y empieza a reciclar
        </p>
      </div>

      <!-- Form -->
      <form @submit.prevent="handleRegister" class="space-y-6">
        <div>
          <label for="fullName" class="block text-sm font-medium text-gray-700 mb-2">
            Nombre completo
          </label>
          <input id="fullName" v-model="form.fullName" type="text" required
            class="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            placeholder="Tu nombre completo" />
        </div>

        <div>
          <label for="dni" class="block text-sm font-medium text-gray-700 mb-2">
            DNI (13 dígitos)
          </label>
          <input id="dni" v-model="form.dni" type="text" required maxlength="13"
            class="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            placeholder="0000000000000" />
        </div>

        <div>
          <label for="birthdate" class="block text-sm font-medium text-gray-700 mb-2">
            Fecha de nacimiento
          </label>
          <input id="birthdate" v-model="form.birthdate" type="date" required
            class="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent" />
        </div>

        <div>
          <label for="email" class="block text-sm font-medium text-gray-700 mb-2">
            Correo electrónico
          </label>
          <input id="email" v-model="form.email" type="email" required
            class="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            placeholder="tu@email.com" />
        </div>

        <div>
          <label for="password" class="block text-sm font-medium text-gray-700 mb-2">
            Contraseña
          </label>
          <input id="password" v-model="form.password" type="password" required
            class="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            placeholder="Mínimo 6 caracteres" />
        </div>

        <div>
          <label for="confirmPassword" class="block text-sm font-medium text-gray-700 mb-2">
            Confirmar contraseña
          </label>
          <input id="confirmPassword" v-model="form.confirmPassword" type="password" required
            class="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            placeholder="Repite tu contraseña" />
        </div>

        <div class="flex items-center">
          <input id="acceptTerms" v-model="form.acceptTerms" type="checkbox" required
            class="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded" />
          <label for="acceptTerms" class="ml-2 block text-sm text-gray-700">
            Acepto los
            <a href="#" class="text-blue-600 hover:text-blue-500">términos y condiciones</a>
          </label>
        </div>

        <div>
          <button type="submit" :disabled="loading" class="w-full btn-primary py-3 flex items-center justify-center">
            <svg v-if="loading" class="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg"
              fill="none" viewBox="0 0 24 24">
              <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
              <path class="opacity-75" fill="currentColor"
                d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z">
              </path>
            </svg>
            {{ loading ? 'Creando cuenta...' : 'Crear Cuenta' }}
          </button>
        </div>

        <div v-if="error" class="bg-red-50 border border-red-200 rounded-lg p-3">
          <p class="text-sm text-red-600">{{ error }}</p>
        </div>
      </form>

      <div class="text-center">
        <p class="text-sm text-gray-600">
          ¿Ya tienes cuenta?
          <NuxtLink to="/auth/login" class="text-blue-600 hover:text-blue-500 font-medium">
            Inicia sesión aquí
          </NuxtLink>
        </p>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { supabase } from '~/services/supabase'

definePageMeta({
  layout: false
})

const form = reactive({
  fullName: '',
  dni: '',
  birthdate: '',
  email: '',
  password: '',
  confirmPassword: '',
  acceptTerms: false
})

const loading = ref(false)
const error = ref('')

function isOver21(dateString: string) {
  const birthdate = new Date(dateString)
  if (Number.isNaN(birthdate.getTime())) return false

  const today = new Date()
  let age = today.getFullYear() - birthdate.getFullYear()

  const hasHadBirthdayThisYear =
    today.getMonth() > birthdate.getMonth() ||
    (today.getMonth() === birthdate.getMonth() && today.getDate() >= birthdate.getDate())

  if (!hasHadBirthdayThisYear) {
    age -= 1
  }

  return age >= 21
}

async function handleRegister() {
  loading.value = true
  error.value = ''

  try {
    // Validate form
    if (!/^\d{13}$/.test(form.dni)) {
      throw new Error('El DNI debe tener exactamente 13 dígitos numéricos')
    }

    if (!form.birthdate) {
      throw new Error('La fecha de nacimiento es obligatoria')
    }

    if (!isOver21(form.birthdate)) {
      throw new Error('Debes ser mayor de 21 años para registrarte')
    }

    if (form.password !== form.confirmPassword) {
      throw new Error('Las contraseñas no coinciden')
    }

    if (form.password.length < 6) {
      throw new Error('La contraseña debe tener al menos 6 caracteres')
    }

    // Register user
    const { data, error: authError } = await supabase.auth.signUp({
      email: form.email,
      password: form.password,
      options: {
        data: {
          full_name: form.fullName,
          dni: form.dni,
          birthdate: form.birthdate
        }
      }
    })

    if (authError) {
      throw authError
    }

    // Create user profile
    if (data.user) {
      const { error: profileError } = await supabase
        .from('profiles')
        .insert({
          id: data.user.id,
          full_name: form.fullName,
          dni: form.dni,
          email: form.email,
          birthdate: form.birthdate,
          total_points: 0,
          status: 'active'
        })

      if (profileError) {
        console.error('Error creating profile:', profileError)
      }
    }

    // Show success message
    alert('¡Cuenta creada exitosamente! Revisa tu email para confirmar tu cuenta.')
    await navigateTo('/auth/login')
  } catch (err: any) {
    error.value = err.message || 'Error al crear la cuenta'
  } finally {
    loading.value = false
  }
}
</script>
import { ref, computed } from 'vue'
import { authService } from '@/services/auth.service'
import { supabase } from '@/services/supabase'

const user = ref<any>(null)
const session = ref<any>(null)
const loading = ref(true)

export function useAuth() {
  const isAuthenticated = computed(() => !!user.value)

  async function initialize() {
    loading.value = true
    try {
      session.value = await authService.getSession()
      user.value = session.value?.user ?? null
    } catch (error) {
      console.error('Auth initialization error:', error)
    } finally {
      loading.value = false
    }

    // Listen for auth changes
    supabase.auth.onAuthStateChange((_event, newSession) => {
      session.value = newSession
      user.value = newSession?.user ?? null
    })
  }

  async function signIn(email: string, password: string) {
    const data = await authService.signIn(email, password)
    user.value = data.user
    session.value = data.session
    return data
  }

  async function signOut() {
    await authService.signOut()
    user.value = null
    session.value = null
  }

  return {
    user,
    session,
    loading,
    isAuthenticated,
    initialize,
    signIn,
    signOut
  }
}

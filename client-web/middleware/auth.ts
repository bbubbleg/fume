import { getSupabaseClient } from '~/services/supabase'

export default defineNuxtRouteMiddleware(async (to, from) => {
  const supabase = getSupabaseClient()
  if (!supabase) {
    return navigateTo('/auth/login')
  }

  const {
    data: { session },
  } = await supabase.auth.getSession()
  if (!session) {
    return navigateTo('/auth/login')
  }
})

import { ref } from 'vue'
import { getSupabaseClient } from '~/services/supabase'

interface LandingPageContent {
  hero_image_url: string | null
  hero_alt_text: string
  problem_text_1: string
  problem_text_2: string
  solution_text_1: string
  solution_text_2: string
  rewards_text_1: string
  rewards_text_2: string
  updated_at?: string
}

const configCache = ref<LandingPageContent | null>(null)

export const useLandingPageConfig = () => {
  const getConfig = async (): Promise<LandingPageContent | null> => {
    // Return cached if available
    if (configCache.value) {
      return configCache.value
    }

    try {
      // Only run on client
      if (typeof window === 'undefined') {
        return null
      }

      const supabase = getSupabaseClient()
      if (!supabase) {
        console.warn('Supabase client not available')
        return null
      }

      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      const { data, error } = await (supabase as any)
        .from('site_content')
        .select('content, updated_at')
        .eq('page_key', 'landing')
        .single()

      if (error) {
        console.warn('Error fetching landing page content:', error)
        return null
      }

      const content = data?.content as LandingPageContent
      if (!content) {
        return null
      }

      configCache.value = { ...content, updated_at: data.updated_at }
      return configCache.value
    } catch (err) {
      console.error('Error in getConfig:', err)
      return null
    }
  }

  return { getConfig }
}

import { supabase } from './supabase'

interface LandingPageConfig {
  hero_image_url: string | null
  hero_alt_text: string
  problem_text_1: string
  problem_text_2: string
  solution_text_1: string
  solution_text_2: string
  rewards_text_1: string
  rewards_text_2: string
  updated_at: string
}

export const landingPageClientService = {
  async getConfig(): Promise<LandingPageConfig | null> {
    try {
      const { data, error } = await supabase
        .from('landing_page_config')
        .select('*')
        .eq('id', '00000000-0000-0000-0000-000000000001')
        .single()

      if (error) {
        console.warn('Error fetching landing page config:', error)
        return null
      }

      return data as LandingPageConfig
    } catch (err) {
      console.error('Error in getConfig:', err)
      return null
    }
  },
}

import { supabase } from './supabase'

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

let isSaving = false
let pendingUpdate: Partial<LandingPageContent> | null = null
let saveTimeout: NodeJS.Timeout | null = null
let configCache: LandingPageContent | null = null

const PAGE_KEY = 'landing'
// Fetch content from DB and hydrate cache
const fetchRemoteContent = async (): Promise<LandingPageContent> => {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const { data, error } = await (supabase as any)
    .from('site_content')
    .select('content, updated_at')
    .eq('page_key', PAGE_KEY)
    .single()

  if (error) {
    console.error('Error fetching landing page content:', error)
    throw error
  }

  const content = data?.content as LandingPageContent
  configCache = { ...content, updated_at: data.updated_at }
  return configCache
}

const getMergedContent = async (updates: Partial<LandingPageContent>): Promise<LandingPageContent> => {
  const current = configCache ?? (await fetchRemoteContent())
  return { ...current, ...updates }
}

const executePendingUpdate = async () => {
  if (!pendingUpdate || isSaving) return

  isSaving = true
  try {
    const updates = pendingUpdate
    pendingUpdate = null

    const merged = await getMergedContent(updates)

    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const { data, error } = await (supabase as any)
      .from('site_content')
      .upsert(
        { page_key: PAGE_KEY, content: merged },
        { onConflict: 'page_key' }
      )
      .select('content, updated_at')
      .single()

    if (error) {
      console.error('Error updating landing page content:', error)
      throw error
    }

    const content = data?.content as LandingPageContent
    configCache = { ...content, updated_at: data.updated_at }
    return configCache
  } finally {
    isSaving = false
  }
}

export const landingPageService = {
  async getConfig(): Promise<LandingPageContent> {
    if (configCache) return configCache
    return fetchRemoteContent()
  },

  // Debounced update - prevents multiple rapid saves (1 second debounce)
  async updateConfig(updates: Partial<LandingPageContent>): Promise<void> {
    pendingUpdate = { ...pendingUpdate, ...updates }

    if (saveTimeout) clearTimeout(saveTimeout)

    return new Promise((resolve) => {
      saveTimeout = setTimeout(async () => {
        await executePendingUpdate()
        resolve()
      }, 1000)
    })
  },

  // Direct update without debounce
  async updateConfigImmediate(updates: Partial<LandingPageContent>): Promise<LandingPageContent> {
    if (saveTimeout) clearTimeout(saveTimeout)
    pendingUpdate = null

    const merged = await getMergedContent(updates)

    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const { data, error } = await (supabase as any)
      .from('site_content')
      .upsert(
        { page_key: PAGE_KEY, content: merged },
        { onConflict: 'page_key' }
      )
      .select('content, updated_at')
      .single()

    if (error) {
      console.error('Error updating landing page content:', error)
      throw error
    }

    const content = data?.content as LandingPageContent
    configCache = { ...content, updated_at: data.updated_at }
    return configCache
  },

  async uploadHeroImage(file: File): Promise<string> {
    const fileName = `hero-${Date.now()}.${file.name.split('.').pop()}`
    const filePath = `landing-page/${fileName}`

    const { data, error } = await supabase.storage
      .from('landing-page-images')
      .upload(filePath, file, {
        cacheControl: '3600',
        upsert: false,
      })

    if (error) {
      console.error('Error uploading hero image:', error)
      throw error
    }

    // Get public URL
    const { data: publicData } = supabase.storage
      .from('landing-page-images')
      .getPublicUrl(data.path)

    return publicData.publicUrl
  },

  async deleteHeroImage(imageUrl: string): Promise<void> {
    // Extract file path from URL
    const pathMatch = imageUrl.match(/landing-page%2F(.+)\?/)
    if (!pathMatch) return

    const filePath = `landing-page/${decodeURIComponent(pathMatch[1])}`

    const { error } = await supabase.storage.from('landing-page-images').remove([filePath])

    if (error) {
      console.error('Error deleting hero image:', error)
      throw error
    }
  },
}

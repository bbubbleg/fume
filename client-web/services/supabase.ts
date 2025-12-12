import { createClient } from '@supabase/supabase-js'

let supabaseClient: ReturnType<typeof createClient> | null = null

export const getSupabaseClient = () => {
  if (typeof window === 'undefined') {
    // Running on server, return null
    return null
  }

  if (!supabaseClient) {
    // Use hardcoded values as fallback (from .env file)
    const url = 'https://xvvebfggpkqsewyahhre.supabase.co'
    const key =
      'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Inh2dmViZmdncGtxc2V3eWFoaHJlIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTk5Mzk1MjYsImV4cCI6MjA3NTUxNTUyNn0.K_VqUpgW9Qr_DRqtXNU3HkqYJAkpChfglTs0UYgguyI'

    if (!url || !key) {
      console.error('Missing Supabase environment variables')
      return null
    }

    supabaseClient = createClient(url, key, {
      auth: {
        autoRefreshToken: true,
        persistSession: true,
      },
    })
  }

  return supabaseClient
}

type SupabaseAuthClient = NonNullable<
  ReturnType<typeof getSupabaseClient>
>['auth']

const ensureClient = () => {
  const client = getSupabaseClient()
  if (!client) throw new Error('Supabase client not initialized')
  return client
}

// Lazy export for compatibility with client-only usage
export const supabase = {
  auth: {
    signInWithPassword: (
      credentials: Parameters<SupabaseAuthClient['signInWithPassword']>[0]
    ) => ensureClient().auth.signInWithPassword(credentials),
    signUp: (params: Parameters<SupabaseAuthClient['signUp']>[0]) =>
      ensureClient().auth.signUp(params),
    signOut: () => ensureClient().auth.signOut(),
    getSession: () => ensureClient().auth.getSession(),
  },
  from: (table: string) => ensureClient().from(table),
  storage: {
    from: (bucket: string) => ensureClient().storage.from(bucket),
  },
} as const

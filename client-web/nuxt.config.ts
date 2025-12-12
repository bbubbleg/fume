export default defineNuxtConfig({
  devtools: { enabled: true },

  // Disable SSR for client-web app
  ssr: false,

  modules: ['@nuxtjs/tailwindcss'],

  runtimeConfig: {
    // Private keys that are only available on the server
    supabase: {
      serviceKey: process.env.NUXT_SUPABASE_SERVICE_KEY || '',
    },
    // Public keys that are exposed to the client
    public: {
      supabase: {
        url:
          process.env.NUXT_PUBLIC_SUPABASE_URL ||
          'https://xvvebfggpkqsewyahhre.supabase.co',
        key:
          process.env.NUXT_PUBLIC_SUPABASE_ANON_KEY ||
          'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Inh2dmViZmdncGtxc2V3eWFoaHJlIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTk5Mzk1MjYsImV4cCI6MjA3NTUxNTUyNn0.K_VqUpgW9Qr_DRqtXNU3HkqYJAkpChfglTs0UYgguyI',
      },
      supabaseUrl:
        process.env.NUXT_PUBLIC_SUPABASE_URL ||
        'https://xvvebfggpkqsewyahhre.supabase.co',
      supabaseAnonKey:
        process.env.NUXT_PUBLIC_SUPABASE_ANON_KEY ||
        'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Inh2dmViZmdncGtxc2V3eWFoaHJlIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTk5Mzk1MjYsImV4cCI6MjA3NTUxNTUyNn0.K_VqUpgW9Qr_DRqtXNU3HkqYJAkpChfglTs0UYgguyI',
    },
  },

  app: {
    head: {
      title: 'FUMÉ - Recicla y Gana',
      meta: [
        { charset: 'utf-8' },
        { name: 'viewport', content: 'width=device-width, initial-scale=1' },
        {
          name: 'description',
          content:
            'Recicla tus vapes con FUMÉ, gana recompensas y cuida el planeta',
        },
      ],
      link: [{ rel: 'icon', type: 'image/x-icon', href: '/favicon.ico' }],
    },
  },

  compatibilityDate: '2024-11-01',
})

// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  devtools: { enabled: true },
 modules: [
    '@nuxtjs/tailwindcss',
    '@nuxtjs/google-fonts', // [TAMBAH INI]
    '@nuxt/icon'            // [TAMBAH INI]
  ],

  // Konfigurasi Google Fonts
  googleFonts: {
    families: {
      'Manrope': [400, 500, 600, 700], // Font modern & bersih
    },
    display: 'swap',
    prefetch: true,
    preconnect: true,
  },
})

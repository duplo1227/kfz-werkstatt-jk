// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: '2025-01-01',
  devtools: { enabled: false },

  modules: ['@nuxtjs/tailwindcss', '@nuxt/image'],

  css: [
    // Self-hosted fonts (no request to fonts.googleapis.com – GDPR)
    '@fontsource/barlow-condensed/latin-600.css',
    '@fontsource/barlow-condensed/latin-700.css',
    '@fontsource/inter/latin-400.css',
    '@fontsource/inter/latin-500.css',
    '@fontsource/inter/latin-600.css',
    '@fontsource/inter/latin-400-italic.css',
    '~/assets/css/main.css',
  ],

  tailwindcss: {
    cssPath: false, // Tailwind directives live in assets/css/main.css
    viewer: false,
  },

  image: {
    format: ['avif', 'webp'],
  },

  app: {
    head: {
      htmlAttrs: { lang: 'de', class: 'scroll-smooth motion-reduce:scroll-auto' },
      charset: 'utf-8',
      viewport: 'width=device-width, initial-scale=1',
      meta: [
        { name: 'theme-color', content: '#1F2328' },
        { name: 'format-detection', content: 'telephone=no' },
      ],
      link: [
        { rel: 'icon', type: 'image/svg+xml', href: '/favicon.svg' },
      ],
    },
  },

  runtimeConfig: {
    // Server-only. Set via .env / environment: NUXT_SMTP_HOST, NUXT_SMTP_PORT, …
    smtpHost: '',
    smtpPort: '587',
    smtpSecure: 'false',
    smtpUser: '',
    smtpPass: '',
    mailFrom: '',
    mailTo: '',
    public: {
      // NUXT_PUBLIC_SITE_URL, e.g. https://www.kfz-kotlowski.de (no trailing slash)
      siteUrl: 'https://www.example.de',
    },
  },

  nitro: {
    preset: 'node-server',
    prerender: {
      // Static HTML for all pages; only /api/contact runs on the server.
      routes: ['/', '/impressum', '/datenschutz', '/sitemap.xml', '/robots.txt'],
      crawlLinks: false,
    },
  },
})

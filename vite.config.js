import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { VitePWA } from 'vite-plugin-pwa'

export default defineConfig({
  plugins: [
    react(),
    VitePWA({
      registerType: 'autoUpdate',
      strategies: 'injectManifest',
      srcDir: 'src',
      filename: 'sw.js',
      injectRegister: 'auto',
      manifest: {
        name: 'Daniel & Gabriela 💕',
        short_name: 'D & G',
        description: 'Um presente especial com nossa história, música e memórias.',
        theme_color: '#0a0508',
        background_color: '#0a0508',
        display: 'standalone',
        orientation: 'portrait-primary',
        lang: 'pt-BR',
        start_url: '/',
        scope: '/',
        categories: ['lifestyle'],
        icons: [
          {
            src: '/icone.png',
            sizes: '512x512',
            type: 'image/png',
            purpose: 'any',
          },
          {
            src: '/icone.png',
            sizes: '512x512',
            type: 'image/png',
            purpose: 'maskable',
          },
          {
            src: '/icone.svg',
            sizes: 'any',
            type: 'image/svg+xml',
            purpose: 'any',
          },
          {
            src: '/favicon.svg',
            sizes: 'any',
            type: 'image/svg+xml',
            purpose: 'any',
          },
        ],
        shortcuts: [
          {
            name: 'Ouvir música',
            short_name: 'Música',
            description: 'Ir direto para a nossa música',
            url: '/?s=music',
            icons: [{ src: '/icone.png', sizes: '192x192', type: 'image/png' }],
          },
          {
            name: 'Ler carta',
            short_name: 'Carta',
            description: 'Abrir a cartinha especial',
            url: '/?s=letter',
            icons: [{ src: '/icone.png', sizes: '192x192', type: 'image/png' }],
          },
        ],
      },
      devOptions: {
        enabled: true,
        type: 'module',
      },
    }),
  ],
  build: {
    rollupOptions: {
      output: {
        manualChunks: {
          motion: ['framer-motion'],
          lenis: ['lenis'],
        },
      },
    },
  },
})

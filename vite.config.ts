import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { VitePWA } from 'vite-plugin-pwa'

export default defineConfig({
  build: { rollupOptions: { output: {
    assetFileNames: asset => asset.names.includes('ind.traineddata.gz')
      ? 'ocr/ind-v1/ind.traineddata.gz' : 'assets/[name]-[hash][extname]',
  } } },
  plugins: [react(), VitePWA({
    injectRegister: null,
    useCredentials: true,
    manifest: {
      name: 'PocketPulse',
      short_name: 'PocketPulse',
      description: 'Catatan keuangan dan budget pribadi',
      lang: 'id',
      theme_color: '#f6f7f2',
      background_color: '#f6f7f2',
      display: 'standalone',
      icons: [
        { src: '/icon-192.png', sizes: '192x192', type: 'image/png' },
        { src: '/icon-512.png', sizes: '512x512', type: 'image/png', purpose: 'any maskable' },
      ],
    },
    workbox: {
      importScripts: ['/push-reminders.js'],
      globPatterns: ['**/*.{js,css,html}'],
      globIgnores: ['**/tesseract-core-*.js'],
      runtimeCaching: [{
        urlPattern: ({ url, sameOrigin }) => sameOrigin && /\/(?:tesseract-core-[^/]+\.js|ind\.traineddata\.gz)$/.test(url.pathname),
        handler: 'CacheFirst',
        options: { cacheName: 'statement-ocr', expiration: { maxEntries: 4 } },
      }],
      cleanupOutdatedCaches: true,
      clientsClaim: true,
    },
  })],
})

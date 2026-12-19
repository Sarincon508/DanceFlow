import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vitest/config'
import { VitePWA } from 'vite-plugin-pwa'

export default defineConfig({
  plugins: [
    react(),
    tailwindcss(),
    VitePWA({
      registerType: 'autoUpdate',
      manifest: {
        name: 'Bailando con la Tía',
        short_name: 'La Tía',
        description: 'Entrenamiento de baile privado con visión artificial local.',
        theme_color: '#7c3aed',
        background_color: '#09090b',
        display: 'standalone',
        lang: 'es',
        icons: [{ src: '/favicon.svg', sizes: 'any', type: 'image/svg+xml', purpose: 'any maskable' }],
      },
      workbox: { globPatterns: ['**/*.{js,css,html,svg,woff2,wasm,task}'], maximumFileSizeToCacheInBytes: 20 * 1024 * 1024 },
    }),
  ],
  test: {
    environment: 'jsdom',
    setupFiles: './src/test/setup.ts',
    // Playwright owns browser specs; Vitest runs only the deterministic unit suite.
    exclude: ['e2e/**', 'node_modules/**', 'dist/**'],
    coverage: { provider: 'v8', reporter: ['text', 'html'] },
  },
})

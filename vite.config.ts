import { defineConfig } from 'vitest/config'
import react from '@vitejs/plugin-react'
import { VitePWA } from 'vite-plugin-pwa'

export default defineConfig({
  plugins: [
    react(),
    VitePWA({
      registerType: 'autoUpdate',
      includeAssets: ['fruit/*.webp', 'icon.svg'],
      manifest: {
        name: 'Lembra',
        short_name: 'lembra',
        description: 'Remember what moved you.',
        theme_color: '#09090a',
        background_color: '#09090a',
        display: 'standalone',
        icons: [{ src: 'icon.svg', sizes: 'any', type: 'image/svg+xml', purpose: 'any maskable' }],
      },
      workbox: { globPatterns: ['**/*.{js,css,html,woff2,webp,svg}'] },
    }),
  ],
  test: {
    include: ['src/**/*.test.ts'],
  },
})

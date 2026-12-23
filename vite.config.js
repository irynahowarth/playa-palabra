import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { VitePWA } from 'vite-plugin-pwa'

export default defineConfig({
  base: './', // works at any web address, also inside a folder such as name.github.io/playa-palabra/
  // Lets the iPad open the game by the Mac's name, e.g. http://my-mac.local:4180
  preview: { allowedHosts: ['.local'] },
  plugins: [
    react(),
    VitePWA({
      registerType: 'autoUpdate',
      // Everything, including all the audio, is stored on the iPad.
      workbox: { globPatterns: ['**/*.{js,css,html,svg,png,woff2,mp3}'] },
      manifest: {
        name: 'Playa Palabra',
        short_name: 'Playa Palabra',
        description: 'A Spanish word game by the sea',
        lang: 'en',
        display: 'fullscreen',
        orientation: 'landscape',
        background_color: '#3fb4ee',
        theme_color: '#3fb4ee',
        icons: [
          { src: 'icon-192.png', sizes: '192x192', type: 'image/png' },
          { src: 'icon-512.png', sizes: '512x512', type: 'image/png' },
          { src: 'icon-512.png', sizes: '512x512', type: 'image/png', purpose: 'maskable' },
        ],
      },
    }),
  ],
})

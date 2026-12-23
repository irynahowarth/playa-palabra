import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { VitePWA } from 'vite-plugin-pwa'
import { readdirSync, readFileSync } from 'node:fs'

// All the audio in one file, so the offline copy is saved in seconds. Saving
// 900 files one by one took minutes. Layout: header length, header, mp3s,
// where the header is { id: [start, length] }.
const audioPack = {
  name: 'audio-pack',
  apply: 'build',
  generateBundle() {
    const index = {}, files = []
    let at = 0
    for (const f of readdirSync('public/audio').filter((f) => f.endsWith('.mp3')).sort()) {
      const data = readFileSync(`public/audio/${f}`)
      index[f.slice(0, -4)] = [at, data.length]
      files.push(data)
      at += data.length
    }
    const header = Buffer.from(JSON.stringify(index)), size = Buffer.alloc(4)
    size.writeUInt32LE(header.length)
    this.emitFile({ type: 'asset', fileName: 'audio.pack', source: Buffer.concat([size, header, ...files]) })
  },
}

export default defineConfig({
  base: './', // works at any web address, also inside a folder such as name.github.io/playa-palabra/
  // Lets the iPad open the game by the Mac's name, e.g. http://my-mac.local:4180
  preview: { allowedHosts: ['.local'] },
  plugins: [
    react(),
    audioPack,
    VitePWA({
      registerType: 'autoUpdate',
      // Everything, including all the audio, is stored on the iPad.
      workbox: { globPatterns: ['**/*.{js,css,html,svg,png,woff2,pack}'], maximumFileSizeToCacheInBytes: 40e6 },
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

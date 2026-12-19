import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { galleryPlugin } from './scripts/gallery-plugin.mjs'

export default defineConfig({
  plugins: [react(), tailwindcss(), galleryPlugin()],
})

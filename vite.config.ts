import react from '@vitejs/plugin-react'
import svgr from 'vite-plugin-svgr'
import path from 'path'
import { defineConfig } from 'vite'
import { fileURLToPath } from 'url'

const __dirname = path.dirname(fileURLToPath(import.meta.url))

// https://vite.dev/config/
export default defineConfig({
  // base: '/halsa-forhelamanniskan/', // keep disabled when using Strato's domain
  plugins: [react(), svgr()],
  resolve: {
    alias: {
      "@": path.resolve(__dirname, 'src'),
    }
  }
})

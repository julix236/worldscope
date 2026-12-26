import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

const france24Proxy = {
  target: 'https://www.france24.com',
  changeOrigin: true,
  secure: true,
  rewrite: () => '/fr/rss',
}

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  server: { proxy: { '/api/news/france24': france24Proxy } },
  preview: { proxy: { '/api/news/france24': france24Proxy } },
})

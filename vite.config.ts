import { fileURLToPath } from 'node:url'
import react from '@vitejs/plugin-react'
import { defineConfig, type Connect, type Plugin } from 'vite'
import { handleApi } from './server/api.ts'

const middleware: Connect.NextHandleFunction = (request, response, next) => {
  handleApi(request, response).then((handled) => {
    if (!handled) next()
  }, next)
}

const api: Plugin = {
  name: 'worldscope-api',
  configureServer: (server) => void server.middlewares.use(middleware),
  configurePreviewServer: (server) => void server.middlewares.use(middleware),
}

const unused = fileURLToPath(new URL('./src/features/world/unusedGlobeDeps.ts', import.meta.url))

export default defineConfig({
  plugins: [react(), api],
  resolve: { alias: { 'three/webgpu': unused, 'three/tsl': unused, 'h3-js': unused } },
})

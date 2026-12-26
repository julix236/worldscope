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

export default defineConfig({ plugins: [react(), api] })

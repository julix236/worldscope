import { readFile, stat } from 'node:fs/promises'
import { createServer, type IncomingMessage, type ServerResponse } from 'node:http'
import { extname, resolve, sep } from 'node:path'
import { handleApi, send } from './api.ts'

const root = resolve(import.meta.dirname, '../dist')
const port = Number(process.env.PORT ?? 8787)
const host = process.env.HOST ?? '127.0.0.1'

const types: Record<string, string> = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.geojson': 'application/geo+json; charset=utf-8',
  '.webmanifest': 'application/manifest+json; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.webp': 'image/webp',
  '.ico': 'image/x-icon',
  '.woff2': 'font/woff2',
  '.txt': 'text/plain; charset=utf-8',
}
const binary = new Set(['.png', '.jpg', '.webp', '.ico', '.woff2'])

// Les images viennent de dizaines de médias et de serveurs de tuiles : tout HTTPS est admis, pour les images seulement.
// connect-src couvre les polices : le service worker les relit avec fetch.
const csp = [
  "default-src 'self'",
  "script-src 'self'",
  "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com",
  "font-src 'self' data: https://fonts.gstatic.com",
  "img-src 'self' data: blob: https:",
  "connect-src 'self' data: blob: https://fonts.googleapis.com https://fonts.gstatic.com",
  "worker-src 'self' blob:",
  "manifest-src 'self'",
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  "frame-ancestors 'none'",
].join('; ')

const securityHeaders: Record<string, string> = {
  'Content-Security-Policy': csp,
  'Referrer-Policy': 'strict-origin-when-cross-origin',
  'X-Frame-Options': 'DENY',
  'Cross-Origin-Opener-Policy': 'same-origin',
  'Permissions-Policy': 'camera=(), microphone=(), geolocation=(), payment=()',
}

function cacheControl(path: string) {
  // Noms hachés par Vite : jamais modifiés.
  if (path.startsWith('/assets/')) return 'public, max-age=31536000, immutable'
  if (path.startsWith('/geo/') || /\.(png|jpg|webp|ico|woff2)$/.test(path)) return 'public, max-age=86400'
  // HTML, service worker et manifeste : revalidés à chaque fois, sinon une mise à jour resterait bloquée.
  return 'no-cache'
}

export function resolvePath(pathname: string) {
  let decoded: string
  try {
    decoded = decodeURIComponent(pathname)
  } catch {
    return null
  }
  if (decoded.includes('\0')) return null
  const file = resolve(root, `.${sep}${decoded}`)
  return file === root || file.startsWith(root + sep) ? file : null
}

const isFile = async (path: string) => (await stat(path).catch(() => null))?.isFile() ?? false

async function serveStatic(request: IncomingMessage, response: ServerResponse) {
  const text = types['.txt']
  if (request.method !== 'GET' && request.method !== 'HEAD') {
    response.setHeader('Allow', 'GET, HEAD')
    return send(request, response, 405, text, 'Méthode non autorisée')
  }
  const pathname = (request.url ?? '/').split(/[?#]/)[0]
  const wanted = resolvePath(pathname)
  if (!wanted) return send(request, response, 400, text, 'Chemin invalide')
  let file = wanted
  let served = pathname
  if (!(await isFile(file))) {
    // Un fichier absent reste un 404 ; seules les routes de l'application retombent sur index.html.
    if (extname(pathname) || pathname.startsWith('/assets/')) return send(request, response, 404, text, 'Introuvable')
    file = resolve(root, 'index.html')
    served = '/index.html'
    if (!(await isFile(file))) return send(request, response, 503, text, 'Build absent : lancer npm run build')
  }
  const extension = extname(file)
  if (binary.has(extension)) request.headers['accept-encoding'] = ''
  await send(request, response, 200, types[extension] ?? 'application/octet-stream', await readFile(file), {
    'Cache-Control': cacheControl(served),
  })
}

if (import.meta.main) {
  const server = createServer((request, response) => {
    for (const [name, value] of Object.entries(securityHeaders)) response.setHeader(name, value)
    handleApi(request, response)
      .then((handled) => (handled ? undefined : serveStatic(request, response)))
      .catch((error: unknown) => {
        console.error(error)
        if (response.headersSent) response.destroy()
        else response.writeHead(500).end()
      })
  })
  server.requestTimeout = 30_000

  server.listen(port, host, () => console.log(`WorldScope : http://${host}:${port}`))

  for (const signal of ['SIGINT', 'SIGTERM'] as const)
    process.once(signal, () => {
      server.close(() => process.exit(0))
      server.closeAllConnections()
    })
}

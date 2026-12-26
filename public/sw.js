const VERSION = 'worldscope-v2'
const SHELL = `${VERSION}-shell`
const RUNTIME = `${VERSION}-runtime`
const API = `${VERSION}-api`
const API_MAX_ENTRIES = 60
const RUNTIME_MAX_ENTRIES = 120

const PRECACHE = ['/', '/manifest.webmanifest', '/favicon.svg', '/icon-192.png', '/icon-512.png']

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches
      .open(SHELL)
      .then((cache) => cache.addAll(PRECACHE))
      .then(() => self.skipWaiting()),
  )
})

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) => Promise.all(keys.filter((key) => !key.startsWith(VERSION)).map((key) => caches.delete(key))))
      .then(() => self.clients.claim()),
  )
})

async function trim(cacheName, max) {
  const cache = await caches.open(cacheName)
  const keys = await cache.keys()
  await Promise.all(keys.slice(0, Math.max(0, keys.length - max)).map((key) => cache.delete(key)))
}

const offlineJson = () =>
  new Response(JSON.stringify({ error: 'Hors ligne : aucune donnée en cache pour cette requête.' }), {
    status: 503,
    headers: { 'Content-Type': 'application/json' },
  })

async function networkFirst(request, cacheName, fallback) {
  const cache = await caches.open(cacheName)
  try {
    const response = await fetch(request)
    if (response.ok) {
      const etag = response.headers.get('etag')
      // Inutile de réécrire plusieurs Mo sur le disque quand rien n'a changé.
      if (!etag || (await cache.match(request))?.headers.get('etag') !== etag) {
        cache.put(request, response.clone())
        if (cacheName === API) trim(API, API_MAX_ENTRIES)
      }
    }
    return response
  } catch {
    return (await cache.match(request)) ?? (await fallback?.()) ?? Response.error()
  }
}

async function cacheFirst(request, cacheName) {
  const cache = await caches.open(cacheName)
  const cached = await cache.match(request)
  if (cached) return cached
  const response = await fetch(request)
  if (response.ok) {
    await cache.put(request, response.clone())
    trim(cacheName, RUNTIME_MAX_ENTRIES)
  }
  return response
}

async function staleWhileRevalidate(request, cacheName) {
  const cache = await caches.open(cacheName)
  const cached = await cache.match(request)
  const refresh = fetch(request)
    .then((response) => {
      if (response.ok || response.type === 'opaque') cache.put(request, response.clone())
      return response
    })
    .catch(() => undefined)
  return cached ?? (await refresh) ?? Response.error()
}

self.addEventListener('message', (event) => {
  if (event.data?.type !== 'CACHE') return
  const urls = event.data.urls.filter((url) => url.startsWith(`${self.location.origin}/`))
  const add = async (name, prefix) => {
    const cache = await caches.open(name)
    await Promise.allSettled(
      urls.filter((url) => new URL(url).pathname.startsWith(prefix)).map((url) => cache.add(url)),
    )
  }
  event.waitUntil(Promise.all([add(RUNTIME, '/assets/'), add(SHELL, '/geo/')]))
})

self.addEventListener('fetch', (event) => {
  const { request } = event
  if (request.method !== 'GET') return
  const url = new URL(request.url)

  if (url.origin === self.location.origin) {
    if (url.pathname.startsWith('/api/')) {
      event.respondWith(networkFirst(request, API, offlineJson))
    } else if (request.mode === 'navigate') {
      event.respondWith(networkFirst(request, SHELL, async () => (await caches.match('/')) ?? Response.error()))
    } else if (url.pathname.startsWith('/assets/')) {
      event.respondWith(cacheFirst(request, RUNTIME))
    } else {
      event.respondWith(staleWhileRevalidate(request, SHELL))
    }
  }
})

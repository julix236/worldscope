import { createServer, type Server } from 'node:http'
import type { AddressInfo } from 'node:net'
import { afterAll, beforeAll, describe, expect, it, vi } from 'vitest'
import { allow, handleApi } from './api.ts'
import { cached, fetchText, throttle, track } from './http.ts'
import { resolvePath } from './index.ts'
import { parseCodes, parseFilter } from './params.ts'

let server: Server
let base: string
beforeAll(async () => {
  server = createServer(async (request, response) => {
    if (!(await handleApi(request, response))) response.writeHead(418).end()
  })
  await new Promise<void>((done) => server.listen(0, '127.0.0.1', done))
  base = `http://127.0.0.1:${(server.address() as AddressInfo).port}`
})
afterAll(() => void server.close())

describe('routes', () => {
  it.each([
    ['/api/countries/F1', 400],
    ['/api/countries/FRA%2F..', 400],
    ['/api/compare', 400],
    ['/api/compare?iso3=FRA,XX', 400],
    ['/api/compare?iso3=AAA,BBB,CCC,DDD,EEE,FFF,GGG,HHH', 400],
    ['/api/feed.xml?country=France', 400],
    ['/api/feed.xml?category=Sport', 400],
    ['/api/inconnu', 404],
    ['/api/health', 200],
    ['/apixyz', 418],
  ])('%s répond %i', async (path, status) => {
    const response = await fetch(base + path)
    expect(response.status).toBe(status)
    if (status >= 400 && status !== 418) expect(await response.json()).toEqual({ error: expect.any(String) })
  })

  it('refuse les autres méthodes et revalide par ETag', async () => {
    expect((await fetch(`${base}/api/news`, { method: 'POST' })).status).toBe(405)
    const wrong = await fetch(`${base}/api/health`)
    expect(wrong.headers.get('cache-control')).toBe('no-store')
    expect(wrong.headers.get('etag')).toBeTruthy()
  })
})

it('valide et normalise les paramètres', () => {
  expect(parseCodes('fra,DEU,fra')).toEqual(['FRA', 'DEU'])
  expect(parseFilter(new URLSearchParams('country=ukr&category=Sécurité'))).toEqual({
    country: 'UKR',
    category: 'Sécurité',
  })
})

it('limite le débit par adresse puis recharge', () => {
  const now = Date.now()
  let accepted = 0
  while (allow('test', now)) accepted++
  expect(accepted).toBe(60)
  expect(allow('autre', now)).toBe(true)
  expect(allow('test', now + 1000)).toBe(true)
})

it('résout les fichiers sans sortir de dist', () => {
  expect(resolvePath('/assets/a.js')).toMatch(/dist\/assets\/a\.js$/)
  for (const path of ['/../package.json', '/%2e%2e/package.json', '/..%2f..%2fetc/passwd', '/%', '/a%00.js'])
    expect(resolvePath(path)).toBeNull()
})

it('cache : une seule requête en vol, valeur périmée servie, panne tolérée', async () => {
  vi.useFakeTimers({ toFake: ['Date'] })
  const load = vi.fn(async () => load.mock.calls.length)
  expect(await Promise.all([cached('k', 1000, load), cached('k', 1000, load)])).toEqual([1, 1])
  vi.advanceTimersByTime(2000)
  expect(await cached('k', 1000, load)).toBe(1)
  await new Promise((done) => setImmediate(done))
  expect(await cached('k', 1000, load)).toBe(2)

  const failing = vi.fn(async () => Promise.reject(new Error('panne')))
  vi.advanceTimersByTime(2000)
  expect(await cached('k', 1000, failing, 0)).toBe(2)
  expect(await cached('k', 1000, failing, 0)).toBe(2)
  expect(failing).toHaveBeenCalledTimes(1)
  await expect(cached('vide', 1000, failing)).rejects.toThrow('panne')
  vi.useRealTimers()
  const { value, status } = await track({ id: 'x', name: 'X', url: 'https://x' }, failing)
  expect(value).toBeUndefined()
  expect(status).toMatchObject({ ok: false, error: 'panne' })
})

it('fetchText réessaie après une panne, pas après une erreur 4xx', async () => {
  let calls = 0
  const flaky = createServer((request, response) => {
    calls++
    response.writeHead(request.url === '/absent' ? 404 : calls === 1 ? 503 : 200).end('ok')
  })
  await new Promise<void>((done) => flaky.listen(0, '127.0.0.1', done))
  const root = `http://127.0.0.1:${(flaky.address() as AddressInfo).port}`
  try {
    expect(await fetchText(root, { retries: 1 })).toBe('ok')
    calls = 0
    await expect(fetchText(`${root}/absent`, { retries: 1 })).rejects.toThrow('HTTP 404')
    expect(calls).toBe(1)
  } finally {
    flaky.close()
  }
})

it('fetchText respecte Retry-After quand l’attente est acceptée', async () => {
  let calls = 0
  const limited = createServer((_, response) => {
    calls++
    if (calls % 2) response.writeHead(429, { 'Retry-After': '1' }).end()
    else response.end('ok')
  })
  await new Promise<void>((done) => limited.listen(0, '127.0.0.1', done))
  const root = `http://127.0.0.1:${(limited.address() as AddressInfo).port}`
  try {
    await expect(fetchText(root)).rejects.toThrow('HTTP 429')
    calls = 0
    throttle.maxWait = 5_000
    const start = performance.now()
    expect(await fetchText(root)).toBe('ok')
    expect(performance.now() - start).toBeGreaterThan(900)
  } finally {
    throttle.maxWait = 0
    limited.close()
  }
})

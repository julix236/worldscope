import { afterEach, beforeEach, expect, it, vi } from 'vitest'
import { pack } from './pack.ts'

const env = { DATA_URL: 'https://data.test/' }
let files: Record<string, Uint8Array | string>
let get: (path: string, method?: string, headers?: Record<string, string>) => Promise<Response>

const publish = (name: string, entries: Record<string, unknown>) => {
  const { index, blob } = pack(
    name,
    Object.fromEntries(Object.entries(entries).map(([key, value]) => [key, JSON.stringify(value)])),
  )
  files[`${name}.json`] = JSON.stringify(index)
  files[index.blob] = blob
}

beforeEach(async () => {
  files = {}
  publish('live', { countries: [{ iso3: 'FRA' }, { iso3: 'DEU' }] })
  vi.stubGlobal('fetch', async (url: string, init?: { headers: { Range: string } }) => {
    const file = files[url.slice(env.DATA_URL.length)]
    if (!file) return new Response('', { status: 404 })
    if (typeof file === 'string') return new Response(file)
    const [start, end] = init!.headers.Range.slice(6).split('-').map(Number)
    return new Response(file.slice(start, end + 1), { status: 206 })
  })
  vi.resetModules()
  const worker = (await import('./worker.ts')).default
  get = (path, method = 'GET', headers) =>
    worker.fetch(new Request(`https://site.test${path}`, { method, headers }), env)
})
afterEach(() => {
  vi.unstubAllGlobals()
  vi.useRealTimers()
})

it('annonce des fiches en préparation avant la première publication', async () => {
  const response = await get('/api/countries/FRA')
  expect(response.status).toBe(503)
  expect(((await response.json()) as { error: string }).error).toContain('en cours de préparation')
})

it('mêmes codes que le serveur Node, et comparaison possible sans une des fiches', async () => {
  publish('countries', { 'detail:FRA': { ok: 1 }, 'series:FRA': { country: { iso3: 'FRA' }, indicators: [1] } })
  const statuses: [string, number][] = [
    ['/api/countries/fra', 200],
    ['/api/countries/DEU', 503],
    ['/api/countries/ZZZ', 404],
    ['/api/countries/F1', 400],
    ['/api/compare?iso3=FRA,ZZZ', 404],
    ['/api/compare', 400],
    ['/api/feed.xml?category=Sport', 400],
    ['/api/feed.xml?country=FRA', 200],
    ['/api', 404],
    ['/assets/ancien.js', 404],
    ['/page', 302],
  ]
  for (const [path, status] of statuses) expect([path, (await get(path)).status]).toEqual([path, status])
  expect(await (await get('/api/compare?iso3=FRA,DEU')).json()).toEqual({
    countries: [
      { country: { iso3: 'FRA' }, indicators: [1] },
      { country: { iso3: 'DEU' }, indicators: [] },
    ],
  })
  expect((await get('/api/news', 'POST')).headers.get('allow')).toBe('GET, HEAD')
})

it('garde l’ancien index si GitHub ne répond plus', async () => {
  expect((await get('/api/countries')).status).toBe(200)
  vi.useFakeTimers({ now: Date.now() + 120_000, toFake: ['Date'] })
  delete files['live.json']
  expect((await get('/api/countries')).status).toBe(200)
})

it('répond 304 sans relire les données quand l’ETag correspond', async () => {
  const first = await get('/api/countries')
  const tag = first.headers.get('ETag')!
  const spy = vi.fn(fetch)
  vi.stubGlobal('fetch', spy)
  const again = await get('/api/countries', 'GET', { 'If-None-Match': `W/${tag}` })
  expect(again.status).toBe(304)
  expect(spy).not.toHaveBeenCalled()
})

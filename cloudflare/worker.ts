import type { CountrySummary } from '../src/api/types.ts'
import { HttpError, parseCodes, parseCountry, parseFilter } from '../server/params.ts'
import { rangeOf, type PackIndex } from './pack.ts'

type Env = { DATA_URL: string }
type Pack = 'live' | 'countries'

const JSON_TYPE = 'application/json; charset=utf-8'

const pending: Record<Pack, string> = {
  live: 'Données en cours de préparation. Réessayez dans quelques minutes.',
  countries: 'Les fiches pays sont en cours de préparation. Réessayez dans quelques minutes.',
}

const indexes = new Map<Pack, { at: number; index: PackIndex }>()

async function loadIndex(env: Env, name: Pack) {
  const known = indexes.get(name)
  if (known && Date.now() - known.at < 60_000) return known.index
  try {
    const response = await fetch(`${env.DATA_URL}${name}.json`)
    if (response.status === 404) throw new HttpError(503, pending[name])
    if (!response.ok) throw new Error(`Index ${name} : HTTP ${response.status}`)
    const index = (await response.json()) as PackIndex
    indexes.set(name, { at: Date.now(), index })
    return index
  } catch (error) {
    // Pendant le remplacement d'un fichier de la release, ou si GitHub ne répond pas, l'ancien index reste valable.
    if (known) return known.index
    throw error
  }
}

async function read(env: Env, name: Pack, key: string) {
  const index = await loadIndex(env, name)
  const entry = index.entries[key]
  if (!entry) return null
  const response = await fetch(env.DATA_URL + index.blob, { headers: { Range: rangeOf(entry) } })
  if (response.status !== 206) throw new Error(`Fichier ${index.blob} : HTTP ${response.status}`)
  return response.text()
}

/** Pays de la liste dont la fiche n'est pas encore publiée ; un code inconnu donne un 404, comme server/api.ts. */
async function listed(env: Env, iso3: string) {
  const list = JSON.parse((await read(env, 'live', 'countries')) ?? '[]') as CountrySummary[]
  const country = list.find((item) => item.iso3 === iso3)
  if (!country) throw new HttpError(404, 'Pays inconnu.')
  return country
}

const reply = (body: string, maxAge: number, type = JSON_TYPE, status = 200) =>
  new Response(body, {
    status,
    headers: {
      'Content-Type': type,
      'Cache-Control': maxAge ? `public, max-age=${maxAge}` : 'no-store',
      'X-Content-Type-Options': 'nosniff',
    },
  })

const fail = (status: number, error: string) => reply(JSON.stringify({ error }), 0, JSON_TYPE, status)

const emptyFeed = (origin: string) => `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0"><channel><title>WorldScope</title><link>${origin}/</link><description>Aucune actualité pour ce filtre.</description></channel></rss>`

async function route(url: URL, env: Env): Promise<Response> {
  const { pathname, searchParams } = url

  const live = /^\/api\/(news|hazards|countries|health)$/.exec(pathname)?.[1]
  if (live) {
    const body = await read(env, 'live', live)
    return body ? reply(body, live === 'countries' ? 3600 : 120) : fail(503, pending.live)
  }

  if (pathname === '/api/feed.xml') {
    const { country = '', category = '' } = parseFilter(searchParams)
    const feed = await read(env, 'live', `feed|${country}|${category}`)
    return reply(feed ?? emptyFeed(url.origin), 300, 'application/rss+xml; charset=utf-8')
  }

  if (pathname === '/api/compare') {
    const codes = parseCodes(searchParams.get('iso3'))
    // Chargé une fois avant les lectures parallèles.
    await loadIndex(env, 'countries')
    const parts = await Promise.all(codes.map((code) => read(env, 'countries', `series:${code}`)))
    const bodies = await Promise.all(
      parts.map(async (part, i) => part ?? JSON.stringify({ country: await listed(env, codes[i]), indicators: [] })),
    )
    return reply(`{"countries":[${bodies.join(',')}]}`, parts.every(Boolean) ? 600 : 0)
  }

  if (pathname.startsWith('/api/countries/')) {
    const iso3 = parseCountry(pathname)
    const body = await read(env, 'countries', `detail:${iso3}`)
    if (body) return reply(body, 600)
    await listed(env, iso3)
    return fail(503, pending.countries)
  }

  if (pathname === '/api' || pathname.startsWith('/api/')) return fail(404, 'Route inconnue.')

  // Un fichier absent reste un 404, sinon un ancien script recevrait du HTML gardé un an en cache.
  if (pathname.startsWith('/assets/') || /\.[^/]+$/.test(pathname))
    return reply('Introuvable', 0, 'text/plain; charset=utf-8', 404)
  return Response.redirect(`${url.origin}/`, 302)
}

export default {
  async fetch(request: Request, env: Env) {
    if (request.method !== 'GET' && request.method !== 'HEAD') {
      const response = fail(405, 'Méthode non autorisée.')
      response.headers.set('Allow', 'GET, HEAD')
      return response
    }
    try {
      return await route(new URL(request.url), env)
    } catch (error) {
      if (error instanceof HttpError) return fail(error.status, error.message)
      console.error(error)
      return fail(502, 'Les données sont momentanément indisponibles. Réessayez dans un instant.')
    }
  },
}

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

async function find(env: Env, name: Pack, key: string) {
  const index = await loadIndex(env, name)
  const entry = index.entries[key]
  return entry && { blob: index.blob, entry, etag: `"${index.blob}-${entry[0]}"` }
}

async function load(env: Env, { blob, entry }: NonNullable<Awaited<ReturnType<typeof find>>>) {
  const response = await fetch(env.DATA_URL + blob, { headers: { Range: rangeOf(entry) } })
  if (response.status !== 206) throw new Error(`Fichier ${blob} : HTTP ${response.status}`)
  return response.text()
}

async function read(env: Env, name: Pack, key: string) {
  const found = await find(env, name, key)
  return found ? load(env, found) : null
}

/** Pays de la liste dont la fiche n'est pas encore publiée ; un code inconnu donne un 404, comme server/api.ts. */
async function listed(env: Env, iso3: string) {
  const list = JSON.parse((await read(env, 'live', 'countries')) ?? '[]') as CountrySummary[]
  const country = list.find((item) => item.iso3 === iso3)
  if (!country) throw new HttpError(404, 'Pays inconnu.')
  return country
}

const reply = (body: string | null, maxAge: number, type = JSON_TYPE, status = 200, etag?: string) =>
  new Response(body, {
    status,
    headers: {
      'Content-Type': type,
      'Cache-Control': maxAge ? `public, max-age=${maxAge}` : 'no-store',
      'X-Content-Type-Options': 'nosniff',
      ...(etag && { ETag: etag }),
    },
  })

const fail = (status: number, error: string) => reply(JSON.stringify({ error }), 0, JSON_TYPE, status)

/** Le fichier de données ne change qu'à chaque publication : entre-temps, un 304 évite de renvoyer le corps. */
async function serve(request: Request, env: Env, key: string, maxAge: number, type = JSON_TYPE) {
  const found = await find(env, 'live', key)
  if (!found) return null
  // Cloudflare préfixe l'ETag de W/ quand il compresse.
  if (request.headers.get('If-None-Match')?.includes(found.etag)) return reply(null, maxAge, type, 304, found.etag)
  return reply(await load(env, found), maxAge, type, 200, found.etag)
}

const emptyFeed = (origin: string) => `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0"><channel><title>WorldScope</title><link>${origin}/</link><description>Aucune actualité pour ce filtre.</description></channel></rss>`

async function route(request: Request, env: Env): Promise<Response> {
  const url = new URL(request.url)
  const { pathname, searchParams } = url

  const live = /^\/api\/(news|hazards|countries|health)$/.exec(pathname)?.[1]
  if (live) {
    const found = await serve(request, env, live, live === 'countries' ? 3600 : 120)
    return found ?? fail(503, pending.live)
  }

  if (pathname === '/api/feed.xml') {
    const { country = '', category = '' } = parseFilter(searchParams)
    const type = 'application/rss+xml; charset=utf-8'
    const feed = await serve(request, env, `feed|${country}|${category}`, 300, type)
    return feed ?? reply(emptyFeed(url.origin), 300, type)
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
      return await route(request, env)
    } catch (error) {
      if (error instanceof HttpError) return fail(error.status, error.message)
      console.error(error)
      return fail(502, 'Les données sont momentanément indisponibles. Réessayez dans un instant.')
    }
  },
}

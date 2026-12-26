import { rangeOf, type PackIndex } from './pack.ts'

type Env = { DATA_URL: string }
type Pack = 'live' | 'countries'

const MAX_COMPARED = 7
const ISO3 = /^[A-Z]{3}$/
const JSON_TYPE = 'application/json; charset=utf-8'

const indexes = new Map<Pack, { at: number; index: PackIndex }>()

async function loadIndex(env: Env, name: Pack) {
  const known = indexes.get(name)
  if (known && Date.now() - known.at < 60_000) return known.index
  const response = await fetch(`${env.DATA_URL}${name}.json`)
  // Pendant le remplacement d'un fichier de la release, l'ancien index reste valable.
  if (!response.ok) {
    if (known) return known.index
    throw new Error(`Index ${name} : HTTP ${response.status}`)
  }
  const index = (await response.json()) as PackIndex
  indexes.set(name, { at: Date.now(), index })
  return index
}

async function read(env: Env, name: Pack, key: string) {
  const index = await loadIndex(env, name)
  const entry = index.entries[key]
  if (!entry) return null
  const response = await fetch(env.DATA_URL + index.blob, { headers: { Range: rangeOf(entry) } })
  if (response.status !== 206) throw new Error(`Fichier ${index.blob} : HTTP ${response.status}`)
  return response.text()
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

const emptyFeed = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0"><channel><title>WorldScope</title><link>/</link><description>Aucune actualité pour ce filtre.</description></channel></rss>`

async function route(url: URL, env: Env): Promise<Response> {
  const { pathname, searchParams } = url

  const live = /^\/api\/(news|hazards|countries|health)$/.exec(pathname)?.[1]
  if (live) {
    const body = await read(env, 'live', live)
    return body ? reply(body, live === 'countries' ? 3600 : 120) : fail(503, 'Données en cours de préparation.')
  }

  if (pathname === '/api/feed.xml') {
    const key = `feed|${searchParams.get('country')?.toUpperCase() ?? ''}|${searchParams.get('category') ?? ''}`
    return reply((await read(env, 'live', key)) ?? emptyFeed, 300, 'application/rss+xml; charset=utf-8')
  }

  if (pathname === '/api/compare') {
    const codes = [...new Set((searchParams.get('iso3') ?? '').toUpperCase().split(',').filter(Boolean))]
    if (!codes.length || codes.length > MAX_COMPARED || codes.some((code) => !ISO3.test(code)))
      return fail(400, `Paramètre iso3 invalide : 1 à ${MAX_COMPARED} codes à trois lettres.`)
    const parts = await Promise.all(codes.map((code) => read(env, 'countries', `series:${code}`)))
    return parts.every(Boolean) ? reply(`{"countries":[${parts.join(',')}]}`, 600) : fail(404, 'Pays inconnu.')
  }

  const detail = /^\/api\/countries\/([A-Za-z]{3})$/.exec(pathname)?.[1]
  if (detail) {
    const body = await read(env, 'countries', `detail:${detail.toUpperCase()}`)
    return body ? reply(body, 600) : fail(404, 'Pays inconnu.')
  }

  return fail(404, 'Route inconnue.')
}

export default {
  async fetch(request: Request, env: Env) {
    if (request.method !== 'GET' && request.method !== 'HEAD') return fail(405, 'Méthode non autorisée.')
    try {
      return await route(new URL(request.url), env)
    } catch (error) {
      console.error(error)
      return fail(502, 'Les données sont momentanément indisponibles. Réessayez dans un instant.')
    }
  },
}

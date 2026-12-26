import { createHash } from 'node:crypto'
import type { IncomingMessage, ServerResponse } from 'node:http'
import { promisify } from 'node:util'
import { brotliCompress, constants, gzip } from 'node:zlib'
import type { HealthPayload } from '../src/api/types.ts'
import { compare, getCountries, getCountry } from './countries.ts'
import { getHazards } from './hazards.ts'
import { allStatuses } from './http.ts'
import { getNews, isCategory, toRss, type FeedFilter } from './news.ts'

const MAX_COMPARED = 7
const ISO3 = /^[A-Z]{3}$/

export class HttpError extends Error {
  status: number
  constructor(status: number, message: string) {
    super(message)
    this.status = status
  }
}

export function parseCodes(value: string | null) {
  const codes = [...new Set((value ?? '').toUpperCase().split(',').filter(Boolean))]
  if (!codes.length || codes.some((code) => !ISO3.test(code)))
    throw new HttpError(400, 'Paramètre iso3 invalide : codes à trois lettres séparés par des virgules.')
  if (codes.length > MAX_COMPARED) throw new HttpError(400, `La comparaison est limitée à ${MAX_COMPARED} pays.`)
  return codes
}

export function parseFilter(params: URLSearchParams): FeedFilter {
  const country = params.get('country')?.toUpperCase() || undefined
  const category = params.get('category') || undefined
  if (country && !ISO3.test(country)) throw new HttpError(400, 'Paramètre country invalide : code à trois lettres.')
  if (category && !isCategory(category)) throw new HttpError(400, 'Paramètre category inconnu.')
  return { country, category: category as FeedFilter['category'] }
}

// Limitation par adresse : seau à jetons, 60 d'avance puis 4 par seconde.
const BURST = 60
const PER_SECOND = 4
const buckets = new Map<string, { tokens: number; at: number }>()

export function allow(ip: string, now = Date.now()) {
  if (buckets.size > 10_000) for (const [key, bucket] of buckets) if (now - bucket.at > 60_000) buckets.delete(key)
  const bucket = buckets.get(ip) ?? { tokens: BURST, at: now }
  bucket.tokens = Math.min(BURST, bucket.tokens + ((now - bucket.at) / 1000) * PER_SECOND)
  bucket.at = now
  buckets.set(ip, bucket)
  if (bucket.tokens < 1) return false
  bucket.tokens -= 1
  return true
}

// X-Forwarded-For est falsifiable : lu seulement derrière un proxy déclaré, et seulement l'adresse qu'il a ajoutée.
const clientIp = (request: IncomingMessage) => {
  const forwarded = process.env.TRUST_PROXY === '1' ? request.headers['x-forwarded-for'] : undefined
  return String(forwarded ?? '').split(',').at(-1)?.trim() || request.socket.remoteAddress || 'inconnue' // prettier-ignore
}

const compressors = {
  br: (body: Buffer) => promisify(brotliCompress)(body, { params: { [constants.BROTLI_PARAM_QUALITY]: 5 } }),
  gzip: promisify(gzip),
}

export function encodingFor(request: IncomingMessage): 'br' | 'gzip' | undefined {
  const accepted = String(request.headers['accept-encoding'] ?? '')
  const accepts = (name: string) => new RegExp(`\\b${name}\\b(?!\\s*;\\s*q=0(?:\\.0*)?(?:,|$))`).test(accepted)
  return accepts('br') ? 'br' : accepts('gzip') ? 'gzip' : undefined
}

export async function send(
  request: IncomingMessage,
  response: ServerResponse,
  status: number,
  type: string,
  content: string | Buffer,
  headers: Record<string, string> = {},
) {
  let body: Buffer = Buffer.from(content)
  const etag = `W/"${createHash('sha1').update(body).digest('base64url')}"`
  response.setHeader('Content-Type', type)
  response.setHeader('X-Content-Type-Options', 'nosniff')
  response.setHeader('Vary', 'Accept-Encoding')
  for (const [name, value] of Object.entries(headers)) response.setHeader(name, value)
  if (status === 200) {
    response.setHeader('ETag', etag)
    if (request.headers['if-none-match']?.split(/,\s*/).includes(etag)) {
      response.statusCode = 304
      response.end()
      return
    }
  }
  const encoding = body.length > 1024 ? encodingFor(request) : undefined
  if (encoding) {
    body = await compressors[encoding](body)
    response.setHeader('Content-Encoding', encoding)
  }
  response.statusCode = status
  response.setHeader('Content-Length', body.length)
  response.end(request.method === 'HEAD' ? undefined : body)
}

type Result = { body: unknown; maxAge?: number; type?: string }

async function route(url: URL): Promise<Result> {
  const { pathname, searchParams } = url
  if (pathname === '/api/news') return { body: await getNews(), maxAge: 60 }
  if (pathname === '/api/hazards') return { body: await getHazards(), maxAge: 120 }
  if (pathname === '/api/countries') {
    const countries = await getCountries()
    // Sans niveau de revenu, c'est la liste locale servie en secours de la Banque mondiale.
    return { body: countries, maxAge: countries.some((country) => country.incomeLevel) ? 3600 : 0 }
  }
  if (pathname === '/api/compare') {
    const result = await compare(parseCodes(searchParams.get('iso3')))
    if (!result) throw new HttpError(404, 'Pays inconnu.')
    // Une réponse partielle (source en panne) ne doit pas rester dans le cache du navigateur.
    return { body: result, maxAge: result.countries.every((item) => item.indicators.length) ? 600 : 0 }
  }
  if (pathname === '/api/health') {
    const sources = allStatuses()
    const body: HealthPayload = { ok: true, uptime: Math.round(process.uptime()), sources }
    return { body, maxAge: 0 }
  }
  if (pathname === '/api/feed.xml') {
    const filter = parseFilter(searchParams)
    const { events, generatedAt } = await getNews()
    return {
      body: toRss(events, filter, url.href, generatedAt),
      maxAge: 300,
      type: 'application/rss+xml; charset=utf-8',
    }
  }
  if (pathname.startsWith('/api/countries/')) {
    const iso3 = pathname.slice('/api/countries/'.length).toUpperCase()
    if (!ISO3.test(iso3)) throw new HttpError(400, 'Code pays invalide : trois lettres attendues.')
    const detail = await getCountry(iso3)
    if (!detail) throw new HttpError(404, 'Pays inconnu.')
    return { body: detail, maxAge: detail.sources.every((source) => source.ok) ? 600 : 0 }
  }
  throw new HttpError(404, 'Route inconnue.')
}

const originOf = (request: IncomingMessage) => {
  const host = String(request.headers.host ?? '')
  const secure = process.env.TRUST_PROXY === '1' && request.headers['x-forwarded-proto'] === 'https'
  return /^[\w.-]+(:\d+)?$|^\[[\da-f:]+\](:\d+)?$/i.test(host)
    ? `${secure ? 'https' : 'http'}://${host}`
    : 'http://localhost'
}

const isApi = (path: string) => path === '/api' || path.startsWith('/api/') || path.startsWith('/api?')

/** Traite /api/* ; rend false pour laisser le reste au serveur appelant (Vite ou statique). */
export async function handleApi(request: IncomingMessage, response: ServerResponse): Promise<boolean> {
  const target = request.url ?? '/'
  if (!isApi(target)) return false
  const json = 'application/json; charset=utf-8'
  try {
    if (request.method !== 'GET' && request.method !== 'HEAD') {
      response.setHeader('Allow', 'GET, HEAD')
      throw new HttpError(405, 'Méthode non autorisée.')
    }
    if (!allow(clientIp(request))) {
      response.setHeader('Retry-After', '5')
      throw new HttpError(429, 'Trop de requêtes. Réessayez dans quelques secondes.')
    }
    const { body, maxAge = 0, type = json } = await route(new URL(target, originOf(request)))
    await send(request, response, 200, type, typeof body === 'string' ? body : JSON.stringify(body), {
      'Cache-Control': maxAge ? `public, max-age=${maxAge}, stale-while-revalidate=${maxAge * 5}` : 'no-store',
    })
  } catch (error) {
    const known = error instanceof HttpError
    if (!known) console.error(`${request.method} ${target}`, error)
    const status = known ? error.status : 502
    const message = known ? error.message : 'Les sources externes ne répondent pas. Réessayez dans un instant.'
    if (response.headersSent) response.destroy()
    else
      await send(request, response, status, json, JSON.stringify({ error: message }), { 'Cache-Control': 'no-store' })
  }
  return true
}

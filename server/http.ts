import { createHash } from 'node:crypto'
import { get } from 'node:https'
import { Readable } from 'node:stream'
import { setTimeout } from 'node:timers/promises'
import type { SourceStatus } from '../src/api/types.ts'

// Sans adresse de contact, Wikimedia n'accepte que 10 requêtes par minute au lieu de 200.
const USER_AGENT = `WorldScope/1.0${process.env.CONTACT_URL ? ` (${process.env.CONTACT_URL})` : ''}`

export const shortHash = (value: string) => createHash('sha256').update(value).digest('hex').slice(0, 16)

export const messageOf = (error: unknown) => {
  if (!(error instanceof Error)) return String(error)
  if (error.name === 'TimeoutError' || error.name === 'AbortError') return 'Délai dépassé'
  return error.message === 'fetch failed' ? 'Connexion impossible' : error.message
}

type FetchOptions = { timeout?: number; retries?: number; maxBytes?: number; accept?: string; body?: URLSearchParams }

// ReliefWeb et OCHA répondent 406 aux en-têtes que fetch ajoute d'office, mais acceptent une requête HTTPS simple.
const plainGet = (url: string, timeout: number) =>
  new Promise<Response>((resolve, reject) => {
    get(
      url,
      { headers: { 'User-Agent': USER_AGENT, Accept: '*/*' }, signal: AbortSignal.timeout(timeout) },
      (incoming) => {
        const headers = { 'content-type': incoming.headers['content-type'] ?? '' }
        resolve(new Response(Readable.toWeb(incoming) as ReadableStream, { status: incoming.statusCode, headers }))
      },
    ).on('error', reject)
  })

/** Attente acceptée après un refus pour débit excessif : nulle quand un visiteur attend la réponse. */
export const throttle = { maxWait: 0 }

class HttpFailure extends Error {
  retryAfter: number
  constructor(status: number, retryAfter: string | null) {
    super(`HTTP ${status}`)
    const seconds = Number(retryAfter ?? NaN)
    const wait = Number.isFinite(seconds) ? seconds * 1000 : Date.parse(retryAfter ?? '') - Date.now()
    this.retryAfter = Number.isFinite(wait) ? Math.max(wait, 1_000) : 10_000
  }
}

/** Toutes les URL viennent du code ou des flux qu'il liste : aucune n'est fournie par le client. */
export async function fetchText(url: string, options: FetchOptions = {}): Promise<string> {
  let waits = 3
  for (let left = options.retries ?? 0; ; left--) {
    try {
      return await fetchOnce(url, options)
    } catch (error) {
      const refused = error instanceof HttpFailure && /429|503/.test(error.message)
      if (refused && error.retryAfter <= throttle.maxWait && waits-- > 0) {
        await setTimeout(error.retryAfter)
        left++
        continue
      }
      // Une erreur 4xx se répéterait à l'identique.
      if (left <= 0 || /^HTTP 4/.test(messageOf(error))) throw error
    }
  }
}

async function fetchOnce(url: string, options: FetchOptions): Promise<string> {
  const { timeout = 15_000, maxBytes = 4_000_000, accept = '*/*', body } = options
  let response = await fetch(url, {
    method: body ? 'POST' : 'GET',
    body,
    headers: { 'User-Agent': USER_AGENT, Accept: accept },
    signal: AbortSignal.timeout(timeout),
  })
  if (response.status === 406 && !body) {
    await response.body?.cancel()
    response = await plainGet(url, timeout)
  }
  if (!response.ok || !response.body) {
    await response.body?.cancel()
    throw new HttpFailure(response.status, response.headers.get('retry-after'))
  }
  const chunks: Uint8Array[] = []
  let size = 0
  for await (const chunk of response.body) {
    size += chunk.byteLength
    if (size > maxBytes) throw new Error('Réponse trop volumineuse')
    chunks.push(chunk)
  }
  const bytes = Buffer.concat(chunks)
  const declared =
    /charset=["']?([\w-]+)/i.exec(response.headers.get('content-type') ?? '')?.[1] ??
    /^<\?xml[^>]+encoding=["']([\w-]+)/i.exec(bytes.subarray(0, 200).toString('latin1'))?.[1]
  let decoder = new TextDecoder()
  try {
    if (declared) decoder = new TextDecoder(declared)
  } catch {
    // Jeu de caractères inconnu : UTF-8.
  }
  return decoder.decode(bytes)
}

export const fetchJson = async <T>(url: string, options: FetchOptions = {}) =>
  JSON.parse(await fetchText(url, { accept: 'application/json', ...options })) as T

type Entry = { value?: unknown; at: number; retryAt: number; pending?: Promise<unknown> }
const entries = new Map<string, Entry>()
const MAX_ENTRIES = 600
const RETRY_DELAY = 30_000

/**
 * Cache mémoire : frais pendant ttl, puis servi périmé le temps d'un rafraîchissement en arrière-plan.
 * Au-delà de maxStale, l'appelant attend ; si la source est en panne, la dernière valeur connue reste servie.
 */
export function cached<T>(key: string, ttl: number, load: () => Promise<T>, maxStale = 24 * 3_600_000): Promise<T> {
  let entry = entries.get(key)
  if (!entry) {
    entry = { at: 0, retryAt: 0 }
    if (entries.size >= MAX_ENTRIES) entries.delete(entries.keys().next().value!)
  }
  const current = entry
  entries.delete(key)
  entries.set(key, current)

  const known = current.value !== undefined
  const age = Date.now() - current.at
  if (known && age < ttl) return Promise.resolve(current.value as T)
  if (!current.pending && (!known || Date.now() >= current.retryAt)) {
    current.pending = Promise.resolve()
      .then(load)
      .then((value) => {
        current.value = value
        current.at = Date.now()
        return value
      })
      .catch((error: unknown) => {
        current.retryAt = Date.now() + RETRY_DELAY
        if (known) return current.value
        throw error
      })
      .finally(() => {
        current.pending = undefined
      })
    current.pending.catch(() => {})
  }
  if (known && (age < maxStale || !current.pending)) return Promise.resolve(current.value as T)
  return current.pending as Promise<T>
}

const statuses = new Map<string, SourceStatus>()
export const allStatuses = () => [...statuses.values()]

export type Source = { id: string; name: string; url: string }

/** La source répond mais n'a rien pour cette demande : à signaler dans la réponse, pas dans l'état général de la source. */
export class NoData extends Error {}

/** Exécute une collecte et consigne son état ; une panne devient `undefined`, jamais une exception. */
export async function track<T>(
  source: Source,
  load: () => Promise<T>,
  count: (value: T) => number = () => 1,
): Promise<{ value?: T; status: SourceStatus }> {
  const base = { id: source.id, name: source.name, url: source.url, fetchedAt: new Date().toISOString() }
  try {
    const value = await load()
    const status = { ...base, ok: true, count: count(value) }
    statuses.set(source.id, status)
    return { value, status }
  } catch (error) {
    const status = { ...base, ok: false, count: 0, error: messageOf(error) }
    if (!(error instanceof NoData)) statuses.set(source.id, status)
    return { status }
  }
}

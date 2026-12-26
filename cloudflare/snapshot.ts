// Calcule les réponses de l'API et les écrit dans out/, pour l'hébergement sans serveur permanent.
// Usage : node cloudflare/snapshot.ts live|countries

import { mkdir, writeFile } from 'node:fs/promises'
import { setTimeout } from 'node:timers/promises'
import type { CountryDetail, NewsPayload } from '../src/api/types.ts'
import { getCountries, getCountry } from '../server/countries.ts'
import { getHazards } from '../server/hazards.ts'
import { allStatuses } from '../server/http.ts'
import { getNews, restore, toRss } from '../server/news.ts'
import { pack, rangeOf, type PackIndex } from './pack.ts'

const dataUrl = process.env.DATA_URL ?? ''
const siteUrl = process.env.SITE_URL || 'http://localhost/'

/** Publication précédente, pour ne perdre ni l'historique ni les fiches quand une source est en panne. */
async function previous(name: string) {
  const response = dataUrl ? await fetch(`${dataUrl}${name}.json`) : undefined
  if (!response?.ok) return async () => null
  const index = (await response.json()) as PackIndex
  return async <T>(key: string): Promise<T | null> => {
    const entry = index.entries[key]
    if (!entry) return null
    const part = await fetch(dataUrl + index.blob, { headers: { Range: rangeOf(entry) } })
    return part.status === 206 ? ((await part.json()) as T) : null
  }
}

async function publish(name: string, entries: Record<string, string>) {
  const { index, blob } = pack(name, entries)
  await mkdir('out', { recursive: true })
  await writeFile(`out/${index.blob}`, blob)
  await writeFile(`out/${name}.json`, JSON.stringify(index))
  console.log(`${name} : ${Object.keys(entries).length} entrées, ${(blob.length / 1e6).toFixed(1)} Mo`)
}

async function live() {
  const before = await previous('live')
  const known = await before<NewsPayload>('news')
  if (known) restore(known.events)

  const [news, hazards, countries] = await Promise.all([getNews(), getHazards(), getCountries()])
  const entries: Record<string, string> = {
    news: JSON.stringify(news),
    hazards: JSON.stringify(hazards),
    countries: JSON.stringify(countries),
    health: JSON.stringify({ ok: true, uptime: 0, sources: allStatuses() }),
  }

  const filters = new Set(['|'])
  for (const event of news.events)
    for (const country of ['', ...event.countries.map((item) => item.iso3)])
      for (const category of ['', event.category]) filters.add(`${country}|${category}`)
  for (const filter of filters) {
    const [country, category] = filter.split('|')
    const query = new URLSearchParams({ ...(country && { country }), ...(category && { category }) }).toString()
    const self = new URL(`/api/feed.xml${query && `?${query}`}`, siteUrl).href
    const events = news.events
    entries[`feed|${filter}`] = toRss(
      events,
      { country: country || undefined, category: (category || undefined) as never },
      self,
      news.generatedAt,
    )
  }
  await publish('live', entries)
}

const healthy = (detail: CountryDetail) => detail.sources.filter((source) => source.ok).length

async function countries() {
  const before = await previous('countries')
  const entries: Record<string, string> = {}
  const queue = (await getCountries()).map((country) => country.iso3)

  const limited: string[] = []
  const collect = async (iso3: string) => {
    const known = await before<CountryDetail>(`detail:${iso3}`)
    const fresh = await getCountry(iso3).catch(() => null)
    if (fresh?.sources.some((source) => source.error === 'HTTP 429')) limited.push(iso3)
    const detail = known && (!fresh || healthy(fresh) < healthy(known)) ? known : fresh
    if (!detail) return
    entries[`detail:${iso3}`] = JSON.stringify(detail)
    entries[`series:${iso3}`] = JSON.stringify({ country: detail.country, indicators: detail.indicators })
  }

  // Deux pays à la fois : Wikidata et Wikipédia limitent le débit par adresse.
  const worker = async () => {
    for (let iso3 = queue.shift(); iso3; iso3 = queue.shift()) {
      await collect(iso3)
      await setTimeout(500)
    }
  }
  await Promise.all([worker(), worker()])

  // Seconde passe au ralenti pour les pays refusés.
  await setTimeout(60_000)
  for (const iso3 of limited.splice(0)) {
    await collect(iso3)
    await setTimeout(2_000)
  }
  if (limited.length) console.warn(`Toujours limités : ${limited.join(', ')}`)
  await publish('countries', entries)
}

const task = { live, countries }[process.argv[2]]
if (!task) throw new Error('Usage : node cloudflare/snapshot.ts live|countries')
await task()
process.exit(0)

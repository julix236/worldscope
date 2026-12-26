// Calcule les réponses de l'API et les écrit dans out/, pour l'hébergement sans serveur permanent.
// Usage : node cloudflare/snapshot.ts live|countries

import { mkdir, writeFile } from 'node:fs/promises'
import { setTimeout } from 'node:timers/promises'
import type {
  CountryDetail,
  CountrySummary,
  HazardPayload,
  NewsPayload,
  SourceStatus,
  WikidataFact,
} from '../src/api/types.ts'
import {
  finishCountry,
  gatherCountry,
  getCountries,
  loadSummaries,
  WIKI_BATCH,
  type Gathered,
  type Summary,
} from '../server/countries.ts'
import { getHazards } from '../server/hazards.ts'
import { allStatuses, messageOf, NoData, throttle } from '../server/http.ts'
import { getNews, restore, toRss } from '../server/news.ts'
import { pack, type PackIndex } from './pack.ts'

const dataUrl = process.env.DATA_URL ?? ''
const siteUrl = process.env.SITE_URL || 'http://localhost/'

/** Rend null si le fichier n'existe pas ; une panne passagère interrompt la publication plutôt que de perdre l'existant. */
async function download(file: string) {
  for (let left = 2; ; left--) {
    try {
      const response = await fetch(dataUrl + file, { signal: AbortSignal.timeout(120_000) })
      if (response.status === 404) return null
      if (!response.ok) throw new Error(`${file} : HTTP ${response.status}`)
      return new Uint8Array(await response.arrayBuffer())
    } catch (error) {
      if (!left) throw error
      await setTimeout(5_000)
    }
  }
}

/** Publication précédente, pour ne perdre ni l'historique ni les fiches quand une source est en panne. */
async function previous(name: string) {
  const decoder = new TextDecoder()
  const file = dataUrl ? await download(`${name}.json`) : null
  const index = file && (JSON.parse(decoder.decode(file)) as PackIndex)
  const blob = index && (await download(index.blob))
  if (!blob) console.warn(`${name} : aucune publication précédente`)
  const entries = blob ? index.entries : {}
  const read = <T>(key: string): T | null => {
    const entry = entries[key]
    return entry && blob ? (JSON.parse(decoder.decode(blob.subarray(entry[0], entry[0] + entry[1]))) as T) : null
  }
  return { keys: Object.keys(entries), read }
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
  const known = before.read<NewsPayload>('news')
  if (known) restore(known.events)

  const [news, hazards, list] = await Promise.all([
    getNews(),
    // Une panne des aléas ne doit pas bloquer les actualités.
    getHazards().catch(() => before.read<HazardPayload>('hazards')),
    getCountries(),
  ])
  // Sans niveau de revenu, c'est la liste de secours : la précédente est plus complète.
  const complete = list.some((country) => country.incomeLevel)
  const countries = (!complete && before.read<CountrySummary[]>('countries')) || list
  const entries: Record<string, string> = {
    news: JSON.stringify(news),
    ...(hazards && { hazards: JSON.stringify(hazards) }),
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

const isHistory = (fact: WikidataFact) => ['Événement historique daté', 'Fondation'].includes(fact.kind)

/** Une source en panne garde ses données de la publication précédente, avec leur date de relevé. */
export function mergeDetail(fresh: CountryDetail, known: CountryDetail): CountryDetail {
  const find = (detail: CountryDetail, id: string) => detail.sources.find((source) => source.id === id)
  const from = (id: string) => (!find(fresh, id)?.ok && find(known, id)?.ok ? known : fresh)
  return {
    country: { ...known.country, ...fresh.country },
    indicators: from('banque-mondiale').indicators,
    facts: [
      ...from('wikidata').facts.filter((fact) => !isHistory(fact)),
      ...from('wikidata-history').facts.filter(isHistory),
    ],
    summary: from('wikipedia').summary,
    history: fresh.history ?? known.history,
    displacement: from('hcr-stats').displacement,
    currencyRates: fresh.currencyRates ?? known.currencyRates,
    sources: fresh.sources.map((source) => find(from(source.id), source.id) ?? source),
  }
}

/** Panne passagère, à redemander (le HCR limite le débit par des 403) ; « aucune donnée pour ce pays » n’en est pas une. */
export const isTransient = ({ error = '' }: Pick<SourceStatus, 'error'>) =>
  /^(HTTP (403|429|5)|Délai|Connexion|Réponse)/.test(error)

/** Introductions Wikipédia par lots : un appel par pays dépasse le débit accordé à GitHub Actions. */
async function summarizer(titles: string[]) {
  const summaries = new Map<string, Summary>()
  const failed = new Map<string, string>()
  let refused = ''
  for (let at = 0; at < titles.length; at += WIKI_BATCH) {
    const batch = titles.slice(at, at + WIKI_BATCH)
    try {
      if (refused) throw new Error(refused)
      for (const [title, summary] of await loadSummaries(batch)) summaries.set(title, summary)
      await setTimeout(6_500)
    } catch (error) {
      const message = messageOf(error)
      if (message === 'HTTP 429') refused = message
      for (const title of batch) failed.set(title, message)
    }
  }
  return async (title: string) => {
    const summary = summaries.get(title)
    if (summary) return summary
    throw failed.has(title) ? new Error(failed.get(title)) : new NoData('Article introuvable')
  }
}

async function countries() {
  // Au-delà, la tâche serait tuée avant d'avoir rien publié.
  const deadline = Date.now() + 30 * 60_000
  const before = await previous('countries')
  const details = new Map<string, CountryDetail>()
  for (const key of before.keys) {
    if (key.startsWith('detail:')) details.set(key.slice('detail:'.length), before.read<CountryDetail>(key)!)
  }
  const queue = [...new Set([...(await getCountries()).map((country) => country.iso3), ...details.keys()])]

  const gathered: Gathered[] = []
  let retry: string[] = []
  const collect = async (iso3: string) => {
    const result = await gatherCountry(iso3).catch(() => null)
    if (!result) return
    gathered.push(result)
    const { series, facts, timeline, displacement, rates } = result
    if ([series, facts, timeline, displacement, rates].some(({ status }) => isTransient(status))) retry.push(iso3)
  }

  // Deux pays à la fois : Wikidata limite le débit par adresse.
  const worker = async () => {
    for (let iso3 = queue.shift(); iso3 && Date.now() < deadline; iso3 = queue.shift()) {
      await collect(iso3)
      await setTimeout(500)
    }
  }
  await Promise.all([worker(), worker()])

  // Seconde passe au ralenti pour les pays dont une source a échoué.
  if (retry.length) await setTimeout(60_000)
  const targets = retry
  retry = []
  for (const iso3 of targets) {
    if (Date.now() > deadline) break
    await collect(iso3)
    await setTimeout(2_000)
  }

  const titles = gathered.flatMap(({ title, historyTitle }) => (historyTitle ? [title, historyTitle] : [title]))
  const summarize = await summarizer([...new Set(titles)])
  for (const result of gathered) {
    const { iso3 } = result.country
    const fresh = await finishCountry(result, summarize)
    const known = details.get(iso3)
    details.set(iso3, known ? mergeDetail(fresh, known) : fresh)
  }

  const incomplete = [...details].filter(([, detail]) => detail.sources.some(isTransient)).map(([iso3]) => iso3)
  if (incomplete.length) console.warn(`Fiches incomplètes : ${incomplete.join(', ')}`)
  if (!details.size) throw new Error('Aucune fiche pays disponible.')

  const entries: Record<string, string> = {}
  for (const [iso3, detail] of details) {
    entries[`detail:${iso3}`] = JSON.stringify(detail)
    entries[`series:${iso3}`] = JSON.stringify({ country: detail.country, indicators: detail.indicators })
  }
  await publish('countries', entries)
}

if (import.meta.main) {
  const task = { live, countries }[process.argv[2]]
  if (!task) throw new Error('Usage : node cloudflare/snapshot.ts live|countries')
  throttle.maxWait = 60_000
  await task()
  process.exit(0)
}

import type { NewsEvent } from '../../api/types'
import { fold } from '../../lib/format'

/** Les clés sont les paramètres d'URL. */
export type FilterKey =
  'q' | 'pays' | 'region' | 'categorie' | 'source' | 'langue' | 'niveau' | 'periode' | 'tri' | 'vue'
export type Filters = Partial<Record<FilterKey, string>>

const keys: FilterKey[] = ['q', 'pays', 'region', 'categorie', 'source', 'langue', 'niveau', 'periode', 'tri', 'vue']
const periodHours: Record<string, number> = { '24h': 24, '7j': 168, '30j': 720 }

export const readFilters = (params: URLSearchParams): Filters =>
  Object.fromEntries(keys.flatMap((key) => (params.get(key) ? [[key, params.get(key) as string]] : [])))

export const toParams = (filters: Filters) =>
  Object.fromEntries(Object.entries(filters).filter(([, value]) => value)) as Record<string, string>

export const byDate = (a: NewsEvent, b: NewsEvent) => Date.parse(b.publishedAt) - Date.parse(a.publishedAt)

export const byCoverage = (a: NewsEvent, b: NewsEvent) =>
  b.sources.length - a.sources.length || b.articles.length - a.articles.length || byDate(a, b)

export const searchText = (event: NewsEvent) =>
  fold(
    [
      event.title,
      event.summary,
      event.category,
      event.region,
      event.placeLabel ?? '',
      ...event.countries.map((country) => country.name),
      ...event.sources.map((source) => source.name),
      ...event.articles.map((article) => article.title),
    ].join(' '),
  )

export function filterEvents(
  events: NewsEvent[],
  filters: Filters,
  marks: { saved: Set<string>; read: Set<string>; keep?: string },
  now = Date.now(),
) {
  const words = fold(filters.q ?? '')
    .split(' ')
    .filter(Boolean)
  const since = now - (periodHours[filters.periode ?? ''] ?? Infinity) * 3_600_000
  const matches = (event: NewsEvent) => {
    if (filters.pays && !event.countries.some((country) => country.iso3 === filters.pays)) return false
    if (filters.region && event.region !== filters.region) return false
    if (filters.categorie && event.category !== filters.categorie) return false
    if (filters.source && !event.sources.some((source) => source.id === filters.source)) return false
    if (filters.langue && !event.articles.some((article) => article.lang === filters.langue)) return false
    if (filters.niveau && event.verification.level !== filters.niveau) return false
    if (Date.parse(event.publishedAt) < since) return false
    if (filters.vue === 'favoris' && !marks.saved.has(event.id)) return false
    // L'événement ouvert reste dans la liste même s'il vient d'être marqué comme lu.
    if (filters.vue === 'nonlus' && marks.read.has(event.id) && event.id !== marks.keep) return false
    if (!words.length) return true
    const text = searchText(event)
    return words.every((word) => text.includes(word))
  }
  const sorted = events.filter(matches).sort(byDate)
  if (filters.tri === 'anciens') return sorted.reverse()
  if (filters.tri === 'recoupement') return sorted.sort(byCoverage)
  return sorted
}

/** Le regroupement peut changer l'identifiant d'un événement : on retombe sur les articles communs. */
export function findCurrent(saved: NewsEvent, events: NewsEvent[]) {
  const urls = new Set(saved.articles.map((article) => article.url))
  return (
    events.find((event) => event.id === saved.id) ??
    events.find((event) => event.articles.some((article) => urls.has(article.url)))
  )
}

export function newArticles(saved: NewsEvent, current: NewsEvent) {
  const known = new Set(saved.articles.map((article) => article.url))
  return current.articles.filter((article) => !known.has(article.url))
}

import type { CSSProperties } from 'react'
import type { CountryRef, CountrySummary, Hazard, HazardKind, NewsCategory, NewsEvent } from '../../api/types'
import { fold } from '../../lib/format'
import type { MaritimeChokepoint } from './chokepoints'

export type WorldPeriod = '24h' | '7j' | '30j'
export type WorldLayerId = 'news' | 'hazards' | 'chokepoints' | 'choropleth' | 'watched'
export type WorldViewMode = '3d' | '2d'

export type MapSelection =
  | { kind: 'cluster'; cluster: EventCluster }
  | { kind: 'hazard'; hazard: Hazard }
  | { kind: 'chokepoint'; chokepoint: MaritimeChokepoint }

export type WorldViewportHandle = {
  recenter: () => void
  zoomIn: () => void
  zoomOut: () => void
  focus: (lat: number, lng: number, altitude?: number) => void
}

export type WorldFilterOptions = {
  period: WorldPeriod
  category: NewsCategory | 'Toutes'
  minSources: number
  query: string
  cutoffMs?: number
  nowMs?: number
}

export type EventCluster = {
  id: string
  lat: number
  lng: number
  label: string
  country?: CountryRef
  events: NewsEvent[]
  count: number
  sourceCount: number
  dominantCategory: NewsCategory
  color: string
  latestAt: string
  hasRecent: boolean
}

export type TrendRow = {
  key: string
  label: string
  iso3?: string
  color: string
  current: number
  previous: number
  deltaPct: number | null
  isNew: boolean
}

export type HistogramBucket = {
  startMs: number
  endMs: number
  label: string
  count: number
}

export const PERIOD_MS: Record<WorldPeriod, number> = {
  '24h': 24 * 3600_000,
  '7j': 7 * 24 * 3600_000,
  '30j': 30 * 24 * 3600_000,
}

export const NEWS_CATEGORIES: NewsCategory[] = [
  'Sécurité',
  'Diplomatie',
  'Humanitaire',
  'Politique',
  'Économie',
  'Environnement',
  'Autre',
]

export const CATEGORY_COLORS: Record<NewsCategory, string> = {
  Sécurité: '#b3261e',
  Diplomatie: '#2457a6',
  Humanitaire: '#c2700f',
  Politique: '#6b4791',
  Économie: '#27704a',
  Environnement: '#1f7787',
  Autre: '#737c8c',
}

export const tagStyle = (color: string) => ({ '--tag': color }) as CSSProperties

export const HAZARD_META: Record<HazardKind, { label: string; color: string }> = {
  earthquake: { label: 'Séisme', color: '#9e382e' },
  cyclone: { label: 'Cyclone', color: '#2b5f75' },
  flood: { label: 'Inondation', color: '#336b87' },
  wildfire: { label: 'Incendie', color: '#c45b26' },
  volcano: { label: 'Volcan', color: '#8a3524' },
  drought: { label: 'Sécheresse', color: '#a67b2e' },
  storm: { label: 'Tempête', color: '#4c5f78' },
  other: { label: 'Aléa naturel', color: '#5f6979' },
}

export const SEVERITY_META = {
  critical: { label: 'Critique', color: '#b42f28' },
  warning: { label: 'Vigilance', color: '#c46c1c' },
  info: { label: 'Suivi', color: '#4d6b78' },
} as const

export function filterEvents(events: NewsEvent[], options: WorldFilterOptions): NewsEvent[] {
  const now = options.nowMs ?? Date.now()
  const windowStart = now - PERIOD_MS[options.period]
  const cutoff = options.cutoffMs ?? now
  const needle = fold(options.query.trim())

  return events
    .filter((event) => {
      const ts = Date.parse(event.publishedAt)
      if (!Number.isFinite(ts) || ts < windowStart || ts > cutoff) return false
      if (options.category !== 'Toutes' && event.category !== options.category) return false
      if (event.sources.length < options.minSources) return false
      if (needle) {
        const haystack = fold(
          [
            event.title,
            event.summary,
            event.region,
            event.placeLabel ?? '',
            event.category,
            event.country?.name ?? '',
            ...event.countries.map((c) => c.name),
            ...event.sources.map((s) => s.name),
          ].join(' '),
        )
        if (!haystack.includes(needle)) return false
      }
      return true
    })
    .sort((a, b) => Date.parse(b.publishedAt) - Date.parse(a.publishedAt))
}

function clusterKey(event: NewsEvent): string {
  const lat = Math.round((event.lat ?? 0) / 0.75) * 0.75
  const lng = Math.round((event.lng ?? 0) / 0.75) * 0.75
  const iso = event.country?.iso3 ?? 'GEN'
  return `${iso}:${lat.toFixed(2)}:${lng.toFixed(2)}`
}

/** Regroupe les événements géolocalisés proches afin d'éviter la superposition de marqueurs. */
export function clusterEvents(events: NewsEvent[], nowMs = Date.now()): EventCluster[] {
  const recentCutoff = nowMs - 18 * 3600_000
  const groups = new Map<string, NewsEvent[]>()

  for (const event of events) {
    if (typeof event.lat !== 'number' || typeof event.lng !== 'number') continue
    if (!Number.isFinite(event.lat) || !Number.isFinite(event.lng)) continue
    const key = clusterKey(event)
    const bucket = groups.get(key)
    if (bucket) bucket.push(event)
    else groups.set(key, [event])
  }

  const clusters: EventCluster[] = []
  for (const [key, list] of groups.entries()) {
    const sorted = [...list].sort((a, b) => Date.parse(b.publishedAt) - Date.parse(a.publishedAt))
    const lat = sorted.reduce((sum, item) => sum + (item.lat ?? 0), 0) / sorted.length
    const lng = sorted.reduce((sum, item) => sum + (item.lng ?? 0), 0) / sorted.length

    const sourceIds = new Set<string>()
    const categoryCounts = new Map<NewsCategory, number>()
    for (const item of sorted) {
      for (const source of item.sources) sourceIds.add(source.id || source.name)
      categoryCounts.set(item.category, (categoryCounts.get(item.category) ?? 0) + 1)
    }

    let dominantCategory = sorted[0].category
    let maxCatCount = 0
    for (const [cat, count] of categoryCounts.entries()) {
      if (count > maxCatCount) {
        maxCatCount = count
        dominantCategory = cat
      }
    }

    const latest = sorted[0]
    const label = latest.placeLabel ?? latest.country?.name ?? latest.region
    clusters.push({
      id: key,
      lat,
      lng,
      label,
      country: latest.country,
      events: sorted,
      count: sorted.length,
      sourceCount: Math.max(sourceIds.size, sorted[0].sources.length, 1),
      dominantCategory,
      color: CATEGORY_COLORS[dominantCategory] ?? latest.color ?? '#737c8c',
      latestAt: latest.publishedAt,
      hasRecent: Date.parse(latest.publishedAt) >= recentCutoff,
    })
  }

  return clusters.sort((a, b) => b.sourceCount - a.sourceCount || b.count - a.count)
}

export const sameList = <T>(a: T[], b: T[], same: (x: T, y: T) => boolean = Object.is) =>
  a.length === b.length && a.every((item, index) => same(item, b[index]))

export const sameCluster = (a: EventCluster, b: EventCluster) =>
  a.hasRecent === b.hasRecent && sameList(a.events, b.events)

export function countByCountryIso3(events: NewsEvent[]): Map<string, number> {
  const counts = new Map<string, number>()
  for (const event of events) {
    const seen = new Set<string>()
    if (event.country?.iso3) seen.add(event.country.iso3.toUpperCase())
    for (const country of event.countries) {
      if (country.iso3) seen.add(country.iso3.toUpperCase())
    }
    for (const iso3 of seen) counts.set(iso3, (counts.get(iso3) ?? 0) + 1)
  }
  return counts
}

/** Palette éditoriale séquentielle (sable -> ocre -> terre cuite) pour la densité d'actualités. */
export function choroplethColor(count: number, maxCount: number, mode: 'globe' | 'map' = 'globe'): string | null {
  if (count <= 0 || maxCount <= 0) return null
  const ratio = Math.min(1, count / Math.max(maxCount, 1))
  const alpha = mode === 'globe' ? 0.52 + ratio * 0.3 : 0.28 + ratio * 0.44
  if (ratio < 0.25) return `rgba(222, 198, 154, ${alpha.toFixed(2)})`
  if (ratio < 0.5) return `rgba(217, 152, 74, ${alpha.toFixed(2)})`
  if (ratio < 0.78) return `rgba(204, 102, 58, ${alpha.toFixed(2)})`
  return `rgba(176, 56, 48, ${alpha.toFixed(2)})`
}

function buildTrendRows(
  currentMap: Map<string, { label: string; iso3?: string; color: string; count: number }>,
  previousMap: Map<string, number>,
  limit: number,
): TrendRow[] {
  return [...currentMap.entries()]
    .map(([key, item]) => {
      const previous = previousMap.get(key) ?? 0
      const deltaPct = previous > 0 ? Math.round(((item.count - previous) / previous) * 100) : null
      return {
        key,
        label: item.label,
        iso3: item.iso3,
        color: item.color,
        current: item.count,
        previous,
        deltaPct,
        isNew: previous === 0 && item.count > 0,
      }
    })
    .sort((a, b) => b.current - a.current || a.label.localeCompare(b.label, 'fr'))
    .slice(0, limit)
}

/** Calcule les tendances pays et thèmes avec variation par rapport à la période immédiatement précédente. */
export function computeTrends(
  events: NewsEvent[],
  period: WorldPeriod,
  nowMs = Date.now(),
): { countries: TrendRow[]; themes: TrendRow[] } {
  const span = PERIOD_MS[period]
  const currentStart = nowMs - span
  const previousStart = nowMs - 2 * span

  const currentCountries = new Map<string, { label: string; iso3?: string; color: string; count: number }>()
  const previousCountries = new Map<string, number>()
  const currentThemes = new Map<string, { label: string; color: string; count: number }>()
  const previousThemes = new Map<string, number>()

  for (const event of events) {
    const ts = Date.parse(event.publishedAt)
    if (!Number.isFinite(ts) || ts > nowMs || ts < previousStart) continue
    const isCurrent = ts >= currentStart

    if (isCurrent) {
      const prevTheme = currentThemes.get(event.category)
      currentThemes.set(event.category, {
        label: event.category,
        color: CATEGORY_COLORS[event.category] ?? '#737c8c',
        count: (prevTheme?.count ?? 0) + 1,
      })
    } else {
      previousThemes.set(event.category, (previousThemes.get(event.category) ?? 0) + 1)
    }

    const refs = event.countries.length ? event.countries : event.country ? [event.country] : []
    const seenIso = new Set<string>()
    for (const ref of refs) {
      const key = ref.iso3.toUpperCase()
      if (seenIso.has(key)) continue
      seenIso.add(key)
      if (isCurrent) {
        const prev = currentCountries.get(key)
        currentCountries.set(key, {
          label: ref.name,
          iso3: key,
          color: prev?.color ?? CATEGORY_COLORS[event.category] ?? '#737c8c',
          count: (prev?.count ?? 0) + 1,
        })
      } else {
        previousCountries.set(key, (previousCountries.get(key) ?? 0) + 1)
      }
    }
  }

  return {
    countries: buildTrendRows(currentCountries, previousCountries, 6),
    themes: buildTrendRows(currentThemes, previousThemes, 6),
  }
}

export function computeHistogram(events: NewsEvent[], period: WorldPeriod, nowMs = Date.now()): HistogramBucket[] {
  const bucketCount = period === '24h' ? 12 : period === '7j' ? 7 : 15
  const span = PERIOD_MS[period]
  const start = nowMs - span
  const step = span / bucketCount

  const buckets: HistogramBucket[] = Array.from({ length: bucketCount }, (_, index) => {
    const startMs = start + index * step
    const endMs = startMs + step
    const date = new Date(endMs)
    const label =
      period === '24h'
        ? date.toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' })
        : date.toLocaleDateString('fr-FR', { day: '2-digit', month: 'short' })
    return { startMs, endMs, label, count: 0 }
  })

  for (const event of events) {
    const ts = Date.parse(event.publishedAt)
    if (!Number.isFinite(ts) || ts < start || ts > nowMs) continue
    const idx = Math.min(bucketCount - 1, Math.max(0, Math.floor((ts - start) / step)))
    buckets[idx].count += 1
  }

  return buckets
}

export function watchedIso3Set(watchedNames: string[], countries?: CountrySummary[]): Set<string> {
  const result = new Set<string>()
  if (!watchedNames.length || !countries?.length) return result
  const watchedFolded = new Set(watchedNames.map((name) => fold(name)))
  for (const country of countries) {
    if (watchedFolded.has(fold(country.name))) result.add(country.iso3.toUpperCase())
  }
  return result
}

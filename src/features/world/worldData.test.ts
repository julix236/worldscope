import { describe, expect, it } from 'vitest'
import type { CountrySummary, NewsEvent } from '../../api/types'
import {
  choroplethColor,
  clusterEvents,
  computeHistogram,
  computeTrends,
  countByCountryIso3,
  filterEvents,
  sameCluster,
  type EventCluster,
  watchedIso3Set,
} from './worldData'

const NOW = Date.parse('2026-12-26T12:00:00.000Z')

function makeEvent(overrides: Partial<NewsEvent> = {}): NewsEvent {
  return {
    id: overrides.id ?? 'ev-1',
    title: overrides.title ?? 'Réunion diplomatique à Genève',
    summary: overrides.summary ?? 'Discussions multilatérales en cours.',
    publishedAt: overrides.publishedAt ?? new Date(NOW - 3 * 3600_000).toISOString(),
    firstSeenAt: overrides.firstSeenAt ?? new Date(NOW - 3 * 3600_000).toISOString(),
    category: overrides.category ?? 'Diplomatie',
    color: overrides.color ?? '#1b365d',
    country: overrides.country ?? { iso3: 'CHE', name: 'Suisse', flag: '🇨🇭' },
    countries: overrides.countries ?? [{ iso3: 'CHE', name: 'Suisse', flag: '🇨🇭' }],
    region: overrides.region ?? 'Europe',
    lat: overrides.lat ?? 46.2,
    lng: overrides.lng ?? 6.15,
    placeLabel: overrides.placeLabel ?? 'Genève',
    lang: 'fr',
    sources: overrides.sources ?? [
      { id: 'f24', name: 'France 24', url: 'https://example.org/1', kind: 'presse', lang: 'fr' },
    ],
    articles: [],
    verification: overrides.verification ?? {
      level: 'single',
      status: '1 source',
      explanation: 'Source unique',
    },
  }
}

describe('filterEvents', () => {
  const events: NewsEvent[] = [
    makeEvent({
      id: 'recent-multi',
      publishedAt: new Date(NOW - 2 * 3600_000).toISOString(),
      category: 'Sécurité',
      sources: [
        { id: 's1', name: 'AFP', url: 'https://example.org/a', kind: 'presse', lang: 'fr' },
        { id: 's2', name: 'ONU', url: 'https://example.org/b', kind: 'institution', lang: 'fr' },
      ],
    }),
    makeEvent({
      id: 'week-old',
      publishedAt: new Date(NOW - 4 * 86_400_000).toISOString(),
      category: 'Humanitaire',
      title: 'Aide d’urgence au Soudan',
    }),
    makeEvent({ id: 'month-old', publishedAt: new Date(NOW - 20 * 86_400_000).toISOString(), category: 'Économie' }),
  ]

  it('filtre par période, catégorie, nombre de sources et recherche texte', () => {
    expect(
      filterEvents(events, { period: '24h', category: 'Toutes', minSources: 1, query: '', nowMs: NOW }).map(
        (e) => e.id,
      ),
    ).toEqual(['recent-multi'])
    expect(
      filterEvents(events, { period: '7j', category: 'Toutes', minSources: 2, query: '', nowMs: NOW }).map((e) => e.id),
    ).toEqual(['recent-multi'])
    expect(
      filterEvents(events, { period: '30j', category: 'Humanitaire', minSources: 1, query: 'soudan', nowMs: NOW }).map(
        (e) => e.id,
      ),
    ).toEqual(['week-old'])
  })

  it('respecte le curseur temporel cutoffMs', () => {
    const cutoff = NOW - 3 * 86_400_000
    const res = filterEvents(events, {
      period: '7j',
      category: 'Toutes',
      minSources: 1,
      query: '',
      cutoffMs: cutoff,
      nowMs: NOW,
    })
    expect(res.map((e) => e.id)).toEqual(['week-old'])
  })
})

describe('clusterEvents', () => {
  it('regroupe plusieurs événements au même lieu et cumule les sources distinctes', () => {
    const e1 = makeEvent({
      id: 'a',
      lat: 48.85,
      lng: 2.35,
      country: { iso3: 'FRA', name: 'France', flag: '🇫🇷' },
      countries: [{ iso3: 'FRA', name: 'France', flag: '🇫🇷' }],
      sources: [
        { id: 's1', name: 'Source 1', url: 'https://example.org/1', kind: 'presse', lang: 'fr' },
        { id: 's2', name: 'Source 2', url: 'https://example.org/2', kind: 'presse', lang: 'fr' },
      ],
    })
    const e2 = makeEvent({
      id: 'b',
      lat: 48.86,
      lng: 2.34,
      country: { iso3: 'FRA', name: 'France', flag: '🇫🇷' },
      countries: [{ iso3: 'FRA', name: 'France', flag: '🇫🇷' }],
      sources: [
        { id: 's2', name: 'Source 2', url: 'https://example.org/2', kind: 'presse', lang: 'fr' },
        { id: 's3', name: 'Source 3', url: 'https://example.org/3', kind: 'institution', lang: 'fr' },
      ],
    })
    const clusters = clusterEvents([e1, e2], NOW)
    expect(clusters).toHaveLength(1)
    expect(clusters[0].count).toBe(2)
    expect(clusters[0].sourceCount).toBe(3)
    expect(clusters[0].hasRecent).toBe(true)
  })
})

describe('computeTrends, computeHistogram, choroplethColor, watchedIso3Set', () => {
  it('calcule les variations entre la période courante et la période précédente', () => {
    const events: NewsEvent[] = [
      makeEvent({
        id: 'c1',
        publishedAt: new Date(NOW - 1 * 86_400_000).toISOString(),
        category: 'Sécurité',
        countries: [{ iso3: 'UKR', name: 'Ukraine', flag: '🇺🇦' }],
        country: { iso3: 'UKR', name: 'Ukraine', flag: '🇺🇦' },
      }),
      makeEvent({
        id: 'c2',
        publishedAt: new Date(NOW - 2 * 86_400_000).toISOString(),
        category: 'Sécurité',
        countries: [{ iso3: 'UKR', name: 'Ukraine', flag: '🇺🇦' }],
        country: { iso3: 'UKR', name: 'Ukraine', flag: '🇺🇦' },
      }),
      makeEvent({
        id: 'p1',
        publishedAt: new Date(NOW - 9 * 86_400_000).toISOString(),
        category: 'Sécurité',
        countries: [{ iso3: 'UKR', name: 'Ukraine', flag: '🇺🇦' }],
        country: { iso3: 'UKR', name: 'Ukraine', flag: '🇺🇦' },
      }),
      makeEvent({
        id: 'c3',
        publishedAt: new Date(NOW - 2 * 86_400_000).toISOString(),
        category: 'Humanitaire',
        countries: [{ iso3: 'SDN', name: 'Soudan', flag: '🇸🇩' }],
        country: { iso3: 'SDN', name: 'Soudan', flag: '🇸🇩' },
      }),
    ]

    const { countries, themes } = computeTrends(events, '7j', NOW)
    expect(countries[0]).toMatchObject({ iso3: 'UKR', current: 2, previous: 1, deltaPct: 100, isNew: false })
    expect(countries[1]).toMatchObject({ iso3: 'SDN', current: 1, previous: 0, deltaPct: null, isNew: true })
    expect(themes[0]).toMatchObject({ label: 'Sécurité', current: 2, previous: 1, deltaPct: 100 })
  })

  it('construit un histogramme et une échelle choroplèthe cohérents', () => {
    const events = [
      makeEvent({ id: 'h1', publishedAt: new Date(NOW - 2 * 3600_000).toISOString() }),
      makeEvent({ id: 'h2', publishedAt: new Date(NOW - 3 * 86_400_000).toISOString() }),
    ]
    const buckets = computeHistogram(events, '7j', NOW)
    expect(buckets).toHaveLength(7)
    expect(buckets.reduce((acc, b) => acc + b.count, 0)).toBe(2)

    expect(choroplethColor(0, 5)).toBeNull()
    expect(choroplethColor(5, 5)).toContain('176, 56, 48')

    const counts = countByCountryIso3(events)
    expect(counts.get('CHE')).toBe(2)

    const summaries: CountrySummary[] = [
      { iso3: 'FRA', iso2: 'FR', name: 'France', flag: '🇫🇷', region: 'Europe', capital: 'Paris' },
      { iso3: 'SDN', iso2: 'SD', name: 'Soudan', flag: '🇸🇩', region: 'Afrique', capital: 'Khartoum' },
    ]
    expect([...watchedIso3Set(['france', 'Soudan'], summaries)]).toEqual(['FRA', 'SDN'])
  })
})

describe('sameCluster', () => {
  it('ne signale un changement que si les événements ou le halo changent', () => {
    const event = {} as NewsEvent
    const cluster = { events: [event], hasRecent: true } as EventCluster
    expect(sameCluster(cluster, { ...cluster, events: [event] })).toBe(true)
    expect(sameCluster(cluster, { ...cluster, hasRecent: false })).toBe(false)
    expect(sameCluster(cluster, { ...cluster, events: [{} as NewsEvent] })).toBe(false)
  })
})

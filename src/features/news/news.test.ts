import { describe, expect, it } from 'vitest'
import type { NewsArticle, NewsEvent } from '../../api/types'
import type { Preferences } from '../../lib/watch'
import { buildBackup, parseBackup } from './backup'
import { briefingMarkdown, buildBriefing } from './briefingLogic'
import { detectNews } from './detect'
import { csvCell, savedToCsv, savedToMarkdown } from './exports'
import { filterEvents, findCurrent, readFilters, toParams } from './filters'
import { relatedLaw, similarEvents } from './related'

const now = Date.parse('2026-03-10T12:00:00Z')
const article = (id: string, lang: 'fr' | 'en' = 'fr'): NewsArticle => ({
  id,
  title: `Article ${id}`,
  summary: 'Extrait',
  publishedAt: '2026-03-10T10:00:00Z',
  url: `https://exemple.test/${id}`,
  sourceId: 'rfi',
  sourceName: 'RFI',
  lang,
})
const event = (id: string, patch: Partial<NewsEvent> = {}): NewsEvent => ({
  id,
  title: `Événement ${id}`,
  summary: 'Résumé',
  publishedAt: '2026-03-10T10:00:00Z',
  firstSeenAt: '2026-03-10T10:00:00Z',
  category: 'Diplomatie',
  color: '#000',
  countries: [],
  region: 'Europe',
  lang: 'fr',
  sources: [{ id: 'rfi', name: 'RFI', url: 'https://exemple.test', kind: 'presse', lang: 'fr' }],
  articles: [article(`${id}-a`)],
  verification: { level: 'single', status: 'Source unique', explanation: '' },
  ...patch,
})
const prefs = (patch: Partial<Preferences> = {}): Preferences => ({
  countries: [],
  regions: [],
  themes: [],
  organizations: [],
  savedEvents: [],
  history: [],
  notifications: { newEvents: true, savedUpdates: true, dailySummary: false },
  ...patch,
})
const sudan = { iso3: 'SDN', name: 'Soudan', flag: '' }
const marks = { saved: new Set<string>(), read: new Set<string>() }

describe('filtres', () => {
  const events = [
    event('1', { countries: [sudan], title: 'Cessez-le-feu au Soudan' }),
    event('2', { publishedAt: '2026-03-01T10:00:00Z', articles: [article('x', 'en')] }),
  ]
  const ids = (params: string, extra = marks) =>
    filterEvents(events, readFilters(new URLSearchParams(params)), extra, now).map((item) => item.id)

  it('combine recherche sans accents, pays, langue, période et tri', () => {
    expect(ids('q=cessez+evenement')).toEqual([])
    expect(ids('q=CESSEZ+soudan')).toEqual(['1'])
    expect(ids('pays=SDN')).toEqual(['1'])
    expect(ids('langue=en')).toEqual(['2'])
    expect(ids('periode=24h')).toEqual(['1'])
    expect(ids('tri=anciens')).toEqual(['2', '1'])
  })
  it('garde l’événement ouvert dans les non lus', () => {
    const read = new Set(['1', '2'])
    expect(ids('vue=nonlus', { saved: new Set(), read })).toEqual([])
    expect(filterEvents(events, { vue: 'nonlus' }, { saved: new Set(), read, keep: '2' }, now)).toHaveLength(1)
  })
  it('n’écrit que les filtres actifs dans l’URL', () => {
    expect(toParams({ q: '', pays: 'SDN' })).toEqual({ pays: 'SDN' })
  })
  it('retrouve un événement dont l’identifiant a changé', () => {
    const saved = event('ancien', { articles: [article('x', 'en')] })
    expect(findCurrent(saved, events)?.id).toBe('2')
  })
})

describe('rapprochements', () => {
  it('exige un mot-clé ou un pays avant de proposer un texte', () => {
    expect(relatedLaw(event('1', { title: 'Sommet', summary: '' })).documents).toEqual([])
    const linked = relatedLaw(event('2', { title: 'Le Conseil de sécurité vote à l’ONU' }))
    expect(linked.documents.map(({ document }) => document.id)).toContain('un-charter')
    expect(linked.organizations.map(({ organization }) => organization.id)).toContain('un')
  })
  it('classe les événements similaires par pays commun', () => {
    const base = event('1', { countries: [sudan] })
    const near = event('2', { countries: [sudan] })
    expect(similarEvents(base, [base, near, event('3', { region: 'Asie', category: 'Autre' })])).toEqual([near])
  })
})

describe('détection des nouveautés', () => {
  const watch = prefs({ countries: ['Soudan'] })
  const first = event('1', { countries: [sudan] })

  it('ne notifie rien au premier passage', () => {
    const result = detectNews([first], watch, [])
    expect(result.fresh).toEqual([])
    expect(result.seen).toEqual(['1', '1-a'])
  })
  it('signale un nouvel événement suivi une seule fois', () => {
    const second = event('2', { countries: [sudan] })
    const result = detectNews([first, second, event('3')], watch, ['1', '1-a'])
    expect(result.fresh.map((item) => item.id)).toEqual(['2'])
    expect(detectNews([first, second], watch, result.seen).fresh).toEqual([])
  })
  it('ignore un regroupement renommé et signale les publications d’un favori', () => {
    const grown = event('9', { countries: [sudan], articles: [article('1-a'), article('neuf')] })
    const result = detectNews([grown], prefs({ countries: ['Soudan'], savedEvents: [first] }), ['1', '1-a'])
    expect(result.fresh).toEqual([])
    expect(result.updates).toEqual([{ event: grown, count: 1 }])
  })
})

describe('exports', () => {
  const saved = [event('1', { title: '=HYPERLINK("x") [a]' })]

  it('échappe le CSV et neutralise les formules', () => {
    expect(csvCell('a "b"')).toBe('"a ""b"""')
    expect(savedToCsv(saved, { 1: 'note' })).toContain('"\'=HYPERLINK(""x"") [a]"')
  })
  it('écrit un Markdown sourcé', () => {
    const markdown = savedToMarkdown(saved, { 1: 'ma note' })
    expect(markdown).toContain('\\[a\\]')
    expect(markdown).toContain('(https://exemple.test/1-a)')
    expect(markdown).toContain('Note : ma note')
  })
  it('compose la revue de presse de la période', () => {
    const old = event('old', { publishedAt: '2026-03-01T00:00:00Z' })
    const briefing = buildBriefing(
      [event('1', { countries: [sudan] }), old],
      [],
      prefs({ countries: ['Soudan'] }),
      24,
      now,
    )
    expect(briefing.total).toBe(1)
    expect(briefing.followed).toHaveLength(1)
    expect(briefingMarkdown(briefing, '24 heures')).toContain('## Mes suivis')
  })
})

describe('import et export des données', () => {
  const store: Record<string, string> = {
    'worldscope-watch-preferences-v1': JSON.stringify(prefs({ savedEvents: [event('1')] })),
    'worldscope-academy-v1': '{"done":[]}',
    autre: '"ignoré"',
  }
  const storage = {
    length: Object.keys(store).length,
    key: (index: number) => Object.keys(store)[index],
    getItem: (key: string) => store[key],
  }
  const file = (data: unknown) => JSON.stringify({ app: 'worldscope', version: 1, exportedAt: '', data })

  it('n’exporte que les données WorldScope et les relit', () => {
    const backup = parseBackup(JSON.stringify(buildBackup(storage)))
    expect(Object.keys(backup.data)).toEqual(['worldscope-watch-preferences-v1', 'worldscope-academy-v1'])
  })
  it('réimporte les valeurs simples (date de visite, repli du menu)', () => {
    const data = { 'worldscope-watch-visit-v1': '2026-03-10T12:00:00Z', 'worldscope-rail-collapsed-v1': true }
    expect(parseBackup(file(data)).data).toEqual(data)
  })
  it('refuse les fichiers douteux', () => {
    const unsafe = event('1', { articles: [{ ...article('a'), url: 'javascript:alert(1)' }] })
    expect(() => parseBackup('{')).toThrow()
    expect(() => parseBackup('{"data":{}}')).toThrow()
    expect(() => parseBackup(file({ autre: {} }))).toThrow()
    expect(() => parseBackup(file({ 'worldscope-watch-preferences-v1': { countries: 'FRA' } }))).toThrow()
    expect(() => parseBackup(file({ 'worldscope-watch-preferences-v1': { savedEvents: [unsafe] } }))).toThrow()
  })
})

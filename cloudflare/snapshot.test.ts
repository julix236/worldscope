import { expect, it } from 'vitest'
import type { CountryDetail } from '../src/api/types.ts'
import { isTransient, mergeDetail } from './snapshot.ts'

const detail = (ok: Record<string, boolean>, tag: string): CountryDetail => ({
  country: { iso3: 'FRA', iso2: 'FR', name: 'France', flag: '', region: 'Europe', capital: 'Paris' },
  indicators: ok['banque-mondiale']
    ? [{ id: tag, label: tag, group: 'Économie', format: 'number', points: [{ year: 2025, value: 1 }] }]
    : [],
  facts: ok.wikidata ? [{ kind: 'Capitale', label: tag, url: '' }] : [],
  summary: ok.wikipedia ? { extract: tag, url: '' } : undefined,
  sources: Object.entries(ok).map(([id, up]) => ({ id, name: id, url: '', ok: up, count: 1, fetchedAt: tag })),
})

it('une source en panne garde ses données précédentes, les autres sont actualisées', () => {
  const known = detail({ 'banque-mondiale': true, wikidata: true, wikipedia: false }, 'hier')
  const fresh = detail({ 'banque-mondiale': false, wikidata: true, wikipedia: true }, 'aujourd’hui')
  const merged = mergeDetail(fresh, known)
  expect(merged.indicators[0].id).toBe('hier')
  expect(merged.facts.map((fact) => fact.label)).toEqual(['aujourd’hui'])
  expect(merged.summary?.extract).toBe('aujourd’hui')
  expect(merged.sources.map((source) => [source.ok, source.fetchedAt])).toEqual([
    [true, 'hier'],
    [true, 'aujourd’hui'],
    [true, 'aujourd’hui'],
  ])
})

it('distingue une panne passagère d’une absence de données', () => {
  expect(isTransient({ error: 'HTTP 429' })).toBe(true)
  expect(isTransient({ error: 'HTTP 403' })).toBe(true)
  expect(isTransient({ error: 'Délai dépassé' })).toBe(true)
  expect(isTransient({ error: 'Pays absent de cette base' })).toBe(false)
  expect(isTransient({})).toBe(false)
})

import { formatPosition } from '../../lib/format'
import { describe, expect, it } from 'vitest'
import type { ComparePayload, CountryDetail, CountrySummary, Series } from '../../api/types'
import {
  chartData,
  compareRows,
  comparisonCsv,
  csvCell,
  dossierMarkdown,
  factSection,
  keyFigures,
  latestPoint,
  mentions,
  parseCountriesParam,
} from './logic'

const summary = (iso3: string, name: string): CountrySummary => ({
  iso3,
  iso2: iso3.slice(0, 2),
  name,
  flag: '',
  region: 'Europe',
  capital: 'Paris',
})

const series = (id: string, label: string, points: [number, number][]): Series => ({
  id,
  label,
  group: 'Économie',
  format: 'number',
  points: points.map(([year, value]) => ({ year, value })),
})

const payload: ComparePayload = {
  countries: [
    {
      country: summary('FRA', 'France'),
      indicators: [
        series('pop', 'Population', [
          [2022, 10],
          [2023, 30],
        ]),
      ],
    },
    { country: summary('DEU', 'Allemagne'), indicators: [series('pop', 'Population', [[2021, 50]])] },
    { country: summary('ITA', 'Italie'), indicators: [] },
  ],
}

describe('latestPoint', () => {
  it('prend l’année la plus récente, quel que soit l’ordre', () => {
    expect(
      latestPoint(
        series('a', 'A', [
          [2023, 3],
          [2020, 1],
          [2021, 2],
        ]),
      ),
    ).toEqual({ year: 2023, value: 3 })
  })
  it('ignore les valeurs non finies et renvoie undefined sans donnée', () => {
    expect(
      latestPoint(
        series('a', 'A', [
          [2024, NaN],
          [2020, 1],
        ]),
      )?.year,
    ).toBe(2020)
    expect(latestPoint(series('a', 'A', []))).toBeUndefined()
  })
})

describe('keyFigures', () => {
  it('met la population avant le reste et écarte les séries vides', () => {
    const items = keyFigures([
      series('x', 'Inflation', [[2020, 1]]),
      series('y', 'Vide', []),
      series('p', 'Population', [[2020, 2]]),
    ])
    expect(items.map((item) => item.series.id)).toEqual(['p', 'x'])
  })
})

describe('compareRows', () => {
  const [row] = compareRows(payload)
  it('classe par valeur décroissante et garde l’année de chaque pays', () => {
    expect(row.cells.map((cell) => [cell.iso3, cell.point?.year, cell.rank])).toEqual([
      ['FRA', 2023, 2],
      ['DEU', 2021, 1],
      ['ITA', undefined, undefined],
    ])
  })
  it('signale les années différentes', () => expect(row.mixedYears).toBe(true))
  it('fusionne les séries par année pour le graphique', () => {
    expect(chartData(payload, 'pop')).toEqual([
      { year: 2021, DEU: 50 },
      { year: 2022, FRA: 10 },
      { year: 2023, FRA: 30 },
    ])
  })
})

describe('csv', () => {
  it('échappe virgules, guillemets et retours à la ligne', () => {
    expect(csvCell('a,b')).toBe('"a,b"')
    expect(csvCell('dit "oui"')).toBe('"dit ""oui"""')
    expect(csvCell('l1\nl2')).toBe('"l1\nl2"')
    expect(csvCell(12.5)).toBe('12.5')
    expect(csvCell(undefined)).toBe('')
  })
  it('exporte une ligne par pays et indicateur avec l’année', () => {
    const countries = payload.countries.map((item) => item.country)
    const lines = comparisonCsv(compareRows(payload), countries).split('\n')
    expect(lines[0]).toBe('indicateur,groupe,pays,iso3,annee,valeur,rang,source')
    expect(lines).toContain('Population,Économie,France,FRA,2023,30,2,Banque mondiale')
    expect(lines).toContain('Population,Économie,Italie,ITA,,,,Banque mondiale')
  })
})

describe('parseCountriesParam', () => {
  it('normalise, dédoublonne et rejette les codes invalides', () => {
    expect(parseCountriesParam('fra, DEU,fra,XX,ABCD')).toEqual(['FRA', 'DEU'])
    expect(parseCountriesParam(null)).toEqual([])
  })
})

describe('dossierMarkdown', () => {
  const detail: CountryDetail = {
    country: summary('FRA', 'France'),
    indicators: [series('SP.POP.TOTL', 'Population totale', [[2023, 68000000]])],
    facts: [
      { kind: 'Langue officielle', label: 'français', url: 'https://www.wikidata.org/wiki/Q150' },
      { kind: 'Langue officielle', label: 'français', url: 'https://www.wikidata.org/wiki/Q150' },
    ],
    summary: { extract: 'Pays d’Europe.', url: 'https://fr.wikipedia.org/wiki/France' },
    sources: [
      {
        id: 'wb',
        name: 'Banque mondiale',
        url: 'https://data.worldbank.org',
        ok: true,
        count: 1,
        fetchedAt: '2026-01-02T00:00:00Z',
      },
    ],
  }
  const md = dossierMarkdown(detail, [], new Date('2026-03-01T00:00:00Z'))
  it('contient titre, chiffres avec année et sources', () => {
    expect(md).toContain('# France')
    expect(md).toContain('Population totale')
    expect(md).toContain('(2023)')
    expect(md).toContain('[Banque mondiale](https://data.worldbank.org)')
  })
  it('dédoublonne les faits et omet les sections absentes', () => {
    expect(md.match(/\[français\]/g)).toHaveLength(1)
    expect(md).not.toContain('Déplacements')
    expect(md).not.toContain('Actualités liées')
  })
})

describe('rattachements', () => {
  it('range les faits par onglet', () => {
    const section = (kind: string) => factSection({ kind, label: 'x', url: '' })
    expect(section('Organisation internationale')).toBe('diplomacy')
    expect(section('Événement historique daté')).toBe('history')
    expect(section('Forme de gouvernement')).toBe('institutions')
  })
  it('ne confond pas Niger et Nigeria', () => {
    expect(mentions(['Affaire du Nigeria'], 'Niger')).toBe(false)
    expect(mentions(['Frontière (Niger)'], 'Niger')).toBe(true)
  })
})

describe('formatPosition', () => {
  it('arrondit au degré et nomme les hémisphères', () => {
    expect(formatPosition(46.2, 2.4)).toBe('46° N, 2° E')
    expect(formatPosition(-14.6, -57.9)).toBe('15° S, 58° O')
  })
})

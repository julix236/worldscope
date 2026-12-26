import { expect, it } from 'vitest'
import {
  cleanExtract,
  mergeCountries,
  readBankPage,
  toDisplacement,
  toFacts,
  toSeries,
  toSummaries,
} from './countries.ts'
import { mergeHazards, parseEonet, parseGdacs, parseUsgs, translatePlace } from './hazards.ts'

const usgs = parseUsgs({
  features: [
    {
      id: 'us1',
      properties: { mag: 5.1, place: '77 km WNW of Van, Turkey', time: Date.parse('2026-12-26T08:58:00Z'), url: 'https://earthquake.usgs.gov/x', alert: null, type: 'earthquake' },
      geometry: { coordinates: [105.6, 29.1, 10] },
    },
  ],
}) // prettier-ignore

const gdacs = parseGdacs(
  `<rss><channel><item><title>Orange earthquake</title><link>http://www.gdacs.org/r?a=1&amp;b=2</link>
  <gdacs:fromdate>Sat, 26 Dec 2026 08:58:07 GMT</gdacs:fromdate><georss:point>29.08 105.63</georss:point>
  <gdacs:eventtype>EQ</gdacs:eventtype><gdacs:eventid>7</gdacs:eventid><gdacs:alertlevel>Orange</gdacs:alertlevel>
  <gdacs:severity unit="M" value="5.1">x</gdacs:severity><gdacs:country>China</gdacs:country></item></channel></rss>`,
  Date.parse('2026-12-26T12:00:00Z'),
)

it('aléas : lecture, traduction et fusion des doublons', () => {
  expect(usgs[0].title).toBe('Séisme de magnitude 5,1 · 77 km ONO de Van, Turquie')
  expect(gdacs[0]).toMatchObject({ title: 'Séisme de magnitude 5,1 · Chine', magnitude: 5.1, severity: 'warning' })
  expect(gdacs[0].url).toBe('https://www.gdacs.org/r?a=1&b=2')
  expect(mergeHazards(usgs, gdacs)).toMatchObject([{ id: 'usgs-us1', severity: 'warning' }])
  expect(translatePlace('South Sandwich Islands region')).toBe('South Sandwich Islands region')
})

it('EONET : garde la dernière position et écarte brûlages dirigés et doublons GDACS', () => {
  const event = (id: string, title: string, source = 'JTWC') => ({
    id,
    title,
    link: 'https://eonet.gsfc.nasa.gov/x',
    categories: [{ id: 'severeStorms' }],
    sources: [{ id: source, url: 'https://example.org/' }],
    geometry: [
      { date: '2026-12-22T06:00:00Z', type: 'Point', coordinates: [1, 2] },
      { date: '2026-12-23T06:00:00Z', type: 'Point', coordinates: [3, 4], magnitudeValue: 70, magnitudeUnit: 'kts' },
    ],
  })
  const events = [event('1', 'Tropical Cyclone 08P'), event('2', 'Prescribed Fire X'), event('3', 'Flood', 'GDACS')]
  expect(parseEonet({ events })).toMatchObject([
    { title: 'Cyclone 08P', kind: 'cyclone', lat: 4, lng: 3, severity: 'warning' },
  ])
})

it('pays : agrégats exclus, Taïwan et Palestine présents même sans Banque mondiale', () => {
  const row = {
    id: 'ABW', iso2Code: 'AW', name: 'Aruba', region: { id: 'LCN', value: 'Latin America ' },
    incomeLevel: { id: 'HIC' }, capitalCity: 'Oranjestad', latitude: '12.5', longitude: '-70',
  } // prettier-ignore
  const list = mergeCountries([row, { ...row, id: 'AFE', region: { id: 'NA', value: 'Aggregates' } }])
  const codes = list.map((country) => country.iso3)
  expect(codes).toEqual(expect.arrayContaining(['ABW', 'TWN', 'PSE', 'FRA']))
  expect(codes).not.toContain('AFE')
  expect(list.find((country) => country.iso3 === 'ABW')).toMatchObject({ region: 'Amériques', flag: '🇦🇼' })
})

it('séries : valeurs nulles ignorées, ordre chronologique, conversion d’unité', () => {
  const row = (id: string, date: string, value: number | null) => ({ indicator: { id }, date, value })
  const series = toSeries([
    row('SP.POP.TOTL', '2025', 2),
    row('SP.POP.TOTL', '2024', null),
    row('SP.POP.TOTL', '2023', 1),
    row('EN.GHG.CO2.PC.CE.AR5', '2024', 4.5),
  ])
  expect(series[0].points).toEqual([{ year: 2023, value: 1 }, { year: 2025, value: 2 }]) // prettier-ignore
  expect(series[1].points).toEqual([{ year: 2024, value: 4500 }])
})

it('Wikidata : libellés manquants écartés, article et monnaies extraits', () => {
  const value = (text: string) => ({ value: text })
  const row = (kind: string, id: string, label?: string, code?: string) => ({
    kind: value(kind),
    value: value(id),
    valueLabel: label ? value(label) : undefined,
    code: code ? value(code) : undefined,
    date: undefined,
  })
  const { facts, currencies, article } = toFacts([
    row('Capitale', 'http://www.wikidata.org/entity/Q90', 'Paris'),
    row('Capitale', 'http://www.wikidata.org/entity/Q90', 'Paris'),
    row('Législature', 'http://www.wikidata.org/entity/Q1', 'Q1'),
    row('Monnaie', 'http://www.wikidata.org/entity/Q2', 'yen', 'JPY'),
    row('article', 'https://fr.wikipedia.org/wiki/France', 'France'),
  ])
  expect(facts.map((fact) => fact.label)).toEqual(['Paris', 'Yen'])
  expect(facts[0].url).toBe('https://www.wikidata.org/wiki/Q90')
  expect(currencies).toEqual(['JPY'])
  expect(article).toContain('/wiki/France')
})

it('HCR : dernière année commune, tirets lus comme zéro', () => {
  const row = (year: number, refugees: number | string) => ({ year, refugees, asylum_seekers: 1, idps: '-' })
  expect(toDisplacement([row(2025, 5), row(2026, 6)], [row(2026, '-')], 'PSE')).toMatchObject({
    year: 2026,
    refugeesFrom: 6,
    refugeesHosted: 0,
    idps: 0,
    note: expect.stringContaining('UNRWA'),
  })
  expect(toDisplacement([], [], 'FRA')).toBeUndefined()
})

it('Banque mondiale : une réponse tronquée est refusée, donc jamais mise en cache', () => {
  const row = { indicator: { id: 'SP.POP.TOTL' }, date: '2025', value: 1 }
  expect(readBankPage([{ total: 1 }, [row]])).toHaveLength(1)
  expect(() => readBankPage([{ total: 2 }, [row]])).toThrow('Réponse incomplète')
  expect(() => readBankPage([{ message: [] }])).toThrow('Pays absent')
})

it('Wikipédia : lot de titres, redirections suivies, homonymies et articles absents écartés', () => {
  const intro = 'Le Vietnam (en vietnamien : Việt Nam (écouter)), est un pays d’Asie du Sud-Est, bordé par la mer.'
  const summaries = toSummaries(['Viêt Nam', 'Géorgie', 'Absent'], {
    query: {
      redirects: [{ from: 'Viêt Nam', to: 'Vietnam' }],
      pages: [
        { title: 'Vietnam', extract: `52,970 Deutsche Bank\n\n${intro}`, canonicalurl: 'https://fr.wikipedia.org/wiki/Vietnam' },
        { title: 'Géorgie', extract: intro, canonicalurl: '', pageprops: { disambiguation: '' } },
        { title: 'Absent', canonicalurl: '' },
      ],
    },
  }) // prettier-ignore
  expect([...summaries.keys()]).toEqual(['Viêt Nam'])
  expect(summaries.get('Viêt Nam')?.extract).toMatch(/^Le Vietnam.*, est un pays/)
  expect(cleanExtract(intro)).not.toContain('Việt')
})

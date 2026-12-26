import type { ComparePayload, CountryDetail, CountrySummary, NewsEvent, Series, WikidataFact } from '../../api/types'
import { fold, formatDate, formatValue } from '../../lib/format'

export type Point = Series['points'][number]

export const worldBankUrl = (detail: CountryDetail, seriesId?: string) => {
  const { iso2 } = detail.country
  return seriesId && /^[A-Z]{2}\./.test(seriesId)
    ? `https://data.worldbank.org/indicator/${seriesId}?locations=${iso2}`
    : `https://data.worldbank.org/country/${iso2}`
}

export const MAX_COMPARED = 7
/** La saisie manuelle s'arrête avant ; seul un groupe prédéfini (G7) va jusqu'au maximum. */
export const MAX_PICKED = 5

export const COMPARE_GROUPS = [
  { label: 'G7', iso3: ['CAN', 'FRA', 'DEU', 'ITA', 'JPN', 'GBR', 'USA'] },
  { label: 'BRICS (cinq premiers membres)', iso3: ['BRA', 'RUS', 'IND', 'CHN', 'ZAF'] },
  { label: 'UE : grands pays', iso3: ['FRA', 'DEU', 'ITA', 'ESP', 'POL'] },
  { label: 'France et voisins', iso3: ['FRA', 'DEU', 'ITA', 'ESP', 'BEL'] },
  { label: 'Maghreb', iso3: ['DZA', 'MAR', 'TUN', 'LBY', 'MRT'] },
  { label: 'Asie du Sud-Est', iso3: ['IDN', 'THA', 'VNM', 'PHL', 'MYS'] },
  { label: 'Afrique : grandes économies', iso3: ['NGA', 'ZAF', 'EGY', 'ETH', 'KEN'] },
] as const

export function latestPoint(series: Series): Point | undefined {
  let best: Point | undefined
  for (const point of series.points) {
    if (Number.isFinite(point.value) && (!best || point.year > best.year)) best = point
  }
  return best
}

const KEY_FIGURES = ['population', 'pib par habitant', 'pib', 'esperance', 'inflation', 'chomage']

/** Chiffres clés de la vue d'ensemble : les séries usuelles d'abord, dans cet ordre. */
export function keyFigures(indicators: Series[], max = 6) {
  const score = (series: Series) => {
    const text = fold(`${series.id} ${series.label}`)
    const index = KEY_FIGURES.findIndex((word) => text.includes(word))
    return index === -1 ? KEY_FIGURES.length : index
  }
  return indicators
    .map((series) => ({ series, point: latestPoint(series) }))
    .filter((item): item is { series: Series; point: Point } => item.point !== undefined)
    .sort((a, b) => score(a.series) - score(b.series))
    .slice(0, max)
}

export const groupSeries = (indicators: Series[]) => {
  const groups = new Map<Series['group'], Series[]>()
  for (const series of indicators) {
    if (!series.points.length) continue
    groups.set(series.group, [...(groups.get(series.group) ?? []), series])
  }
  return [...groups]
}

export type FactSection = 'institutions' | 'diplomacy' | 'history'

export function factSection(fact: WikidataFact): FactSection {
  const kind = fold(fact.kind)
  if (/organisation internationale|diplomat|membre de|affiliation/.test(kind)) return 'diplomacy'
  if (/histor|evenement|independance|fondation|creation/.test(kind)) return 'history'
  return 'institutions'
}

export function mentions(texts: string[], name: string) {
  const needle = ` ${fold(name)} `
  return texts.some((text) => ` ${fold(text)} `.includes(needle))
}

export function factsOfKind(facts: WikidataFact[], ...kinds: string[]) {
  const wanted = kinds.map(fold)
  const seen = new Set<string>()
  return facts.filter((fact) => {
    const key = `${fold(fact.kind)}|${fold(fact.label)}`
    if (!wanted.includes(fold(fact.kind)) || seen.has(key)) return false
    seen.add(key)
    return true
  })
}

export const safeDate = (value?: string) => {
  if (!value) return ''
  return Number.isNaN(Date.parse(value)) ? value : formatDate(value)
}

export type Cell = { iso3: string; point?: Point; rank?: number }
export type CompareRow = { series: Series; cells: Cell[]; mixedYears: boolean }

/** Une ligne par indicateur ; rang 1 = valeur la plus haute parmi les pays ayant une donnée. */
export function compareRows(payload: ComparePayload): CompareRow[] {
  const rows = new Map<string, { series: Series; points: Map<string, Point | undefined> }>()
  for (const { country, indicators } of payload.countries) {
    for (const series of indicators) {
      const row = rows.get(series.id) ?? { series, points: new Map() }
      row.points.set(country.iso3, latestPoint(series))
      rows.set(series.id, row)
    }
  }
  return [...rows.values()].map(({ series, points }) => {
    const cells: Cell[] = payload.countries.map(({ country }) => ({
      iso3: country.iso3,
      point: points.get(country.iso3),
    }))
    const values = cells.flatMap((cell) => (cell.point ? [cell.point.value] : []))
    for (const cell of cells) {
      if (cell.point) cell.rank = 1 + values.filter((value) => value > cell.point!.value).length
    }
    const years = new Set(cells.flatMap((cell) => (cell.point ? [cell.point.year] : [])))
    return { series, cells, mixedYears: years.size > 1 }
  })
}

export function chartData(payload: ComparePayload, seriesId: string) {
  const byYear = new Map<number, Record<string, number>>()
  for (const { country, indicators } of payload.countries) {
    const series = indicators.find((item) => item.id === seriesId)
    for (const point of series?.points ?? []) {
      byYear.set(point.year, { ...byYear.get(point.year), [country.iso3]: point.value })
    }
  }
  return [...byYear]
    .sort(([a], [b]) => a - b)
    .map(([year, values]) => ({ year, ...values }) as { year: number } & Record<string, number>)
}

export function csvCell(value: string | number | undefined) {
  const text = value === undefined ? '' : String(value)
  return /[",;\r\n]/.test(text) ? `"${text.replaceAll('"', '""')}"` : text
}

export function comparisonCsv(rows: CompareRow[], countries: CountrySummary[]) {
  const names = new Map(countries.map((country) => [country.iso3, country.name]))
  const lines = [['indicateur', 'groupe', 'pays', 'iso3', 'annee', 'valeur', 'rang', 'source'].join(',')]
  for (const { series, cells } of rows) {
    for (const cell of cells) {
      lines.push(
        [
          series.label,
          series.group,
          names.get(cell.iso3) ?? cell.iso3,
          cell.iso3,
          cell.point?.year,
          cell.point?.value,
          cell.rank,
          'Banque mondiale',
        ]
          .map(csvCell)
          .join(','),
      )
    }
  }
  return lines.join('\n')
}

export function parseCountriesParam(value: string | null) {
  const codes = (value ?? '')
    .split(',')
    .map((code) => code.trim().toUpperCase())
    .filter((code) => /^[A-Z]{3}$/.test(code))
  return [...new Set(codes)].slice(0, MAX_COMPARED)
}

const link = (label: string, url?: string) => (url ? `[${label}](${url})` : label)

export function dossierMarkdown(detail: CountryDetail, events: NewsEvent[], now = new Date()) {
  const { country, indicators, facts, summary, displacement, sources } = detail
  const out = [`# ${country.name}`, '']
  out.push(`${[country.region, country.capital && `capitale : ${country.capital}`].filter(Boolean).join(' · ')}`, '')

  if (summary) out.push('## Présentation', '', summary.extract, '', `Source : ${link('Wikipédia', summary.url)}`, '')

  const figures = keyFigures(indicators, 12)
  if (figures.length) {
    out.push('## Chiffres clés', '')
    for (const { series, point } of figures) {
      out.push(`- ${series.label} : ${formatValue(point.value, series.format)} (${point.year})`)
    }
    out.push('', 'Source : Banque mondiale', '')
  }

  const kinds = [...new Set(facts.map((fact) => fact.kind))]
  if (kinds.length) {
    out.push('## Faits institutionnels et historiques', '')
    for (const kind of kinds) {
      out.push(`### ${kind}`, '')
      for (const fact of factsOfKind(facts, kind)) {
        out.push(`- ${link(fact.label, fact.url)}${fact.date ? ` (${safeDate(fact.date)})` : ''}`)
      }
      out.push('')
    }
    out.push('Source : Wikidata', '')
  }

  if (displacement) {
    out.push(
      `## Déplacements de population (${displacement.year})`,
      '',
      `- Réfugiés originaires du pays : ${displacement.refugeesFrom}`,
      `- Réfugiés accueillis : ${displacement.refugeesHosted}`,
      `- Demandeurs d'asile : ${displacement.asylumSeekers}`,
      `- Déplacés internes : ${displacement.idps}`,
      '',
      `Source : ${link('HCR', displacement.url)}`,
      '',
    )
  }

  if (events.length) {
    out.push('## Actualités liées', '')
    for (const event of events.slice(0, 15)) {
      const origin = event.sources[0]
      out.push(
        `- ${safeDate(event.publishedAt)} : ${link(event.title, origin?.url)}${origin ? ` (${origin.name})` : ''}`,
      )
    }
    out.push('')
  }

  if (sources.length) {
    out.push('## Sources', '')
    for (const source of sources) {
      out.push(
        `- ${link(source.name, source.url)} : ${source.ok ? 'disponible' : 'indisponible'}, relevé le ${safeDate(source.fetchedAt)}`,
      )
    }
    out.push('')
  }

  out.push(`Fiche générée le ${formatDate(now.toISOString())} par WorldScope.`)
  return out.join('\n')
}

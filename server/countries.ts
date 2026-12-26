import type {
  ComparePayload,
  CountryDetail,
  CountrySummary,
  Displacement,
  Series,
  SeriesFormat,
  WikidataFact,
} from '../src/api/types.ts'
import { countryName, flagOf, places } from './geo.ts'
import { cached, fetchJson, NoData, track, type Source } from './http.ts'
import { truncate } from './text.ts'

const HOUR = 3_600_000

type Indicator = { id: string; label: string; group: Series['group']; format: SeriesFormat; scale?: number }
const indicator = (id: string, label: string, group: Series['group'], format: SeriesFormat, scale?: number) => ({
  id, label, group, format, scale,
}) // prettier-ignore

export const indicators: Indicator[] = [
  indicator('SP.POP.TOTL', 'Population', 'Démographie', 'number'),
  indicator('SP.POP.GROW', 'Croissance démographique', 'Démographie', 'percent'),
  indicator('SP.URB.TOTL.IN.ZS', 'Population urbaine', 'Démographie', 'percent'),
  indicator('SP.DYN.LE00.IN', 'Espérance de vie', 'Démographie', 'years'),
  indicator('NY.GDP.MKTP.CD', 'PIB (dollars courants)', 'Économie', 'usd'),
  indicator('NY.GDP.PCAP.CD', 'PIB par habitant', 'Économie', 'usd'),
  indicator('NY.GDP.MKTP.KD.ZG', 'Croissance du PIB', 'Économie', 'percent'),
  indicator('FP.CPI.TOTL.ZG', 'Inflation (prix à la consommation)', 'Économie', 'percent'),
  indicator('SL.UEM.TOTL.ZS', 'Chômage (estimation OIT)', 'Économie', 'percent'),
  indicator('GC.DOD.TOTL.GD.ZS', 'Dette de l’administration centrale (% du PIB)', 'Économie', 'percent'),
  indicator('NE.EXP.GNFS.ZS', 'Exportations (% du PIB)', 'Économie', 'percent'),
  indicator('IT.NET.USER.ZS', 'Utilisateurs d’Internet (% de la population)', 'Social', 'percent'),
  indicator('SH.XPD.CHEX.GD.ZS', 'Dépenses de santé (% du PIB)', 'Social', 'percent'),
  indicator('SE.XPD.TOTL.GD.ZS', 'Dépenses publiques d’éducation (% du PIB)', 'Social', 'percent'),
  indicator('SI.POV.GINI', 'Indice de Gini (0 à 100)', 'Social', 'number'),
  // Publié en tonnes : converti en kilogrammes pour rester lisible sans décimale.
  indicator('EN.GHG.CO2.PC.CE.AR5', 'Émissions de CO₂ par habitant (kg)', 'Environnement', 'number', 1000),
  indicator('AG.LND.FRST.ZS', 'Surface forestière (% du territoire)', 'Environnement', 'percent'),
  indicator('AG.SRF.TOTL.K2', 'Superficie', 'Environnement', 'area'),
  indicator('MS.MIL.XPND.GD.ZS', 'Dépenses militaires (% du PIB)', 'Défense', 'percent'),
]

const incomeLevels: Record<string, string> = {
  HIC: 'Revenu élevé',
  UMC: 'Revenu intermédiaire supérieur',
  LMC: 'Revenu intermédiaire inférieur',
  LIC: 'Revenu faible',
}

const worldBankRegions: Record<string, string> = {
  EAS: 'Asie-Pacifique',
  SAS: 'Asie-Pacifique',
  ECS: 'Europe',
  LCN: 'Amériques',
  NAC: 'Amériques',
  MEA: 'Moyen-Orient',
  SSF: 'Afrique',
}

type BankCountry = {
  id: string
  iso2Code: string
  name: string
  region: { id: string; value: string }
  incomeLevel: { id: string }
  capitalCity: string
  latitude: string
  longitude: string
}

const localSummaries = (): CountrySummary[] =>
  [...places.values()].map(({ iso3, iso2, name, flag, region, capital, lat, lng }) => ({
    iso3,
    iso2,
    name,
    flag,
    region,
    // Statut contesté : la capitale n'est donnée que par les faits sourcés de la fiche.
    capital: ['ISR', 'PSE', 'ESH'].includes(iso3) ? '' : capital,
    lat,
    lng,
  }))

export function mergeCountries(bank: BankCountry[]): CountrySummary[] {
  const merged = new Map(localSummaries().map((country) => [country.iso3, country]))
  for (const row of bank) {
    // CHI (îles Anglo-Normandes) n'est ni un pays ni un code ISO.
    if (row.region.value.trim() === 'Aggregates' || row.id === 'CHI') continue
    const local = merged.get(row.id)
    const lat = parseFloat(row.latitude)
    const lng = parseFloat(row.longitude)
    merged.set(row.id, {
      ...(local ?? {
        iso3: row.id,
        iso2: row.iso2Code,
        name: countryName(row.iso2Code, row.name),
        flag: flagOf(row.iso2Code),
        region: worldBankRegions[row.region.id] ?? row.region.value.trim(),
        capital: row.capitalCity,
        ...(Number.isFinite(lat) && Number.isFinite(lng) && { lat, lng }),
      }),
      incomeLevel: incomeLevels[row.incomeLevel.id],
    })
  }
  return [...merged.values()].sort((a, b) => a.name.localeCompare(b.name, 'fr'))
}

const bankSource: Source = { id: 'banque-mondiale', name: 'Banque mondiale', url: 'https://data.worldbank.org/' }

// Une première requête trop lente aboutit en général à la seconde, une fois la réponse prête côté Banque mondiale.
const bankFetch = { timeout: 15_000, retries: 1 }

export async function getCountries(): Promise<CountrySummary[]> {
  try {
    return await cached('countries', 24 * HOUR, async () => {
      const { value, status } = await track(
        bankSource,
        () =>
          fetchJson<[unknown, BankCountry[]]>(
            'https://api.worldbank.org/v2/country?format=json&per_page=400',
            bankFetch,
          ),
        (data) => data[1].length,
      )
      if (!value) throw new Error(status.error)
      return mergeCountries(value[1])
    })
  } catch {
    return mergeCountries([])
  }
}

type BankRow = { indicator: { id: string }; date: string; value: number | null }

export function toSeries(rows: BankRow[]): Series[] {
  return indicators.flatMap(({ id, label, group, format, scale = 1 }) => {
    const points = rows
      .filter((row) => row.indicator.id === id && typeof row.value === 'number')
      .map((row) => ({ year: Number(row.date), value: row.value! * scale }))
      .sort((a, b) => a.year - b.year)
    return points.length ? [{ id, label, group, format, points }] : []
  })
}

type BankPage = [{ total?: number; message?: unknown }, (BankRow[] | null)?]

/** Une réponse tronquée est une panne : elle ne doit pas rester vingt-quatre heures en cache. */
export function readBankPage([head, rows]: BankPage): BankRow[] {
  if (!Array.isArray(rows)) throw new NoData('Pays absent de cette base')
  if (rows.length < (head.total ?? 0)) throw new Error('Réponse incomplète')
  return rows
}

const loadSeries = (iso3: string) =>
  cached(`series:${iso3}`, 24 * HOUR, async () => {
    const ids = indicators.map((item) => item.id).join(';')
    const data = await fetchJson<BankPage>(
      `https://api.worldbank.org/v2/country/${iso3}/indicator/${ids}?source=2&format=json&per_page=5000`,
      bankFetch,
    )
    return toSeries(readBankPage(data))
  }, 7 * 24 * HOUR) // prettier-ignore

type Binding = Record<'kind' | 'value' | 'valueLabel' | 'date' | 'code', { value: string } | undefined>

const wikidataQuery = (iso3: string) => `SELECT ?kind ?value ?valueLabel ?date ?code WHERE {
  ?country wdt:P298 "${iso3}".
  {
    VALUES (?claim ?main ?kind) {
      (p:P36 ps:P36 "Capitale") (p:P35 ps:P35 "Chef de l’État") (p:P6 ps:P6 "Chef du gouvernement")
      (p:P122 ps:P122 "Forme de gouvernement") (p:P194 ps:P194 "Législature") (p:P37 ps:P37 "Langue officielle")
      (p:P38 ps:P38 "Monnaie") (p:P463 ps:P463 "Organisation internationale")
      (p:P530 ps:P530 "Relation diplomatique")
    }
    ?country ?claim ?statement. ?statement ?main ?value; a wikibase:BestRank.
    FILTER NOT EXISTS { ?statement pq:P582 ?end }
    OPTIONAL { ?value wdt:P498 ?code }
  } UNION {
    ?value schema:about ?country; schema:isPartOf <https://fr.wikipedia.org/>.
    BIND("article" AS ?kind)
  }
  SERVICE wikibase:label { bd:serviceParam wikibase:language "fr,mul,en". }
} LIMIT 800`

// Requête séparée : ajoutée à la précédente, elle dépasse le délai sur les grands pays.
const historyQuery = (iso3: string) => `SELECT ?kind ?value ?valueLabel ?date WHERE {
  ?country wdt:P298 "${iso3}".
  {
    ?country p:P793 ?statement. ?statement ps:P793 ?value.
    OPTIONAL { ?statement pq:P585 ?point } OPTIONAL { ?statement pq:P580 ?start }
    OPTIONAL { ?value wdt:P585 ?eventPoint } OPTIONAL { ?value wdt:P580 ?eventStart }
    BIND(COALESCE(?point, ?start, ?eventPoint, ?eventStart) AS ?date)
    FILTER(BOUND(?date))
    MINUS { ?statement wikibase:rank wikibase:DeprecatedRank }
    BIND("Événement historique daté" AS ?kind)
  } UNION {
    ?country p:P571 ?statement. ?statement ps:P571 ?date; a wikibase:BestRank.
    BIND(?country AS ?value)
    BIND("Fondation" AS ?kind)
  } UNION {
    ?country wdt:P2184 ?topic.
    ?value schema:about ?topic; schema:isPartOf <https://fr.wikipedia.org/>.
    BIND("history" AS ?kind)
  }
  SERVICE wikibase:label { bd:serviceParam wikibase:language "fr,mul,en". }
} LIMIT 300`

const capitalize = (value: string) => value.charAt(0).toLocaleUpperCase('fr') + value.slice(1)

export function toFacts(bindings: Binding[]) {
  const facts = new Map<string, WikidataFact>()
  const currencies = new Set<string>()
  let article: string | undefined
  let historyArticle: string | undefined
  for (const row of bindings) {
    const kind = row.kind?.value
    const url = row.value?.value
    const label = row.valueLabel?.value
    if (!kind || !url) continue
    if (kind === 'article') {
      article ??= url
      continue
    }
    if (kind === 'history') {
      if (!historyArticle || url.includes('/wiki/Histoire')) historyArticle = url
      continue
    }
    if (kind === 'Monnaie' && row.code && /^[A-Z]{3}$/.test(row.code.value) && row.code.value !== 'EUR')
      currencies.add(row.code.value)
    // Sans libellé, Wikidata renvoie l'identifiant brut.
    if (!label || /^Q\d+$/.test(label)) continue
    const founding = kind === 'Fondation'
    facts.set(`${kind}|${founding ? row.date?.value : label}`, {
      kind,
      label: founding ? 'Date de fondation enregistrée' : capitalize(label),
      url: url.replace('http://www.wikidata.org/entity/', 'https://www.wikidata.org/wiki/'),
      ...(row.date && { date: row.date.value }),
    })
  }
  const sorted = [...facts.values()].sort(
    (a, b) => (a.date ?? '').localeCompare(b.date ?? '') || a.label.localeCompare(b.label, 'fr'),
  )
  return { facts: sorted, currencies: [...currencies].slice(0, 4), article, historyArticle }
}

const queryWikidata = async (query: string) => {
  const data = await fetchJson<{ results: { bindings: Binding[] } }>('https://query.wikidata.org/sparql', {
    accept: 'application/sparql-results+json',
    body: new URLSearchParams({ query }),
    timeout: 25_000,
  })
  return toFacts(data.results.bindings)
}

const loadFacts = (iso3: string) =>
  cached(`facts:${iso3}`, 24 * HOUR, async () => {
    const result = await queryWikidata(wikidataQuery(iso3))
    if (!result.facts.length) throw new NoData('Aucun fait disponible')
    return result
  }, 7 * 24 * HOUR) // prettier-ignore

const loadHistory = (iso3: string) =>
  cached(`history:${iso3}`, 24 * HOUR, () => queryWikidata(historyQuery(iso3)), 7 * 24 * HOUR)

type WikiPage = {
  title: string
  extract?: string
  canonicalurl: string
  thumbnail?: { source: string }
  pageprops?: { disambiguation?: string }
}
type WikiRename = { from: string; to: string }
export type WikiQuery = { query: { pages: WikiPage[]; normalized?: WikiRename[]; redirects?: WikiRename[] } }
export type Summary = { extract: string; url: string; thumbnail?: string }

/** Retire les restes de graphiques et les parenthèses de prononciation ou de traduction. */
export function cleanExtract(extract: string) {
  return extract
    .split('\n')
    .map((line) => line.trim())
    .filter((line) => line.length > 60 && /[.!?»)]$/.test(line))
    .join(' ')
    .replace(/\s*\((?:[^()]|\([^()]*\))*\)/g, (group) => (/ : |\//.test(group) ? '' : group))
    .replace(/\s+/g, ' ')
    .replace(/ ([,.])/g, '$1')
    .trim()
}

export function toSummaries(titles: string[], { query }: WikiQuery): Map<string, Summary> {
  const renames = new Map([...(query.normalized ?? []), ...(query.redirects ?? [])].map(({ from, to }) => [from, to]))
  const pages = new Map(query.pages.map((page) => [page.title, page]))
  return new Map(
    titles.flatMap((title): [string, Summary][] => {
      let name = title
      for (let hops = 0; hops < 3 && renames.has(name); hops++) name = renames.get(name)!
      const page = pages.get(name)
      const extract = cleanExtract(page?.extract ?? '')
      if (!page || !extract || page.pageprops?.disambiguation !== undefined) return []
      return [[title, { extract: truncate(extract, 1200), url: page.canonicalurl, thumbnail: page.thumbnail?.source }]]
    }),
  )
}

// Maximum accepté par l'API pour des introductions.
export const WIKI_BATCH = 20

export async function loadSummaries(titles: string[]) {
  const query = new URLSearchParams({
    action: 'query',
    format: 'json',
    formatversion: '2',
    redirects: '1',
    prop: 'extracts|pageimages|info|pageprops',
    exintro: '1',
    explaintext: '1',
    exlimit: 'max',
    piprop: 'thumbnail',
    pithumbsize: '330',
    pilimit: 'max',
    inprop: 'url',
    ppprop: 'disambiguation',
    titles: titles.join('|'),
  })
  return toSummaries(titles, await fetchJson<WikiQuery>(`https://fr.wikipedia.org/w/api.php?${query}`))
}

const loadSummary = (title: string) =>
  cached(`wiki:${title}`, 24 * HOUR, async () => {
    const summary = (await loadSummaries([title])).get(title)
    if (!summary) throw new NoData('Article introuvable')
    return summary
  })

type HcrRow = Record<'year' | 'refugees' | 'asylum_seekers' | 'idps', number | string>
const count = (value: number | string | undefined) => Number(value) || 0

export function toDisplacement(from: HcrRow[], hosted: HcrRow[], iso3: string): Displacement | undefined {
  const latest = (rows: HcrRow[], year: number) => rows.find((row) => count(row.year) === year)
  const year = Math.max(0, ...[...from, ...hosted].map((row) => count(row.year)))
  if (!year) return undefined
  const origin = latest(from, year)
  const asylum = latest(hosted, year)
  return {
    year,
    refugeesFrom: count(origin?.refugees),
    refugeesHosted: count(asylum?.refugees),
    asylumSeekers: count(asylum?.asylum_seekers),
    idps: count(origin?.idps),
    url: 'https://www.unhcr.org/refugee-statistics/',
    ...(iso3 === 'PSE' && { note: 'Hors réfugiés palestiniens relevant de l’UNRWA.' }),
  }
}

const loadDisplacement = (iso3: string) =>
  cached(`hcr:${iso3}`, 24 * HOUR, async () => {
    const thisYear = new Date().getFullYear()
    // Sans cf_type=ISO, l'API attend ses propres codes (HAI, GFR…) et peut renvoyer un autre pays.
    const query = (side: 'coo' | 'coa') =>
      fetchJson<{ items: HcrRow[] }>(
        `https://api.unhcr.org/population/v1/population/?limit=20&yearFrom=${thisYear - 4}&yearTo=${thisYear}&cf_type=ISO&${side}=${iso3}`,
      )
    const [from, hosted] = await Promise.all([query('coo'), query('coa')])
    const result = toDisplacement(from.items, hosted.items, iso3)
    if (!result) throw new NoData('Aucune donnée pour ce pays')
    return result
  }, 7 * 24 * HOUR) // prettier-ignore

type Rate = { date: string; base: string; quote: string; rate: number }

const loadRates = () =>
  cached('rates', 6 * HOUR, async () => {
    const rows = await fetchJson<Rate[]>('https://api.frankfurter.dev/v2/rates?base=EUR')
    return new Map(rows.map((row) => [row.quote, row]))
  })

const titleOf = (article: string) => decodeURIComponent(article.split('/wiki/')[1]).replaceAll('_', ' ')

/** Toutes les sources sauf Wikipédia, dont les articles sont désignés par Wikidata. */
export async function gatherCountry(iso3: string) {
  const country = (await getCountries()).find((item) => item.iso3 === iso3)
  if (!country) return null
  const [series, facts, timeline, displacement, rates] = await Promise.all([
    track(
      { ...bankSource, url: `https://data.worldbank.org/country/${iso3}` },
      () => loadSeries(iso3),
      (list) => list.length,
    ),
    track(
      { id: 'wikidata', name: 'Wikidata', url: 'https://www.wikidata.org/' },
      () => loadFacts(iso3),
      (result) => result.facts.length,
    ),
    track(
      { id: 'wikidata-history', name: 'Wikidata · chronologie', url: 'https://www.wikidata.org/' },
      () => loadHistory(iso3),
      (result) => result.facts.length,
    ),
    track({ id: 'hcr-stats', name: 'HCR · statistiques', url: 'https://www.unhcr.org/refugee-statistics/' }, () =>
      loadDisplacement(iso3),
    ),
    track(
      { id: 'frankfurter', name: 'Frankfurter · taux de change', url: 'https://frankfurter.dev/' },
      loadRates,
      (map) => map.size,
    ),
  ])
  const { article } = facts.value ?? {}
  const { historyArticle } = timeline.value ?? {}
  return {
    country,
    series,
    facts,
    timeline,
    displacement,
    rates,
    article,
    title: article ? titleOf(article) : country.name,
    // Plusieurs articles peuvent être liés : celui intitulé « Histoire de… » passe en premier.
    historyTitle: historyArticle && titleOf(historyArticle),
  }
}

export type Gathered = NonNullable<Awaited<ReturnType<typeof gatherCountry>>>

export async function finishCountry(
  gathered: Gathered,
  summarize: (title: string) => Promise<Summary> = loadSummary,
): Promise<CountryDetail> {
  const { country, series, facts, timeline, displacement, rates, article, title, historyTitle } = gathered
  const summary = await track({ id: 'wikipedia', name: 'Wikipédia', url: article ?? 'https://fr.wikipedia.org/' }, () =>
    summarize(title),
  )
  const history = historyTitle ? await summarize(historyTitle).catch(() => undefined) : undefined
  const currencyRates = (facts.value?.currencies ?? []).flatMap((code) => {
    const rate = rates.value?.get(code)
    return rate ? [{ code, perEuro: rate.rate, date: rate.date, url: 'https://frankfurter.dev/' }] : []
  })
  return {
    country,
    indicators: series.value ?? [],
    facts: [...(facts.value?.facts ?? []), ...(timeline.value?.facts ?? [])],
    summary: summary.value,
    history,
    displacement: displacement.value,
    ...(currencyRates.length && { currencyRates }),
    sources: [series.status, facts.status, timeline.status, summary.status, displacement.status, rates.status],
  }
}

export async function getCountry(iso3: string): Promise<CountryDetail | null> {
  const gathered = await gatherCountry(iso3)
  return gathered && finishCountry(gathered)
}

export async function compare(codes: string[]): Promise<ComparePayload | null> {
  const all = await getCountries()
  const selected = codes.map((code) => all.find((country) => country.iso3 === code))
  if (selected.some((country) => !country)) return null
  return {
    countries: await Promise.all(
      selected.map(async (country) => ({
        country: country!,
        indicators:
          (
            await track(
              bankSource,
              () => loadSeries(country!.iso3),
              (list) => list.length,
            )
          ).value ?? [],
      })),
    ),
  }
}

// Contrat entre server/ et le front. Le serveur n'importe que les types.

export type NewsCategory =
  'Diplomatie' | 'Humanitaire' | 'Sécurité' | 'Politique' | 'Économie' | 'Environnement' | 'Autre'

export type Lang = 'fr' | 'en'

export type CountryRef = { iso3: string; name: string; flag: string }

export type NewsSource = { id: string; name: string; url: string; kind: 'presse' | 'institution'; lang: Lang }

export type NewsArticle = {
  id: string
  title: string
  summary: string
  publishedAt: string
  url: string
  imageUrl?: string
  sourceId: string
  sourceName: string
  lang: Lang
}

export type NewsEvent = {
  id: string
  title: string
  summary: string
  publishedAt: string
  firstSeenAt: string
  category: NewsCategory
  color: string
  country?: CountryRef
  countries: CountryRef[]
  region: string
  lat?: number
  lng?: number
  locationPrecision?: 'city' | 'country'
  placeLabel?: string
  imageUrl?: string
  lang: Lang
  sources: NewsSource[]
  articles: NewsArticle[]
  verification: { level: 'single' | 'corroborated' | 'official'; status: string; explanation: string }
}

export type SourceStatus = {
  id: string
  name: string
  url: string
  ok: boolean
  count: number
  fetchedAt: string
  error?: string
}

export type NewsPayload = { events: NewsEvent[]; sources: SourceStatus[]; generatedAt: string }

export type HazardKind = 'earthquake' | 'cyclone' | 'flood' | 'wildfire' | 'volcano' | 'drought' | 'storm' | 'other'

export type Hazard = {
  id: string
  kind: HazardKind
  title: string
  lat: number
  lng: number
  at: string
  severity: 'info' | 'warning' | 'critical'
  magnitude?: number
  source: string
  url: string
}

export type HazardPayload = { hazards: Hazard[]; sources: SourceStatus[]; generatedAt: string }

export type CountrySummary = {
  iso3: string
  iso2: string
  name: string
  flag: string
  region: string
  capital: string
  lat?: number
  lng?: number
  incomeLevel?: string
}

export type SeriesFormat = 'number' | 'usd' | 'percent' | 'years' | 'area'

export type Series = {
  id: string
  label: string
  group: 'Démographie' | 'Économie' | 'Social' | 'Environnement' | 'Défense'
  format: SeriesFormat
  points: { year: number; value: number }[]
}

export type WikidataFact = { kind: string; label: string; url: string; date?: string }

export type Displacement = {
  year: number
  refugeesFrom: number
  refugeesHosted: number
  asylumSeekers: number
  idps: number
  url: string
  note?: string
}

export type CountryDetail = {
  country: CountrySummary
  indicators: Series[]
  facts: WikidataFact[]
  summary?: { extract: string; url: string; thumbnail?: string }
  history?: { extract: string; url: string }
  displacement?: Displacement
  currencyRates?: { code: string; perEuro: number; date: string; url: string }[]
  sources: SourceStatus[]
}

export type ComparePayload = { countries: { country: CountrySummary; indicators: Series[] }[] }

export type HealthPayload = { ok: boolean; uptime: number; sources: SourceStatus[] }

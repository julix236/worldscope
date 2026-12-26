import type { CountryRef } from '../src/api/types.ts'
import { gazetteer } from './gazetteer.ts'
import { fold, tokenize, type Token } from './text.ts'

export type Place = {
  iso3: string
  iso2: string
  name: string
  nameEn: string
  flag: string
  region: string
  capital: string
  lat: number
  lng: number
}

type Kind = 'name' | 'demonym' | 'city' | 'capital' | 'zone' | 'actor' | 'ignore'
type Spot = { label: string; lat: number; lng: number }
type Entry = { tokens: string[]; iso3: string; kind: Kind; caps: boolean; exact?: string[]; spot?: Spot }
export type Mention = { iso3: string; kind: Kind; spot?: Spot; first: number; length: number; located: boolean }

const french = new Intl.DisplayNames(['fr'], { type: 'region' })
const english = new Intl.DisplayNames(['en'], { type: 'region' })

// Noms Intl inadaptés à l'affichage (doubles noms, régions administratives).
const displayNames: Record<string, string> = {
  CD: 'République démocratique du Congo',
  CG: 'République du Congo',
  HK: 'Hong Kong',
  MM: 'Birmanie',
  MO: 'Macao',
  PS: 'Palestine',
  VA: 'Vatican',
}

export const countryName = (iso2: string, fallback = iso2) => {
  if (displayNames[iso2]) return displayNames[iso2]
  const name = /^[A-Z]{2}$/.test(iso2) ? french.of(iso2) : undefined
  return name && name !== iso2 ? name : fallback
}

export const flagOf = (iso2: string) =>
  /^[A-Z]{2}$/.test(iso2) ? String.fromCodePoint(...[...iso2].map((char) => 127397 + char.charCodeAt(0))) : ''

const actors: Record<string, string[]> = {
  USA: ['Trump', 'JD Vance', 'Marco Rubio', 'Maison Blanche', 'White House', 'Pentagone', 'Pentagon'],
  RUS: ['Poutine', 'Putin', 'Kremlin', 'Lavrov'],
  UKR: ['Zelensky', 'Zelenskyy', 'Zelenskiy', 'Zelenski'],
  ISR: ['Netanyahou', 'Netanyahu', 'Tsahal', 'IDF', 'Knesset'],
  FRA: ['Macron', 'Élysée', 'Quai d’Orsay', 'Matignon'],
  CHN: ['Xi Jinping'],
  TUR: ['Erdogan', 'PKK'],
  LBN: ['Hezbollah'],
  PSE: ['Hamas'],
  YEM: ['Houthi', 'Houthis'],
  SOM: ['Al-Shabaab', 'Chebabs', 'Al Shabaab'],
  NGA: ['Boko Haram'],
  IRN: ['Khamenei', 'IRGC', 'Gardiens de la révolution'],
  AFG: ['Taliban', 'Talibans'],
  PRK: ['Kim Jong Un', 'Kim Jong-un'],
  GBR: ['Downing Street'],
}
const actorKeys = new Set(Object.values(actors).flat().map(fold))

// Villes sièges d'institutions : citées pour l'institution plus souvent que pour le pays.
const seats = new Set(['geneve', 'la haye', 'bruxelles', 'new york', 'vienne'])

const ignored = [
  'océan Indien', 'Indian Ocean', 'golfe du Mexique', 'Gulf of Mexico', 'golfe d’Oman', 'Gulf of Oman', 'mer d’Oman',
  'mer du Japon', 'Sea of Japan', 'mer de Chine méridionale', 'mer de Chine orientale', 'mer de Chine',
  'South China Sea', 'East China Sea', 'golfe de Guinée', 'Gulf of Guinea', 'Latin American', 'South American',
  'North American', 'Central American', 'African American', 'Native American', 'American Indian', 'Latin America',
  'South America', 'North America', 'Central America', 'Copa America', 'sud-américain', 'sud-américaine',
  'sud-américains', 'sud-américaines', 'nord-américain', 'nord-américaine', 'latino-américain', 'latino-américaine',
  'latino-américains', 'latino-américaines', 'centre-américain', 'afro-américain', 'afro-américaine', 'accord de Paris',
  'Paris Agreement', 'Paris climate agreement', 'conventions de Genève', 'convention de Genève', 'Geneva Convention',
  'Geneva Conventions', 'convention de Vienne', 'Vienna Convention', 'statut de Rome', 'Rome Statute',
  'Washington Post', 'New York Times', 'New York Post', 'New Yorker', 'Jerusalem Post', 'Times of Israel',
  'Kyiv Independent', 'Moscow Times', 'South China Morning Post', 'Panama Papers', 'Russia Today', 'French Open',
  'Bank of America', 'Voice of America', 'dinde', 'Air India', 'Air France', 'Turkish Airlines',
  'French Fry', 'French fries', 'Camino de Santiago',
] // prettier-ignore

// Aussi des prénoms, patronymes ou marques : ignorés à côté d'un autre mot en capitale.
const ambiguous = new Set([
  'jordan', 'chad', 'georgia', 'sydney', 'charlotte', 'sofia', 'santiago', 'virginia', 'dallas', 'milan', 'cali',
  'phoenix', 'bergen', 'cork', 'florence', 'lima', 'boston', 'java', 'marseille', 'adelaide', 'paris', 'cologne',
]) // prettier-ignore
const americanGeorgia =
  /\b(atlanta|savannah|fulton|republicans?|democrats?|gop|senat|senate|senator|sheriff|county|governor)\b/

const locative = new Set(
  'dans en au aux a pres vers sur depuis in at near inside across into from on outside around over'.split(' '),
)
const leadingCaps = new Set(
  'in at the from to and with for across near inside of le la les l d en au a dans de du et why how as if after on'.split(
    ' ',
  ),
)

const plural = (word: string) => [word, `${word}s`]
const inflect = (word: string) => [...plural(word), ...plural(/(ien|een)$/.test(fold(word)) ? `${word}ne` : `${word}e`)]

const index = new Map<string, Entry[]>()
const register = (label: string, entry: Omit<Entry, 'tokens' | 'exact'>) => {
  const parts = tokenize(label)
  if (!parts.length) return
  const tokens = parts.map((part) => part.text)
  const acronym = parts.every((part) => part.raw === part.raw.toUpperCase())
  const list = index.get(tokens[0]) ?? []
  if (!index.has(tokens[0])) index.set(tokens[0], list)
  if (list.some((item) => item.tokens.join(' ') === tokens.join(' '))) return
  list.push({ ...entry, tokens, exact: acronym ? parts.map((part) => part.raw) : undefined })
}

for (const label of ignored) register(label, { iso3: '', kind: 'ignore', caps: false })
for (const label of ['pape', 'pope']) register(label, { iso3: 'VAT', kind: 'name', caps: false })

export const places = new Map<string, Place>()
for (const line of gazetteer.trim().split('\n')) {
  const [iso3, iso2, region, centre, names, adjectivesFr, adjectivesEn, cities, zones] = line.split('|')
  const [lat, lng] = centre.split(',').map(Number)
  const spots = (value: string) =>
    value
      .split(';')
      .filter(Boolean)
      .map((item) => {
        const [labels, position] = item.split('@')
        const [spotLat, spotLng] = position.split(',').map(Number)
        const aliases = labels.split('/')
        return { aliases, spot: { label: aliases[0], lat: spotLat, lng: spotLng } }
      })
  const cityList = spots(cities)
  const nameEn = english.of(iso2) ?? iso2
  places.set(iso3, {
    iso3,
    iso2,
    name: countryName(iso2),
    nameEn,
    flag: flagOf(iso2),
    region,
    capital: cityList[0]?.aliases[0] ?? '',
    lat,
    lng,
  })
  const labels = [countryName(iso2), french.of(iso2) ?? '', nameEn, ...names.split(';')]
  for (const label of labels) register(label, { iso3, kind: actorKeys.has(fold(label)) ? 'actor' : 'name', caps: true })
  for (const label of actors[iso3] ?? []) register(label, { iso3, kind: 'actor', caps: true })
  for (const word of adjectivesFr.split(';').filter(Boolean))
    for (const form of inflect(word)) register(form, { iso3, kind: 'demonym', caps: false })
  for (const word of adjectivesEn.split(';').filter(Boolean))
    for (const form of plural(word)) register(form, { iso3, kind: 'demonym', caps: true })
  cityList.forEach(({ aliases, spot }, position) => {
    for (const alias of aliases) register(alias, { iso3, kind: position ? 'city' : 'capital', caps: true, spot })
  })
  for (const { aliases, spot } of spots(zones))
    for (const alias of aliases) register(alias, { iso3, kind: 'zone', caps: true, spot })
}
for (const list of index.values()) list.sort((a, b) => b.tokens.length - a.tokens.length)

const capitalized = (token: Token | undefined) => !!token && /^\p{Lu}/u.test(token.raw)

function isPersonName(tokens: Token[], at: number, text: string) {
  const adjacent = (left?: Token, right?: Token) => !!left && !!right && text.slice(left.end, right.start) === ' '
  const previous = tokens[at - 1]
  const next = tokens[at + 1]
  return (
    (adjacent(tokens[at], next) && capitalized(next) && !index.has(next.text)) ||
    (adjacent(previous, tokens[at]) &&
      capitalized(previous) &&
      !leadingCaps.has(previous.text) &&
      !index.has(previous.text))
  )
}

/** Lieux cités, la plus longue expression d'abord (« Soudan du Sud » n'est pas « Soudan »). */
export function findMentions(value: string): { tokens: Token[]; mentions: Mention[] } {
  const text = value.normalize('NFC')
  const tokens = tokenize(text)
  const mentions: Mention[] = []
  for (let at = 0; at < tokens.length; at++) {
    const entry = index
      .get(tokens[at].text)
      ?.find(
        (item) =>
          item.tokens.every((part, offset) => tokens[at + offset]?.text === part) &&
          (!item.caps || capitalized(tokens[at])) &&
          (!item.exact || item.exact.every((raw, offset) => tokens[at + offset].raw === raw)),
      )
    if (!entry) continue
    const length = entry.tokens.length
    let iso3 = entry.iso3
    if (length === 1 && entry.kind !== 'demonym' && ambiguous.has(entry.tokens[0]) && isPersonName(tokens, at, text))
      iso3 = ''
    else if (entry.tokens[0] === 'georgia' && americanGeorgia.test(fold(text))) iso3 = 'USA'
    if (iso3)
      mentions.push({
        iso3,
        kind: entry.spot && seats.has(fold(entry.spot.label)) ? 'actor' : entry.kind,
        spot: entry.spot,
        first: at,
        length,
        located:
          locative.has(tokens[at - 1]?.text) || (tokens[at - 1]?.text === 'de' && tokens[at - 2]?.text === 'pres'),
      })
    at += length - 1
  }
  return { tokens, mentions }
}

const weights: Record<Kind, number> = {
  name: 1,
  city: 1.1,
  zone: 1.1,
  capital: 0.9,
  demonym: 0.7,
  actor: 0.3,
  ignore: 0,
}

const regionTerms: [string, RegExp][] = [
  ['Moyen-Orient', /\b(moyen orient|proche orient|middle east|mer rouge|red sea|ormuz|hormuz)\b/],
  ['Afrique', /\b(afrique|africa|sahel|africain|african|africaine|africains)\b/],
  ['Asie-Pacifique', /\b(asie|asia|asean|pacifique|pacific|asian|asiatique)\b/],
  ['Amériques', /\b(amerique|latin america|caraibes|caribbean|latino americain)\b/],
  ['Europe', /\b(europe|european|europeen|europeenne|europeens|eu|ue|otan|nato|schengen)\b/],
]

export type Location = {
  country?: CountryRef
  countries: CountryRef[]
  region: string
  lat?: number
  lng?: number
  locationPrecision?: 'city' | 'country'
  placeLabel?: string
}

const refOf = (iso3: string): CountryRef => {
  const place = places.get(iso3)!
  return { iso3, name: place.name, flag: place.flag }
}

// Au-delà des premières phrases, un pays n'est souvent cité qu'en passant (nationalité des victimes, rappel).
const LEAD = 200

/** Pays principal : le titre l'emporte sur le résumé, le lieu de l'action sur l'acteur cité. */
export function locate(title: string, summary: string): Location {
  const inTitle = findMentions(title)
  const inSummary = findMentions(summary)
  const scores = new Map<string, number>()
  const add = (iso3: string, value: number) => scores.set(iso3, (scores.get(iso3) ?? 0) + value)
  inTitle.mentions.forEach((mention, order) => {
    const next = inTitle.tokens[mention.first + mention.length]
    const last = inTitle.tokens[mention.first + mention.length - 1]
    const heading = mention.first === 0 && next && /^\s*:/.test(title.normalize('NFC').slice(last.end, next.start))
    add(
      mention.iso3,
      (10 + (mention.located ? 4 : 0) + (heading ? 6 : 0)) * weights[mention.kind] + (order === 0 ? 1 : 0),
    )
  })
  const summaryScores = new Map<string, number>()
  for (const mention of inSummary.mentions)
    summaryScores.set(
      mention.iso3,
      Math.min(6, (summaryScores.get(mention.iso3) ?? 0) + (mention.located ? 3 : 2) * weights[mention.kind]),
    )
  for (const [iso3, value] of summaryScores) add(iso3, value)
  // Washington est partie à presque tout ; l'événement se situe plutôt dans l'autre pays cité.
  if (scores.size > 1 && scores.has('USA')) scores.set('USA', scores.get('USA')! * 0.6)

  // Un gentilé isolé dans un résumé (« la diplomate suédoise ») ne situe pas l'événement.
  const ranked = [...scores]
    .filter(([, score]) => score >= 1.8)
    .sort((a, b) => b[1] - a[1])
    .map(([iso3]) => iso3)
  const cited = new Set([
    ranked[0],
    ...inTitle.mentions.map((mention) => mention.iso3),
    ...inSummary.mentions
      .filter((mention) => inSummary.tokens[mention.first].start < LEAD)
      .map((mention) => mention.iso3),
  ])
  const countries = [...scores]
    .filter(([iso3]) => cited.has(iso3))
    .sort((a, b) => b[1] - a[1])
    .map(([iso3]) => iso3)
  if (!ranked.length) {
    const text = fold(`${title} ${summary}`)
    return {
      countries: countries.slice(0, 8).map(refOf),
      region: regionTerms.find(([, pattern]) => pattern.test(text))?.[0] ?? 'International',
    }
  }
  const place = places.get(ranked[0])!
  const spots = [...inTitle.mentions, ...inSummary.mentions].filter(
    (mention) =>
      mention.iso3 === place.iso3 &&
      mention.spot &&
      // Une capitale désigne souvent le gouvernement : il faut « à », « in »…
      (mention.kind === 'city' || mention.kind === 'zone' || mention.located),
  )
  const spot = (spots.find((mention) => mention.kind === 'city') ?? spots[0])?.spot
  return {
    country: refOf(place.iso3),
    countries: countries.slice(0, 8).map(refOf),
    region: place.region,
    lat: spot?.lat ?? place.lat,
    lng: spot?.lng ?? place.lng,
    locationPrecision: spot ? 'city' : 'country',
    placeLabel: spot ? spot.label : `Centre approximatif · ${place.name}`,
  }
}

/** Nom français d'un pays ou d'une région cité seul (« Turkey », « New Mexico ») ; inchangé s'il est inconnu. */
export function translateName(name: string) {
  const { tokens, mentions } = findMentions(name.trim())
  const [mention] = mentions
  if (mentions.length !== 1 || mention.length !== tokens.length) return name.trim()
  return mention.spot?.label ?? places.get(mention.iso3)!.name
}

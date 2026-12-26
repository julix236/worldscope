import type { NewsEvent, NewsLocation, NewsProvider, NewsCategory } from './types'

const FEED_URL = '/api/news/france24'
const SOURCE_URL = 'https://www.france24.com/fr/rss'
let cached: NewsEvent[] | undefined
let cachedAt = 0

const locations: { name: string; flag: string; region: string; lat: number; lng: number; terms: string[]; cities?: { name: string; lat: number; lng: number }[] }[] = [
  { name:'Ukraine',flag:'🇺🇦',region:'Europe',lat:48.38,lng:31.17,terms:['ukraine','ukrainien','ukrainienne'],cities:[{name:'Kyiv / Kiev',lat:50.45,lng:30.52},{name:'Kharkiv',lat:49.99,lng:36.23}] },
  { name:'Équateur',flag:'🇪🇨',region:'Amériques',lat:-1.83,lng:-78.18,terms:['équateur','equateur','quito'],cities:[{name:'Quito',lat:-0.18,lng:-78.47}] },
  { name:'Tchad',flag:'🇹🇩',region:'Afrique',lat:15.45,lng:18.73,terms:['tchad','n’ djamena','ndjamena'] },
  { name:'Bangladesh',flag:'🇧🇩',region:'Asie-Pacifique',lat:23.68,lng:90.36,terms:['bangladesh','dhaka'] },
  { name:'Cuba',flag:'🇨🇺',region:'Amériques',lat:21.52,lng:-77.78,terms:['cuba','la havane','havana'] },
  { name:'Israël',flag:'🇮🇱',region:'Moyen-Orient',lat:31.05,lng:34.85,terms:['israël','israel','jérusalem','jerusalem','tel-aviv'],cities:[{name:'Jérusalem',lat:31.77,lng:35.21}] },
  { name:'Liban',flag:'🇱🇧',region:'Moyen-Orient',lat:33.85,lng:35.86,terms:['liban','beyrouth','beirut'],cities:[{name:'Beyrouth',lat:33.89,lng:35.50}] },
  { name:'Finlande',flag:'🇫🇮',region:'Europe',lat:64.00,lng:26.00,terms:['finlande','helsinki'] },
  { name:'République démocratique du Congo',flag:'🇨🇩',region:'Afrique',lat:-2.88,lng:23.66,terms:['république démocratique du congo','rd congo','congo-k'],cities:[{name:'Kinshasa',lat:-4.32,lng:15.31}] },
  { name:'Russie',flag:'🇷🇺',region:'Europe / Asie',lat:61.52,lng:105.32,terms:['russie','moscou','moscow'],cities:[{name:'Moscou',lat:55.75,lng:37.62}] },
  { name:'États-Unis',flag:'🇺🇸',region:'Amériques',lat:39.83,lng:-98.58,terms:['états-unis','etats-unis','washington'],cities:[{name:'Washington',lat:38.91,lng:-77.04}] },
  { name:'France',flag:'🇫🇷',region:'Europe',lat:46.23,lng:2.21,terms:['france','paris'],cities:[{name:'Paris',lat:48.86,lng:2.35}] },
  { name:'Iran',flag:'🇮🇷',region:'Moyen-Orient',lat:32.43,lng:53.69,terms:['iran','téhéran','teheran'] },
  { name:'Palestine',flag:'🇵🇸',region:'Moyen-Orient',lat:31.95,lng:35.23,terms:['palestine','gaza','bande de gaza'] },
  { name:'Inde',flag:'🇮🇳',region:'Asie-Pacifique',lat:20.59,lng:78.96,terms:['inde','new delhi','mumbai'] },
  { name:'Chine',flag:'🇨🇳',region:'Asie-Pacifique',lat:35.86,lng:104.20,terms:['chine','pékin','beijing'] },
  { name:'Soudan',flag:'🇸🇩',region:'Afrique',lat:12.86,lng:30.22,terms:['soudan','khartoum'] },
  { name:'Haïti',flag:'🇭🇹',region:'Amériques',lat:18.97,lng:-72.29,terms:['haïti','haiti','port-au-prince'] },
  { name:'Taïwan',flag:'🇹🇼',region:'Asie-Pacifique',lat:23.70,lng:121.00,terms:['taïwan','taiwan','taipei'] },
]

const normalize = (value: string) => value.toLocaleLowerCase('fr').normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[’']/g, ' ').replace(/[^a-z0-9]+/g, ' ').trim()

type CountryPlace = { name: string; flag: string; region: string; lat: number; lng: number; terms: string[] }
const flagFromIso2 = (iso2: string) => /^[A-Z]{2}$/.test(iso2) ? String.fromCodePoint(...[...iso2].map(char => 127397 + char.charCodeAt(0))) : '🌐'

function locate(text: string, countryPlaces: CountryPlace[]): { country?: Pick<NewsLocation, 'name' | 'flag'>; region: string; location?: NewsLocation } {
  const normalized = ` ${normalize(text)} `
  const cityMatches = locations.flatMap(country => country.cities?.flatMap(city => city.name.split(' / ').map(term => ({ term, city, country }))) ?? []).filter(match => normalized.includes(` ${normalize(match.term)} `))
  if (cityMatches.length === 1) {
    const { city, country } = cityMatches[0]
    return { country: { name: country.name, flag: country.flag }, region: country.region, location: { name: country.name, flag: country.flag, lat: city.lat, lng: city.lng, precision: 'city', placeLabel: city.name } }
  }
  const candidates = [...countryPlaces, ...locations.map(item => ({ name: item.name, flag: item.flag, region: item.region, lat: item.lat, lng: item.lng, terms: item.terms }))]
  const matches = candidates.flatMap(place => place.terms.map(term => ({ place, term: normalize(term) }))).filter(match => match.term && normalized.includes(` ${match.term} `))
  const unique = [...new Map(matches.map(match => [match.place.name, match.place])).values()]
  if (unique.length !== 1) return { region: 'Région non précisée' }
  const place = unique[0]
  return { country: { name: place.name, flag: place.flag }, region: place.region || 'Région non précisée', location: { name: place.name, flag: place.flag, lat: place.lat, lng: place.lng, precision: 'country', placeLabel: `Centre approximatif · ${place.name}` } }
}

function categorize(text: string): NewsCategory {
  const value = normalize(text)
  if (/inond|pluie|climat|tempete|secheresse|incendie|glissement|seisme|ouragan|cyclone|el nino/.test(value)) return 'Environnement'
  if (/humanitaire|aide|refugie|deplace|famine|epidemie|ebola|secours|victime|morts|blesse/.test(value)) return 'Humanitaire'
  if (/attaque|frappe|missile|guerre|combat|arme|militaire|violence|bombard|drone|affrontement|securite/.test(value)) return 'Sécurité'
  if (/diplomat|negociation|pourparler|sommet|treve|cessez le feu|accord|sanction/.test(value)) return 'Diplomatie'
  if (/economie|commerce|marche|petrole|energie|inflation|dette|tarif/.test(value)) return 'Économie'
  if (/election|president|gouvernement|parlement|vote|politique/.test(value)) return 'Politique'
  return 'Autre'
}

const categoryColors: Record<NewsCategory, string> = { Diplomatie:'#526fa8',Humanitaire:'#bd8742',Sécurité:'#b6584e',Politique:'#7780a8',Économie:'#688c72',Environnement:'#579b98',Autre:'#819087' }

export const france24Provider: NewsProvider = {
  id: 'france24-rss',
  label: 'France 24 · fil RSS international',
  mode: 'live',
  async loadEvents(signal) {
    if (cached && Date.now() - cachedAt < 5 * 60_000) return cached
    const [response, countryResponse] = await Promise.all([
      fetch(FEED_URL, { signal, headers: { Accept: 'application/rss+xml, application/xml, text/xml' } }),
      fetch('https://api.worldbank.org/v2/country?format=json&per_page=400', { signal }).catch(() => null),
    ])
    if (!response.ok) throw new Error(`Le flux France 24 répond avec HTTP ${response.status}.`)
    const countryPayload = countryResponse?.ok ? await countryResponse.json() : null
    const display = new Intl.DisplayNames(['fr'], { type: 'region' })
    const countryPlaces: CountryPlace[] = (countryPayload?.[1] ?? []).filter((item: { region?: { value?: string } }) => item.region?.value !== 'Aggregates').map((item: { id?: string; iso2Code?: string; name?: string; region?: { value?: string }; latitude?: string; longitude?: string }) => {
      const iso2 = item.iso2Code ?? ''
      const translated = /^[A-Z]{2}$/.test(iso2) ? display.of(iso2) : undefined
      const name = translated && translated !== iso2 ? translated : item.name ?? ''
      const latitude = Number(item.latitude), longitude = Number(item.longitude)
      return { name, flag: flagFromIso2(iso2), region: item.region?.value?.trim() ?? '', lat: latitude, lng: longitude, terms: [name, item.name ?? ''] }
    }).filter((place: CountryPlace) => place.name && Number.isFinite(place.lat) && Number.isFinite(place.lng) && (place.lat !== 0 || place.lng !== 0))
    if (!countryResponse?.ok) countryPlaces.length = 0
    const xml = new DOMParser().parseFromString(await response.text(), 'application/xml')
    if (xml.querySelector('parsererror')) throw new Error('Le flux France 24 n’a pas pu être lu.')
    const articles = [...xml.querySelectorAll('channel > item')].map(item => {
      const title = item.querySelector('title')?.textContent?.trim() ?? ''
      const url = item.querySelector('link')?.textContent?.trim() ?? ''
      const summary = item.querySelector('description')?.textContent?.replace(/\s+/g, ' ').trim() ?? ''
      const publishedTimestamp = Date.parse(item.querySelector('pubDate')?.textContent ?? '')
      const publishedAt = Number.isFinite(publishedTimestamp) ? new Date(publishedTimestamp).toISOString() : ''
      const categoryText = [...item.querySelectorAll('category')].map(node => node.textContent?.trim()).filter(Boolean).join(' ')
      const thumbnail = item.getElementsByTagNameNS('http://search.yahoo.com/mrss/', 'thumbnail').item(0)?.getAttribute('url')
      const enclosure = item.querySelector('enclosure')
      const enclosureUrl = enclosure?.getAttribute('type')?.startsWith('image/') ? enclosure.getAttribute('url') : undefined
      const feedImageUrl = thumbnail || enclosureUrl || undefined
      // France 24's feed can expose a 1×1 JFIF tracking variant while the article page
      // publishes the same real illustration as a full-size JPEG in its Open Graph metadata.
      const imageUrl = feedImageUrl?.endsWith('.jfif') ? feedImageUrl.replace('/w:1024/', '/w:1280/').replace(/\.jfif$/, '.jpg') : feedImageUrl
      return { id: item.querySelector('guid')?.textContent?.trim() || url, title, url, summary, publishedAt, categoryText, imageUrl }
    }).filter(article => article.title && article.url && Number.isFinite(Date.parse(article.publishedAt)))

    const groups = new Map<string, typeof articles>()
    for (const article of articles) {
      const key = normalize(article.title)
      groups.set(key, [...(groups.get(key) ?? []), article])
    }
    cached = [...groups.values()].map(group => {
      const sorted = [...group].sort((a, b) => Date.parse(b.publishedAt) - Date.parse(a.publishedAt))
      const lead = sorted[0]
      const details = locate(lead.title, countryPlaces)
      const category = categorize(`${lead.title} ${lead.summary} ${lead.categoryText}`)
      const feedRegion = ['Afrique','Amériques','Asie-Pacifique','Europe','Moyen-Orient'].find(name => normalize(name) === normalize(lead.categoryText))
      return {
        id: lead.id,
        groupId: `france24-${normalize(lead.title).replace(/ /g, '-')}`,
        title: lead.title,
        publishedAt: lead.publishedAt,
        occurredAt: undefined,
        country: details.country,
        region: feedRegion ?? details.region,
        category,
        summary: lead.summary ? lead.summary.slice(0, 360) : 'Le flux ne fournit pas de résumé. Ouvrir l’article source pour consulter les détails.',
        lat: details.location?.lat,
        lng: details.location?.lng,
        locationPrecision: details.location?.precision,
        placeLabel: details.location?.placeLabel,
        color: categoryColors[category],
        type: category,
        sources: [{ name: 'France 24', url: SOURCE_URL, kind: 'Flux RSS officiel · métadonnées éditoriales non recoupées par WorldScope' }],
        imageUrl: lead.imageUrl,
        articles: sorted.map(article => ({ id: article.id, title: article.title, publishedAt: article.publishedAt, sourceName: 'France 24', url: article.url, imageUrl: article.imageUrl })),
        updates: sorted.slice().reverse().map((article, index) => ({ at: article.publishedAt, text: index === 0 ? 'Publication repérée dans le flux RSS de France 24.' : 'Autre article au titre identique regroupé dans cette fiche.' })),
        verification: { status: 'Source identifiée · faits non recoupés', explanation: 'Le titre, l’extrait et la date viennent du flux RSS de France 24. WorldScope n’a pas vérifié indépendamment le contenu auprès d’une seconde source.' },
      } satisfies NewsEvent
    }).sort((a, b) => Date.parse(b.publishedAt) - Date.parse(a.publishedAt))
    cachedAt = Date.now()
    return cached
  },
}

import type { Hazard, HazardKind, HazardPayload } from '../src/api/types.ts'
import { translateName } from './geo.ts'
import { cached, fetchJson, fetchText, track } from './http.ts'
import { attribute, parseDate, parseItems, textOf } from './parse.ts'
import { cleanText, safeUrl } from './text.ts'

const DAY = 86_400_000
const MAX_EVENTS = 400

const labels: Record<HazardKind, string> = {
  earthquake: 'Séisme',
  cyclone: 'Cyclone',
  flood: 'Inondation',
  wildfire: 'Feu de forêt',
  volcano: 'Activité volcanique',
  drought: 'Sécheresse',
  storm: 'Tempête',
  other: 'Aléa naturel',
}

const inRange = (lat: number, lng: number) => Math.abs(lat) <= 90 && Math.abs(lng) <= 180
const decimal = (value: number) => value.toLocaleString('fr-FR', { minimumFractionDigits: 1, maximumFractionDigits: 1 })

/** « 77 km WNW of Diego de Almagro, Chile » devient « 77 km ONO de Diego de Almagro, Chili ». */
export function translatePlace(place: string) {
  const parts = /^(\d+) km ([NSEW]+) of (.+)$/.exec(place)
  const comma = (parts?.[3] ?? place).lastIndexOf(',')
  const text = parts?.[3] ?? place
  const located = comma > 0 ? `${text.slice(0, comma)}, ${translateName(text.slice(comma + 1))}` : translateName(text)
  if (!parts) return located
  return parts[1] === '0' ? located : `${parts[1]} km ${parts[2].replace(/W/g, 'O')} de ${located}`
}

type Usgs = {
  features: {
    id: string
    properties: {
      mag: number | null
      place: string | null
      time: number
      url: string
      alert: string | null
      type: string
    }
    geometry: { coordinates: number[] } | null
  }[]
}

export function parseUsgs(data: Usgs): Hazard[] {
  return data.features.flatMap(({ id, properties, geometry }) => {
    const [lng, lat] = geometry?.coordinates ?? []
    const { mag, place, time, url, alert, type } = properties
    if (type !== 'earthquake' || mag == null || !inRange(lat, lng) || !safeUrl(url)) return []
    const severity =
      alert === 'red' || mag >= 7
        ? 'critical'
        : alert === 'orange' || alert === 'yellow' || mag >= 6
          ? 'warning'
          : 'info'
    return [
      {
        id: `usgs-${id}`,
        kind: 'earthquake',
        title: `Séisme de magnitude ${decimal(mag)}${place ? ` · ${translatePlace(place)}` : ''}`,
        lat,
        lng,
        at: new Date(time).toISOString(),
        severity,
        magnitude: mag,
        source: 'USGS',
        url,
      },
    ]
  })
}

const gdacsKinds: Record<string, HazardKind> = {
  EQ: 'earthquake', TC: 'cyclone', FL: 'flood', VO: 'volcano', DR: 'drought', WF: 'wildfire', TS: 'other',
} // prettier-ignore

export function parseGdacs(xml: string, now = Date.now()): Hazard[] {
  return parseItems(xml).flatMap((item) => {
    const field = (name: string) => cleanText(textOf(item[`gdacs:${name}`]))
    const [lat, lng] = textOf(item['georss:point']).trim().split(/\s+/).map(Number)
    const kind = gdacsKinds[field('eventtype')] ?? 'other'
    const link = safeUrl(cleanText(textOf(item.link)))
    const start = parseDate(field('fromdate'))
    const updated = parseDate(field('datemodified')) || parseDate(textOf(item.pubDate))
    // Une sécheresse dure des mois : c'est la dernière mise à jour qui compte.
    const at = kind === 'earthquake' ? start : Math.max(start || 0, updated || 0)
    if (!link || !inRange(lat, lng) || !Number.isFinite(at) || !at || now - at > 30 * DAY) return []
    link.protocol = 'https:'
    const level = field('alertlevel').toLowerCase()
    const where = field('country').split(',').filter(Boolean).slice(0, 4).map(translateName).join(', ')
    const magnitude = kind === 'earthquake' ? Number(attribute(item['gdacs:severity'], 'value') || NaN) : NaN
    const name = [
      Number.isFinite(magnitude) ? `Séisme de magnitude ${decimal(magnitude)}` : labels[kind],
      // Les sécheresses portent un nom de zone en anglais, redondant avec les pays.
      kind === 'drought' ? '' : field('eventname'),
    ].filter(Boolean).join(' ') // prettier-ignore
    return [
      {
        id: `gdacs-${field('eventtype')}${field('eventid')}`,
        kind,
        title: where ? `${name} · ${where}` : name,
        lat,
        lng,
        at: new Date(Math.min(at, now)).toISOString(),
        severity: level === 'red' ? 'critical' : level === 'orange' ? 'warning' : 'info',
        ...(Number.isFinite(magnitude) && { magnitude }),
        source: 'GDACS',
        url: link.href,
      },
    ]
  })
}

type Eonet = {
  events: {
    id: string
    title: string
    link: string
    categories: { id: string }[]
    sources: { id: string; url: string }[]
    geometry: {
      date: string
      type: string
      coordinates: unknown
      magnitudeValue?: number | null
      magnitudeUnit?: string | null
    }[]
  }[]
}

const eonetKind = (category: string, title: string): HazardKind => {
  if (category === 'wildfires') return 'wildfire'
  if (category === 'volcanoes') return 'volcano'
  if (category === 'floods') return 'flood'
  if (category === 'drought') return 'drought'
  if (category === 'earthquakes') return 'earthquake'
  if (category === 'severeStorms') return /cyclone|hurricane|typhoon|tropical/i.test(title) ? 'cyclone' : 'storm'
  return 'other'
}

export function parseEonet(data: Eonet): Hazard[] {
  return data.events.flatMap((event) => {
    const last = event.geometry.filter((point) => point.type === 'Point').at(-1)
    const [lng, lat] = Array.isArray(last?.coordinates) ? (last.coordinates as number[]) : []
    // EONET republie des alertes GDACS déjà présentes, et des brûlages dirigés qui ne sont pas des sinistres.
    if (/\bprescribed\b/i.test(event.title)) return []
    if (!last || !inRange(lat, lng) || event.sources.some((source) => source.id === 'GDACS')) return []
    const kind = eonetKind(event.categories[0]?.id ?? '', event.title)
    const wind = last.magnitudeUnit === 'kts' ? (last.magnitudeValue ?? 0) : 0
    const title = event.title.replace(
      /^(Tropical Cyclone|Tropical Storm|Hurricane|(?:Super )?Typhoon|Subtropical Storm)\s+/i,
      'Cyclone ',
    )
    return [
      {
        id: `eonet-${event.id}`,
        kind,
        title: kind === 'cyclone' || kind === 'other' ? title : `${labels[kind]} · ${title}`,
        lat,
        lng,
        at: new Date(last.date).toISOString(),
        severity: wind >= 96 ? 'critical' : wind >= 64 ? 'warning' : 'info',
        source: 'NASA EONET',
        url: safeUrl(event.sources[0]?.url ?? '')?.href ?? event.link,
      },
    ]
  })
}

const rank = { info: 0, warning: 1, critical: 2 }

/** USGS et GDACS décrivent les mêmes séismes : on garde la fiche USGS et le niveau d'alerte le plus élevé. */
export function mergeHazards(usgs: Hazard[], others: Hazard[]): Hazard[] {
  const quakes = usgs.map((quake) => ({ ...quake }))
  const rest = others.filter((hazard) => {
    if (hazard.kind !== 'earthquake') return true
    const twin = quakes.find(
      (quake) =>
        Math.abs(Date.parse(quake.at) - Date.parse(hazard.at)) < 120_000 &&
        Math.abs(quake.lat - hazard.lat) < 1 &&
        Math.abs(quake.lng - hazard.lng) < 1,
    )
    if (twin && rank[hazard.severity] > rank[twin.severity]) twin.severity = hazard.severity
    return !twin
  })
  return [...quakes, ...rest]
    .sort((a, b) => rank[b.severity] - rank[a.severity] || Date.parse(b.at) - Date.parse(a.at))
    .slice(0, MAX_EVENTS)
}

const sources = {
  usgs: { id: 'usgs', name: 'USGS · séismes', url: 'https://earthquake.usgs.gov/earthquakes/map/' },
  gdacs: { id: 'gdacs', name: 'GDACS · alertes', url: 'https://www.gdacs.org/' },
  eonet: { id: 'eonet', name: 'NASA EONET', url: 'https://eonet.gsfc.nasa.gov/' },
}

async function collect(): Promise<HazardPayload> {
  const size = (list: Hazard[]) => list.length
  const [usgs, gdacs, eonet] = await Promise.all([
    track(
      sources.usgs,
      async () =>
        parseUsgs(await fetchJson<Usgs>('https://earthquake.usgs.gov/earthquakes/feed/v1.0/summary/4.5_week.geojson')),
      size,
    ),
    track(sources.gdacs, async () => parseGdacs(await fetchText('https://www.gdacs.org/xml/rss.xml')), size),
    track(
      sources.eonet,
      async () =>
        parseEonet(
          await fetchJson<Eonet>('https://eonet.gsfc.nasa.gov/api/v3/events?status=open&days=20&limit=300', {
            timeout: 20_000,
          }),
        ),
      size,
    ),
  ])
  const results = [usgs, gdacs, eonet]
  if (results.every((result) => !result.status.ok)) throw new Error('Aucune source d’aléas ne répond.')
  return {
    hazards: mergeHazards(usgs.value ?? [], [...(gdacs.value ?? []), ...(eonet.value ?? [])]),
    sources: results.map((result) => result.status),
    generatedAt: new Date().toISOString(),
  }
}

export const getHazards = () => cached('hazards', 10 * 60_000, collect, 3 * 3_600_000)

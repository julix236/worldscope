import type { CountrySummary } from '../../api/types'

export type GeoProperties = {
  ADMIN?: string
  NAME?: string
  NAME_FR?: string
  ADM0_A3?: string
  ISO_A3?: string
  ISO_A3_EH?: string
  ISO_A2?: string
  CONTINENT?: string
  SUBREGION?: string
  LABEL_X?: number
  LABEL_Y?: number
}

export type GeoGeometry = {
  type: 'Polygon' | 'MultiPolygon'
  coordinates: unknown
}

export type GeoFeature = {
  type: 'Feature'
  properties: GeoProperties
  geometry: GeoGeometry
}

export type GeoCollection = {
  type: 'FeatureCollection'
  features: GeoFeature[]
}

export type LatLng = { lat: number; lng: number }

export type BoundaryPath = {
  points: LatLng[]
  iso3: string
}

export const GEO_COUNTRIES_URL = '/geo/ne_110m_admin_0_countries.geojson'
export const GLOBE_IMAGE_URL = '/geo/earth-blue-marble.webp'
export const GLOBE_BUMP_URL = '/geo/earth-topology.webp'

const ISO3_RE = /^[A-Z]{3}$/

// Natural Earth emploie quelques codes ADM0_A3 maison alors que les API internationales utilisent ISO-3166 / Banque mondiale.
const ADM0_OVERRIDES: Record<string, string> = {
  KOS: 'XKX',
  PSX: 'PSE',
  SAH: 'ESH',
  SDS: 'SSD',
}

function validCode(value?: string): string | null {
  if (!value || value === '-99') return null
  const upper = value.trim().toUpperCase()
  return ISO3_RE.test(upper) ? upper : null
}

/** Résout un code ISO3 fiable même pour les pays où Natural Earth met ISO_A3 à -99 (France, Norvège…). */
export function resolveIso3(properties?: GeoProperties): string | null {
  if (!properties) return null
  const fromIso = validCode(properties.ISO_A3)
  if (fromIso) return fromIso
  const fromEh = validCode(properties.ISO_A3_EH)
  if (fromEh) return fromEh
  const fromAdm = validCode(properties.ADM0_A3)
  if (!fromAdm) return null
  return ADM0_OVERRIDES[fromAdm] ?? fromAdm
}

export function featureName(feature: GeoFeature, countriesByIso3?: Map<string, CountrySummary>): string {
  const iso3 = resolveIso3(feature.properties)
  if (iso3 && countriesByIso3?.has(iso3)) return countriesByIso3.get(iso3)!.name
  return feature.properties.NAME_FR ?? feature.properties.ADMIN ?? feature.properties.NAME ?? 'Territoire'
}

function ringCentroid(ring: number[][]): { center: LatLng; span: number } {
  let minLat = 90
  let maxLat = -90
  let minLng = 180
  let maxLng = -180
  for (const point of ring) {
    const [lng, lat] = point
    if (lat < minLat) minLat = lat
    if (lat > maxLat) maxLat = lat
    if (lng < minLng) minLng = lng
    if (lng > maxLng) maxLng = lng
  }
  return {
    center: { lat: (minLat + maxLat) / 2, lng: (minLng + maxLng) / 2 },
    span: (maxLat - minLat) * (maxLng - minLng),
  }
}

/** Centre visuel du pays : privilégie LABEL_X/LABEL_Y puis les coordonnées API afin d'éviter le décalage des outre-mer. */
export function featureCenter(feature: GeoFeature, countriesByIso3?: Map<string, CountrySummary>): LatLng {
  const { LABEL_X, LABEL_Y } = feature.properties
  if (typeof LABEL_Y === 'number' && typeof LABEL_X === 'number') {
    return { lat: LABEL_Y, lng: LABEL_X }
  }
  const iso3 = resolveIso3(feature.properties)
  const summary = iso3 ? countriesByIso3?.get(iso3) : undefined
  if (summary && typeof summary.lat === 'number' && typeof summary.lng === 'number') {
    return { lat: summary.lat, lng: summary.lng }
  }
  const rings: number[][][] = []
  const collect = (value: unknown) => {
    if (!Array.isArray(value)) return
    if (Array.isArray(value[0]) && typeof value[0][0] === 'number' && typeof value[0][1] === 'number') {
      rings.push(value as number[][])
      return
    }
    value.forEach(collect)
  }
  collect(feature.geometry?.coordinates)
  if (!rings.length) return { lat: 20, lng: 0 }
  let best = ringCentroid(rings[0])
  for (let index = 1; index < rings.length; index += 1) {
    const candidate = ringCentroid(rings[index])
    if (candidate.span > best.span) best = candidate
  }
  return best.center
}

export function makeBoundaryPaths(features: GeoFeature[]): BoundaryPath[] {
  return features.flatMap((feature) => {
    const iso3 = resolveIso3(feature.properties) ?? ''
    const paths: BoundaryPath[] = []
    const collect = (value: unknown) => {
      if (!Array.isArray(value)) return
      if (Array.isArray(value[0]) && typeof value[0][0] === 'number' && typeof value[0][1] === 'number') {
        const points = (value as number[][]).map(([lng, lat]) => ({ lat, lng }))
        if (points.length > 1) paths.push({ points, iso3 })
        return
      }
      value.forEach(collect)
    }
    collect(feature.geometry?.coordinates)
    return paths
  })
}

export function hasWebGL(): boolean {
  if (typeof document === 'undefined') return false
  try {
    const canvas = document.createElement('canvas')
    const gl = canvas.getContext('webgl2') ?? canvas.getContext('webgl')
    if (!gl) return false
    const ext = gl.getExtension('WEBGL_lose_context')
    ext?.loseContext()
    return true
  } catch {
    return false
  }
}

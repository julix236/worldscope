import { memo, useEffect, useImperativeHandle, useMemo, useRef, type Ref } from 'react'
import { CircleMarker, GeoJSON, MapContainer, TileLayer, Tooltip, useMap } from 'react-leaflet'
import type { GeoJSON as LeafletGeoJSON, Layer, PathOptions } from 'leaflet'
import type { GeoJsonObject } from 'geojson'
import 'leaflet/dist/leaflet.css'
import type { CountrySummary, Hazard } from '../../api/types'
import { timeAgo } from '../../lib/format'
import type { MaritimeChokepoint } from './chokepoints'
import { featureCenter, featureName, resolveIso3, type GeoFeature } from './geo'
import {
  HAZARD_META,
  choroplethColor,
  type EventCluster,
  type MapSelection,
  type WorldLayerId,
  type WorldViewportHandle,
} from './worldData'

export type WorldMap2DProps = {
  ref?: Ref<WorldViewportHandle>
  features: GeoFeature[]
  countriesByIso3: Map<string, CountrySummary>
  clusters: EventCluster[]
  hazards: Hazard[]
  chokepoints: MaritimeChokepoint[]
  countryCounts: Map<string, number>
  maxCountryCount: number
  watchedIso3: Set<string>
  layers: Record<WorldLayerId, boolean>
  selectedIso3?: string
  reducedMotion: boolean
  onSelectCountry: (iso3: string) => void
  onSelectItem: (selection: MapSelection) => void
}

const DEFAULT_CENTER: [number, number] = [20, 8]
const DEFAULT_ZOOM = 2

function MapController({
  viewportRef,
  features,
  countriesByIso3,
  selectedIso3,
  reducedMotion,
}: {
  viewportRef?: Ref<WorldViewportHandle>
  features: GeoFeature[]
  countriesByIso3: Map<string, CountrySummary>
  selectedIso3?: string
  reducedMotion: boolean
}) {
  const map = useMap()

  useEffect(() => {
    const container = map.getContainer()
    const observer = new ResizeObserver(() => map.invalidateSize())
    observer.observe(container)
    return () => observer.disconnect()
  }, [map])

  useEffect(() => {
    if (!selectedIso3) return
    const upper = selectedIso3.toUpperCase()
    const feature = features.find((item) => resolveIso3(item.properties) === upper)
    const target = feature ? featureCenter(feature, countriesByIso3) : countriesByIso3.get(upper)
    if (target && typeof target.lat === 'number' && typeof target.lng === 'number') {
      map.setView([target.lat, target.lng], Math.max(map.getZoom(), 4), { animate: !reducedMotion })
    }
  }, [map, selectedIso3, features, countriesByIso3, reducedMotion])

  useImperativeHandle(
    viewportRef,
    () => ({
      recenter: () => map.setView(DEFAULT_CENTER, DEFAULT_ZOOM, { animate: !reducedMotion }),
      zoomIn: () => map.zoomIn(1, { animate: !reducedMotion }),
      zoomOut: () => map.zoomOut(1, { animate: !reducedMotion }),
      focus: (lat: number, lng: number, altitude?: number) => {
        const zoom = altitude && altitude < 1.6 ? 5 : 4
        map.setView([lat, lng], Math.max(map.getZoom(), zoom), { animate: !reducedMotion })
      },
    }),
    [map, reducedMotion],
  )

  return null
}

export default memo(function WorldMap2D({
  ref,
  features,
  countriesByIso3,
  clusters,
  hazards,
  chokepoints,
  countryCounts,
  maxCountryCount,
  watchedIso3,
  layers,
  selectedIso3,
  reducedMotion,
  onSelectCountry,
  onSelectItem,
}: WorldMap2DProps) {
  const geoRef = useRef<LeafletGeoJSON | null>(null)
  const countriesByIso3Ref = useRef(countriesByIso3)
  const countryCountsRef = useRef(countryCounts)
  const onSelectCountryRef = useRef(onSelectCountry)

  useEffect(() => {
    countriesByIso3Ref.current = countriesByIso3
    countryCountsRef.current = countryCounts
    onSelectCountryRef.current = onSelectCountry
  }, [countriesByIso3, countryCounts, onSelectCountry])

  const featureCollection = useMemo<GeoJsonObject | null>(
    () => (features.length ? ({ type: 'FeatureCollection', features } as unknown as GeoJsonObject) : null),
    [features],
  )

  const styleForFeature = useMemo(() => {
    const selectedUpper = selectedIso3?.toUpperCase()
    return (raw?: { properties?: GeoFeature['properties'] }): PathOptions => {
      const iso3 = resolveIso3(raw?.properties)
      const isSelected = Boolean(iso3 && selectedUpper && iso3 === selectedUpper)
      const isWatched = Boolean(iso3 && layers.watched && watchedIso3.has(iso3))
      const count = iso3 ? (countryCounts.get(iso3) ?? 0) : 0
      const choro = iso3 && layers.choropleth ? choroplethColor(count, maxCountryCount, 'map') : null

      if (isSelected) {
        return {
          color: '#14539c',
          weight: 1.8,
          fillColor: '#14539c',
          fillOpacity: 0.28,
        }
      }
      if (isWatched) {
        return {
          color: '#27704a',
          weight: 1.5,
          fillColor: choro ?? '#27704a',
          fillOpacity: choro ? 0.5 : 0.24,
        }
      }
      if (choro) {
        return {
          color: '#6b7484',
          weight: 0.7,
          fillColor: choro,
          fillOpacity: 0.65,
        }
      }
      return {
        color: '#868f9e',
        weight: 0.55,
        fillColor: '#f4f5f7',
        fillOpacity: 0.02,
      }
    }
  }, [selectedIso3, layers.watched, layers.choropleth, watchedIso3, countryCounts, maxCountryCount])

  useEffect(() => {
    geoRef.current?.setStyle((raw) => styleForFeature(raw as { properties?: GeoFeature['properties'] }))
  }, [styleForFeature])

  const onEachFeature = useMemo(
    () => (raw: GeoFeature, layer: Layer) => {
      const iso3 = resolveIso3(raw.properties)
      layer.on({
        click: () => {
          if (iso3) onSelectCountryRef.current(iso3)
        },
        mouseover: () => {
          const name = featureName(raw, countriesByIso3Ref.current)
          const count = iso3 ? (countryCountsRef.current.get(iso3) ?? 0) : 0
          const suffix = count > 0 ? ` · ${count} événement${count > 1 ? 's' : ''}` : ''
          layer.bindTooltip(`${name}${iso3 ? ` (${iso3})` : ''}${suffix}`, { sticky: true, direction: 'top' })
          layer.openTooltip()
        },
        mouseout: () => {
          layer.closeTooltip()
        },
      })
    },
    [],
  )

  return (
    <div className="wm-viewport-host wm-map2d-host">
      <MapContainer
        center={DEFAULT_CENTER}
        zoom={DEFAULT_ZOOM}
        minZoom={2}
        maxZoom={10}
        worldCopyJump
        zoomControl={false}
        className="wm-leaflet-map"
      >
        <TileLayer
          url="https://tile.openstreetmap.org/{z}/{x}/{y}.png"
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noreferrer">OpenStreetMap</a>'
        />

        <MapController
          viewportRef={ref}
          features={features}
          countriesByIso3={countriesByIso3}
          selectedIso3={selectedIso3}
          reducedMotion={reducedMotion}
        />

        {featureCollection && (
          <GeoJSON
            ref={(instance) => {
              geoRef.current = instance
            }}
            data={featureCollection}
            style={(raw) => styleForFeature(raw as { properties?: GeoFeature['properties'] })}
            onEachFeature={(raw, layer) => onEachFeature(raw as unknown as GeoFeature, layer)}
          />
        )}

        {layers.chokepoints &&
          chokepoints.map((cp) => (
            <CircleMarker
              key={cp.id}
              center={[cp.lat, cp.lng]}
              radius={5.5}
              pathOptions={{
                color: '#14539c',
                weight: 1.5,
                fillColor: '#ffffff',
                fillOpacity: 0.95,
              }}
              eventHandlers={{
                click: () => onSelectItem({ kind: 'chokepoint', chokepoint: cp }),
              }}
            >
              <Tooltip direction="top" offset={[0, -6]}>
                <strong>{cp.name}</strong> · Passage maritime
              </Tooltip>
            </CircleMarker>
          ))}

        {layers.hazards &&
          hazards.map((hazard) => {
            const meta = HAZARD_META[hazard.kind]
            const radius = hazard.severity === 'critical' ? 9 : hazard.severity === 'warning' ? 7 : 5.5
            return (
              <CircleMarker
                key={hazard.id}
                center={[hazard.lat, hazard.lng]}
                radius={radius}
                pathOptions={{
                  color: meta.color,
                  weight: 1.8,
                  dashArray: '3 2',
                  fillColor: meta.color,
                  fillOpacity: 0.28,
                }}
                eventHandlers={{
                  click: () => onSelectItem({ kind: 'hazard', hazard }),
                }}
              >
                <Tooltip direction="top" offset={[0, -6]}>
                  <strong>{meta.label}</strong>
                  {hazard.magnitude !== undefined ? ` M ${hazard.magnitude.toFixed(1)}` : ''} · {hazard.title}
                </Tooltip>
              </CircleMarker>
            )
          })}

        {layers.news &&
          clusters.map((cluster) => {
            const radius = Math.min(12, 3.5 + Math.log2(cluster.sourceCount + 1) * 1.8 + Math.min(cluster.count - 1, 4))
            return (
              <CircleMarker
                key={cluster.id}
                center={[cluster.lat, cluster.lng]}
                radius={radius}
                pathOptions={{
                  color: '#ffffff',
                  weight: 1.25,
                  fillColor: cluster.color,
                  fillOpacity: 0.88,
                }}
                eventHandlers={{
                  click: () => onSelectItem({ kind: 'cluster', cluster }),
                }}
              >
                <Tooltip direction="top" offset={[0, -6]}>
                  <strong>{cluster.label}</strong>
                  {cluster.count > 1 ? ` (${cluster.count})` : ''} · {cluster.sourceCount} source
                  {cluster.sourceCount > 1 ? 's' : ''} · {timeAgo(cluster.latestAt)}
                </Tooltip>
              </CircleMarker>
            )
          })}
      </MapContainer>
    </div>
  )
})

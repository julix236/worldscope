import {
  Component,
  memo,
  useCallback,
  useEffect,
  useImperativeHandle,
  useMemo,
  useRef,
  useState,
  type ReactNode,
  type Ref,
} from 'react'
import Globe, { type GlobeMethods } from 'react-globe.gl'
import type { CountrySummary, Hazard } from '../../api/types'
import { timeAgo } from '../../lib/format'
import type { MaritimeChokepoint } from './chokepoints'
import {
  GLOBE_BUMP_URL,
  GLOBE_IMAGE_URL,
  featureCenter,
  featureName,
  makeBoundaryPaths,
  resolveIso3,
  type BoundaryPath,
  type GeoFeature,
} from './geo'
import {
  HAZARD_META,
  SEVERITY_META,
  choroplethColor,
  type EventCluster,
  type MapSelection,
  type WorldLayerId,
  type WorldViewportHandle,
} from './worldData'

type GlobePoint =
  | {
      kind: 'cluster'
      id: string
      lat: number
      lng: number
      color: string
      radius: number
      altitude: number
      cluster: EventCluster
    }
  | {
      kind: 'hazard'
      id: string
      lat: number
      lng: number
      color: string
      radius: number
      altitude: number
      hazard: Hazard
    }

type GlobeLabel =
  | {
      kind: 'chokepoint'
      id: string
      lat: number
      lng: number
      text: string
      color: string
      size: number
      dotRadius: number
      altitude: number
      chokepoint: MaritimeChokepoint
    }
  | {
      kind: 'clusterCount'
      id: string
      lat: number
      lng: number
      text: string
      color: string
      size: number
      dotRadius: number
      altitude: number
      cluster: EventCluster
    }

type GlobeRing = {
  id: string
  lat: number
  lng: number
  color: string
  maxRadius: number
  speed: number
  period: number
}

export type GlobeExplorerProps = {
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
  autoRotate: boolean
  reducedMotion: boolean
  onSelectCountry: (iso3: string) => void
  onSelectItem: (selection: MapSelection) => void
  onAutoRotatePause: () => void
  onWebGLError: () => void
}

const DEFAULT_POV = { lat: 20, lng: 8, altitude: 2.15 }
// Dans un cadre plus haut que large, on recule la caméra pour que le globe ne soit pas rogné.
function fit(el: HTMLElement | null, altitude: number) {
  const ratio = el?.clientWidth ? el.clientHeight / el.clientWidth : 1
  return (altitude + 1) * Math.max(1, ratio * 0.95) - 1
}

const homePov = (el: HTMLElement | null) => ({ ...DEFAULT_POV, altitude: fit(el, DEFAULT_POV.altitude) })

const SIDE_COLOR = () => 'rgba(63, 102, 105, 0.08)'
const STROKE_COLOR = () => 'rgba(0, 0, 0, 0)'
const RING_COLOR_FN = (raw: object) => {
  const ring = raw as GlobeRing
  return (t: number) => {
    const alpha = Math.max(0, 1 - t)
    return hexToRgba(ring.color, alpha * 0.72)
  }
}

function hexToRgba(hex: string, alpha: number): string {
  const clean = hex.replace('#', '')
  if (clean.length !== 6) return `rgba(200, 62, 55, ${alpha.toFixed(2)})`
  const r = Number.parseInt(clean.slice(0, 2), 16)
  const g = Number.parseInt(clean.slice(2, 4), 16)
  const b = Number.parseInt(clean.slice(4, 6), 16)
  return `rgba(${r}, ${g}, ${b}, ${alpha.toFixed(2)})`
}

function escapeHtml(text: string): string {
  return text
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;')
}

class GlobeErrorBoundary extends Component<{ onError: () => void; children: ReactNode }, { failed: boolean }> {
  state = { failed: false }

  static getDerivedStateFromError() {
    return { failed: true }
  }

  componentDidCatch() {
    this.props.onError()
  }

  render() {
    return this.state.failed ? null : this.props.children
  }
}

export const GlobeExplorer = memo(function GlobeExplorer({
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
  autoRotate,
  reducedMotion,
  onSelectCountry,
  onSelectItem,
  onAutoRotatePause,
  onWebGLError,
}: GlobeExplorerProps) {
  const globeRef = useRef<GlobeMethods | undefined>(undefined)
  const hostRef = useRef<HTMLDivElement>(null)
  const [size, setSize] = useState({ width: 720, height: 500 })
  const [ready, setReady] = useState(false)
  const [hoveredFeature, setHoveredFeature] = useState<GeoFeature | null>(null)

  // Pas onGlobeReady : react-globe.gl peut l'appeler avant que ce composant soit monté.
  useEffect(() => {
    let frame = requestAnimationFrame(function init() {
      if (!globeRef.current) {
        frame = requestAnimationFrame(init)
        return
      }
      globeRef.current.pointOfView(homePov(hostRef.current), 0)
      setReady(true)
    })
    return () => cancelAnimationFrame(frame)
  }, [])

  const boundaryPaths = useMemo(() => makeBoundaryPaths(features), [features])

  const hoveredIso3 = useMemo(() => (hoveredFeature ? resolveIso3(hoveredFeature.properties) : null), [hoveredFeature])

  const transitionMs = reducedMotion ? 0 : 650

  useEffect(() => {
    const el = hostRef.current
    if (!el) return
    const update = () => {
      const width = Math.max(Math.floor(el.clientWidth), 280)
      const height = Math.max(Math.floor(el.clientHeight), 300)
      setSize((prev) => (prev.width === width && prev.height === height ? prev : { width, height }))
    }
    update()
    const observer = new ResizeObserver(update)
    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    if (!ready) return
    const controls = globeRef.current?.controls()
    const radius = globeRef.current?.getGlobeRadius()
    if (!controls || !radius) return
    // Empêche le zoom de traverser la surface du globe.
    controls.minDistance = radius * 1.45
    controls.maxDistance = radius * 5.2
    controls.autoRotate = autoRotate && !reducedMotion && !selectedIso3
    controls.autoRotateSpeed = 0.45
    controls.update()
  }, [ready, autoRotate, reducedMotion, selectedIso3])

  useEffect(() => {
    if (!ready || !selectedIso3) return
    const upper = selectedIso3.toUpperCase()
    const match = features.find((feature) => resolveIso3(feature.properties) === upper)
    if (match) {
      const center = featureCenter(match, countriesByIso3)
      globeRef.current?.pointOfView(
        { lat: center.lat, lng: center.lng, altitude: fit(hostRef.current, 1.85) },
        transitionMs,
      )
      return
    }
    const summary = countriesByIso3.get(upper)
    if (summary && typeof summary.lat === 'number' && typeof summary.lng === 'number') {
      globeRef.current?.pointOfView(
        { lat: summary.lat, lng: summary.lng, altitude: fit(hostRef.current, 1.85) },
        transitionMs,
      )
    }
  }, [ready, selectedIso3, features, countriesByIso3, transitionMs])

  useImperativeHandle(
    ref,
    () => ({
      recenter: () => {
        globeRef.current?.pointOfView(homePov(hostRef.current), transitionMs)
      },
      zoomIn: () => {
        const current = globeRef.current?.pointOfView()
        if (!current) return
        globeRef.current?.pointOfView(
          { lat: current.lat, lng: current.lng, altitude: Math.max(0.7, current.altitude * 0.72) },
          reducedMotion ? 0 : 280,
        )
      },
      zoomOut: () => {
        const current = globeRef.current?.pointOfView()
        if (!current) return
        globeRef.current?.pointOfView(
          { lat: current.lat, lng: current.lng, altitude: Math.min(4.2, current.altitude * 1.35) },
          reducedMotion ? 0 : 280,
        )
      },
      focus: (lat: number, lng: number, altitude = 1.65) => {
        globeRef.current?.pointOfView({ lat, lng, altitude }, transitionMs)
      },
    }),
    [transitionMs, reducedMotion],
  )

  const pointsData = useMemo<GlobePoint[]>(() => {
    const items: GlobePoint[] = []
    if (layers.news) {
      for (const cluster of clusters) {
        const sourceBoost = Math.min(0.32, Math.log2(cluster.sourceCount + 1) * 0.12)
        const countBoost = Math.min(0.14, Math.max(0, cluster.count - 1) * 0.022)
        items.push({
          kind: 'cluster',
          id: cluster.id,
          lat: cluster.lat,
          lng: cluster.lng,
          color: cluster.color,
          radius: 0.18 + sourceBoost + countBoost,
          altitude: 0.009 + Math.min(0.018, cluster.sourceCount * 0.003),
          cluster,
        })
      }
    }
    if (layers.hazards) {
      for (const hazard of hazards) {
        const sevBoost = hazard.severity === 'critical' ? 0.16 : hazard.severity === 'warning' ? 0.08 : 0
        items.push({
          kind: 'hazard',
          id: hazard.id,
          lat: hazard.lat,
          lng: hazard.lng,
          color: HAZARD_META[hazard.kind]?.color ?? '#9e382e',
          radius: 0.15 + sevBoost,
          altitude: 0.014,
          hazard,
        })
      }
    }
    return items
  }, [layers.news, layers.hazards, clusters, hazards])

  const labelsData = useMemo<GlobeLabel[]>(() => {
    const items: GlobeLabel[] = []
    if (layers.chokepoints) {
      for (const cp of chokepoints) {
        items.push({
          kind: 'chokepoint',
          id: cp.id,
          lat: cp.lat,
          lng: cp.lng,
          text: cp.shortName,
          color: '#ffffff',
          size: 0.44,
          dotRadius: 0.28,
          altitude: 0.018,
          chokepoint: cp,
        })
      }
    }
    if (layers.news) {
      for (const cluster of clusters) {
        if (cluster.count < 5) continue
        items.push({
          kind: 'clusterCount',
          id: `count:${cluster.id}`,
          lat: cluster.lat,
          lng: cluster.lng,
          text: String(cluster.count),
          color: '#ffffff',
          size: 0.34,
          dotRadius: 0,
          altitude: 0.02 + Math.min(0.018, cluster.sourceCount * 0.003),
          cluster,
        })
      }
    }
    return items
  }, [layers.chokepoints, layers.news, chokepoints, clusters])

  const ringsData = useMemo<GlobeRing[]>(() => {
    if (reducedMotion) return []
    const items: GlobeRing[] = []
    if (layers.news) {
      for (const cluster of clusters) {
        if (!cluster.hasRecent) continue
        items.push({
          id: `ring:${cluster.id}`,
          lat: cluster.lat,
          lng: cluster.lng,
          color: cluster.color,
          maxRadius: 2.2 + Math.min(2.2, cluster.sourceCount * 0.45),
          speed: 1.8,
          period: 1500,
        })
      }
    }
    if (layers.hazards) {
      for (const hazard of hazards) {
        if (hazard.severity !== 'critical') continue
        items.push({
          id: `hring:${hazard.id}`,
          lat: hazard.lat,
          lng: hazard.lng,
          color: SEVERITY_META.critical.color,
          maxRadius: 3.4,
          speed: 2.1,
          period: 1350,
        })
      }
    }
    return items
  }, [reducedMotion, layers.news, layers.hazards, clusters, hazards])

  const polygonCapColor = useCallback(
    (raw: object) => {
      const feature = raw as GeoFeature
      const iso3 = resolveIso3(feature.properties)
      if (iso3 && selectedIso3 && iso3 === selectedIso3.toUpperCase()) return 'rgba(64, 144, 255, 0.62)'
      if (iso3 && hoveredIso3 && iso3 === hoveredIso3) return 'rgba(58, 125, 140, 0.36)'
      if (iso3 && layers.watched && watchedIso3.has(iso3)) return 'rgba(72, 190, 128, 0.46)'
      if (iso3 && layers.choropleth) {
        const count = countryCounts.get(iso3) ?? 0
        const fill = choroplethColor(count, maxCountryCount, 'globe')
        if (fill) return fill
      }
      return 'rgba(248, 247, 244, 0.015)'
    },
    [selectedIso3, hoveredIso3, layers.watched, layers.choropleth, watchedIso3, countryCounts, maxCountryCount],
  )

  const pathColor = useCallback(
    (raw: object) => {
      const path = raw as BoundaryPath
      if (selectedIso3 && path.iso3 === selectedIso3.toUpperCase()) return '#ffffff'
      if (layers.watched && path.iso3 && watchedIso3.has(path.iso3)) return '#8ff0bc'
      return 'rgba(28, 28, 26, 0.52)'
    },
    [selectedIso3, layers.watched, watchedIso3],
  )

  const handlePolygonHover = useCallback((raw: object | null) => {
    setHoveredFeature(raw ? (raw as GeoFeature) : null)
  }, [])

  const handlePolygonClick = useCallback(
    (raw: object) => {
      const feature = raw as GeoFeature
      const iso3 = resolveIso3(feature.properties)
      if (!iso3) return
      const center = featureCenter(feature, countriesByIso3)
      globeRef.current?.pointOfView(
        { lat: center.lat, lng: center.lng, altitude: fit(hostRef.current, 1.85) },
        transitionMs,
      )
      onAutoRotatePause()
      onSelectCountry(iso3)
    },
    [countriesByIso3, transitionMs, onAutoRotatePause, onSelectCountry],
  )

  const handlePointClick = useCallback(
    (raw: object) => {
      const point = raw as GlobePoint
      onAutoRotatePause()
      globeRef.current?.pointOfView({ lat: point.lat, lng: point.lng, altitude: 1.65 }, transitionMs)
      if (point.kind === 'cluster') onSelectItem({ kind: 'cluster', cluster: point.cluster })
      else onSelectItem({ kind: 'hazard', hazard: point.hazard })
    },
    [transitionMs, onAutoRotatePause, onSelectItem],
  )

  const handleLabelClick = useCallback(
    (raw: object) => {
      const label = raw as GlobeLabel
      onAutoRotatePause()
      globeRef.current?.pointOfView({ lat: label.lat, lng: label.lng, altitude: 1.55 }, transitionMs)
      if (label.kind === 'chokepoint') onSelectItem({ kind: 'chokepoint', chokepoint: label.chokepoint })
      else onSelectItem({ kind: 'cluster', cluster: label.cluster })
    },
    [transitionMs, onAutoRotatePause, onSelectItem],
  )

  const pointLabel = useCallback((raw: object) => {
    const point = raw as GlobePoint
    if (point.kind === 'cluster') {
      const { cluster } = point
      const countText = cluster.count > 1 ? `${cluster.count} événements · ` : ''
      const sourceText = `${cluster.sourceCount} source${cluster.sourceCount > 1 ? 's' : ''}`
      return `<div class="wm-globe-tip"><strong>${escapeHtml(cluster.label)}</strong><span>${escapeHtml(countText + sourceText)} · ${escapeHtml(timeAgo(cluster.latestAt))}</span><em>${escapeHtml(cluster.events[0].title)}</em></div>`
    }
    const { hazard } = point
    const meta = HAZARD_META[hazard.kind]
    const mag = hazard.magnitude !== undefined ? ` · M ${hazard.magnitude.toFixed(1)}` : ''
    return `<div class="wm-globe-tip"><strong>${escapeHtml(meta.label + mag)}</strong><span>${escapeHtml(hazard.source)} · ${escapeHtml(timeAgo(hazard.at))}</span><em>${escapeHtml(hazard.title)}</em></div>`
  }, [])

  const labelLabel = useCallback((raw: object) => {
    const label = raw as GlobeLabel
    if (label.kind === 'chokepoint') {
      const { chokepoint } = label
      return `<div class="wm-globe-tip"><strong>${escapeHtml(chokepoint.name)}</strong><span>Passage maritime stratégique · ${escapeHtml(chokepoint.region)}</span><em>${escapeHtml(chokepoint.metric)}</em></div>`
    }
    const { cluster } = label
    return `<div class="wm-globe-tip"><strong>${escapeHtml(cluster.label)} (${cluster.count})</strong><span>${cluster.sourceCount} source${cluster.sourceCount > 1 ? 's' : ''}</span><em>${escapeHtml(cluster.events[0].title)}</em></div>`
  }, [])

  const handleUserInteract = useCallback(() => {
    if (autoRotate) onAutoRotatePause()
  }, [autoRotate, onAutoRotatePause])

  const hoveredInfo = useMemo(() => {
    if (!hoveredFeature) return null
    const iso3 = resolveIso3(hoveredFeature.properties)
    const name = featureName(hoveredFeature, countriesByIso3)
    const count = iso3 ? (countryCounts.get(iso3) ?? 0) : 0
    const watched = Boolean(iso3 && watchedIso3.has(iso3))
    return { iso3, name, count, watched }
  }, [hoveredFeature, countriesByIso3, countryCounts, watchedIso3])

  return (
    <div className="wm-viewport-host" ref={hostRef} onPointerDown={handleUserInteract} onWheel={handleUserInteract}>
      <GlobeErrorBoundary onError={onWebGLError}>
        <Globe
          ref={globeRef}
          width={size.width}
          height={size.height}
          backgroundColor="rgba(0,0,0,0)"
          globeImageUrl={GLOBE_IMAGE_URL}
          bumpImageUrl={GLOBE_BUMP_URL}
          showAtmosphere
          atmosphereColor="#8ea6b0"
          atmosphereAltitude={0.14}
          polygonsData={features}
          polygonCapColor={polygonCapColor}
          polygonSideColor={SIDE_COLOR}
          polygonStrokeColor={STROKE_COLOR}
          polygonAltitude={0.005}
          polygonCapCurvatureResolution={3}
          polygonsTransitionDuration={0}
          onPolygonHover={handlePolygonHover}
          onPolygonClick={handlePolygonClick}
          pathsData={boundaryPaths}
          pathPoints="points"
          pathPointLat="lat"
          pathPointLng="lng"
          pathColor={pathColor}
          pathPointAlt={0.007}
          pathResolution={2}
          pathStroke={null}
          pathTransitionDuration={0}
          pointsData={pointsData}
          pointLat="lat"
          pointLng="lng"
          pointColor="color"
          pointRadius="radius"
          pointAltitude="altitude"
          pointsMerge={false}
          pointsTransitionDuration={reducedMotion ? 0 : 250}
          onPointClick={handlePointClick}
          pointLabel={pointLabel}
          ringsData={ringsData}
          ringLat="lat"
          ringLng="lng"
          ringAltitude={0.006}
          ringColor={RING_COLOR_FN}
          ringMaxRadius="maxRadius"
          ringPropagationSpeed="speed"
          ringRepeatPeriod="period"
          labelsData={labelsData}
          labelLat="lat"
          labelLng="lng"
          labelText="text"
          labelColor="color"
          labelSize="size"
          labelAltitude="altitude"
          labelIncludeDot
          labelDotRadius="dotRadius"
          labelResolution={2}
          labelsTransitionDuration={0}
          labelLabel={labelLabel}
          onLabelClick={handleLabelClick}
          enablePointerInteraction
        />
      </GlobeErrorBoundary>

      {hoveredInfo && (
        <div className="wm-hover-pill" role="status" aria-live="polite">
          <strong>{hoveredInfo.name}</strong>
          {hoveredInfo.iso3 && <code>{hoveredInfo.iso3}</code>}
          <span>
            {hoveredInfo.count > 0
              ? `${hoveredInfo.count} événement${hoveredInfo.count > 1 ? 's' : ''}`
              : 'Aucun événement sur la période'}
          </span>
          {hoveredInfo.watched && <em>Suivi</em>}
        </div>
      )}
    </div>
  )
})

import { Suspense, lazy, useCallback, useEffect, useMemo, useRef, useState } from 'react'
import {
  ChevronDown,
  Crosshair,
  Globe2,
  Layers3,
  Map as MapIcon,
  Maximize2,
  Minimize2,
  Minus,
  Pause,
  Play,
  Plus,
  RefreshCw,
  Search,
  X,
} from 'lucide-react'
import { useCountries, useHazards, useNews } from '../../api/client'
import type { CountrySummary, Hazard, NewsCategory, NewsEvent } from '../../api/types'
import { navigate, useRoute } from '../../lib/router'
import { useStored } from '../../lib/storage'
import { useWatch } from '../../lib/watch'
import { MARITIME_CHOKEPOINTS } from './chokepoints'
import { GEO_COUNTRIES_URL, hasWebGL, type GeoCollection, type GeoFeature } from './geo'
import { WorldSelectionCard } from './WorldSelectionCard'
import { WorldSidebar } from './WorldSidebar'
import { WorldTimeline } from './WorldTimeline'
import {
  CATEGORY_COLORS,
  NEWS_CATEGORIES,
  PERIOD_MS,
  clusterEvents,
  computeHistogram,
  computeTrends,
  countByCountryIso3,
  filterEvents,
  sameCluster,
  sameList,
  watchedIso3Set,
  type EventCluster,
  type MapSelection,
  type WorldLayerId,
  type WorldPeriod,
  type WorldViewMode,
  type WorldViewportHandle,
} from './worldData'
import './WorldMonitor.css'

const GlobeExplorer = lazy(() => import('./GlobeExplorer').then((module) => ({ default: module.GlobeExplorer })))
const WorldMap2D = lazy(() => import('./WorldMap2D'))
const CountryDossier = lazy(() =>
  import('../country/CountryDossier').then((module) => ({ default: module.CountryDossier })),
)

type WorldPrefs = {
  viewMode: WorldViewMode
  period: WorldPeriod
  minSources: 1 | 2 | 3
  autoRotate: boolean
  layers: Record<WorldLayerId, boolean>
}

const PREFS_KEY = 'worldscope-world-prefs-v1'
const EMPTY_EVENTS: NewsEvent[] = []
const EMPTY_HAZARDS: Hazard[] = []
const DEFAULT_PREFS: WorldPrefs = {
  viewMode: '3d',
  period: '7j',
  minSources: 1,
  autoRotate: false,
  layers: {
    news: true,
    hazards: false,
    chokepoints: false,
    choropleth: true,
    watched: true,
  },
}

const LAYER_META: { id: WorldLayerId; label: string; description: string }[] = [
  { id: 'news', label: 'Actualités', description: 'Marqueurs regroupés par lieu et recoupement' },
  { id: 'hazards', label: 'Aléas naturels', description: 'Séismes, cyclones, incendies et alertes' },
  { id: 'chokepoints', label: 'Passages maritimes', description: 'Ormuz, Malacca, Suez, Bab el-Mandeb, Panama…' },
  { id: 'choropleth', label: 'Densité par pays', description: 'Choroplèthe selon le nombre d’événements' },
  { id: 'watched', label: 'Mes pays suivis', description: 'Mise en évidence des pays de votre veille' },
]

function useReducedMotion() {
  const [reduced, setReduced] = useState(() =>
    typeof window !== 'undefined' && typeof window.matchMedia === 'function'
      ? window.matchMedia('(prefers-reduced-motion: reduce)').matches
      : false,
  )
  useEffect(() => {
    if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') return
    const query = window.matchMedia('(prefers-reduced-motion: reduce)')
    const onChange = (event: MediaQueryListEvent) => setReduced(event.matches)
    query.addEventListener('change', onChange)
    return () => query.removeEventListener('change', onChange)
  }, [])
  return reduced
}

const sameClusters = (a: EventCluster[], b: EventCluster[]) => sameList(a, b, sameCluster)

/** Garde la valeur précédente tant que son contenu ne change pas : l'horloge ne fait plus reconstruire le globe. */
function useStable<T>(value: T, equal: (a: T, b: T) => boolean) {
  const [stable, setStable] = useState(value)
  if (stable === value || equal(stable, value)) return stable
  setStable(() => value)
  return value
}

export function WorldMonitor() {
  const route = useRoute()
  const news = useNews()
  const hazards = useHazards()
  const countries = useCountries()
  const watch = useWatch()
  const reducedMotion = useReducedMotion()

  const [prefs, setPrefs] = useStored(PREFS_KEY, DEFAULT_PREFS)
  const [category, setCategory] = useState<NewsCategory | 'Toutes'>('Toutes')
  const [query, setQuery] = useState('')
  const [layersOpen, setLayersOpen] = useState(false)
  const [selection, setSelection] = useState<MapSelection | null>(null)
  const [timelineProgress, setTimelineProgress] = useState(100)
  const [playing, setPlaying] = useState(false)
  const [isFullscreen, setIsFullscreen] = useState(false)
  const [webglAvailable, setWebglAvailable] = useState(() => hasWebGL())

  const [features, setFeatures] = useState<GeoFeature[]>([])
  const [geoLoading, setGeoLoading] = useState(true)
  const [geoError, setGeoError] = useState(false)
  const [geoAttempt, setGeoAttempt] = useState(0)

  const viewportRef = useRef<WorldViewportHandle>(null)
  const stageRef = useRef<HTMLDivElement>(null)
  const layersMenuRef = useRef<HTMLDivElement>(null)
  const asideRef = useRef<HTMLDivElement>(null)

  const [clockNow, setClockNow] = useState(() => Date.now())

  useEffect(() => {
    const timer = window.setInterval(() => setClockNow(Date.now()), 60_000)
    return () => window.clearInterval(timer)
  }, [])

  useEffect(() => {
    const controller = new AbortController()
    fetch(GEO_COUNTRIES_URL, { signal: controller.signal })
      .then((response) => {
        if (!response.ok) throw new Error(`HTTP ${response.status}`)
        return response.json() as Promise<GeoCollection>
      })
      .then((collection) => {
        setFeatures(collection.features ?? [])
        setGeoLoading(false)
      })
      .catch((error) => {
        if (error instanceof Error && error.name === 'AbortError') return
        setGeoError(true)
        setGeoLoading(false)
      })
    return () => controller.abort()
  }, [geoAttempt])

  useEffect(() => {
    if (!layersOpen) return
    const onPointerDown = (event: MouseEvent) => {
      if (!layersMenuRef.current?.contains(event.target as Node)) setLayersOpen(false)
    }
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setLayersOpen(false)
    }
    document.addEventListener('mousedown', onPointerDown)
    document.addEventListener('keydown', onKeyDown)
    return () => {
      document.removeEventListener('mousedown', onPointerDown)
      document.removeEventListener('keydown', onKeyDown)
    }
  }, [layersOpen])

  useEffect(() => {
    const onFsChange = () => setIsFullscreen(Boolean(document.fullscreenElement))
    document.addEventListener('fullscreenchange', onFsChange)
    return () => document.removeEventListener('fullscreenchange', onFsChange)
  }, [])

  useEffect(() => {
    if (!playing) return
    const stepMs = reducedMotion ? 900 : 320
    const timer = window.setInterval(() => {
      setTimelineProgress((current) => {
        if (current >= 100) {
          setPlaying(false)
          return 100
        }
        return Math.min(100, current + 3)
      })
    }, stepMs)
    return () => window.clearInterval(timer)
  }, [playing, reducedMotion])

  const allEvents = news.data?.events ?? EMPTY_EVENTS
  const allHazards = hazards.data?.hazards ?? EMPTY_HAZARDS

  const countriesByIso3 = useMemo(() => {
    const map = new Map<string, CountrySummary>()
    for (const country of countries.data ?? []) {
      map.set(country.iso3.toUpperCase(), country)
    }
    return map
  }, [countries.data])

  const watchedIso3 = useMemo(
    () => watchedIso3Set(watch.preferences.countries, countries.data),
    [watch.preferences.countries, countries.data],
  )

  const filteredEvents = useMemo(
    () =>
      filterEvents(allEvents, {
        period: prefs.period,
        category,
        minSources: prefs.minSources,
        query,
        nowMs: clockNow,
      }),
    [allEvents, prefs.period, category, prefs.minSources, query, clockNow],
  )
  const periodEvents = useStable(filteredEvents, sameList)

  const cutoffMs = useMemo(() => {
    const span = PERIOD_MS[prefs.period]
    return clockNow - span + Math.round((span * timelineProgress) / 100)
  }, [clockNow, prefs.period, timelineProgress])

  const visibleEvents = useMemo(() => {
    if (timelineProgress >= 100) return periodEvents
    return periodEvents.filter((event) => Date.parse(event.publishedAt) <= cutoffMs)
  }, [periodEvents, timelineProgress, cutoffMs])

  const grouped = useMemo(() => clusterEvents(visibleEvents, cutoffMs), [visibleEvents, cutoffMs])
  const clusters = useStable(grouped, sameClusters)

  const countryCounts = useMemo(() => countByCountryIso3(visibleEvents), [visibleEvents])
  const maxCountryCount = useMemo(() => Math.max(0, ...countryCounts.values()), [countryCounts])

  const trends = useMemo(() => computeTrends(allEvents, prefs.period, clockNow), [allEvents, prefs.period, clockNow])

  const hasTrendBaseline = useMemo(() => {
    const span = PERIOD_MS[prefs.period]
    const currentStart = clockNow - span
    const previousStart = clockNow - 2 * span
    let currentTotal = 0
    let previousTotal = 0
    for (const event of allEvents) {
      const ts = Date.parse(event.publishedAt)
      if (!Number.isFinite(ts) || ts > clockNow || ts < previousStart) continue
      if (ts >= currentStart) currentTotal += 1
      else previousTotal += 1
    }
    return previousTotal >= Math.max(5, Math.round(currentTotal * 0.15))
  }, [allEvents, prefs.period, clockNow])

  const histogram = useMemo(
    () => computeHistogram(periodEvents, prefs.period, clockNow),
    [periodEvents, prefs.period, clockNow],
  )

  const categoryCounts = useMemo(() => {
    const base = filterEvents(allEvents, {
      period: prefs.period,
      category: 'Toutes',
      minSources: prefs.minSources,
      query,
      nowMs: clockNow,
    })
    const counts = new Map<NewsCategory, number>()
    for (const event of base) counts.set(event.category, (counts.get(event.category) ?? 0) + 1)
    return { total: base.length, counts }
  }, [allEvents, prefs.period, prefs.minSources, query, clockNow])

  const activeCategories = useMemo(
    () => NEWS_CATEGORIES.filter((cat) => (categoryCounts.counts.get(cat) ?? 0) > 0 || category === cat),
    [categoryCounts, category],
  )

  const effectiveView: WorldViewMode = webglAvailable ? prefs.viewMode : '2d'
  const selectedIso3 = route.id?.toUpperCase()

  // Sur mobile la fiche est sous la carte, hors écran.
  useEffect(() => {
    if (selectedIso3 && window.matchMedia('(max-width: 860px)').matches) {
      asideRef.current?.scrollIntoView({ behavior: reducedMotion ? 'auto' : 'smooth' })
    }
  }, [selectedIso3, reducedMotion])

  const handleSelectCountry = useCallback((iso3: string) => {
    setSelection(null)
    navigate('monde', iso3.toUpperCase())
  }, [])

  const handleCloseCountry = useCallback(() => {
    navigate('monde')
  }, [])

  const handleAutoRotatePause = useCallback(() => {
    setPrefs((current) => (current.autoRotate ? { ...current, autoRotate: false } : current))
  }, [setPrefs])

  const handleWebGLError = useCallback(() => {
    setWebglAvailable(false)
  }, [])

  const toggleLayer = (id: WorldLayerId) => {
    setPrefs((current) => ({
      ...current,
      layers: { ...current.layers, [id]: !current.layers[id] },
    }))
  }

  const toggleFullscreen = () => {
    const el = stageRef.current
    if (!el) return
    if (document.fullscreenElement) void document.exitFullscreen()
    else void el.requestFullscreen?.()
  }

  const handleTogglePlay = () => {
    if (playing) {
      setPlaying(false)
      return
    }
    if (timelineProgress >= 100) setTimelineProgress(10)
    setPlaying(true)
  }

  const handleFocusEvent = useCallback(
    (event: NewsEvent) => {
      if (typeof event.lat === 'number' && typeof event.lng === 'number') {
        const match = clusters.find((cluster) => cluster.events.some((item) => item.id === event.id))
        if (match) {
          setSelection({ kind: 'cluster', cluster: match })
          viewportRef.current?.focus(match.lat, match.lng, 1.6)
          return
        }
        viewportRef.current?.focus(event.lat, event.lng, 1.6)
      }
      navigate('actualites', event.id)
    },
    [clusters],
  )

  const handleFocusHazard = useCallback(
    (hazard: Hazard) => {
      if (!prefs.layers.hazards) {
        setPrefs((current) => ({ ...current, layers: { ...current.layers, hazards: true } }))
      }
      setSelection({ kind: 'hazard', hazard })
      viewportRef.current?.focus(hazard.lat, hazard.lng, 1.6)
    },
    [prefs.layers.hazards, setPrefs],
  )

  const hasActiveFilters =
    category !== 'Toutes' || prefs.minSources > 1 || query.trim().length > 0 || timelineProgress < 100

  const resetFilters = () => {
    setCategory('Toutes')
    setQuery('')
    setTimelineProgress(100)
    setPlaying(false)
    setPrefs((current) => ({ ...current, minSources: 1 }))
  }

  const layerCounts: Record<WorldLayerId, number> = {
    news: clusters.length,
    hazards: allHazards.length,
    chokepoints: MARITIME_CHOKEPOINTS.length,
    choropleth: countryCounts.size,
    watched: watchedIso3.size,
  }

  const activeLayerCount = Object.values(prefs.layers).filter(Boolean).length

  return (
    <div className={`wm-page ${selectedIso3 ? 'wm-has-dossier' : ''}`}>
      <section className="wm-stage" ref={stageRef} aria-label="Carte mondiale interactive">
        <header className="wm-toolbar">
          <div className="wm-categories" role="group" aria-label="Filtrer par catégorie">
            <button
              type="button"
              className={category === 'Toutes' ? 'wm-pill active' : 'wm-pill'}
              aria-pressed={category === 'Toutes'}
              onClick={() => setCategory('Toutes')}
            >
              <i className="wm-dot" style={{ background: '#737c8c' }} />
              Toutes
              <code>{categoryCounts.total}</code>
            </button>
            {activeCategories.map((cat) => (
              <button
                key={cat}
                type="button"
                className={category === cat ? 'wm-pill active' : 'wm-pill'}
                aria-pressed={category === cat}
                onClick={() => setCategory(cat)}
              >
                <i className="wm-dot" style={{ background: CATEGORY_COLORS[cat] }} />
                {cat}
                <code>{categoryCounts.counts.get(cat) ?? 0}</code>
              </button>
            ))}
          </div>

          <div className="wm-tools">
            <label className="wm-search">
              <Search size={13} />
              <input
                type="search"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="Lieu, thème…"
                aria-label="Filtrer les événements sur la carte"
              />
              {query && (
                <button type="button" onClick={() => setQuery('')} aria-label="Effacer le filtre texte">
                  <X size={12} />
                </button>
              )}
            </label>

            <label className="wm-select">
              <span>Période</span>
              <select
                aria-label="Période d’affichage"
                value={prefs.period}
                onChange={(event) => {
                  const next = event.target.value as WorldPeriod
                  setPrefs((current) => ({ ...current, period: next }))
                  setTimelineProgress(100)
                  setPlaying(false)
                }}
              >
                <option value="24h">24 h</option>
                <option value="7j">7 j</option>
                <option value="30j">30 j</option>
              </select>
            </label>

            <label className="wm-select">
              <span>Sources</span>
              <select
                aria-label="Nombre minimal de sources"
                value={prefs.minSources}
                onChange={(event) =>
                  setPrefs((current) => ({ ...current, minSources: Number(event.target.value) as 1 | 2 | 3 }))
                }
              >
                <option value={1}>1+ source</option>
                <option value={2}>2+ recoupés</option>
                <option value={3}>3+ sources</option>
              </select>
            </label>

            <div className="wm-layers-wrap" ref={layersMenuRef}>
              <button
                type="button"
                className={layersOpen ? 'wm-btn active' : 'wm-btn'}
                aria-expanded={layersOpen}
                aria-haspopup="true"
                onClick={() => setLayersOpen((open) => !open)}
              >
                <Layers3 size={13} />
                <span>Calques</span>
                <code>{activeLayerCount}</code>
                <ChevronDown size={11} />
              </button>
              {layersOpen && (
                <div className="wm-layers-menu" role="group" aria-label="Calques cartographiques">
                  {LAYER_META.map((layer) => (
                    <label key={layer.id}>
                      <input type="checkbox" checked={prefs.layers[layer.id]} onChange={() => toggleLayer(layer.id)} />
                      <div>
                        <b>{layer.label}</b>
                        <small>{layer.description}</small>
                      </div>
                      <code>{layerCounts[layer.id]}</code>
                    </label>
                  ))}
                </div>
              )}
            </div>

            <div className="wm-view-switch" role="group" aria-label="Mode d’affichage cartographique">
              <button
                type="button"
                className={effectiveView === '3d' ? 'active' : ''}
                disabled={!webglAvailable}
                title={webglAvailable ? 'Vue globe 3D' : 'WebGL indisponible sur cet appareil'}
                onClick={() => setPrefs((current) => ({ ...current, viewMode: '3d' }))}
              >
                <Globe2 size={13} /> 3D
              </button>
              <button
                type="button"
                className={effectiveView === '2d' ? 'active' : ''}
                title="Vue carte plane 2D"
                onClick={() => setPrefs((current) => ({ ...current, viewMode: '2d' }))}
              >
                <MapIcon size={13} /> 2D
              </button>
            </div>
          </div>
        </header>

        <div className={`wm-canvas-area wm-canvas-${effectiveView}`}>
          {effectiveView === '3d' ? (
            <Suspense
              fallback={
                <div className="wm-viewport-host wm-fallback-load" role="status">
                  <span>Chargement du globe 3D…</span>
                </div>
              }
            >
              <GlobeExplorer
                ref={viewportRef}
                features={features}
                countriesByIso3={countriesByIso3}
                clusters={clusters}
                hazards={allHazards}
                chokepoints={MARITIME_CHOKEPOINTS}
                countryCounts={countryCounts}
                maxCountryCount={maxCountryCount}
                watchedIso3={watchedIso3}
                layers={prefs.layers}
                selectedIso3={selectedIso3}
                autoRotate={prefs.autoRotate}
                reducedMotion={reducedMotion}
                onSelectCountry={handleSelectCountry}
                onSelectItem={setSelection}
                onAutoRotatePause={handleAutoRotatePause}
                onWebGLError={handleWebGLError}
              />
            </Suspense>
          ) : (
            <Suspense
              fallback={
                <div className="wm-viewport-host wm-fallback-load">
                  <span>Chargement de la carte 2D…</span>
                </div>
              }
            >
              <WorldMap2D
                ref={viewportRef}
                features={features}
                countriesByIso3={countriesByIso3}
                clusters={clusters}
                hazards={allHazards}
                chokepoints={MARITIME_CHOKEPOINTS}
                countryCounts={countryCounts}
                maxCountryCount={maxCountryCount}
                watchedIso3={watchedIso3}
                layers={prefs.layers}
                selectedIso3={selectedIso3}
                reducedMotion={reducedMotion}
                onSelectCountry={handleSelectCountry}
                onSelectItem={setSelection}
              />
            </Suspense>
          )}

          <div className="wm-status-strip">
            <span className="wm-status-dot" />
            {!webglAvailable && <span className="wm-status-note">Repli 2D (WebGL indisponible)</span>}
            <span>
              {news.loading && !allEvents.length
                ? 'Chargement du flux…'
                : `${visibleEvents.length} événement${visibleEvents.length > 1 ? 's' : ''} dans ${clusters.length} lieu${clusters.length > 1 ? 'x' : ''}`}
            </span>
            {prefs.layers.hazards && allHazards.length > 0 && (
              <>
                <i />
                <span>
                  {allHazards.length} aléa{allHazards.length > 1 ? 's' : ''}
                </span>
              </>
            )}
          </div>

          <div className="wm-hud" role="group" aria-label="Contrôles de caméra">
            {effectiveView === '3d' && (
              <button
                type="button"
                className={prefs.autoRotate && !reducedMotion ? 'active' : ''}
                disabled={reducedMotion}
                onClick={() => setPrefs((current) => ({ ...current, autoRotate: !current.autoRotate }))}
                aria-label={prefs.autoRotate ? 'Arrêter la rotation automatique' : 'Activer la rotation automatique'}
                title={
                  reducedMotion
                    ? 'Rotation automatique désactivée (prefers-reduced-motion)'
                    : prefs.autoRotate
                      ? 'Arrêter la rotation'
                      : 'Rotation automatique'
                }
              >
                {prefs.autoRotate && !reducedMotion ? <Pause size={14} /> : <Play size={14} />}
              </button>
            )}
            <button type="button" onClick={() => viewportRef.current?.zoomIn()} aria-label="Zoomer" title="Zoomer">
              <Plus size={14} />
            </button>
            <button type="button" onClick={() => viewportRef.current?.zoomOut()} aria-label="Dézoomer" title="Dézoomer">
              <Minus size={14} />
            </button>
            <button
              type="button"
              onClick={() => viewportRef.current?.recenter()}
              aria-label="Recentrer la vue monde"
              title="Recentrer la vue monde"
            >
              <Crosshair size={14} />
            </button>
            <button
              type="button"
              onClick={toggleFullscreen}
              aria-label={isFullscreen ? 'Quitter le plein écran' : 'Afficher en plein écran'}
              title={isFullscreen ? 'Quitter le plein écran' : 'Plein écran'}
            >
              {isFullscreen ? <Minimize2 size={14} /> : <Maximize2 size={14} />}
            </button>
          </div>

          <WorldSelectionCard selection={selection} onClose={() => setSelection(null)} />

          <div className="wm-legend" aria-label="Légende cartographique">
            <b>Légende</b>
            {prefs.layers.choropleth && maxCountryCount > 0 && (
              <span className="wm-legend-scale">
                Événements par pays : 1 <i className="wm-scale-bar" /> {maxCountryCount}
              </span>
            )}
            {prefs.layers.news && <span className="wm-legend-hint">Taille des points : nombre de sources</span>}
            {prefs.layers.hazards && (
              <span>
                <i className="wm-dot wm-dot-ring" /> Aléas
              </span>
            )}
            {prefs.layers.chokepoints && (
              <span>
                <i className="wm-dot wm-dot-choke" /> Passages
              </span>
            )}
            {prefs.layers.watched && watchedIso3.size > 0 && (
              <span>
                <i className="wm-dot" style={{ background: '#27704a' }} /> Suivis ({watchedIso3.size})
              </span>
            )}
          </div>

          {(geoLoading || geoError) && (
            <div className="wm-geo-banner" role="status">
              {geoLoading ? (
                <span>Chargement des frontières…</span>
              ) : (
                <>
                  <span>Impossible de charger les frontières nationales.</span>
                  <button
                    type="button"
                    onClick={() => {
                      setGeoError(false)
                      setGeoLoading(true)
                      setGeoAttempt((attempt) => attempt + 1)
                    }}
                  >
                    <RefreshCw size={11} /> Réessayer
                  </button>
                </>
              )}
            </div>
          )}
        </div>

        <WorldTimeline
          period={prefs.period}
          buckets={histogram}
          progress={timelineProgress}
          playing={playing}
          cutoffMs={cutoffMs}
          visibleCount={visibleEvents.length}
          totalCount={periodEvents.length}
          onProgressChange={(next) => {
            setPlaying(false)
            setTimelineProgress(next)
          }}
          onTogglePlay={handleTogglePlay}
          onResetLive={() => {
            setPlaying(false)
            setTimelineProgress(100)
          }}
        />
      </section>

      <div className="wm-aside" ref={asideRef}>
        {selectedIso3 ? (
          <Suspense
            fallback={
              <aside className="wm-sidebar wm-fallback-load" role="status">
                <span>Chargement du dossier…</span>
              </aside>
            }
          >
            <CountryDossier iso3={selectedIso3} onClose={handleCloseCountry} />
          </Suspense>
        ) : (
          <WorldSidebar
            period={prefs.period}
            events={visibleEvents}
            totalNewsCount={allEvents.length}
            newsLoading={news.loading}
            newsError={news.error}
            onReloadNews={news.reload}
            hazards={allHazards}
            hazardsLoading={hazards.loading}
            hazardsError={hazards.error}
            onReloadHazards={hazards.reload}
            countryTrends={trends.countries}
            themeTrends={trends.themes}
            hasTrendBaseline={hasTrendBaseline}
            histogram={histogram}
            hasActiveFilters={hasActiveFilters}
            onResetFilters={resetFilters}
            onFocusEvent={handleFocusEvent}
            onFocusHazard={handleFocusHazard}
            onSelectCategory={(cat) => setCategory((current) => (current === cat ? 'Toutes' : cat))}
          />
        )}
      </div>
    </div>
  )
}

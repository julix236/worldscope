import { useState } from 'react'
import {
  AlertCircle,
  ArrowUpRight,
  ExternalLink,
  Flame,
  RefreshCw,
  ShieldCheck,
  TrendingDown,
  TrendingUp,
} from 'lucide-react'
import type { Hazard, NewsCategory, NewsEvent, SourceStatus } from '../../api/types'
import { timeAgo } from '../../lib/format'
import { navigate } from '../../lib/router'
import { HAZARD_META, SEVERITY_META, type HistogramBucket, type TrendRow, type WorldPeriod } from './worldData'

type SidebarTab = 'all' | 'feed' | 'trends' | 'hazards'

export type WorldSidebarProps = {
  period: WorldPeriod
  events: NewsEvent[]
  totalNewsCount: number
  newsLoading: boolean
  newsError?: string
  newsSources: SourceStatus[]
  newsGeneratedAt?: string
  onReloadNews: () => void
  hazards: Hazard[]
  hazardsLoading: boolean
  hazardsError?: string
  onReloadHazards: () => void
  countryTrends: TrendRow[]
  themeTrends: TrendRow[]
  hasTrendBaseline?: boolean
  histogram: HistogramBucket[]
  hasActiveFilters: boolean
  onResetFilters: () => void
  onFocusEvent: (event: NewsEvent) => void
  onFocusHazard: (hazard: Hazard) => void
  onSelectCategory: (category: NewsCategory) => void
}

function verificationBadge(event: NewsEvent) {
  if (event.verification.level === 'official') return 'Officiel'
  if (event.verification.level === 'corroborated') return `${event.sources.length} sources`
  return '1 source'
}

function DeltaTag({ row, hasBaseline }: { row: TrendRow; hasBaseline: boolean }) {
  if (!hasBaseline) return null
  if (row.isNew) return <span className="wm-delta wm-delta-up">nouveau</span>
  if (row.deltaPct === null || row.deltaPct === 0) return <span className="wm-delta wm-delta-flat">=</span>
  const positive = row.deltaPct > 0
  const label = row.deltaPct > 300 ? '>+300 %' : positive ? `+${row.deltaPct} %` : `${row.deltaPct} %`
  return (
    <span className={positive ? 'wm-delta wm-delta-up' : 'wm-delta wm-delta-down'}>
      {positive ? <TrendingUp size={11} /> : <TrendingDown size={11} />}
      {label}
    </span>
  )
}

function MiniHistogram({ buckets, period }: { buckets: HistogramBucket[]; period: WorldPeriod }) {
  const max = Math.max(1, ...buckets.map((bucket) => bucket.count))
  const width = 220
  const height = 42
  const gap = 3
  const barWidth = Math.max(4, (width - gap * (buckets.length - 1)) / Math.max(1, buckets.length))

  return (
    <div className="wm-mini-hist">
      <svg viewBox={`0 0 ${width} ${height}`} role="img" aria-label={`Volume d'événements sur ${period}`}>
        {buckets.map((bucket, index) => {
          const barHeight = bucket.count > 0 ? Math.max(4, Math.round((bucket.count / max) * (height - 4))) : 2
          const x = index * (barWidth + gap)
          const y = height - barHeight
          return (
            <rect
              key={bucket.startMs}
              x={x}
              y={y}
              width={barWidth}
              height={barHeight}
              rx={1}
              fill={bucket.count > 0 ? '#1b365d' : '#e5e2dc'}
            >
              <title>{`${bucket.label} : ${bucket.count} événement${bucket.count > 1 ? 's' : ''}`}</title>
            </rect>
          )
        })}
      </svg>
      <div className="wm-mini-hist-axis">
        <span>{buckets[0]?.label ?? ''}</span>
        <span>{buckets[Math.floor(buckets.length / 2)]?.label ?? ''}</span>
        <span>{buckets[buckets.length - 1]?.label ?? ''}</span>
      </div>
    </div>
  )
}

export function WorldSidebar({
  period,
  events,
  totalNewsCount,
  newsLoading,
  newsError,
  newsSources,
  newsGeneratedAt,
  onReloadNews,
  hazards,
  hazardsLoading,
  hazardsError,
  onReloadHazards,
  countryTrends,
  themeTrends,
  hasTrendBaseline = true,
  histogram,
  hasActiveFilters,
  onResetFilters,
  onFocusEvent,
  onFocusHazard,
  onSelectCategory,
}: WorldSidebarProps) {
  const [tab, setTab] = useState<SidebarTab>('all')

  const okSources = newsSources.filter((source) => source.ok).length
  const showFeed = tab === 'all' || tab === 'feed'
  const showTrends = tab === 'all' || tab === 'trends'
  const showHazards = tab === 'all' || tab === 'hazards'
  const feedLimit = tab === 'feed' ? 40 : 6
  const hazardsLimit = tab === 'hazards' ? 30 : 4

  return (
    <aside className="wm-sidebar" aria-label="Flux de veille, tendances et aléas">
      <nav className="wm-sidebar-tabs" role="tablist" aria-label="Vues de la colonne de veille">
        <button type="button" role="tab" aria-selected={tab === 'all'} onClick={() => setTab('all')}>
          Aperçu
        </button>
        <button type="button" role="tab" aria-selected={tab === 'feed'} onClick={() => setTab('feed')}>
          Flux <code>{events.length}</code>
        </button>
        <button type="button" role="tab" aria-selected={tab === 'trends'} onClick={() => setTab('trends')}>
          Tendances
        </button>
        <button type="button" role="tab" aria-selected={tab === 'hazards'} onClick={() => setTab('hazards')}>
          Aléas <code>{hazards.length}</code>
        </button>
      </nav>

      <div className="wm-sidebar-scroll">
        {showFeed && (
          <section className="wm-panel">
            <header className="wm-panel-head">
              <div>
                <span className="wm-eyebrow">
                  <i /> FLUX DE VEILLE
                </span>
                <h2>Événements filtrés</h2>
              </div>
              <span className="wm-badge-mono">{events.length.toString().padStart(2, '0')}</span>
            </header>

            {newsLoading && !events.length && (
              <div className="wm-state-box">
                <p>Chargement du flux agrégé…</p>
              </div>
            )}

            {newsError && !events.length && (
              <div className="wm-state-box wm-state-error" role="alert">
                <AlertCircle size={14} />
                <div>
                  <p>Impossible de charger le flux d’actualités ({newsError}).</p>
                  <button type="button" className="wm-retry-btn" onClick={onReloadNews}>
                    <RefreshCw size={12} /> Réessayer
                  </button>
                </div>
              </div>
            )}

            {!newsLoading && !newsError && totalNewsCount === 0 && (
              <div className="wm-state-box">
                <p>Aucune publication n’est disponible dans le flux pour le moment.</p>
                <button type="button" className="wm-retry-btn" onClick={onReloadNews}>
                  <RefreshCw size={12} /> Actualiser
                </button>
              </div>
            )}

            {!newsLoading && totalNewsCount > 0 && events.length === 0 && (
              <div className="wm-state-box">
                <p>Aucun événement ne correspond aux filtres actifs.</p>
                {hasActiveFilters && (
                  <button type="button" className="wm-retry-btn" onClick={onResetFilters}>
                    Réinitialiser les filtres
                  </button>
                )}
              </div>
            )}

            {events.length > 0 && (
              <div className="wm-feed-list">
                {events.slice(0, feedLimit).map((event) => (
                  <article className="wm-feed-card" key={event.id}>
                    <div className="wm-feed-meta">
                      <span className="wm-cat-tag">
                        <i style={{ background: event.color }} />
                        {event.category}
                      </span>
                      <span
                        className={`wm-verif-pill wm-verif-${event.verification.level}`}
                        title={event.verification.explanation}
                      >
                        <ShieldCheck size={10} />
                        {verificationBadge(event)}
                      </span>
                      <time dateTime={event.publishedAt}>{timeAgo(event.publishedAt)}</time>
                    </div>

                    <button
                      type="button"
                      className="wm-feed-title"
                      onClick={() => onFocusEvent(event)}
                      title="Centrer sur la carte et afficher le détail"
                    >
                      {event.title}
                    </button>

                    <p className="wm-feed-summary">{event.summary}</p>

                    <div className="wm-feed-foot">
                      <div className="wm-feed-sources">
                        {event.sources.slice(0, 2).map((source) => (
                          <a key={source.id} href={source.url} target="_blank" rel="noreferrer">
                            {source.name}
                            <ExternalLink size={9} />
                          </a>
                        ))}
                        {event.sources.length > 2 && <span>+{event.sources.length - 2}</span>}
                      </div>
                      <div className="wm-feed-links">
                        {event.country?.iso3 && (
                          <button type="button" onClick={() => navigate('monde', event.country!.iso3)}>
                            {event.country.name}
                          </button>
                        )}
                        <button type="button" className="wm-open-link" onClick={() => navigate('actualites', event.id)}>
                          Fiche <ArrowUpRight size={11} />
                        </button>
                      </div>
                    </div>
                  </article>
                ))}

                {tab === 'all' && events.length > feedLimit && (
                  <button type="button" className="wm-section-more" onClick={() => setTab('feed')}>
                    Afficher les {events.length} événements <ArrowUpRight size={12} />
                  </button>
                )}
              </div>
            )}
          </section>
        )}

        {showTrends && (
          <section className="wm-panel">
            <header className="wm-panel-head">
              <div>
                <span className="wm-eyebrow">TENDANCES</span>
                <h2>Volume & variations</h2>
              </div>
              <span className="wm-badge-mono">{period.toUpperCase()}</span>
            </header>

            {newsLoading && !totalNewsCount ? (
              <div className="wm-state-box">
                <p>Chargement des tendances…</p>
              </div>
            ) : (
              <>
                <MiniHistogram buckets={histogram} period={period} />
                {!hasTrendBaseline && (
                  <p className="wm-empty-note">
                    Variations masquées : l’historique RSS disponible couvre moins de deux périodes {period}.
                  </p>
                )}

                <div className="wm-trend-block">
                  <h3>Pays les plus cités</h3>
                  {countryTrends.length ? (
                    <div className="wm-trend-list">
                      {countryTrends.map((row) => {
                        const max = countryTrends[0].current
                        return (
                          <button
                            type="button"
                            className="wm-trend-row"
                            key={row.key}
                            onClick={() => row.iso3 && navigate('monde', row.iso3)}
                          >
                            <div className="wm-trend-top">
                              <span>{row.label}</span>
                              <div className="wm-trend-nums">
                                <DeltaTag row={row} hasBaseline={hasTrendBaseline} />
                                <code>{row.current}</code>
                              </div>
                            </div>
                            <span className="wm-trend-bar">
                              <i
                                style={{ width: `${Math.max(12, (row.current / max) * 100)}%`, background: row.color }}
                              />
                            </span>
                          </button>
                        )
                      })}
                    </div>
                  ) : (
                    <p className="wm-empty-note">Aucun pays géolocalisé sur la période {period}.</p>
                  )}
                </div>

                <div className="wm-trend-block">
                  <h3>Thèmes dominants</h3>
                  {themeTrends.length ? (
                    <div className="wm-trend-list">
                      {themeTrends.map((row) => {
                        const max = themeTrends[0].current
                        return (
                          <button
                            type="button"
                            className="wm-trend-row"
                            key={row.key}
                            onClick={() => onSelectCategory(row.label as NewsCategory)}
                          >
                            <div className="wm-trend-top">
                              <span>{row.label}</span>
                              <div className="wm-trend-nums">
                                <DeltaTag row={row} hasBaseline={hasTrendBaseline} />
                                <code>{row.current}</code>
                              </div>
                            </div>
                            <span className="wm-trend-bar">
                              <i
                                style={{ width: `${Math.max(12, (row.current / max) * 100)}%`, background: row.color }}
                              />
                            </span>
                          </button>
                        )
                      })}
                    </div>
                  ) : (
                    <p className="wm-empty-note">Aucune tendance thématique calculable sur {period}.</p>
                  )}
                </div>
              </>
            )}
          </section>
        )}

        {showHazards && (
          <section className="wm-panel">
            <header className="wm-panel-head">
              <div>
                <span className="wm-eyebrow">
                  <Flame size={10} /> ALÉAS EN COURS
                </span>
                <h2>Séismes, cyclones & alertes</h2>
              </div>
              <span className="wm-badge-mono">{hazards.length.toString().padStart(2, '0')}</span>
            </header>

            {hazardsLoading && !hazards.length && (
              <div className="wm-state-box">
                <p>Chargement des aléas naturels…</p>
              </div>
            )}

            {hazardsError && !hazards.length && (
              <div className="wm-state-box wm-state-error" role="alert">
                <AlertCircle size={14} />
                <div>
                  <p>Aléas naturels indisponibles ({hazardsError}).</p>
                  <button type="button" className="wm-retry-btn" onClick={onReloadHazards}>
                    <RefreshCw size={12} /> Réessayer
                  </button>
                </div>
              </div>
            )}

            {!hazardsLoading && !hazardsError && hazards.length === 0 && (
              <div className="wm-state-box">
                <p>Aucun aléa naturel majeur signalé dans les flux actifs.</p>
              </div>
            )}

            {hazards.length > 0 && (
              <div className="wm-hazard-list">
                {hazards.slice(0, hazardsLimit).map((hazard) => {
                  const meta = HAZARD_META[hazard.kind]
                  const sev = SEVERITY_META[hazard.severity]
                  return (
                    <article className="wm-hazard-row" key={hazard.id}>
                      <div className="wm-hazard-meta">
                        <span className="wm-severity-dot" style={{ background: sev.color }} />
                        <span>{meta.label}</span>
                        {hazard.magnitude !== undefined && <code>M {hazard.magnitude.toFixed(1)}</code>}
                        <time dateTime={hazard.at}>{timeAgo(hazard.at)}</time>
                      </div>
                      <button
                        type="button"
                        className="wm-hazard-title"
                        onClick={() => onFocusHazard(hazard)}
                        title="Localiser sur la carte"
                      >
                        {hazard.title}
                      </button>
                      <div className="wm-hazard-foot">
                        <span>{sev.label}</span>
                        <a href={hazard.url} target="_blank" rel="noreferrer">
                          {hazard.source} <ExternalLink size={9} />
                        </a>
                      </div>
                    </article>
                  )
                })}

                {tab === 'all' && hazards.length > hazardsLimit && (
                  <button type="button" className="wm-section-more" onClick={() => setTab('hazards')}>
                    Voir les {hazards.length} aléas signalés <ArrowUpRight size={12} />
                  </button>
                )}
              </div>
            )}
          </section>
        )}
      </div>

      <footer className="wm-sidebar-foot">
        <span className="wm-source-dot" />
        <div>
          <span>
            {newsSources.length
              ? `${okSources}/${newsSources.length} sources actives`
              : 'Flux institutionnels et presse'}
            {newsGeneratedAt ? ` · ${timeAgo(newsGeneratedAt)}` : ''}
          </span>
          <div className="wm-foot-links">
            <button type="button" onClick={() => navigate('sources')}>
              État des sources
            </button>
            <button type="button" onClick={() => navigate('veille')}>
              Ma veille
            </button>
          </div>
        </div>
      </footer>
    </aside>
  )
}

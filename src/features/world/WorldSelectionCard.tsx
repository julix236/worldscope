import { Anchor, ArrowUpRight, ExternalLink, Flame, MapPin, ShieldCheck, X } from 'lucide-react'
import { formatDateTime, timeAgo } from '../../lib/format'
import { navigate } from '../../lib/router'
import { HAZARD_META, SEVERITY_META, type MapSelection } from './worldData'

type WorldSelectionCardProps = {
  selection: MapSelection | null
  onClose: () => void
}

function verificationLabel(level: 'single' | 'corroborated' | 'official', sourceCount: number) {
  if (level === 'official') return 'Source institutionnelle'
  if (level === 'corroborated') return `Recoupé (${sourceCount} sources)`
  return '1 source'
}

export function WorldSelectionCard({ selection, onClose }: WorldSelectionCardProps) {
  if (!selection) return null

  return (
    <article className="wm-selection-card" aria-label="Détail de la sélection cartographique">
      <button type="button" className="wm-card-close" onClick={onClose} aria-label="Fermer la carte de détail">
        <X size={14} />
      </button>

      {selection.kind === 'cluster' && (
        <>
          <div className="wm-card-kicker">
            <MapPin size={12} />
            <span>
              {selection.cluster.label} · {selection.cluster.count} événement{selection.cluster.count > 1 ? 's' : ''} ·{' '}
              {selection.cluster.sourceCount} source{selection.cluster.sourceCount > 1 ? 's' : ''}
            </span>
          </div>

          <div className="wm-cluster-list">
            {selection.cluster.events.slice(0, 6).map((event) => (
              <div className="wm-cluster-item" key={event.id}>
                <div className="wm-cluster-item-meta">
                  <span className="wm-cat-tag">
                    <i style={{ background: event.color }} />
                    {event.category}
                  </span>
                  <span className={`wm-verif-pill wm-verif-${event.verification.level}`}>
                    <ShieldCheck size={10} />
                    {verificationLabel(event.verification.level, event.sources.length)}
                  </span>
                  <time dateTime={event.publishedAt}>{timeAgo(event.publishedAt)}</time>
                </div>
                <h3>{event.title}</h3>
                <p>{event.summary}</p>
                <div className="wm-cluster-item-actions">
                  {event.sources.slice(0, 2).map((source) => (
                    <a key={source.id} href={source.url} target="_blank" rel="noreferrer">
                      {source.name} <ExternalLink size={10} />
                    </a>
                  ))}
                  {event.country?.iso3 && (
                    <button type="button" onClick={() => navigate('monde', event.country!.iso3)}>
                      Dossier {event.country.name}
                    </button>
                  )}
                  <button type="button" className="wm-primary-link" onClick={() => navigate('actualites', event.id)}>
                    Fiche <ArrowUpRight size={11} />
                  </button>
                </div>
              </div>
            ))}
            {selection.cluster.events.length > 6 && (
              <button
                type="button"
                className="wm-more-btn"
                onClick={() => navigate('actualites', selection.cluster.events[0].id)}
              >
                Voir les {selection.cluster.events.length} événements dans Actualités <ArrowUpRight size={12} />
              </button>
            )}
          </div>
        </>
      )}

      {selection.kind === 'hazard' && (
        <>
          <div className="wm-card-kicker">
            <Flame size={12} />
            <span>ALÉA NATUREL · {HAZARD_META[selection.hazard.kind].label.toUpperCase()}</span>
          </div>
          <div className="wm-hazard-head">
            <span
              className="wm-severity-pill"
              style={{
                borderColor: SEVERITY_META[selection.hazard.severity].color,
                color: SEVERITY_META[selection.hazard.severity].color,
              }}
            >
              {SEVERITY_META[selection.hazard.severity].label}
            </span>
            {selection.hazard.magnitude !== undefined && (
              <code className="wm-mag">M {selection.hazard.magnitude.toFixed(1)}</code>
            )}
            <time dateTime={selection.hazard.at}>{formatDateTime(selection.hazard.at)}</time>
          </div>
          <h3>{selection.hazard.title}</h3>
          <div className="wm-card-foot">
            <code>
              {selection.hazard.lat.toFixed(2)}°, {selection.hazard.lng.toFixed(2)}°
            </code>
            <a href={selection.hazard.url} target="_blank" rel="noreferrer">
              {selection.hazard.source} <ExternalLink size={11} />
            </a>
          </div>
        </>
      )}

      {selection.kind === 'chokepoint' && (
        <>
          <div className="wm-card-kicker">
            <Anchor size={12} />
            <span>PASSAGE MARITIME STRATÉGIQUE · {selection.chokepoint.region}</span>
          </div>
          <h3>{selection.chokepoint.name}</h3>
          <p className="wm-choke-summary">{selection.chokepoint.summary}</p>
          <p className="wm-choke-metric">{selection.chokepoint.metric}</p>
          <div className="wm-card-foot">
            <span>Réf. {selection.chokepoint.sourceYear}</span>
            <a href={selection.chokepoint.sourceUrl} target="_blank" rel="noreferrer">
              {selection.chokepoint.sourceName} <ExternalLink size={11} />
            </a>
          </div>
        </>
      )}
    </article>
  )
}

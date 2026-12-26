import { Pause, Play, RotateCcw } from 'lucide-react'
import { formatDateTime } from '../../lib/format'
import type { HistogramBucket, WorldPeriod } from './worldData'

type WorldTimelineProps = {
  period: WorldPeriod
  buckets: HistogramBucket[]
  progress: number
  playing: boolean
  cutoffMs: number
  visibleCount: number
  totalCount: number
  onProgressChange: (next: number) => void
  onTogglePlay: () => void
  onResetLive: () => void
}

export function WorldTimeline({
  period,
  buckets,
  progress,
  playing,
  cutoffMs,
  visibleCount,
  totalCount,
  onProgressChange,
  onTogglePlay,
  onResetLive,
}: WorldTimelineProps) {
  const maxCount = Math.max(1, ...buckets.map((bucket) => bucket.count))
  const isLive = progress >= 100 && !playing

  return (
    <div className="wm-timeline" role="region" aria-label="Ligne du temps des événements">
      <div className="wm-timeline-controls">
        <button
          type="button"
          className="wm-icon-btn"
          onClick={onTogglePlay}
          aria-label={playing ? 'Mettre en pause la chronologie' : 'Lire la chronologie'}
          title={playing ? 'Pause' : 'Lecture chronologique'}
        >
          {playing ? <Pause size={13} /> : <Play size={13} />}
        </button>
        {!isLive && (
          <button
            type="button"
            className="wm-icon-btn"
            onClick={onResetLive}
            aria-label="Revenir à la période complète"
            title="Revenir à maintenant"
          >
            <RotateCcw size={13} />
          </button>
        )}
      </div>

      <div className="wm-timeline-track-wrap">
        <div className="wm-timeline-bars" aria-hidden="true">
          {buckets.map((bucket, index) => {
            const pct = ((index + 1) / buckets.length) * 100
            const active = pct <= progress + 100 / buckets.length
            const height = bucket.count > 0 ? Math.max(18, Math.round((bucket.count / maxCount) * 100)) : 6
            return (
              <span
                key={bucket.startMs}
                className={active ? 'wm-bar active' : 'wm-bar'}
                style={{ height: `${height}%` }}
                title={`${bucket.label} : ${bucket.count}`}
              />
            )
          })}
        </div>
        <input
          type="range"
          min={5}
          max={100}
          step={1}
          value={progress}
          aria-label={`Curseur temporel sur ${period}`}
          onChange={(event) => onProgressChange(Number(event.target.value))}
        />
      </div>

      <div className="wm-timeline-meta">
        <span className={isLive ? 'wm-live-badge live' : 'wm-live-badge'}>
          <i />
          {isLive ? `Période ${period}` : formatDateTime(new Date(cutoffMs).toISOString())}
        </span>
        <code>
          {visibleCount} sur {totalCount}
        </code>
      </div>
    </div>
  )
}

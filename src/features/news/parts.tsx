import { useState } from 'react'
import { BadgeCheck, CircleDot, ImageOff, Layers, Star } from 'lucide-react'
import type { NewsEvent } from '../../api/types'

export function EventImage({ src, className, alt = '' }: { src?: string; className: string; alt?: string }) {
  const [failed, setFailed] = useState<string>()
  if (!src || failed === src)
    return (
      <span className={`${className} nw-noimage`} aria-hidden="true">
        <ImageOff size={16} />
      </span>
    )
  return (
    <img
      className={className}
      src={src}
      alt={alt}
      loading="lazy"
      decoding="async"
      referrerPolicy="no-referrer"
      onError={() => setFailed(src)}
    />
  )
}

export function Badge({ event }: { event: NewsEvent }) {
  const { level, status, explanation } = event.verification
  const Icon = level === 'official' ? BadgeCheck : level === 'corroborated' ? Layers : CircleDot
  return (
    <span className={`nw-badge nw-badge-${level}`} title={explanation}>
      <Icon size={11} aria-hidden="true" /> {status}
    </span>
  )
}

export function SaveButton({ saved, onClick, title }: { saved: boolean; onClick: () => void; title: string }) {
  return (
    <button
      type="button"
      className={`nw-icon-button${saved ? ' is-active' : ''}`}
      aria-pressed={saved}
      aria-label={`${saved ? 'Retirer des favoris' : 'Ajouter aux favoris'} : ${title}`}
      title={saved ? 'Retirer des favoris' : 'Ajouter aux favoris'}
      onClick={onClick}
    >
      <Star size={15} fill={saved ? 'currentColor' : 'none'} />
    </button>
  )
}

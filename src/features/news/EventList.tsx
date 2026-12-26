import { useEffect, useRef, type ReactNode } from 'react'
import type { NewsEvent } from '../../api/types'
import { timeAgo } from '../../lib/format'
import { CATEGORY_COLORS, tagStyle } from '../world/worldData'
import { Badge, EventImage, SaveButton } from './parts'

const countryLabel = (event: NewsEvent) =>
  event.countries.length
    ? event.countries
        .slice(0, 3)
        .map((country) => `${country.flag} ${country.name}`)
        .join(' · ')
    : event.region

export function EventRow({
  event,
  selected,
  read,
  saved,
  onOpen,
  onToggleSaved,
  children,
}: {
  event: NewsEvent
  selected?: boolean
  read?: boolean
  saved: boolean
  onOpen: () => void
  onToggleSaved: () => void
  children?: ReactNode
}) {
  const ref = useRef<HTMLLIElement>(null)
  useEffect(() => {
    if (selected) ref.current?.scrollIntoView({ block: 'nearest' })
  }, [selected])

  return (
    <li
      ref={ref}
      className={`nw-row${selected ? ' is-selected' : ''}${read ? ' is-read' : ''}`}
      style={tagStyle(CATEGORY_COLORS[event.category])}
    >
      <button type="button" className="nw-row-main" aria-current={selected ? 'true' : undefined} onClick={onOpen}>
        <EventImage src={event.imageUrl} className="nw-thumb" />
        <span className="nw-row-text">
          <span className="nw-meta">
            <b className="ws-tag">{event.category}</b>
            <time dateTime={event.publishedAt}>{timeAgo(event.publishedAt)}</time>
            {!read && read !== undefined && <span className="nw-unread">Non lu</span>}
          </span>
          <strong lang={event.lang}>{event.title}</strong>
          <span className="nw-meta">{countryLabel(event)}</span>
          <span className="nw-meta">
            <Badge event={event} />
            <span>
              {event.sources
                .slice(0, 3)
                .map((source) => source.name)
                .join(', ')}
              {event.sources.length > 3 && ` +${event.sources.length - 3}`}
            </span>
          </span>
        </span>
      </button>
      <SaveButton saved={saved} onClick={onToggleSaved} title={event.title} />
      {children}
    </li>
  )
}

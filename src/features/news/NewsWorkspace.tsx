import { useEffect, useMemo, useRef, useState } from 'react'
import { RefreshCw } from 'lucide-react'
import { useNews } from '../../api/client'
import { timeAgo } from '../../lib/format'
import { href, navigate, useRoute } from '../../lib/router'
import { useWatch } from '../../lib/watch'
import { EventDetail } from './EventDetail'
import { EventRow } from './EventList'
import { filterEvents, findCurrent, readFilters, toParams, type Filters } from './filters'
import { useReadEvents } from './marks'
import { NewsFilters } from './NewsFilters'
import './NewsWorkspace.css'

const PAGE = 30

/** replaceState évite d'empiler une entrée d'historique à chaque frappe. */
function replaceFilters(id: string | undefined, filters: Filters) {
  history.replaceState(null, '', href('actualites', id, toParams(filters)))
  window.dispatchEvent(new HashChangeEvent('hashchange'))
}

export function NewsWorkspace() {
  const route = useRoute()
  const filters = readFilters(route.params)
  const filterKey = route.params.toString()
  const { data, error, loading, reload } = useNews()
  const { preferences, toggleSaved, isSaved } = useWatch()
  const { read, setRead } = useReadEvents()
  const [page, setPage] = useState({ key: '', limit: PAGE })
  const sentinel = useRef<HTMLDivElement>(null)
  const limit = page.key === filterKey ? page.limit : PAGE

  const events = useMemo(() => data?.events ?? [], [data])
  const saved = preferences.savedEvents.map((event) => findCurrent(event, events) ?? event)
  const selected = route.id
    ? (events.find((event) => event.id === route.id) ?? saved.find((event) => event.id === route.id))
    : undefined
  const pool = filters.vue === 'favoris' ? saved : events
  const list = filterEvents(pool, filters, {
    saved: new Set(pool === saved ? saved.map((event) => event.id) : []),
    read,
    keep: route.id,
  })
  const index = list.findIndex((event) => event.id === route.id)
  const shown = Math.max(limit, index + 1)

  const open = (id?: string) => navigate('actualites', id, toParams(filters))

  // Volontairement lié au seul identifiant : « Marquer non lu » doit rester effectif tant que la fiche est ouverte.
  useEffect(() => {
    if (selected) setRead([selected.id], true)
    // oxlint-disable-next-line react-hooks/exhaustive-deps
  }, [selected?.id])

  useEffect(() => {
    const node = sentinel.current
    if (!node) return
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) setPage({ key: filterKey, limit: shown + PAGE })
    })
    observer.observe(node)
    return () => observer.disconnect()
  }, [shown, list.length, filterKey])

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.metaKey || event.ctrlKey || event.altKey) return
      if ((event.target as HTMLElement).closest('input, select, textarea, [role="dialog"]')) return
      const key = event.key.toLowerCase()
      if (key === 'j' || key === 'k') {
        const next = list[index < 0 ? 0 : index + (key === 'j' ? 1 : -1)]
        if (next) open(next.id)
      } else if (key === 'f' && selected) toggleSaved(selected)
      else if (event.key === 'Escape' && route.id) open()
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  })

  const unread = list.filter((event) => !read.has(event.id))

  return (
    <section className={`nw-page${route.id ? ' has-selection' : ''}`} aria-label="Actualités internationales">
      <header className="nw-header">
        <div>
          <h1>Actualités</h1>
          <p>
            Titres et extraits publiés par les sources, regroupés par événement.{' '}
            <a href={href('sources')}>Sources et méthode</a>
          </p>
        </div>
        <div className="nw-header-side">
          {data && <span>Actualisé {timeAgo(data.generatedAt)}</span>}
          <button type="button" className="nw-button" onClick={reload} disabled={loading}>
            <RefreshCw size={13} /> {loading ? 'Chargement…' : 'Actualiser'}
          </button>
        </div>
      </header>
      <NewsFilters events={events} filters={filters} onChange={(next) => replaceFilters(route.id, next)} />
      {error && (
        <p className="nw-error" role="alert">
          Flux indisponible : {error}
          {data ? ' Les dernières données reçues restent affichées.' : ''}
        </p>
      )}
      <div className="nw-body">
        <div className="nw-list-pane">
          <div className="nw-list-head">
            <span role="status">
              {list.length} événement{list.length > 1 ? 's' : ''}
              {unread.length > 0 ? ` · ${unread.length} non lu${unread.length > 1 ? 's' : ''}` : ''}
            </span>
            {unread.length > 0 && (
              <button
                type="button"
                className="nw-link"
                onClick={() =>
                  setRead(
                    unread.map((event) => event.id),
                    true,
                  )
                }
              >
                Tout marquer comme lu
              </button>
            )}
          </div>
          <ul className="nw-list">
            {list.slice(0, shown).map((event) => (
              <EventRow
                key={event.id}
                event={event}
                selected={event.id === route.id}
                read={read.has(event.id)}
                saved={isSaved(event.id)}
                onOpen={() => open(event.id)}
                onToggleSaved={() => toggleSaved(event)}
              />
            ))}
          </ul>
          {!list.length && !(loading && !data) && (
            <p className="nw-empty">
              {filters.vue === 'favoris' && !saved.length
                ? 'Aucun favori. Utilisez l’étoile d’un événement, ou la touche f.'
                : 'Aucun événement ne correspond à ces filtres.'}
            </p>
          )}
          {loading && !data && <p className="nw-empty">Chargement du flux…</p>}
          {list.length > shown && (
            <div ref={sentinel} className="nw-more">
              <button
                type="button"
                className="nw-button"
                onClick={() => setPage({ key: filterKey, limit: shown + PAGE })}
              >
                Afficher plus
              </button>
            </div>
          )}
        </div>
        <div className="nw-detail-pane" key={route.id}>
          {selected ? (
            <EventDetail
              event={selected}
              events={events}
              read={read.has(selected.id)}
              onToggleRead={() => setRead([selected.id], !read.has(selected.id))}
              onBack={() => open()}
            />
          ) : (
            <div className="nw-empty">
              {route.id && !loading ? (
                <>
                  <p>Cet événement n’est plus dans le flux et n’a pas été enregistré.</p>
                  <button type="button" className="nw-button" onClick={() => open()}>
                    Revenir à la liste
                  </button>
                </>
              ) : (
                <>
                  <p>Sélectionnez un événement pour comparer ses sources.</p>
                  <p>
                    <kbd>j</kbd> <kbd>k</kbd> parcourir · <kbd>f</kbd> favori · <kbd>Échap</kbd> fermer
                  </p>
                </>
              )}
            </div>
          )}
        </div>
      </div>
    </section>
  )
}

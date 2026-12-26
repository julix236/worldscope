import { useEffect, useState } from 'react'
import { useNews } from '../../api/client'
import type { NewsEvent } from '../../api/types'
import { fold, formatDateTime } from '../../lib/format'
import { navigate, useRoute } from '../../lib/router'
import { readStored, writeStored } from '../../lib/storage'
import { matchesWatch, useWatch } from '../../lib/watch'
import { EventRow } from './EventList'
import { byDate, searchText } from './filters'
import { FollowPanel } from './FollowPanel'
import { useReadEvents } from './marks'
import { SavedList } from './SavedList'
import { WatchSettings } from './WatchSettings'
import './NewsWorkspace.css'
import './WatchWorkspace.css'

const VISIT_KEY = 'worldscope-watch-visit-v1'
const PAGE = 30

const tabs = [
  ['fil', 'Mon fil'],
  ['enregistres', 'Enregistrés'],
  ['historique', 'Historique'],
  ['preferences', 'Préférences'],
] as const

const sorts: Record<string, (a: NewsEvent, b: NewsEvent) => number> = {
  date: byDate,
  categorie: (a, b) => a.category.localeCompare(b.category, 'fr') || byDate(a, b),
  source: (a, b) => (a.sources[0]?.name ?? '').localeCompare(b.sources[0]?.name ?? '', 'fr') || byDate(a, b),
}

function Feed({ events, loading, lastVisit }: { events: NewsEvent[]; loading: boolean; lastVisit: string }) {
  const { preferences, followCount, isSaved, toggleSaved } = useWatch()
  const { read } = useReadEvents()
  const [query, setQuery] = useState('')
  const [sort, setSort] = useState('date')
  const [limit, setLimit] = useState(PAGE)
  const followed = followCount ? events.filter((event) => matchesWatch(event, preferences)) : events
  const fresh = lastVisit ? followed.filter((event) => Date.parse(event.firstSeenAt) > Date.parse(lastVisit)) : []
  const words = fold(query).split(' ')
  const list = followed.filter((event) => words.every((word) => searchText(event).includes(word))).sort(sorts[sort])

  return (
    <div className="wt-feed">
      <FollowPanel events={events} />
      <div className="wt-panel">
        <div className="wt-panel-head">
          <h2>Mon fil</h2>
          <input
            type="search"
            aria-label="Rechercher dans mon fil"
            placeholder="Rechercher"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
          <select aria-label="Classer" value={sort} onChange={(e) => setSort(e.target.value)}>
            <option value="date">Plus récents</option>
            <option value="categorie">Par catégorie</option>
            <option value="source">Par source</option>
          </select>
        </div>
        <p className="wt-hint">
          {list.length} événement{list.length > 1 ? 's' : ''}
          {lastVisit &&
            ` · ${fresh.length} nouveau${fresh.length > 1 ? 'x' : ''} depuis votre visite du ${formatDateTime(lastVisit)}`}
        </p>
        <ul className="nw-list">
          {list.slice(0, limit).map((event) => (
            <EventRow
              key={event.id}
              event={event}
              read={read.has(event.id)}
              saved={isSaved(event.id)}
              onOpen={() => navigate('actualites', event.id)}
              onToggleSaved={() => toggleSaved(event)}
            />
          ))}
        </ul>
        {!list.length && (
          <p className="nw-empty">
            {loading
              ? 'Chargement du flux…'
              : `Aucun événement ne correspond à ${query ? 'cette recherche' : 'vos suivis'}.`}
          </p>
        )}
        {list.length > limit && (
          <div className="nw-more">
            <button type="button" className="nw-button" onClick={() => setLimit(limit + PAGE)}>
              Afficher plus
            </button>
          </div>
        )}
      </div>
    </div>
  )
}

export function WatchWorkspace() {
  const { params } = useRoute()
  const tab = tabs.find(([id]) => id === params.get('vue'))?.[0] ?? 'fil'
  const { data, error, loading } = useNews()
  const { preferences, setPreferences, followCount } = useWatch()
  const [lastVisit] = useState(() => readStored(VISIT_KEY, ''))
  const events = data?.events ?? []

  useEffect(() => writeStored(VISIT_KEY, new Date().toISOString()), [])

  return (
    <section className="nw-page wt-page" aria-label="Ma veille">
      <header className="nw-header">
        <div>
          <h1>Ma veille</h1>
          <p>
            {followCount} suivi{followCount > 1 ? 's' : ''} · {preferences.savedEvents.length} enregistré
            {preferences.savedEvents.length > 1 ? 's' : ''} · conservés dans ce navigateur
          </p>
        </div>
      </header>
      <nav className="wt-tabs" aria-label="Sections de ma veille">
        {tabs.map(([id, label]) => (
          <button
            type="button"
            key={id}
            aria-current={tab === id ? 'page' : undefined}
            onClick={() => navigate('veille', undefined, { vue: id })}
          >
            {label}
          </button>
        ))}
      </nav>
      {error && (
        <p className="nw-error" role="alert">
          Flux indisponible : {error}
        </p>
      )}
      <div className="wt-content">
        {tab === 'fil' && <Feed events={events} loading={loading} lastVisit={lastVisit} />}
        {tab === 'enregistres' && <SavedList events={events} />}
        {tab === 'preferences' && <WatchSettings />}
        {tab === 'historique' && (
          <div className="wt-panel">
            <div className="wt-panel-head">
              <h2>Historique</h2>
              {preferences.history.length > 0 && (
                <button
                  type="button"
                  className="nw-button"
                  onClick={() => setPreferences((current) => ({ ...current, history: [] }))}
                >
                  Effacer l’historique
                </button>
              )}
            </div>
            <ul className="nw-lines">
              {preferences.history.map((action) => (
                <li key={action.id}>
                  <span>{action.label}</span>
                  <small>{formatDateTime(action.at)}</small>
                </li>
              ))}
            </ul>
            {!preferences.history.length && <p className="nw-empty">Vos suivis et favoris apparaîtront ici.</p>}
          </div>
        )}
      </div>
    </section>
  )
}

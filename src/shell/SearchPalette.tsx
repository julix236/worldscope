import { Search } from 'lucide-react'
import { useEffect, useMemo, useState } from 'react'
import { useCountries, useNews } from '../api/client'
import { useStored } from '../lib/storage'
import { useWatch } from '../lib/watch'
import { Modal } from './Modal'
import { highlight, indexItems, search } from './search'
import { countryItems, eventItems, libraryItems, pageItems, type SearchItem } from './searchIndex'

const RECENT_KEY = 'worldscope-search-recent-v1'
const noRecent: string[] = []

function Marked({ text, query }: { text: string; query: string }) {
  return highlight(text, query).map((part, i) => (part.match ? <mark key={i}>{part.text}</mark> : part.text))
}

export function SearchPalette({ onClose }: { onClose: () => void }) {
  const [query, setQuery] = useState('')
  const [active, setActive] = useState(0)
  const [recent, setRecent] = useStored(RECENT_KEY, noRecent)
  const countries = useCountries()
  const news = useNews()
  const { isFollowed, toggleFollow } = useWatch()

  const items = useMemo(
    () => [
      ...pageItems,
      ...countryItems(
        countries.data ?? [],
        (name) => isFollowed('countries', name),
        (name) => toggleFollow('countries', name),
      ),
      ...eventItems(news.data?.events ?? []),
      ...libraryItems,
    ],
    [countries.data, news.data, isFollowed, toggleFollow],
  )
  const index = useMemo(() => indexItems(items), [items])

  const groups = useMemo(() => {
    if (query.trim()) return search(index, query)
    const history = recent.flatMap((key) => items.find((item) => item.key === key) ?? [])
    const others = pageItems.filter((page) => !history.includes(page))
    return [...(history.length ? [{ name: 'Récents', items: history }] : []), { name: 'Pages', items: others }]
  }, [index, items, query, recent])
  const flat = groups.flatMap((group) => group.items)
  const current = Math.min(active, flat.length - 1)

  useEffect(() => {
    document.getElementById(`search-option-${current}`)?.scrollIntoView({ block: 'nearest' })
  }, [current])

  const open = (item: SearchItem) => {
    setRecent((keys) => [item.key, ...keys.filter((key) => key !== item.key)].slice(0, 5))
    onClose()
    item.run()
  }

  return (
    <Modal label="Recherche globale" className="shell-dialog shell-palette" onClose={onClose}>
      <label className="shell-palette-box">
        <Search size={18} aria-hidden />
        <input
          data-autofocus
          value={query}
          placeholder="Pays, événement, organisation, traité, action…"
          role="combobox"
          aria-expanded="true"
          aria-controls="search-results"
          aria-activedescendant={flat.length ? `search-option-${current}` : undefined}
          aria-label="Rechercher"
          autoComplete="off"
          spellCheck={false}
          onChange={(event) => {
            setQuery(event.target.value)
            setActive(0)
          }}
          onKeyDown={(event) => {
            const step = event.key === 'ArrowDown' ? 1 : event.key === 'ArrowUp' ? -1 : 0
            if (step) {
              event.preventDefault()
              if (flat.length) setActive((current + step + flat.length) % flat.length)
            } else if (event.key === 'Enter' && flat[current]) {
              event.preventDefault()
              open(flat[current])
            }
          }}
        />
        <button type="button" className="shell-kbd" onClick={onClose} aria-label="Fermer la recherche">
          Échap
        </button>
      </label>
      <div className="shell-palette-results" id="search-results" role="listbox" aria-label="Résultats">
        {groups.map((group) => (
          <div role="group" aria-label={group.name} key={group.name}>
            <p className="shell-palette-group" aria-hidden>
              {group.name}
            </p>
            {group.items.map((item) => {
              const at = flat.indexOf(item)
              return (
                <button
                  type="button"
                  role="option"
                  tabIndex={-1}
                  id={`search-option-${at}`}
                  aria-selected={at === current}
                  key={item.key}
                  onMouseMove={() => at !== current && setActive(at)}
                  onClick={() => open(item)}
                >
                  <item.icon size={15} aria-hidden />
                  <span>
                    <b>
                      <Marked text={item.title} query={query} />
                    </b>
                    <small>
                      <Marked text={item.detail} query={query} />
                    </small>
                  </span>
                </button>
              )
            })}
          </div>
        ))}
        {!flat.length && <p className="shell-palette-empty">Aucun résultat pour « {query.trim()} ».</p>}
      </div>
      <footer className="shell-palette-foot" aria-live="polite">
        <span>
          <kbd>↑</kbd>
          <kbd>↓</kbd> parcourir · <kbd>↵</kbd> ouvrir
        </span>
        <span>
          {countries.loading || news.loading
            ? 'Chargement des pays et des actualités…'
            : countries.error || news.error
              ? 'Recherche partielle : une source est injoignable'
              : `${flat.length} résultat${flat.length > 1 ? 's' : ''} affiché${flat.length > 1 ? 's' : ''}`}
        </span>
      </footer>
    </Modal>
  )
}

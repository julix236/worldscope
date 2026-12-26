import { useEffect, useMemo, useState } from 'react'
import { ArrowLeft, ArrowUpRight, CalendarClock, CalendarDays, CheckCircle2, ExternalLink, ImageOff, LocateFixed, MapPin, Search, Star, X } from 'lucide-react'
import type { NewsEvent } from './news/types'

const FAVORITES_KEY = 'worldscope-news-favorites-v1'
const dateTime = (value?: string) => value ? new Intl.DateTimeFormat('fr-FR', { dateStyle: 'medium', timeStyle: 'short', timeZone: 'UTC' }).format(new Date(value)) + ' UTC' : 'Date non précisée'

export function NewsWorkspace({ events, loading, loadError, selectedEvent, onSelect, onClose, onShowGlobe }: { events: NewsEvent[]; loading: boolean; loadError: string; selectedEvent: NewsEvent | null; onSelect: (event: NewsEvent | null) => void; onClose: () => void; onShowGlobe: () => void }) {
  const [query, setQuery] = useState('')
  const [country, setCountry] = useState('')
  const [region, setRegion] = useState('')
  const [category, setCategory] = useState('')
  const [favoritesOnly, setFavoritesOnly] = useState(false)
  const [newestFirst, setNewestFirst] = useState(true)
  const [favorites, setFavorites] = useState<string[]>(() => {
    try { return JSON.parse(localStorage.getItem(FAVORITES_KEY) ?? '[]') as string[] } catch { return [] }
  })

  useEffect(() => { try { localStorage.setItem(FAVORITES_KEY, JSON.stringify(favorites)) } catch { /* Favorites remain available for the current session. */ } }, [favorites])

  const countries = useMemo(() => [...new Set(events.map(event => event.country?.name).filter((name): name is string => Boolean(name)))].sort((a, b) => a.localeCompare(b, 'fr')), [events])
  const regions = useMemo(() => [...new Set(events.map(event => event.region))].sort((a, b) => a.localeCompare(b, 'fr')), [events])
  const filteredEvents = useMemo(() => {
    const needle = query.trim().toLocaleLowerCase('fr')
    return events.filter(event => {
      const searchable = [event.title, event.summary, event.country?.name, event.region, event.category, ...event.sources.map(source => source.name), ...event.articles.map(article => article.title)].join(' ').toLocaleLowerCase('fr')
      return (!needle || searchable.includes(needle)) && (!country || event.country?.name === country) && (!region || event.region === region) && (!category || event.category === category) && (!favoritesOnly || favorites.includes(event.id))
    }).sort((a, b) => newestFirst ? Date.parse(b.publishedAt) - Date.parse(a.publishedAt) : Date.parse(a.publishedAt) - Date.parse(b.publishedAt))
  }, [events, query, country, region, category, favoritesOnly, favorites, newestFirst])

  const toggleFavorite = (id: string) => setFavorites(current => current.includes(id) ? current.filter(item => item !== id) : [...current, id])
  const clearFilters = () => { setQuery(''); setCountry(''); setRegion(''); setCategory(''); setFavoritesOnly(false) }

  return <aside className="news-workspace" aria-label="Fil d’actualités internationales en direct">
    <header className="news-workspace-head">
      <div><span className="news-kicker"><i/> FIL INTERNATIONAL · FLUX RSS</span><h2>Actualités</h2><p>Titres, extraits et dates publiés par France 24.</p></div>
      <button className="news-close" onClick={onClose} aria-label="Fermer le fil d’actualités"><X size={16}/></button>
    </header>
    <div className="news-controls">
      <label className="news-search"><Search size={14}/><input aria-label="Rechercher dans les événements" placeholder="Mots-clés, pays, source…" value={query} onChange={event => setQuery(event.target.value)}/></label>
      <div className="news-filter-row">
        <select aria-label="Filtrer par pays" value={country} onChange={event => setCountry(event.target.value)}><option value="">Tous les pays</option>{countries.map(name => <option key={name}>{name}</option>)}</select>
        <select aria-label="Filtrer par région" value={region} onChange={event => setRegion(event.target.value)}><option value="">Toutes les régions</option>{regions.map(name => <option key={name}>{name}</option>)}</select>
        <select aria-label="Filtrer par catégorie" value={category} onChange={event => setCategory(event.target.value)}><option value="">Toutes les catégories</option>{[...new Set(events.map(event => event.category))].sort((a,b)=>a.localeCompare(b,'fr')).map(name => <option key={name}>{name}</option>)}</select>
      </div>
      <div className="news-actions">
        <button className={favoritesOnly ? 'selected' : ''} aria-pressed={favoritesOnly} onClick={() => setFavoritesOnly(value => !value)}><Star size={13} fill={favoritesOnly ? 'currentColor' : 'none'}/> Favoris ({favorites.length})</button>
        <button onClick={() => setNewestFirst(value => !value)}><CalendarClock size={13}/> {newestFirst ? 'Plus récents' : 'Plus anciens'}</button>
        <button className="news-reset" onClick={clearFilters}>Réinitialiser</button>
      </div>
    </div>
    {selectedEvent ? <section className="news-article-view" aria-label={`Article ${selectedEvent.title}`}>
      <div className="news-article-toolbar"><button onClick={() => onSelect(null)}><ArrowLeft size={15}/> Retour aux actualités</button><span>FRANCE 24 · FICHE DE PUBLICATION</span><button onClick={onShowGlobe}><LocateFixed size={14}/> Voir sur le globe</button><button className={`news-article-favorite ${favorites.includes(selectedEvent.id) ? 'active' : ''}`} onClick={() => toggleFavorite(selectedEvent.id)} aria-label={favorites.includes(selectedEvent.id) ? 'Retirer des favoris' : 'Ajouter aux favoris'}><Star size={15} fill={favorites.includes(selectedEvent.id) ? 'currentColor' : 'none'}/></button></div>
      <div className="news-article-detail-content">
        <div className="news-article-cover">{selectedEvent.imageUrl?<img src={selectedEvent.imageUrl} alt={`Illustration France 24 : ${selectedEvent.title}`} decoding="async"/>:<div><ImageOff size={28}/><span>Aucune image fournie par la source</span></div>}</div>
        <div className="news-article-details">
          <div className="news-detail-head"><div><span className="news-detail-demo">PUBLICATION FRANCE 24 · NON RECOUPÉE</span><h3>{selectedEvent.title}</h3></div></div>
          <div className="news-detail-dates"><span><CalendarDays size={13}/><b>Publication</b>{dateTime(selectedEvent.publishedAt)}</span><span><CalendarClock size={13}/><b>Date de l’événement</b>{selectedEvent.occurredAt ? dateTime(selectedEvent.occurredAt) : 'Non précisée par la source'}</span></div>
          <div className="news-detail-location"><MapPin size={14}/><span>{selectedEvent.country ? `${selectedEvent.country.flag} ${selectedEvent.country.name}` : 'Pays non identifié dans le titre'}<i>·</i>{selectedEvent.region}<i>·</i>{selectedEvent.category}{selectedEvent.placeLabel&&<><i>·</i>{selectedEvent.placeLabel}</>}</span></div>
          {selectedEvent.lat===undefined||selectedEvent.lng===undefined?<p className="news-location-note">Le titre ne donne pas de lieu assez précis pour centrer le globe; aucune position n’est estimée.</p>:<p className="news-location-note">Le globe se centre sur {selectedEvent.locationPrecision==='city'?'la ville repérée dans le titre':'le centre approximatif du pays mentionné'}.</p>}
          <p className="news-summary"><b>Extrait du flux France 24 :</b> {selectedEvent.summary}</p>
          <div className="news-verification"><CheckCircle2 size={14}/><div><b>{selectedEvent.verification.status}</b><span>{selectedEvent.verification.explanation}</span></div></div>
          <div className="news-detail-columns">
            <div><h4>Source éditoriale</h4>{selectedEvent.sources.map(source => <div className="news-source" key={source.url}><b>{source.name}</b><small>{source.kind}</small><a href={source.url} target="_blank" rel="noreferrer">Ouvrir le flux RSS <ExternalLink size={11}/></a></div>)}</div>
            <div><h4>Articles regroupés · {selectedEvent.articles.length}</h4>{selectedEvent.articles.map(article => <a className="news-article-link" key={article.id} href={article.url} target="_blank" rel="noreferrer">{article.imageUrl&&<img src={article.imageUrl} alt="" loading="lazy"/>}<span><b>{article.title}</b><small>{article.sourceName} · {dateTime(article.publishedAt)}</small><em>Article original ↗</em></span><ArrowUpRight size={13}/></a>)}</div>
          </div>
          <div className="news-history"><h4>Historique des mises à jour</h4>{selectedEvent.updates.map((update, index) => <div key={`${selectedEvent.id}-update-${index}`}><time>{dateTime(update.at)}</time><span>{update.text}</span></div>)}</div>
        </div>
      </div>
    </section> : <>
      <div className="news-list-head"><span>{loading ? 'Chargement…' : `${filteredEvents.length} actualité${filteredEvents.length === 1 ? '' : 's'}`}</span><span>Tri par date de publication</span></div>
      <div className="news-event-list" aria-live="polite">
        {!loading && filteredEvents.length === 0 && <div className="news-no-results">{loadError ? `Chargement impossible : ${loadError}` : 'Aucune publication ne correspond à ces filtres.'}</div>}
        {filteredEvents.map(event => <article key={event.id} className="news-event-card">
          <button className="news-event-main" onClick={() => onSelect(event)}>
            {event.imageUrl?<img className="news-card-image" src={event.imageUrl} alt={`Illustration France 24 : ${event.title}`} loading="lazy" decoding="async"/>:<span className="news-card-image-empty"><ImageOff size={20}/>Image non fournie</span>}
            <span className="news-event-meta"><b className={`news-category ${event.category.toLowerCase()}`}>{event.category}</b><span>{event.country ? `${event.country.flag} ${event.country.name}` : 'Pays non identifié'} · {event.region}</span></span>
            <strong>{event.title}</strong>
            <span className="news-card-date">Publié {dateTime(event.publishedAt)} · {event.articles.length} articles liés</span>
          </button>
          <button className={`news-favorite ${favorites.includes(event.id) ? 'active' : ''}`} onClick={() => toggleFavorite(event.id)} aria-label={favorites.includes(event.id) ? `Retirer ${event.title} des favoris` : `Ajouter ${event.title} aux favoris`} aria-pressed={favorites.includes(event.id)}><Star size={15} fill={favorites.includes(event.id) ? 'currentColor' : 'none'}/></button>
        </article>)}
      </div>
    </>}
    <footer className="news-workspace-foot"><span className="live-dot"/> Flux réel France 24 · les faits ne sont pas recoupés par WorldScope</footer>
  </aside>
}

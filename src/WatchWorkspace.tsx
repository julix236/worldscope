import { useEffect, useMemo, useState } from 'react'
import { Bell, BookmarkCheck, CalendarClock, Check, ChevronDown, CirclePlus, Eye, Filter, Globe2, History, Layers3, Search, Star, Trash2 } from 'lucide-react'
import type { NewsEvent } from './news/types'
import { demoCountries } from './data'

const PREFS_KEY = 'worldscope-watch-preferences-v1'
const LAST_VISIT_KEY = 'worldscope-watch-last-visit-v1'
const regions = ['Afrique centrale', 'Afrique de l’Est', 'Afrique du Nord', 'Afrique de l’Ouest', 'Amériques', 'Asie de l’Est', 'Asie du Sud', 'Asie du Sud-Est', 'Europe', 'Europe de l’Est', 'Europe de l’Ouest', 'Moyen-Orient', 'Océanie', 'Caraïbes']
const themes = ['Diplomatie', 'Sécurité', 'Humanitaire', 'Économie', 'Environnement', 'Droits humains', 'Santé', 'Migration']
const organizations = ['ONU', 'Union européenne', 'OTAN', 'Union africaine', 'ASEAN', 'Organisation mondiale du commerce', 'Cour internationale de Justice', 'HCR', 'OMS']

type WatchAction = { id: string; label: string; at: string }
type Preferences = {
  countries: string[]; regions: string[]; themes: string[]; organizations: string[]
  savedEvents: NewsEvent[]; history: WatchAction[]
  notifications: { newEvents: boolean; savedUpdates: boolean; dailySummary: boolean }
}
const emptyPreferences: Preferences = { countries: [], regions: [], themes: [], organizations: [], savedEvents: [], history: [], notifications: { newEvents: true, savedUpdates: true, dailySummary: false } }
function readPreferences(): Preferences {
  try {
    const saved = JSON.parse(localStorage.getItem(PREFS_KEY) ?? 'null') as Partial<Preferences> | null
    return saved ? { ...emptyPreferences, ...saved, notifications: { ...emptyPreferences.notifications, ...saved.notifications } } : emptyPreferences
  } catch { return emptyPreferences }
}
const dateLabel = (value: string) => new Intl.DateTimeFormat('fr-FR', { dateStyle: 'medium', timeStyle: 'short' }).format(new Date(value))
const unique = (values: string[]) => [...new Set(values.map(value => value.trim()).filter(Boolean))]

export function WatchWorkspace({ events, loading, onOpenEvent }: { events: NewsEvent[]; loading: boolean; onOpenEvent: (event: NewsEvent) => void }) {
  const [preferences, setPreferences] = useState<Preferences>(readPreferences)
  const [lastVisit] = useState(() => { try { return localStorage.getItem(LAST_VISIT_KEY) } catch { return null } })
  const [section, setSection] = useState<'flux' | 'enregistrements' | 'historique' | 'preferences'>('flux')
  const [query, setQuery] = useState('')
  const [sort, setSort] = useState<'date' | 'category' | 'source'>('date')
  const [countryDraft, setCountryDraft] = useState('')
  const [regionDraft, setRegionDraft] = useState('')
  const [themeDraft, setThemeDraft] = useState('')
  const [organizationDraft, setOrganizationDraft] = useState('')

  useEffect(() => { try { localStorage.setItem(PREFS_KEY, JSON.stringify(preferences)) } catch { /* Les préférences restent actives pendant cette session. */ } }, [preferences])
  useEffect(() => { try { localStorage.setItem(LAST_VISIT_KEY, new Date().toISOString()) } catch { /* Le repère de visite reste en mémoire. */ } }, [])

  const addFollow = (kind: 'countries' | 'regions' | 'themes' | 'organizations', value: string) => {
    const name = value.trim()
    if (!name) return
    setPreferences(current => {
      if (current[kind].some(item => item.toLocaleLowerCase('fr') === name.toLocaleLowerCase('fr'))) return current
      return { ...current, [kind]: [...current[kind], name], history: [{ id: `${Date.now()}-${Math.random()}`, label: `Suivi ajouté : ${name}`, at: new Date().toISOString() }, ...current.history].slice(0, 60) }
    })
  }
  const removeFollow = (kind: 'countries' | 'regions' | 'themes' | 'organizations', value: string) => {
    setPreferences(current => ({ ...current, [kind]: current[kind].filter(item => item !== value), history: [{ id: `${Date.now()}-${Math.random()}`, label: `Suivi retiré : ${value}`, at: new Date().toISOString() }, ...current.history].slice(0, 60) }))
  }
  const toggleSaved = (event: NewsEvent) => setPreferences(current => {
    const exists = current.savedEvents.some(item => item.id === event.id)
    return { ...current, savedEvents: exists ? current.savedEvents.filter(item => item.id !== event.id) : [event, ...current.savedEvents], history: [{ id: `${Date.now()}-${Math.random()}`, label: `${exists ? 'Événement retiré des enregistrements' : 'Événement enregistré'} : ${event.title}`, at: new Date().toISOString() }, ...current.history].slice(0, 60) }
  })

  const followedEvents = useMemo(() => {
    const hasFollows = preferences.countries.length + preferences.regions.length + preferences.themes.length + preferences.organizations.length > 0
    const needle = query.trim().toLocaleLowerCase('fr')
    return events.filter(event => {
      const searchable = [event.title, event.summary, event.country?.name, event.region, event.category, ...event.sources.map(source => source.name)].join(' ').toLocaleLowerCase('fr')
      const relevant = !hasFollows || preferences.countries.some(name => name.toLocaleLowerCase('fr') === event.country?.name.toLocaleLowerCase('fr')) || preferences.regions.includes(event.region) || preferences.themes.some(theme => theme.toLocaleLowerCase('fr') === event.category.toLocaleLowerCase('fr') || searchable.includes(theme.toLocaleLowerCase('fr'))) || preferences.organizations.some(org => searchable.includes(org.toLocaleLowerCase('fr')))
      return relevant && (!needle || searchable.includes(needle))
    }).sort((a, b) => sort === 'date' ? Date.parse(b.publishedAt) - Date.parse(a.publishedAt) : sort === 'category' ? a.category.localeCompare(b.category, 'fr') || Date.parse(b.publishedAt) - Date.parse(a.publishedAt) : (a.sources[0]?.name ?? '').localeCompare(b.sources[0]?.name ?? '', 'fr') || Date.parse(b.publishedAt) - Date.parse(a.publishedAt))
  }, [events, preferences.countries, preferences.regions, preferences.themes, preferences.organizations, query, sort])
  const savedEvents = useMemo(() => preferences.savedEvents.map(saved => events.find(event => event.id === saved.id) ?? saved).sort((a, b) => Date.parse(b.publishedAt) - Date.parse(a.publishedAt)), [events, preferences.savedEvents])
  const newEvents = useMemo(() => lastVisit ? followedEvents.filter(event => Date.parse(event.publishedAt) > Date.parse(lastVisit)) : [], [followedEvents, lastVisit])
  const allFollows = [...preferences.countries, ...preferences.regions, ...preferences.themes, ...preferences.organizations]

  const followEditor = (label: string, value: string, setValue: (value: string) => void, kind: 'countries' | 'regions' | 'themes' | 'organizations', options: string[], placeholder: string) => <form className="watch-add-form" onSubmit={event => { event.preventDefault(); addFollow(kind, value); setValue('') }}><label>{label}<div><input list={`watch-options-${kind}`} value={value} onChange={event => setValue(event.target.value)} placeholder={placeholder}/><datalist id={`watch-options-${kind}`}>{options.map(option => <option key={option} value={option}/>)}</datalist><button aria-label={`Ajouter ${label.toLocaleLowerCase('fr')}`}><CirclePlus size={15}/></button></div></label></form>

  return <section className="watch-workspace" aria-label="Ma veille">
    <header className="watch-header"><div><span className="watch-kicker"><Eye size={13}/> ESPACE PERSONNEL · STOCKAGE LOCAL</span><h1>Ma veille</h1><p>Un fil construit à partir de vos pays, régions, thèmes et organisations suivis.</p></div><div className="watch-header-stats"><span><b>{allFollows.length}</b> suivis</span><span><b>{newEvents.length}</b> nouveautés</span><span><b>{savedEvents.length}</b> enregistrés</span></div></header>
    <nav className="watch-tabs" aria-label="Sections de ma veille">
      <button className={section === 'flux' ? 'active' : ''} onClick={() => setSection('flux')}><Layers3 size={14}/> Fil personnalisé <b>{followedEvents.length}</b></button>
      <button className={section === 'enregistrements' ? 'active' : ''} onClick={() => setSection('enregistrements')}><BookmarkCheck size={14}/> Événements enregistrés <b>{savedEvents.length}</b></button>
      <button className={section === 'historique' ? 'active' : ''} onClick={() => setSection('historique')}><History size={14}/> Historique</button>
      <button className={section === 'preferences' ? 'active' : ''} onClick={() => setSection('preferences')}><Bell size={14}/> Préférences</button>
    </nav>
    {section === 'flux' && <div className="watch-content">
      <div className="watch-follow-panel"><div className="watch-panel-heading"><div><span className="watch-kicker">VOS CENTRES D’INTÉRÊT</span><h2>Suivis</h2></div><span>{allFollows.length} élément{allFollows.length === 1 ? '' : 's'}</span></div>
        {followEditor('Pays', countryDraft, setCountryDraft, 'countries', unique([...demoCountries.map(country => country.name), ...events.map(event => event.country?.name ?? '')]), 'Ex. France')}
        {followEditor('Régions', regionDraft, setRegionDraft, 'regions', regions, 'Ex. Europe de l’Est')}
        {followEditor('Thèmes', themeDraft, setThemeDraft, 'themes', themes, 'Ex. Diplomatie')}
        {followEditor('Organisations', organizationDraft, setOrganizationDraft, 'organizations', organizations, 'Ex. ONU')}
        {allFollows.length === 0 ? <p className="watch-empty-hint">Ajoutez un suivi pour personnaliser le fil. Sans suivi, tous les événements du flux sont affichés.</p> : <div className="watch-follow-chips">{(['countries', 'regions', 'themes', 'organizations'] as const).flatMap(kind => preferences[kind].map(value => <span key={`${kind}-${value}`}><i>{kind === 'countries' ? <Globe2 size={10}/> : kind === 'organizations' ? <ShieldIcon/> : <Filter size={10}/>}</i>{value}<button onClick={() => removeFollow(kind, value)} aria-label={`Ne plus suivre ${value}`}>×</button></span>))}</div>}
      </div>
      <div className="watch-feed-panel"><div className="watch-panel-heading"><div><span className="watch-kicker">ACTUALITÉS ET ÉVÉNEMENTS</span><h2>Votre fil</h2></div><label className="watch-sort"><CalendarClock size={13}/><select aria-label="Classer les événements" value={sort} onChange={event => setSort(event.target.value as typeof sort)}><option value="date">Date · plus récent</option><option value="category">Catégorie</option><option value="source">Source</option></select><ChevronDown size={12}/></label></div>
        <label className="watch-search"><Search size={14}/><input placeholder="Rechercher dans votre veille" value={query} onChange={event => setQuery(event.target.value)}/></label>
        <div className="watch-new-banner"><span><i/> NOUVEAUTÉS DEPUIS VOTRE DERNIÈRE VISITE</span><b>{lastVisit ? `${newEvents.length} événement${newEvents.length === 1 ? '' : 's'}` : 'Première visite'}</b></div>
        <div className="watch-event-list">{loading && <p className="watch-empty-state">Chargement du flux d’actualités…</p>}{!loading && followedEvents.length === 0 && <p className="watch-empty-state">Aucun événement ne correspond à vos suivis et à cette recherche.</p>}{followedEvents.map(event => <article className="watch-event" key={event.id}><div className="watch-event-meta"><span className="watch-event-category">{event.category}</span><span>{event.sources[0]?.name ?? 'Source non indiquée'}</span><time>{dateLabel(event.publishedAt)}</time></div><button className="watch-event-title" onClick={() => onOpenEvent(event)}>{event.title}</button><p>{event.summary}</p><div className="watch-event-bottom"><span>{event.country ? `${event.country.flag} ${event.country.name}` : 'Pays non identifié'} · {event.region}</span><div><button className={preferences.savedEvents.some(item => item.id === event.id) ? 'saved' : ''} onClick={() => toggleSaved(event)} aria-label={preferences.savedEvents.some(item => item.id === event.id) ? 'Retirer des événements enregistrés' : 'Enregistrer cet événement'}><Star size={13} fill={preferences.savedEvents.some(item => item.id === event.id) ? 'currentColor' : 'none'}/>{preferences.savedEvents.some(item => item.id === event.id) ? 'Enregistré' : 'Enregistrer'}</button><button onClick={() => onOpenEvent(event)}>Ouvrir la fiche <span>↗</span></button></div></div></article>)}</div>
      </div>
    </div>}
    {section === 'enregistrements' && <div className="watch-single-panel"><div className="watch-panel-heading"><div><span className="watch-kicker">À RELIRE</span><h2>Événements enregistrés</h2></div><span>{savedEvents.length} éléments</span></div>{savedEvents.length ? savedEvents.map(event => <article className="watch-event" key={event.id}><div className="watch-event-meta"><span className="watch-event-category">{event.category}</span><span>{event.sources[0]?.name ?? 'Source non indiquée'}</span><time>{dateLabel(event.publishedAt)}</time></div><button className="watch-event-title" onClick={() => onOpenEvent(event)}>{event.title}</button><p>{event.summary}</p><div className="watch-event-bottom"><span>{event.country?.name ?? event.region}</span><div><button className="saved" onClick={() => toggleSaved(event)}><Trash2 size={13}/> Retirer</button><button onClick={() => onOpenEvent(event)}>Ouvrir la fiche ↗</button></div></div></article>) : <p className="watch-empty-state">Enregistrez un événement depuis votre fil pour le retrouver ici.</p>}</div>}
    {section === 'historique' && <div className="watch-single-panel"><div className="watch-panel-heading"><div><span className="watch-kicker">ACTIVITÉ LOCALE</span><h2>Historique de veille</h2></div><button className="watch-clear-history" onClick={() => setPreferences(current => ({ ...current, history: [] }))}><Trash2 size={13}/> Effacer l’historique</button></div>{preferences.history.length ? preferences.history.map(action => <div className="watch-history-item" key={action.id}><span><Check size={13}/></span><b>{action.label}</b><time>{dateLabel(action.at)}</time></div>) : <p className="watch-empty-state">Vos ajouts et événements enregistrés apparaîtront ici.</p>}</div>}
    {section === 'preferences' && <div className="watch-single-panel"><div className="watch-panel-heading"><div><span className="watch-kicker">ALERTES ET CONFIDENTIALITÉ</span><h2>Préférences de notification</h2></div></div><p className="watch-preference-note">Ces choix sont conservés dans ce navigateur. Les alertes ne sont pas envoyées tant qu’aucun service de notification n’est connecté.</p>{([['newEvents', 'Nouveaux événements correspondant à mes suivis', 'Signaler les nouveautés dans le fil Ma veille.'], ['savedUpdates', 'Mises à jour de mes événements enregistrés', 'Repérer les publications liées à un événement sauvegardé.'], ['dailySummary', 'Résumé quotidien', 'Préférence enregistrée pour une future synthèse.']] as const).map(([key, title, description]) => <label className="watch-preference" key={key}><span><b>{title}</b><small>{description}</small></span><input type="checkbox" checked={preferences.notifications[key]} onChange={event => setPreferences(current => ({ ...current, notifications: { ...current.notifications, [key]: event.target.checked } }))}/></label>)}<div className="watch-storage-status"><Check size={14}/> Préférences et historique conservés localement sur cet appareil.</div></div>}
    <footer className="watch-footer"><span><i/> Flux France 24 · publications classées selon leur source et leur date</span><span>Dernière visite {lastVisit ? dateLabel(lastVisit) : 'première visite'}</span></footer>
  </section>
}

function ShieldIcon() { return <Globe2 size={10}/> }

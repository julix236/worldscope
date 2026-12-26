import { useEffect, useMemo, useRef, useState } from 'react'
import { Activity, ArrowUpRight, BookOpenText, Building2, ChevronLeft, ChevronRight, CircleHelp, Command, Eye, FileText, Globe2, GraduationCap, MapPinned, Search, Shield, X } from 'lucide-react'
import { GlobeExplorer } from './GlobeExplorer'
import { CountryDossier } from './CountryDossier'
import { demoCountries, type Country } from './data'
import { NewsWorkspace } from './NewsWorkspace'
import type { NewsEvent } from './news/types'
import { france24Provider } from './news/france24Provider'
import { WatchWorkspace } from './WatchWorkspace'
import { OrganizationsWorkspace } from './OrganizationsWorkspace'
import { LegalLibraryWorkspace } from './LegalLibraryWorkspace'
import { AcademyWorkspace } from './AcademyWorkspace'
import { legalDocuments } from './legalLibrary'
import { organizations } from './organizations'
import { academyQuestions, caseStudies } from './academyData'
import './App.css'
import './AppShell.css'
import './NewsWorkspace.css'
import './WatchWorkspace.css'
import './OrganizationsWorkspace.css'
import './LegalLibraryWorkspace.css'
import './AcademyWorkspace.css'
import './EditorialShell.css'

type Section = 'world' | 'law' | 'academy'
type NavigationItem = { label: string; icon: typeof Globe2; section: Section; action: 'world' | 'news' | 'watch' | 'organizations' | 'law' | 'academy' }
const navigationGroups: { name: string; section: Section; items: NavigationItem[] }[] = [
  { name: 'WORLD MONITOR', section: 'world', items: [
    { label: 'Monde', icon: Globe2, section: 'world', action: 'world' },
    { label: 'Actualités', icon: Activity, section: 'world', action: 'news' },
    { label: 'Ma veille', icon: Eye, section: 'world', action: 'watch' },
  ] },
  { name: 'INTERNATIONAL LAW', section: 'law', items: [
    { label: 'Organisations', icon: Building2, section: 'law', action: 'organizations' },
    { label: 'Bibliothèque juridique', icon: BookOpenText, section: 'law', action: 'law' },
  ] },
  { name: 'ACADEMY', section: 'academy', items: [
    { label: 'WorldScope Academy', icon: GraduationCap, section: 'academy', action: 'academy' },
  ] },
]
type GlobalResult = { id: string; kind: 'Pays' | 'Événement' | 'Organisation' | 'Document juridique' | 'Ressource Academy'; title: string; detail: string; icon: typeof Globe2; target: string }
const fold = (value: string) => value.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLocaleLowerCase('fr')

function App() {
  const [active, setActive] = useState('Monde')
  const [mobileNav, setMobileNav] = useState(false)
  const [railCollapsed, setRailCollapsed] = useState(false)
  const [focusedCountry, setFocusedCountry] = useState<Country | null>(null)
  const [focusedEvent, setFocusedEvent] = useState<NewsEvent | null>(null)
  const [focusedOrganizationId, setFocusedOrganizationId] = useState('un')
  const [initialLegalDocumentId, setInitialLegalDocumentId] = useState('un-charter')
  const [newsEvents, setNewsEvents] = useState<NewsEvent[]>([])
  const [filteredFeed, setFilteredFeed] = useState<NewsEvent[]>([])
  const [newsLoading, setNewsLoading] = useState(true)
  const [newsLoadError, setNewsLoadError] = useState('')
  const [searchOpen, setSearchOpen] = useState(false)
  const [searchQuery, setSearchQuery] = useState('')
  const searchInput = useRef<HTMLInputElement>(null)

  const selectEvent = (event: NewsEvent | null) => { setFocusedEvent(event); setFocusedCountry(null) }
  useEffect(() => {
    const controller = new AbortController()
    void france24Provider.loadEvents(controller.signal).then(setNewsEvents).catch(error => {
      if (error.name !== 'AbortError') { setNewsLoadError(error.message || 'Le flux France 24 est momentanément indisponible.'); setNewsEvents([]) }
    }).finally(() => { if (!controller.signal.aborted) setNewsLoading(false) })
    return () => controller.abort()
  }, [])
  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') { event.preventDefault(); setSearchOpen(true) }
      if (event.key === 'Escape') setSearchOpen(false)
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [])
  useEffect(() => { if (searchOpen) searchInput.current?.focus() }, [searchOpen])

  const searchResults = useMemo<GlobalResult[]>(() => {
    const needle = fold(searchQuery.trim())
    if (needle.length < 2) return []
    const countries: GlobalResult[] = demoCountries.filter(country => fold(`${country.name} ${country.region} ${country.capital}`).includes(needle)).map(country => ({ id: country.name, kind: 'Pays', title: country.name, detail: `${country.region} · ${country.capital}`, icon: MapPinned, target: country.name }))
    const events: GlobalResult[] = newsEvents.filter(event => fold(`${event.title} ${event.summary} ${event.country?.name ?? ''} ${event.region} ${event.category} ${event.sources.map(source => source.name).join(' ')}`).includes(needle)).slice(0, 8).map(event => ({ id: event.id, kind: 'Événement', title: event.title, detail: `${event.country?.name ?? event.region} · ${event.category}`, icon: Activity, target: event.id }))
    const orgs: GlobalResult[] = organizations.filter(org => fold(`${org.name} ${org.acronym} ${org.type} ${org.keywords.join(' ')}`).includes(needle)).slice(0, 6).map(org => ({ id: org.id, kind: 'Organisation', title: org.name, detail: `${org.acronym} · ${org.type}`, icon: Building2, target: org.id }))
    const docs: GlobalResult[] = legalDocuments.filter(document => fold(`${document.title} ${document.institution} ${document.matter} ${document.status} ${document.summary} ${document.importantArticles.map(article => `${article.article} ${article.subject}`).join(' ')} ${document.decisions.map(decision => decision.title).join(' ')}`).includes(needle)).slice(0, 8).map(document => ({ id: document.id, kind: 'Document juridique', title: document.title, detail: `${document.matter} · ${document.institution}`, icon: FileText, target: document.id }))
    const academy: GlobalResult[] = [...academyQuestions.map(question => ({ id: question.id, title: question.prompt, detail: `${question.matter} · QCM · ${question.difficulty}` })), ...caseStudies.map(item => ({ id: item.id, title: item.title, detail: `${item.matter} · Étude de cas · ${item.difficulty}` }))].filter(item => fold(`${item.title} ${item.detail}`).includes(needle)).slice(0, 8).map(item => ({ id: item.id, kind: 'Ressource Academy', title: item.title, detail: item.detail, icon: GraduationCap, target: item.id }))
    return [...countries.slice(0, 6), ...events, ...orgs, ...docs, ...academy].slice(0, 24)
  }, [newsEvents, searchQuery])
  const recentEvents = useMemo(() => {
    const cutoff = Date.now() - 7 * 86400000
    return filteredFeed.filter(event => Date.parse(event.publishedAt) >= cutoff).sort((a, b) => Date.parse(b.publishedAt) - Date.parse(a.publishedAt))
  }, [filteredFeed])
  const countryTrends = useMemo(() => {
    const counts = new Map<string, { count: number; color: string }>()
    for (const event of recentEvents) {
      const country = event.country?.name
      if (!country) continue
      const current = counts.get(country) ?? { count: 0, color: event.color }
      counts.set(country, { count: current.count + 1, color: current.color })
    }
    return [...counts.entries()].map(([name, value]) => ({ name, ...value })).sort((a, b) => b.count - a.count).slice(0, 5)
  }, [recentEvents])

  const openResult = (result: GlobalResult) => {
    setSearchOpen(false)
    setSearchQuery('')
    if (result.kind === 'Pays') {
      const country = demoCountries.find(item => item.name === result.target)
      if (country) { setFocusedEvent(null); setFocusedCountry(country); setActive('Monde') }
    } else if (result.kind === 'Événement') {
      const event = newsEvents.find(item => item.id === result.target)
      if (event) { setActive('Actualités'); selectEvent(event) }
    } else if (result.kind === 'Organisation') {
      setFocusedOrganizationId(result.target); setActive('Organisations')
    } else if (result.kind === 'Document juridique') {
      setInitialLegalDocumentId(result.target)
      setActive('Bibliothèque juridique')
    } else setActive('WorldScope Academy')
  }
  const activate = (item: NavigationItem) => {
    setActive(item.label)
    if (item.action === 'world') selectEvent(null)
    if (item.action === 'news') setFocusedCountry(null)
    setMobileNav(false)
  }

  return <div className={`world-app editorial-app ${railCollapsed ? 'rail-collapsed' : ''}`}>
    <aside className={`rail ${mobileNav ? 'rail-open' : ''}`} aria-label="Navigation principale">
      <a className="wordmark" onClick={() => { setActive('Monde'); setFocusedCountry(null); selectEvent(null) }} href="#world"><span className="wordmark-symbol"><Globe2 size={19}/></span><span>WORLD<span className="wordmark-scope">SCOPE</span><small>GLOBAL AFFAIRS MONITOR</small></span></a>
      <button className="global-search-trigger" onClick={() => setSearchOpen(true)} aria-label="Recherche globale"><Search size={15}/><span>Rechercher partout</span><kbd><Command size={10}/> K</kbd></button>
      <div className="rail-groups">{navigationGroups.map(group => <section className={`rail-group rail-group-${group.section}`} key={group.section}><h2>{group.name}</h2><nav aria-label={group.name}>{group.items.map(item => <button key={item.label} className={active === item.label ? `chosen chosen-${item.section}` : ''} onClick={() => activate(item)}><item.icon size={16}/><span>{item.label}</span>{item.label === 'Actualités' && <small>{newsEvents.length.toString().padStart(2, '0')}</small>}</button>)}</nav></section>)}</div>
      <div className="rail-priority"><span className="rail-caption">PAYS SUIVIS · DÉMO</span><div className="watch-list">{demoCountries.slice(0, 3).map(country => <button key={country.name} className={focusedCountry?.name === country.name ? 'watch-selected' : ''} onClick={() => { setFocusedEvent(null); setActive('Monde'); setFocusedCountry(country); setMobileNav(false) }}><i style={{ background: country.color }}/><span>{country.name}</span><ChevronRight size={13}/></button>)}</div></div>
      <div className="rail-bottom"><span className="demo-indicator"/><div><b>SOURCES ET STATUTS</b><small>Flux d’actualité · répertoire pays démo</small></div><Shield size={14}/></div>
    </aside>
    <button className={`rail-drawer-toggle ${railCollapsed ? 'collapsed' : ''}`} onClick={() => setRailCollapsed(value => !value)} aria-label={railCollapsed ? 'Afficher la barre latérale' : 'Masquer la barre latérale'} title={railCollapsed ? 'Afficher la barre latérale' : 'Masquer la barre latérale'}>{railCollapsed ? <ChevronRight size={16}/> : <ChevronLeft size={16}/>}</button>
    {mobileNav && <button className="mobile-scrim" onClick={() => setMobileNav(false)} aria-label="Fermer la navigation"/>}
    <div className={`world-main-grid ${active === 'Monde' && !focusedCountry ? 'monitor-visible' : ''} ${active === 'Monde' && focusedCountry ? 'country-visible' : ''} ${active === 'Actualités' ? 'news-visible' : ''}`}>
    <main className={`canvas globe-only-canvas ${active === 'Actualités' ? 'news-active' : ''} ${active === 'Ma veille' ? 'watch-active' : ''} ${active === 'Organisations' ? 'organizations-active' : ''} ${active === 'Bibliothèque juridique' ? 'legal-library-active' : ''} ${active === 'WorldScope Academy' ? 'academy-active' : ''}`}>
      <button className="nav-toggle globe-only-toggle" onClick={() => setMobileNav(!mobileNav)} aria-label="Ouvrir la navigation">{mobileNav ? <X size={20}/> : <Globe2 size={19}/>}</button>
      <GlobeExplorer events={newsEvents} onCountry={country => { setFocusedEvent(null); setFocusedCountry(country) }} onEventSelect={event => { setActive('Actualités'); selectEvent(event) }} onOpenWatch={() => setActive('Ma veille')} onFilteredEventsChange={setFilteredFeed} selectedCountry={focusedCountry} selectedEvent={focusedEvent}/>
      <div className="globe-demo-label"><span className="demo-indicator"/> Démonstration · événements et pays suivis fictifs <CircleHelp size={13}/></div>
      {active === 'Actualités' && <NewsWorkspace events={newsEvents} loading={newsLoading} loadError={newsLoadError} selectedEvent={focusedEvent} onSelect={selectEvent} onClose={() => { setActive('Monde'); setFocusedEvent(null) }} onShowGlobe={() => setActive('Monde')}/>}
      {active === 'Ma veille' && <WatchWorkspace events={newsEvents} loading={newsLoading} onOpenEvent={event => { setActive('Actualités'); selectEvent(event) }}/>}
      {active === 'Organisations' && <OrganizationsWorkspace events={newsEvents} onOpenEvent={event => { setActive('Actualités'); selectEvent(event) }} onSelectCountry={name => { const country = demoCountries.find(item => item.name === name); if (country) { setFocusedEvent(null); setFocusedCountry(country); setActive('Monde') } }} onClose={() => setActive('Monde')} initialOrganizationId={focusedOrganizationId}/>}
      {active === 'Bibliothèque juridique' && <LegalLibraryWorkspace events={newsEvents} initialDocumentId={initialLegalDocumentId} onClose={() => setActive('Monde')} onOpenEvent={event => { setActive('Actualités'); selectEvent(event) }} onSelectCountry={name => { const country = demoCountries.find(item => item.name === name); if (country) { setFocusedEvent(null); setFocusedCountry(country); setActive('Monde') } }} onOpenOrganization={id => { setFocusedOrganizationId(id); setActive('Organisations') }}/>}
      {active === 'WorldScope Academy' && <AcademyWorkspace events={newsEvents} loading={newsLoading} onClose={() => setActive('Monde')} onOpenEvent={event => { setActive('Actualités'); selectEvent(event) }}/>}
    </main>
    {active === 'Monde' && focusedCountry && <CountryDossier country={focusedCountry} newsEvents={newsEvents} onClose={() => setFocusedCountry(null)}/>}
    {active === 'Monde' && !focusedCountry && <aside className="monitor-rail" aria-label="Flux de veille et tendances">
      <section className="monitor-feed"><header><div><span className="editorial-eyebrow"><i/> FLUX DE VEILLE</span><h2>Conflits & situations</h2></div><span className="monitor-total">{filteredFeed.length.toString().padStart(2, '0')}</span></header>
        {newsLoading && <p className="monitor-state">Chargement du flux de presse…</p>}
        {!newsLoading && !newsEvents.length && <p className="monitor-state">Aucune publication disponible{newsLoadError ? ' · le flux est momentanément inaccessible' : ''}.</p>}
        {!newsLoading && newsEvents.length > 0 && filteredFeed.length === 0 && <p className="monitor-state">Aucune publication ne correspond aux filtres actifs.</p>}
        <div className="monitor-event-list">{filteredFeed.slice(0, 6).map(event => <button className="monitor-event" key={event.id} onClick={() => { setActive('Actualités'); selectEvent(event) }}><span className="monitor-event-meta"><i style={{ background: event.color }}/>{event.category}<time>{new Date(event.publishedAt).toLocaleDateString('fr-FR', { day: '2-digit', month: 'short' })}</time></span><b>{event.title}</b><p>{event.summary}</p><small>{event.sources[0]?.name ?? 'Source non indiquée'} · Ouvrir la fiche <ArrowUpRight size={11}/></small></button>)}</div>
      </section>
      <section className="monitor-trends"><header><div><span className="editorial-eyebrow">REPÈRES DU FLUX</span><h2>Publications sur 7 jours</h2></div><span className="monitor-period">7 J</span></header>
        {countryTrends.length ? <div className="trend-list">{countryTrends.map(country => <div className="trend-item" key={country.name}><div><b>{country.name}</b><code>{country.count}</code></div><span><i style={{ width: `${Math.max(14, country.count / countryTrends[0].count * 100)}%`, background: country.color }}/></span></div>)}</div> : <p className="monitor-state">Aucune publication géolocalisée sur les sept derniers jours dans le flux chargé.</p>}
      </section>
      <button className="monitor-law-link" onClick={() => { const document = legalDocuments.find(item => item.id === 'rome-statute-1998'); if (document) setInitialLegalDocumentId(document.id); setActive('Bibliothèque juridique') }}><span><BookOpenText size={15}/><span><small>À CONSULTER</small><b>Statut de Rome · CPI</b></span></span><ArrowUpRight size={14}/></button>
      <footer className="monitor-foot"><span className="source-ledger-dot"/> Publications issues du flux France 24 · catégories et décomptes descriptifs</footer>
    </aside>}
    </div>
    {searchOpen && <div className="global-search-backdrop" onMouseDown={event => { if (event.target === event.currentTarget) setSearchOpen(false) }}><section className="global-search-dialog" role="dialog" aria-modal="true" aria-label="Recherche globale"><label className="global-search-box"><Search size={19}/><input ref={searchInput} value={searchQuery} onChange={event => setSearchQuery(event.target.value)} onKeyDown={event => { if (event.key === 'Enter' && searchResults[0]) openResult(searchResults[0]) }} placeholder="Pays, événement, organisation, traité…"/><kbd>ESC</kbd></label><div className="global-search-results" aria-live="polite">{searchQuery.trim().length < 2 ? <p className="global-search-hint">Saisissez au moins deux caractères. Recherche dans les pays disponibles, le flux actuel, les organisations et les textes référencés.</p> : searchResults.length ? searchResults.map(result => <button key={`${result.kind}-${result.id}`} onClick={() => openResult(result)}><result.icon size={16}/><span><small>{result.kind}</small><b>{result.title}</b><em>{result.detail}</em></span><ArrowUpRight size={14}/></button>) : <p className="global-search-hint">Aucun résultat dans les données actuellement disponibles.</p>}</div><footer><span><kbd>↵</kbd> Ouvrir le premier résultat</span><span>Recherche WorldScope</span></footer></section></div>}
  </div>
}
export default App

import { useMemo, useState } from 'react'
import { ArrowUpRight, BookOpen, Building2, ExternalLink, FileText, Globe2, Landmark, Newspaper, Search, ShieldCheck, X } from 'lucide-react'
import { demoCountries } from './data'
import type { NewsEvent } from './news/types'
import { organizations, type Organization, type OrganizationType } from './organizations'

type Tab = 'Présentation' | 'Missions' | 'Membres' | 'Institutions' | 'Textes fondateurs' | 'Publications' | 'Décisions' | 'Actualités'
const tabs: { name: Tab; icon: typeof Globe2 }[] = [
  { name: 'Présentation', icon: Globe2 }, { name: 'Missions', icon: ShieldCheck }, { name: 'Membres', icon: Building2 },
  { name: 'Institutions', icon: Landmark }, { name: 'Textes fondateurs', icon: FileText }, { name: 'Publications', icon: BookOpen },
  { name: 'Décisions', icon: ShieldCheck }, { name: 'Actualités', icon: Newspaper },
]
const types: OrganizationType[] = ['Universelle', 'Régionale', 'Sécurité', 'Économique', 'Juridiction', 'Spécialisée']

export function OrganizationsWorkspace({ events, onOpenEvent, onSelectCountry, onClose, initialOrganizationId = 'un' }: { events: NewsEvent[]; onOpenEvent: (event: NewsEvent) => void; onSelectCountry: (name: string) => void; onClose: () => void; initialOrganizationId?: string }) {
  const [query, setQuery] = useState('')
  const [type, setType] = useState('')
  const [selectedId, setSelectedId] = useState(initialOrganizationId)
  const [tab, setTab] = useState<Tab>('Présentation')
  const filtered = useMemo(() => {
    const needle = query.trim().toLocaleLowerCase('fr')
    return organizations.filter(org => (!type || org.type === type) && (!needle || [org.name, org.acronym, org.type, org.presentation, ...org.missions].join(' ').toLocaleLowerCase('fr').includes(needle)))
  }, [query, type])
  const organization = organizations.find(item => item.id === selectedId) ?? filtered[0] ?? organizations[0]
  const relatedCountries = demoCountries.filter(country => organization.memberCountryNames.includes(country.name))
  const relatedEvents = events.filter(event => {
    const body = [event.title, event.summary, ...event.sources.map(source => source.name)].join(' ').toLocaleLowerCase('fr')
    return organization.keywords.some(keyword => body.includes(keyword.toLocaleLowerCase('fr')))
      || Boolean(event.country && organization.memberCountryNames.includes(event.country.name))
  }).sort((a, b) => Date.parse(b.publishedAt) - Date.parse(a.publishedAt))

  const selectOrganization = (org: Organization) => { setSelectedId(org.id); setTab('Présentation') }
  return <section className="organizations-workspace" aria-label="Organisations internationales">
    <header className="organizations-header"><div><span className="organizations-kicker"><Globe2 size={13}/> RÉPERTOIRE INSTITUTIONNEL · SOURCES OFFICIELLES</span><h1>Organisations internationales</h1><p>Institutions, textes fondateurs, décisions et liens avec les pays suivis.</p></div><div className="organizations-header-actions"><div className="organizations-count"><b>{organizations.length}</b><span>fiches institutionnelles</span></div><button className="organizations-close" onClick={onClose} aria-label="Fermer la rubrique Organisations" title="Fermer"><X size={16}/></button></div></header>
    <div className="organizations-toolbar"><label className="organizations-search"><Search size={15}/><input aria-label="Rechercher une organisation" placeholder="Rechercher une organisation, une mission…" value={query} onChange={event => setQuery(event.target.value)}/></label><label className="organizations-type"><span>Type</span><select aria-label="Filtrer par type d’organisation" value={type} onChange={event => setType(event.target.value)}><option value="">Tous les types</option>{types.map(item => <option key={item}>{item}</option>)}</select></label><span className="organizations-results">{filtered.length} résultat{filtered.length === 1 ? '' : 's'}</span></div>
    <div className="organizations-body">
      <nav className="organizations-index" aria-label="Résultats organisations">{filtered.map(org => <button key={org.id} className={organization.id === org.id ? 'selected' : ''} onClick={() => selectOrganization(org)}><span className="org-monogram">{org.acronym.slice(0, 4)}</span><span className="org-index-copy"><b>{org.name}</b><small>{org.type} · {org.headquarters}</small></span><ArrowUpRight size={14}/></button>)}{filtered.length === 0 && <p className="organizations-no-results">Aucune organisation ne correspond à la recherche.</p>}</nav>
      <article className="organization-dossier" key={organization.id}>
        <header className="organization-dossier-head"><div><span className="org-type-chip">{organization.type}</span><span className="org-acronym">{organization.acronym}</span><h2>{organization.name}</h2><p><Landmark size={13}/>{organization.headquarters}</p></div><a className="org-official-site" href={organization.newsUrl} target="_blank" rel="noreferrer">Site officiel <ExternalLink size={13}/></a></header>
        <nav className="organization-tabs" aria-label={`Rubriques ${organization.acronym}`}>{tabs.map(item => <button key={item.name} className={tab === item.name ? 'active' : ''} onClick={() => setTab(item.name)}><item.icon size={13}/>{item.name}</button>)}</nav>
        <div className="organization-content">
          {tab === 'Présentation' && <><SectionTitle title="Présentation"/><p className="organization-lead">{organization.presentation}</p><div className="organization-overview-grid"><div><span>Type</span><b>{organization.type}</b></div><div><span>Siège</span><b>{organization.headquarters}</b></div><div><span>Membres</span><b>{organization.memberSummary}</b></div></div><SectionTitle title="Ressources institutionnelles"/><LinkList links={[...organization.foundingTexts, ...organization.publications.slice(0, 2)]}/></>}
          {tab === 'Missions' && <><SectionTitle title="Missions et mandat"/><ul className="organization-mission-list">{organization.missions.map(mission => <li key={mission}><ShieldCheck size={14}/><span>{mission}</span></li>)}</ul><p className="organization-caveat">Résumé de présentation. Le mandat applicable, ses limites et ses conditions sont définis par les textes fondateurs et les actes officiels liés ci-dessous.</p><LinkList links={organization.foundingTexts}/></>}
          {tab === 'Membres' && <><SectionTitle title="Membres et participation"/><p className="organization-lead">{organization.memberSummary}</p><a className="organization-member-source" href={organization.membersUrl} target="_blank" rel="noreferrer"><span><b>Liste officielle des membres</b><small>La composition et les statuts peuvent évoluer; ouvrir la source institutionnelle pour la liste à jour.</small></span><ExternalLink size={14}/></a><SectionTitle title="Pays déjà reliés à WorldScope"/><p className="organization-muted">Ces fiches pays sont disponibles localement. Leur affichage ici est basé sur la liste officielle de membres liée ci-dessus.</p>{relatedCountries.length ? <div className="organization-country-links">{relatedCountries.map(country => <button key={country.name} onClick={() => onSelectCountry(country.name)}><span>{country.flag}</span><b>{country.name}</b><ArrowUpRight size={12}/></button>)}</div> : <p className="organization-empty">Aucun des pays ayant actuellement une fiche locale dans WorldScope ne figure dans ce répertoire de membres.</p>}</>}
          {tab === 'Institutions' && <><SectionTitle title="Structure institutionnelle"/><div className="organization-structure">{organization.structure.map((item, index) => <div key={item}><span>{String(index + 1).padStart(2, '0')}</span><b>{item}</b></div>)}</div><p className="organization-muted">Cette synthèse ne remplace pas les organigrammes ni les règles de procédure publiés par l’organisation.</p><LinkList links={organization.publications.slice(0, 1)}/></>}
          {tab === 'Textes fondateurs' && <><SectionTitle title="Textes fondateurs et cadre juridique"/><p className="organization-muted">Les liens ci-dessous pointent vers des textes publiés par l’organisation ou son dépositaire officiel.</p><LinkList links={organization.foundingTexts}/></>}
          {tab === 'Publications' && <><SectionTitle title="Publications officielles"/><p className="organization-muted">Catalogues, rapports, documents et archives institutionnels.</p><LinkList links={organization.publications}/></>}
          {tab === 'Décisions' && <><SectionTitle title="Décisions, résolutions et actes"/><p className="organization-muted">Accès aux registres officiels. Les effets juridiques varient selon l’organe, le texte et les parties concernées.</p><LinkList links={organization.decisions}/></>}
          {tab === 'Actualités' && <><SectionTitle title="Actualités associées"/><div className="organization-news-basis">Le lien est établi si le flux France 24 mentionne l’organisation ou concerne un pays répertorié comme membre. Cette correspondance ne signifie pas que l’organisation a participé à l’événement.</div>{relatedEvents.length ? relatedEvents.map(event => <article className="organization-news-event" key={event.id}><div><span>{event.category} · {event.country?.name ?? event.region} · {event.sources[0]?.name ?? 'Source non indiquée'}</span><b>{event.title}</b><small>{event.publishedAt ? new Date(event.publishedAt).toLocaleString('fr-FR') : 'Date non précisée'}</small></div><button onClick={() => onOpenEvent(event)}>Ouvrir <ArrowUpRight size={13}/></button></article>) : <p className="organization-empty">Aucune publication du flux actuel ne correspond aux critères de liaison documentés.</p>}<a className="organization-member-source" href={organization.newsUrl} target="_blank" rel="noreferrer"><span><b>Actualités officielles de {organization.acronym}</b><small>Consulter les communiqués publiés par l’organisation</small></span><ExternalLink size={14}/></a></>}
        </div>
        <footer className="organization-dossier-foot"><span><i/> Répertoire éditorial WorldScope</span><span>Répertoires, textes et actes : sources institutionnelles officielles</span></footer>
      </article>
    </div>
  </section>
}

function SectionTitle({ title }: { title: string }) { return <h3 className="organization-section-title">{title}</h3> }
function LinkList({ links }: { links: Organization['foundingTexts'] }) { return <div className="organization-links">{links.map(link => <a href={link.url} key={link.url} target="_blank" rel="noreferrer"><span><b>{link.label}</b>{link.note && <small>{link.note}</small>}</span><ExternalLink size={13}/></a>)}</div> }

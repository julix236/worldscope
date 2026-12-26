import { useEffect, useMemo, useState } from 'react'
import {
  ArrowLeft,
  ArrowUpRight,
  BookOpen,
  Building2,
  Eye,
  ExternalLink,
  FileText,
  GitCompare,
  Globe2,
  Landmark,
  Newspaper,
  Scale,
  Search,
  ShieldCheck,
  Users,
} from 'lucide-react'
import { useCountries, useNews } from '../../api/client'
import { fold, formatDate } from '../../lib/format'
import { href, navigate, useRoute } from '../../lib/router'
import { useWatch } from '../../lib/watch'
import { organizations, type Organization, type OrganizationType } from './organizations'
import { CountryMembershipsTool, OrganizationCompareTool } from './OrganizationMemberTools'
import {
  buildCountryLookup,
  getLinkedDocumentsForOrganization,
  highlightText,
  matchesAllTokens,
  matchRelatedEventsForOrganization,
} from './lawHelpers'
import './OrganizationsWorkspace.css'

type WorkspaceMode = 'dossiers' | 'by-country' | 'compare'
type DossierTab =
  | 'Présentation'
  | 'Missions'
  | 'Membres'
  | 'Institutions'
  | 'Textes fondateurs'
  | 'Publications'
  | 'Décisions'
  | 'Actualités'
type OrgSort = 'default' | 'name' | 'members-desc' | 'founded-asc'

const TABS: { name: DossierTab; icon: typeof Globe2 }[] = [
  { name: 'Présentation', icon: Globe2 },
  { name: 'Missions', icon: ShieldCheck },
  { name: 'Membres', icon: Users },
  { name: 'Institutions', icon: Landmark },
  { name: 'Textes fondateurs', icon: FileText },
  { name: 'Publications', icon: BookOpen },
  { name: 'Décisions', icon: Scale },
  { name: 'Actualités', icon: Newspaper },
]

const ORG_TYPES: OrganizationType[] = [
  'Universelle',
  'Régionale',
  'Sécurité',
  'Économique',
  'Juridiction',
  'Spécialisée',
]

function searchableOrgText(org: Organization): string {
  return [
    org.name,
    org.acronym,
    org.type,
    org.headquarters,
    org.presentation,
    org.memberSummary,
    ...org.missions,
    ...org.keywords,
    ...org.memberCountryNames,
  ].join(' ')
}

export function OrganizationsWorkspace() {
  const route = useRoute()
  const { data: newsPayload } = useNews()
  const { data: countriesData } = useCountries()
  const { toggleFollow, isFollowed } = useWatch()

  const [mode, setMode] = useState<WorkspaceMode>(() => {
    const vue = route.params.get('vue')
    if (vue === 'pays') return 'by-country'
    if (vue === 'comparer') return 'compare'
    return 'dossiers'
  })
  const [query, setQuery] = useState('')
  const [typeFilter, setTypeFilter] = useState<OrganizationType | ''>('')
  const [sort, setSort] = useState<OrgSort>('default')
  const [tab, setTab] = useState<DossierTab>('Présentation')
  const [memberQuery, setMemberQuery] = useState('')
  const [memberRegion, setMemberRegion] = useState('')
  const [includeMemberNews, setIncludeMemberNews] = useState(false)
  const [inspectedCountry, setInspectedCountry] = useState('France')

  const resolveCountry = useMemo(() => buildCountryLookup(countriesData), [countriesData])

  const typeCounts = useMemo(() => {
    const counts = new Map<OrganizationType, number>()
    for (const org of organizations) {
      counts.set(org.type, (counts.get(org.type) ?? 0) + 1)
    }
    return counts
  }, [])

  const filteredOrgs = useMemo(() => {
    const list = organizations.filter(
      (org) => (!typeFilter || org.type === typeFilter) && matchesAllTokens(searchableOrgText(org), query),
    )
    if (sort === 'name') return [...list].sort((a, b) => a.name.localeCompare(b.name, 'fr'))
    if (sort === 'members-desc') {
      return [...list].sort(
        (a, b) => b.memberCountryNames.length - a.memberCountryNames.length || a.name.localeCompare(b.name, 'fr'),
      )
    }
    if (sort === 'founded-asc') {
      return [...list].sort((a, b) => (a.foundedYear ?? 9999) - (b.foundedYear ?? 9999))
    }
    return list
  }, [typeFilter, query, sort])

  const activeOrg =
    (route.id ? organizations.find((item) => item.id === route.id) : undefined) ?? filteredOrgs[0] ?? organizations[0]

  const selectOrganization = (id?: string) => {
    setMode('dossiers')
    setMemberQuery('')
    setMemberRegion('')
    navigate('organisations', id)
  }

  const openCountryOrganizations = (countryName: string) => {
    setInspectedCountry(countryName)
    setMode('by-country')
  }

  useEffect(() => {
    if (mode !== 'dossiers') return
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.metaKey || event.ctrlKey || event.altKey) return
      if ((event.target as HTMLElement).closest('input, select, textarea, [role="dialog"]')) return
      const key = event.key.toLowerCase()
      if (key === 'j' || key === 'k') {
        const idx = filteredOrgs.findIndex((item) => item.id === activeOrg?.id)
        const next = filteredOrgs[idx < 0 ? 0 : idx + (key === 'j' ? 1 : -1)]
        if (next) selectOrganization(next.id)
      } else if (event.key === 'Escape' && route.id) {
        selectOrganization(undefined)
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  })

  // Arrivée par un lien : la fiche ouverte doit être visible dans la liste.
  useEffect(() => {
    document.querySelector('.org-row.is-selected')?.scrollIntoView({ block: 'nearest' })
  }, [route.id])

  const resolvedMembers = useMemo(
    () => (activeOrg ? activeOrg.memberCountryNames.map((name) => resolveCountry(name)) : []),
    [activeOrg, resolveCountry],
  )

  const memberRegions = useMemo(() => {
    const set = new Set<string>()
    for (const member of resolvedMembers) {
      if (member.region) set.add(member.region)
    }
    return [...set].sort((a, b) => a.localeCompare(b, 'fr'))
  }, [resolvedMembers])

  const filteredMembers = useMemo(() => {
    const needle = fold(memberQuery)
    return resolvedMembers.filter((member) => {
      if (memberRegion && member.region !== memberRegion) return false
      if (!needle) return true
      return fold(member.name).includes(needle) || (member.iso3 ? fold(member.iso3).includes(needle) : false)
    })
  }, [resolvedMembers, memberQuery, memberRegion])

  const linkedDocuments = useMemo(() => (activeOrg ? getLinkedDocumentsForOrganization(activeOrg) : []), [activeOrg])

  const relatedEvents = useMemo(
    () =>
      activeOrg ? matchRelatedEventsForOrganization(activeOrg, newsPayload?.events ?? [], includeMemberNews, 12) : [],
    [activeOrg, newsPayload, includeMemberNews],
  )

  const followed = activeOrg
    ? isFollowed('organizations', activeOrg.acronym) || isFollowed('organizations', activeOrg.name)
    : false

  return (
    <section
      className={`org-page${mode === 'dossiers' && route.id ? ' has-selection' : ''}`}
      aria-label="Organisations et juridictions internationales"
    >
      <header className="org-header">
        <div>
          <span className="org-eyebrow">RÉPERTOIRE INSTITUTIONNEL · SOURCES OFFICIELLES</span>
          <h1>Organisations internationales</h1>
          <p>
            {organizations.length} institutions, alliances et juridictions internationales : composition complète datée,
            textes constitutifs et liens vers la <a href={href('droit')}>bibliothèque juridique</a>.
          </p>
        </div>
        <div className="org-mode-bar" role="group" aria-label="Outils du répertoire des organisations">
          <button
            type="button"
            className="org-btn"
            aria-pressed={mode === 'dossiers'}
            onClick={() => setMode('dossiers')}
          >
            <Building2 size={14} /> Fiches ({organizations.length})
          </button>
          <button
            type="button"
            className="org-btn"
            aria-pressed={mode === 'by-country'}
            onClick={() => setMode('by-country')}
          >
            <Globe2 size={14} /> Un pays → organisations
          </button>
          <button
            type="button"
            className="org-btn"
            aria-pressed={mode === 'compare'}
            onClick={() => setMode('compare')}
          >
            <GitCompare size={14} /> Comparer les membres
          </button>
        </div>
      </header>

      {mode === 'by-country' && (
        <CountryMembershipsTool
          selectedCountry={inspectedCountry}
          onSelectCountry={setInspectedCountry}
          resolveCountry={(name) => resolveCountry(name)}
          onOpenOrganization={(id) => selectOrganization(id)}
        />
      )}

      {mode === 'compare' && (
        <OrganizationCompareTool
          initialOrgA={activeOrg?.id ?? 'eu'}
          resolveCountry={(name) => resolveCountry(name)}
          onInspectCountryOrgs={openCountryOrganizations}
        />
      )}

      {mode === 'dossiers' && (
        <>
          <div className="org-filters">
            <div className="org-filters-top">
              <label className="org-search">
                <Search size={15} />
                <input
                  type="search"
                  aria-label="Rechercher une organisation, un sigle, une mission ou un État membre"
                  placeholder="Rechercher par nom, sigle (BRICS, TIDM, CEDEAO), mission ou État membre…"
                  value={query}
                  onChange={(event) => setQuery(event.target.value)}
                />
              </label>

              <select
                aria-label="Trier les organisations"
                value={sort}
                onChange={(event) => setSort(event.target.value as OrgSort)}
              >
                <option value="default">Ordre institutionnel</option>
                <option value="name">Nom · A à Z</option>
                <option value="members-desc">Membres · décroissant</option>
                <option value="founded-asc">Création · chronologique</option>
              </select>
            </div>

            <div className="org-type-chips" role="group" aria-label="Filtrer par type d’organisation">
              <button
                type="button"
                className="org-btn"
                aria-pressed={typeFilter === ''}
                onClick={() => setTypeFilter('')}
              >
                Tous ({organizations.length})
              </button>
              {ORG_TYPES.map((item) => (
                <button
                  type="button"
                  key={item}
                  className="org-btn"
                  aria-pressed={typeFilter === item}
                  onClick={() => setTypeFilter(item)}
                >
                  {item} ({typeCounts.get(item) ?? 0})
                </button>
              ))}
            </div>
          </div>

          <div className="org-body">
            <aside className="org-list-pane" aria-label="Liste des organisations">
              <div className="org-list-head">
                <span role="status">
                  {filteredOrgs.length} organisation{filteredOrgs.length > 1 ? 's' : ''}
                </span>
                <span>Membres</span>
              </div>
              {filteredOrgs.length > 0 ? (
                <ul className="org-list">
                  {filteredOrgs.map((org) => {
                    const selected = activeOrg?.id === org.id
                    return (
                      <li key={org.id}>
                        <button
                          type="button"
                          className={`org-row${selected ? ' is-selected' : ''}`}
                          onClick={() => selectOrganization(org.id)}
                        >
                          <span className="org-monogram">{org.acronym}</span>
                          <span className="org-row-copy">
                            <strong>{highlightText(org.name, query, 'org-mark')}</strong>
                            <small>
                              {org.type}
                              {org.foundedYear ? ` · ${org.foundedYear}` : ''} · {org.headquarters.split('·')[0].trim()}
                            </small>
                          </span>
                          <code className="org-row-count">{org.memberCountryNames.length}</code>
                        </button>
                      </li>
                    )
                  })}
                </ul>
              ) : (
                <p className="org-empty" role="status">
                  Aucune organisation ne correspond à cette recherche.
                </p>
              )}
            </aside>

            {activeOrg && (
              <article className="org-detail-pane" key={activeOrg.id}>
                <div className="org-detail-toolbar">
                  <button type="button" className="org-btn org-back" onClick={() => selectOrganization(undefined)}>
                    <ArrowLeft size={14} /> Toutes les organisations
                  </button>
                  <div className="org-toolbar-actions">
                    <button
                      type="button"
                      className="org-btn"
                      aria-pressed={followed}
                      onClick={() => toggleFollow('organizations', activeOrg.acronym)}
                    >
                      <Eye size={14} />
                      {followed ? 'Suivie dans Ma veille' : 'Suivre dans Ma veille'}
                    </button>
                    <button type="button" className="org-btn" onClick={() => setMode('compare')}>
                      <GitCompare size={14} /> Comparer ({activeOrg.acronym})
                    </button>
                    <a className="org-btn org-btn-primary" href={activeOrg.newsUrl} target="_blank" rel="noreferrer">
                      Portail officiel <ExternalLink size={13} />
                    </a>
                  </div>
                </div>

                <div className="org-detail-scroll">
                  <header className="org-dossier-head">
                    <div className="org-head-tags">
                      <span className="org-type-badge">{activeOrg.type}</span>
                      <code className="org-acronym-tag">{activeOrg.acronym}</code>
                      {activeOrg.foundedYear && <span className="org-meta-tag">Fondée en {activeOrg.foundedYear}</span>}
                      {activeOrg.membersAsOf && (
                        <span className="org-meta-tag">Composition : {activeOrg.membersAsOf}</span>
                      )}
                    </div>
                    <h2>{highlightText(activeOrg.name, query, 'org-mark')}</h2>
                    <p className="org-hq">
                      <Landmark size={14} /> {activeOrg.headquarters}
                    </p>
                  </header>

                  <nav className="org-tabs" aria-label={`Rubriques ${activeOrg.acronym}`}>
                    {TABS.map((item) => (
                      <button
                        type="button"
                        key={item.name}
                        className={`org-tab${tab === item.name ? ' is-active' : ''}`}
                        onClick={() => setTab(item.name)}
                      >
                        <item.icon size={13} />
                        <span>
                          {item.name}
                          {item.name === 'Membres' ? ` (${activeOrg.memberCountryNames.length})` : ''}
                          {item.name === 'Actualités' && relatedEvents.length > 0 ? ` (${relatedEvents.length})` : ''}
                        </span>
                      </button>
                    ))}
                  </nav>

                  <div className="org-tab-body">
                    {tab === 'Présentation' && (
                      <>
                        <p className="org-lead">{highlightText(activeOrg.presentation, query, 'org-mark')}</p>
                        <div className="org-overview-cards">
                          <div>
                            <span>Catégorie</span>
                            <b>{activeOrg.type}</b>
                          </div>
                          <div>
                            <span>Siège principal</span>
                            <b>{activeOrg.headquarters}</b>
                          </div>
                          <div>
                            <span>Composition ({activeOrg.membersAsOf ?? '2026'})</span>
                            <b>{activeOrg.memberSummary}</b>
                          </div>
                        </div>

                        {linkedDocuments.length > 0 && (
                          <section className="org-sub-section">
                            <h3>Textes associés dans la Bibliothèque juridique ({linkedDocuments.length})</h3>
                            <div className="org-doc-chips">
                              {linkedDocuments.map((doc) => (
                                <button
                                  type="button"
                                  key={doc.id}
                                  className="org-doc-chip"
                                  onClick={() => navigate('droit', doc.id)}
                                >
                                  <FileText size={13} />
                                  <span>{doc.title}</span>
                                  <ArrowUpRight size={12} />
                                </button>
                              ))}
                            </div>
                          </section>
                        )}

                        <section className="org-sub-section">
                          <h3>Accès directs aux sources institutionnelles</h3>
                          <OfficialLinkList
                            links={[...activeOrg.foundingTexts, ...activeOrg.publications.slice(0, 2)]}
                          />
                        </section>
                      </>
                    )}

                    {tab === 'Missions' && (
                      <>
                        <h3>Mandat et missions statutaires</h3>
                        <ul className="org-missions">
                          {activeOrg.missions.map((mission) => (
                            <li key={mission}>
                              <ShieldCheck size={15} />
                              <span>{highlightText(mission, query, 'org-mark')}</span>
                            </li>
                          ))}
                        </ul>
                        <p className="org-caution">
                          Cette synthèse expose les missions principales de l’institution. L’étendue exacte de ses
                          compétences et la valeur juridique de ses actes demeurent régies par ses textes constitutifs.
                        </p>
                        <OfficialLinkList links={activeOrg.foundingTexts} />
                      </>
                    )}

                    {tab === 'Membres' && (
                      <>
                        <p className="org-lead">{activeOrg.memberSummary}</p>
                        <a className="org-registry-banner" href={activeOrg.membersUrl} target="_blank" rel="noreferrer">
                          <div>
                            <strong>Registre officiel des États membres / États parties ({activeOrg.acronym})</strong>
                            <small>
                              Liste vérifiée ({activeOrg.membersAsOf ?? 'Décembre 2026'}) selon Intl.DisplayNames (fr) ·
                              cliquer sur un État ouvre son dossier pays WorldScope.
                            </small>
                          </div>
                          <ExternalLink size={15} />
                        </a>

                        <div className="org-member-toolbar">
                          <label className="org-search">
                            <Search size={14} />
                            <input
                              type="search"
                              aria-label={`Filtrer les membres de ${activeOrg.acronym}`}
                              placeholder={`Rechercher parmi les ${activeOrg.memberCountryNames.length} membres…`}
                              value={memberQuery}
                              onChange={(event) => setMemberQuery(event.target.value)}
                            />
                          </label>
                          {memberRegions.length > 1 && (
                            <select
                              aria-label="Filtrer les membres par région"
                              value={memberRegion}
                              onChange={(event) => setMemberRegion(event.target.value)}
                            >
                              <option value="">Toutes les régions</option>
                              {memberRegions.map((reg) => (
                                <option key={reg} value={reg}>
                                  {reg}
                                </option>
                              ))}
                            </select>
                          )}
                          <span className="org-member-tally">
                            {filteredMembers.length} / {activeOrg.memberCountryNames.length}
                          </span>
                        </div>

                        {filteredMembers.length > 0 ? (
                          <div className="org-country-grid">
                            {filteredMembers.map((country) => (
                              <div className="org-country-pill" key={country.name}>
                                {country.iso3 ? (
                                  <button
                                    type="button"
                                    className="org-country-main"
                                    onClick={() => navigate('monde', country.iso3)}
                                    title={`Ouvrir le dossier pays ${country.name} (${country.iso3})`}
                                  >
                                    {country.flag && <span>{country.flag}</span>}
                                    <span>{country.name}</span>
                                    <code>{country.iso3}</code>
                                  </button>
                                ) : (
                                  <span
                                    className="org-country-main is-static"
                                    title="Entité non couverte par les séries Banque mondiale"
                                  >
                                    {country.flag && <span>{country.flag}</span>}
                                    <span>{country.name}</span>
                                  </span>
                                )}
                                <button
                                  type="button"
                                  className="org-country-orgs"
                                  onClick={() => openCountryOrganizations(country.name)}
                                  title={`Voir toutes les organisations dont ${country.name} est membre`}
                                >
                                  Orgs
                                </button>
                              </div>
                            ))}
                          </div>
                        ) : (
                          <p className="org-muted">Aucun membre ne correspond à ce filtre.</p>
                        )}
                      </>
                    )}

                    {tab === 'Institutions' && (
                      <>
                        <h3>Organes principaux et architecture institutionnelle</h3>
                        <ol className="org-structure-list">
                          {activeOrg.structure.map((organ, index) => (
                            <li key={organ}>
                              <code>{String(index + 1).padStart(2, '0')}</code>
                              <strong>{organ}</strong>
                            </li>
                          ))}
                        </ol>
                        <p className="org-muted">
                          Consulter les textes constitutifs et règlements intérieurs officiels pour les règles de
                          quorum, de vote et de répartition des compétences entre organes.
                        </p>
                      </>
                    )}

                    {tab === 'Textes fondateurs' && (
                      <>
                        <h3>Traités constitutifs et instruments de base</h3>
                        <OfficialLinkList links={activeOrg.foundingTexts} />
                        {linkedDocuments.length > 0 && (
                          <section className="org-sub-section">
                            <h3>Fiches détaillées dans la Bibliothèque juridique WorldScope</h3>
                            <div className="org-doc-chips">
                              {linkedDocuments.map((doc) => (
                                <button
                                  type="button"
                                  key={doc.id}
                                  className="org-doc-chip"
                                  onClick={() => navigate('droit', doc.id)}
                                >
                                  <FileText size={13} />
                                  <span>{doc.title}</span>
                                  <ArrowUpRight size={12} />
                                </button>
                              ))}
                            </div>
                          </section>
                        )}
                      </>
                    )}

                    {tab === 'Publications' && (
                      <>
                        <h3>Publications, bases documentaires et rapports officiels</h3>
                        <OfficialLinkList links={activeOrg.publications} />
                      </>
                    )}

                    {tab === 'Décisions' && (
                      <>
                        <h3>Résolutions, jurisprudence et actes officiels</h3>
                        <p className="org-caution">
                          La portée juridique (obligatoire, déclaratoire, consultative ou recommandatoire) dépend de la
                          nature de l’acte et des dispositions statutaires propres à l’organe émetteur.
                        </p>
                        <OfficialLinkList links={activeOrg.decisions} />
                      </>
                    )}

                    {tab === 'Actualités' && (
                      <>
                        <div className="org-news-head">
                          <h3>Événements du fil d’actualités reliés ({relatedEvents.length})</h3>
                          <div className="org-toggle-group" role="group" aria-label="Critère de liaison des actualités">
                            <button
                              type="button"
                              className="org-btn"
                              aria-pressed={!includeMemberNews}
                              onClick={() => setIncludeMemberNews(false)}
                            >
                              Mentions de {activeOrg.acronym}
                            </button>
                            <button
                              type="button"
                              className="org-btn"
                              aria-pressed={includeMemberNews}
                              onClick={() => setIncludeMemberNews(true)}
                            >
                              Inclure les États membres
                            </button>
                          </div>
                        </div>

                        <p className="org-caution">
                          Rapprochement automatique fondé sur la mention de l’organisation
                          {includeMemberNews ? ' ou d’un État membre' : ''} dans le flux d’actualités agrégé. Ce lien
                          documentaire n’implique aucune prise de position ou intervention officielle de{' '}
                          {activeOrg.acronym}.
                        </p>

                        {relatedEvents.length > 0 ? (
                          <ul className="org-events-list">
                            {relatedEvents.map((event) => (
                              <li key={event.id}>
                                <div>
                                  <span className="org-event-meta">
                                    {event.category} · {event.country?.name ?? event.region} ·{' '}
                                    {event.sources[0]?.name ?? 'Source'} · {formatDate(event.publishedAt)}
                                  </span>
                                  <strong>{event.title}</strong>
                                </div>
                                <button
                                  type="button"
                                  className="org-btn"
                                  onClick={() => navigate('actualites', event.id)}
                                >
                                  Ouvrir <ArrowUpRight size={13} />
                                </button>
                              </li>
                            ))}
                          </ul>
                        ) : (
                          <p className="org-muted">
                            Aucune dépêche actuelle ne mentionne directement {activeOrg.acronym}. Activez « Inclure les
                            États membres » ou consultez la salle de presse officielle ci-dessous.
                          </p>
                        )}

                        <a className="org-registry-banner" href={activeOrg.newsUrl} target="_blank" rel="noreferrer">
                          <div>
                            <strong>Communiqués officiels · {activeOrg.name}</strong>
                            <small>Ouvrir la salle de presse institutionnelle de {activeOrg.acronym}</small>
                          </div>
                          <ExternalLink size={15} />
                        </a>
                      </>
                    )}
                  </div>
                </div>
              </article>
            )}
          </div>
        </>
      )}
    </section>
  )
}

function OfficialLinkList({ links }: { links: Organization['foundingTexts'] }) {
  return (
    <div className="org-links">
      {links.map((link) => (
        <a href={link.url} key={`${link.label}-${link.url}`} target="_blank" rel="noreferrer">
          <div>
            <strong>{link.label}</strong>
            {link.note && <small>{link.note}</small>}
          </div>
          <ExternalLink size={14} />
        </a>
      ))}
    </div>
  )
}

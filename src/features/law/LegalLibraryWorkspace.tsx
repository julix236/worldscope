import { useEffect, useMemo, useState } from 'react'
import {
  ArrowLeft,
  ArrowUpRight,
  BookOpenText,
  CalendarDays,
  Check,
  Copy,
  Download,
  ExternalLink,
  FileText,
  Gavel,
  GitBranch,
  History,
  Landmark,
  List,
  NotebookPen,
  Search,
  ShieldAlert,
  SlidersHorizontal,
  Star,
  Trash2,
} from 'lucide-react'
import { useCountries, useNews } from '../../api/client'
import { downloadFile, formatDate } from '../../lib/format'
import { href, navigate, useRoute } from '../../lib/router'
import { useStored } from '../../lib/storage'
import { legalDocuments, legalMatters, type LegalDocument } from './legalLibrary'
import { LegalTimeline } from './LegalTimeline'
import {
  buildCountryLookup,
  buildLegalCitation,
  documentNature,
  documentNatureLabel,
  documentYear,
  getLinkedOrganizationsForDocument,
  getRelatedDocuments,
  highlightText,
  matchesAllTokens,
  matchRelatedEventsForDocument,
  tokenizeQuery,
} from './lawHelpers'
import './LegalLibraryWorkspace.css'

type SortMode = 'date-desc' | 'date-asc' | 'force-desc' | 'title' | 'matter'
type ViewMode = 'list' | 'timeline'
type NatureFilter = '' | 'in-force' | 'not-in-force' | 'non-treaty' | 'with-decisions'
type ScopeFilter = 'all' | 'favorites' | 'notes'
type PersonalNote = { text: string; updatedAt: string }

const FAVORITES_KEY = 'worldscope-law-favorites-v1'
const NOTES_KEY = 'worldscope-law-notes-v1'
const EMPTY_FAVORITES: string[] = []
const EMPTY_NOTES: Record<string, PersonalNote> = {}

function searchableCorpus(doc: LegalDocument): string {
  return [
    doc.title,
    doc.date,
    doc.entryIntoForce ?? '',
    doc.institution,
    doc.matter,
    doc.status,
    doc.summary,
    ...doc.importantArticles.flatMap((item) => [item.article, item.subject]),
    ...doc.decisions.flatMap((item) => [item.title, item.court, item.date, item.note]),
    ...doc.eventKeywords,
  ].join(' ')
}

function buildMarkdownSheet(doc: LegalDocument, relatedDocs: LegalDocument[], note?: PersonalNote): string {
  const lines = [
    `# ${doc.title}`,
    '',
    `- **Matière** : ${doc.matter}`,
    `- **Adoption** : ${doc.date}`,
    ...(doc.entryIntoForce
      ? [`- **Entrée en vigueur** : ${formatDate(doc.entryIntoForce)} (${doc.entryIntoForce})`]
      : []),
    `- **Institution / dépositaire** : ${doc.institution}`,
    `- **Statut juridique** : ${doc.status}`,
    `- **Texte officiel** : ${doc.officialText}`,
    '',
    '## Résumé pédagogique',
    '',
    doc.summary,
    '',
    '## Articles clés',
    '',
    ...doc.importantArticles.map((item) => `- **${item.article}** : ${item.subject}`),
  ]
  if (doc.decisions.length) {
    lines.push(
      '',
      '## Jurisprudence associée',
      '',
      ...doc.decisions.map((dec) => `- **${dec.title}** (${dec.court}, ${dec.date}) — ${dec.note} (${dec.url})`),
    )
  }
  if (relatedDocs.length) {
    lines.push('', '## Textes liés', '', ...relatedDocs.map((rel) => `- ${rel.title} (${rel.date})`))
  }
  if (note?.text.trim()) {
    lines.push('', `## Notes personnelles (${formatDate(note.updatedAt)})`, '', note.text.trim())
  }
  lines.push('', '## Citation', '', buildLegalCitation(doc), '')
  return lines.join('\n')
}

export function LegalLibraryWorkspace() {
  const route = useRoute()
  const { data: newsPayload } = useNews()
  const { data: countriesData } = useCountries()

  const [favorites, setFavorites] = useStored<string[]>(FAVORITES_KEY, EMPTY_FAVORITES)
  const [notes, setNotes] = useStored<Record<string, PersonalNote>>(NOTES_KEY, EMPTY_NOTES)

  const [query, setQuery] = useState(() => route.params.get('q') ?? '')
  const [matter, setMatter] = useState(() => route.params.get('matiere') ?? '')
  const [nature, setNature] = useState<NatureFilter>(() => (route.params.get('nature') as NatureFilter) || '')
  const [scope, setScope] = useState<ScopeFilter>('all')
  const [yearFrom, setYearFrom] = useState('')
  const [yearTo, setYearTo] = useState('')
  const [sort, setSort] = useState<SortMode>('date-desc')
  const [viewMode, setViewMode] = useState<ViewMode>('list')
  const [filtersOpen, setFiltersOpen] = useState(false)
  const [copiedId, setCopiedId] = useState('')

  const favoriteSet = useMemo(() => new Set(favorites), [favorites])
  const resolveCountry = useMemo(() => buildCountryLookup(countriesData), [countriesData])

  const matterCounts = useMemo(() => {
    const counts = new Map<string, number>()
    for (const doc of legalDocuments) {
      counts.set(doc.matter, (counts.get(doc.matter) ?? 0) + 1)
    }
    return counts
  }, [])

  const filteredDocuments = useMemo(() => {
    return legalDocuments
      .filter((doc) => {
        if (matter && doc.matter !== matter) return false
        if (scope === 'favorites' && !favoriteSet.has(doc.id)) return false
        if (scope === 'notes' && !notes[doc.id]?.text.trim()) return false
        if (nature === 'with-decisions' && doc.decisions.length === 0) return false
        if (nature && nature !== 'with-decisions' && documentNature(doc) !== nature) return false
        const year = documentYear(doc)
        if (yearFrom && year < Number(yearFrom)) return false
        if (yearTo && year > Number(yearTo)) return false
        return matchesAllTokens(searchableCorpus(doc), query)
      })
      .sort((a, b) => {
        if (sort === 'title') return a.title.localeCompare(b.title, 'fr')
        if (sort === 'matter') return a.matter.localeCompare(b.matter, 'fr') || documentYear(b) - documentYear(a)
        if (sort === 'date-asc') return documentYear(a) - documentYear(b) || a.title.localeCompare(b.title, 'fr')
        if (sort === 'force-desc') {
          const fa = a.entryIntoForce ?? ''
          const fb = b.entryIntoForce ?? ''
          if (fa !== fb) return fb.localeCompare(fa)
        }
        return documentYear(b) - documentYear(a) || a.title.localeCompare(b.title, 'fr')
      })
  }, [matter, scope, favoriteSet, notes, nature, yearFrom, yearTo, query, sort])

  const activeDoc =
    (route.id ? legalDocuments.find((item) => item.id === route.id) : undefined) ??
    filteredDocuments[0] ??
    legalDocuments[0]

  const selectDocument = (id?: string) => navigate('droit', id)

  const toggleFavorite = (id: string) => {
    setFavorites((current) => (current.includes(id) ? current.filter((item) => item !== id) : [...current, id]))
  }

  const saveNote = (id: string, text: string) => {
    setNotes((current) => {
      if (!text.trim()) {
        const next = { ...current }
        delete next[id]
        return next
      }
      return { ...current, [id]: { text, updatedAt: new Date().toISOString() } }
    })
  }

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.metaKey || event.ctrlKey || event.altKey) return
      if ((event.target as HTMLElement).closest('input, select, textarea, [role="dialog"]')) return
      const key = event.key.toLowerCase()
      if (key === 'j' || key === 'k') {
        const idx = filteredDocuments.findIndex((item) => item.id === activeDoc?.id)
        const next = filteredDocuments[idx < 0 ? 0 : idx + (key === 'j' ? 1 : -1)]
        if (next) selectDocument(next.id)
      } else if (key === 'f' && activeDoc) {
        toggleFavorite(activeDoc.id)
      } else if (event.key === 'Escape' && route.id) {
        selectDocument(undefined)
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  })

  // Arrivée par un lien : le texte ouvert doit être visible dans la liste.
  useEffect(() => {
    document.querySelector('.ll-row.is-selected')?.scrollIntoView({ block: 'nearest' })
  }, [route.id])

  const relatedDocs = useMemo(() => (activeDoc ? getRelatedDocuments(activeDoc) : []), [activeDoc])
  const sameMatterDocs = useMemo(
    () =>
      activeDoc
        ? legalDocuments.filter(
            (doc) =>
              doc.matter === activeDoc.matter && doc.id !== activeDoc.id && !relatedDocs.some((r) => r.id === doc.id),
          )
        : [],
    [activeDoc, relatedDocs],
  )
  const linkedOrganizations = useMemo(
    () => (activeDoc ? getLinkedOrganizationsForDocument(activeDoc) : []),
    [activeDoc],
  )
  const linkedCountries = useMemo(
    () => (activeDoc ? activeDoc.countryNames.map((name) => resolveCountry(name)) : []),
    [activeDoc, resolveCountry],
  )
  const relatedEvents = useMemo(
    () => (activeDoc ? matchRelatedEventsForDocument(activeDoc, newsPayload?.events ?? [], 6) : []),
    [activeDoc, newsPayload],
  )

  const citation = activeDoc ? buildLegalCitation(activeDoc) : ''
  const activeNote = activeDoc ? notes[activeDoc.id] : undefined
  const activeTokens = useMemo(() => tokenizeQuery(query), [query])
  const hasActiveFilters = Boolean(query || matter || nature || scope !== 'all' || yearFrom || yearTo)

  const copyCitation = async () => {
    if (!activeDoc) return
    try {
      await navigator.clipboard.writeText(citation)
      setCopiedId(activeDoc.id)
      setTimeout(() => setCopiedId((prev) => (prev === activeDoc.id ? '' : prev)), 2200)
    } catch {
      /* presse-papiers indisponible */
    }
  }

  const exportCurrentMarkdown = () => {
    if (!activeDoc) return
    downloadFile(
      `${activeDoc.id}-fiche-juridique.md`,
      buildMarkdownSheet(activeDoc, relatedDocs, activeNote),
      'text/markdown;charset=utf-8',
    )
  }

  const exportSelectionJson = () => {
    const payload = {
      exportedAt: new Date().toISOString(),
      count: filteredDocuments.length,
      documents: filteredDocuments.map((doc) => ({
        id: doc.id,
        title: doc.title,
        matter: doc.matter,
        date: doc.date,
        entryIntoForce: doc.entryIntoForce ?? null,
        institution: doc.institution,
        status: doc.status,
        officialText: doc.officialText,
        citation: buildLegalCitation(doc),
        favorite: favoriteSet.has(doc.id),
        personalNote: notes[doc.id]?.text ?? null,
      })),
    }
    downloadFile('worldscope-bibliotheque-juridique.json', JSON.stringify(payload, null, 2), 'application/json')
  }

  const resetFilters = () => {
    setQuery('')
    setMatter('')
    setNature('')
    setScope('all')
    setYearFrom('')
    setYearTo('')
  }

  const notesCount = Object.values(notes).filter((entry) => entry.text.trim().length > 0).length

  return (
    <section
      className={`ll-page${route.id ? ' has-selection' : ''}`}
      aria-label="Bibliothèque juridique de droit international"
    >
      <header className="ll-header">
        <div>
          <span className="ll-eyebrow">DROIT INTERNATIONAL · SOURCES PRIMAIRES & DÉPOSITAIRES</span>
          <h1>Bibliothèque juridique</h1>
          <p>
            {legalDocuments.length} traités, protocoles et textes de référence répartis en {legalMatters.length}{' '}
            matières, reliés aux <a href={href('organisations')}>organisations</a> et à la jurisprudence officielle.
          </p>
        </div>
        <div className="ll-header-actions">
          <div className="ll-mode-switch" role="group" aria-label="Mode d’affichage">
            <button
              type="button"
              className="ll-btn"
              aria-pressed={viewMode === 'list'}
              onClick={() => setViewMode('list')}
            >
              <List size={14} /> Répertoire
            </button>
            <button
              type="button"
              className="ll-btn"
              aria-pressed={viewMode === 'timeline'}
              onClick={() => setViewMode('timeline')}
            >
              <History size={14} /> Frise (1907–2026)
            </button>
          </div>
          <button
            type="button"
            className="ll-btn"
            onClick={exportSelectionJson}
            title="Exporter la sélection filtrée en JSON"
          >
            <Download size={14} /> Exporter ({filteredDocuments.length})
          </button>
        </div>
      </header>

      <div className="ll-filters">
        <div className="ll-filters-top">
          <label className="ll-search">
            <Search size={15} />
            <input
              type="search"
              aria-label="Recherche plein texte dans la bibliothèque juridique"
              placeholder="Rechercher un traité, un article (ex. article 36, non-refoulement), un arrêt…"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
            />
          </label>
          <div className="ll-scope-pills" role="group" aria-label="Périmètre personnel">
            <button type="button" className="ll-btn" aria-pressed={scope === 'all'} onClick={() => setScope('all')}>
              Tous ({legalDocuments.length})
            </button>
            <button
              type="button"
              className="ll-btn"
              aria-pressed={scope === 'favorites'}
              onClick={() => setScope('favorites')}
            >
              <Star size={13} /> Favoris ({favorites.length})
            </button>
            <button type="button" className="ll-btn" aria-pressed={scope === 'notes'} onClick={() => setScope('notes')}>
              <NotebookPen size={13} /> Notes ({notesCount})
            </button>
          </div>
          <button
            type="button"
            className="ll-btn ll-filters-toggle"
            aria-expanded={filtersOpen}
            onClick={() => setFiltersOpen((value) => !value)}
          >
            <SlidersHorizontal size={14} /> Filtres
          </button>
        </div>

        <div className={`ll-filter-row${filtersOpen ? ' is-open' : ''}`}>
          <select aria-label="Filtrer par matière" value={matter} onChange={(event) => setMatter(event.target.value)}>
            <option value="">Toutes les matières ({legalMatters.length})</option>
            {legalMatters.map((item) => (
              <option key={item} value={item}>
                {item} ({matterCounts.get(item) ?? 0})
              </option>
            ))}
          </select>

          <select
            aria-label="Filtrer par nature ou statut"
            value={nature}
            onChange={(event) => setNature(event.target.value as NatureFilter)}
          >
            <option value="">Tous les statuts</option>
            <option value="in-force">Traités en vigueur</option>
            <option value="not-in-force">Adoptés · non entrés en vigueur</option>
            <option value="non-treaty">Déclarations & textes de la CDI</option>
            <option value="with-decisions">Avec jurisprudence référencée</option>
          </select>

          <label className="ll-year-field">
            <span>De</span>
            <input
              type="number"
              inputMode="numeric"
              min="1850"
              max="2100"
              placeholder="1907"
              value={yearFrom}
              onChange={(event) => setYearFrom(event.target.value)}
            />
          </label>

          <label className="ll-year-field">
            <span>À</span>
            <input
              type="number"
              inputMode="numeric"
              min="1850"
              max="2100"
              placeholder="2026"
              value={yearTo}
              onChange={(event) => setYearTo(event.target.value)}
            />
          </label>

          <select aria-label="Ordre de tri" value={sort} onChange={(event) => setSort(event.target.value as SortMode)}>
            <option value="date-desc">Adoption · plus récent</option>
            <option value="date-asc">Adoption · plus ancien</option>
            <option value="force-desc">Entrée en vigueur</option>
            <option value="title">Titre · A à Z</option>
            <option value="matter">Matière</option>
          </select>

          {hasActiveFilters && (
            <button type="button" className="ll-link" onClick={resetFilters}>
              Réinitialiser
            </button>
          )}
        </div>
      </div>

      <div className="ll-body">
        <aside className="ll-list-pane" aria-label="Instruments juridiques">
          <div className="ll-list-head">
            <span role="status">
              {filteredDocuments.length} instrument{filteredDocuments.length > 1 ? 's' : ''}
              {activeTokens.length > 0 ? ' · surlignage actif' : ''}
            </span>
            <span>{viewMode === 'timeline' ? 'Chronologie' : 'Index'}</span>
          </div>

          {viewMode === 'timeline' ? (
            <LegalTimeline
              documents={filteredDocuments}
              selectedId={activeDoc?.id}
              query={query}
              favorites={favoriteSet}
              onSelect={selectDocument}
            />
          ) : filteredDocuments.length ? (
            <ul className="ll-list">
              {filteredDocuments.map((item) => {
                const selected = activeDoc?.id === item.id
                const itemNature = documentNature(item)
                const isFav = favoriteSet.has(item.id)
                const hasNote = Boolean(notes[item.id]?.text.trim())
                const articleHit =
                  activeTokens.length > 0 &&
                  item.importantArticles.some((art) => matchesAllTokens(`${art.article} ${art.subject}`, query))
                return (
                  <li key={item.id}>
                    <button
                      type="button"
                      className={`ll-row${selected ? ' is-selected' : ''}`}
                      onClick={() => selectDocument(item.id)}
                    >
                      <span className="ll-row-meta">
                        <span className="ll-row-year">{documentYear(item)}</span>
                        <span className="ll-row-matter">{highlightText(item.matter, query)}</span>
                        <span className={`ll-badge is-${itemNature}`}>
                          {itemNature === 'in-force'
                            ? 'En vigueur'
                            : itemNature === 'not-in-force'
                              ? 'Non en vigueur'
                              : 'Non conventionnel'}
                        </span>
                      </span>
                      <strong className="ll-row-title">{highlightText(item.title, query)}</strong>
                      <span className="ll-row-sub">
                        <span>{item.date}</span>
                        <span className="ll-row-flags">
                          {articleHit && <em className="ll-hit-pill">Article correspondant</em>}
                          {hasNote && <NotebookPen size={12} aria-label="Note personnelle enregistrée" />}
                          {isFav && <Star size={12} className="ll-star-inline" aria-label="Favori" />}
                        </span>
                      </span>
                    </button>
                  </li>
                )
              })}
            </ul>
          ) : (
            <p className="ll-empty" role="status">
              Aucun texte ne correspond aux critères sélectionnés. Modifiez les mots-clés ou réinitialisez les filtres.
            </p>
          )}
        </aside>

        {activeDoc && (
          <article className="ll-detail-pane" key={activeDoc.id}>
            <div className="ll-detail-toolbar">
              <button type="button" className="ll-btn ll-back" onClick={() => selectDocument(undefined)}>
                <ArrowLeft size={14} /> Tous les textes
              </button>
              <div className="ll-toolbar-actions">
                <button
                  type="button"
                  className={`ll-btn${favoriteSet.has(activeDoc.id) ? ' is-fav' : ''}`}
                  aria-pressed={favoriteSet.has(activeDoc.id)}
                  onClick={() => toggleFavorite(activeDoc.id)}
                >
                  <Star size={14} />
                  {favoriteSet.has(activeDoc.id) ? 'Favori' : 'Ajouter aux favoris'}
                </button>
                <button type="button" className="ll-btn" onClick={() => void copyCitation()}>
                  {copiedId === activeDoc.id ? <Check size={14} /> : <Copy size={14} />}
                  {copiedId === activeDoc.id ? 'Citation copiée' : 'Copier la citation'}
                </button>
                <button type="button" className="ll-btn" onClick={exportCurrentMarkdown}>
                  <Download size={14} /> Fiche .md
                </button>
                <a className="ll-btn ll-btn-primary" href={activeDoc.officialText} target="_blank" rel="noreferrer">
                  Texte officiel <ExternalLink size={13} />
                </a>
              </div>
            </div>

            <div className="ll-detail-content">
              <header className="ll-doc-header">
                <div className="ll-doc-badges">
                  <span className="ll-matter-tag">{activeDoc.matter}</span>
                  <span className={`ll-badge is-${documentNature(activeDoc)}`}>
                    {documentNatureLabel(documentNature(activeDoc))}
                  </span>
                  {activeDoc.entryIntoForce && (
                    <span className="ll-force-tag">En vigueur : {formatDate(activeDoc.entryIntoForce)}</span>
                  )}
                </div>
                <h2>{highlightText(activeDoc.title, query)}</h2>
                <p className="ll-doc-date">
                  <CalendarDays size={14} /> {highlightText(activeDoc.date, query)}
                </p>
              </header>

              <section className="ll-meta-cards" aria-label="Métadonnées juridiques">
                <div>
                  <span>Institution / dépositaire</span>
                  <b>{highlightText(activeDoc.institution, query)}</b>
                </div>
                <div>
                  <span>Statut et portée juridique</span>
                  <b>{highlightText(activeDoc.status, query)}</b>
                </div>
              </section>

              <p className="ll-prudence">
                <ShieldAlert size={15} />
                <span>
                  L’entrée en vigueur générale d’un traité ne préjuge ni de la qualité de partie d’un État déterminé, ni
                  des réserves, déclarations interprétatives ou dénonciations déposées auprès du dépositaire officiel.
                </span>
              </p>

              <section className="ll-section">
                <h3>
                  <BookOpenText size={15} /> Synthèse analytique
                </h3>
                <p className="ll-summary">{highlightText(activeDoc.summary, query)}</p>
              </section>

              <section className="ll-section">
                <h3>
                  <FileText size={15} /> Dispositions et articles clés ({activeDoc.importantArticles.length})
                </h3>
                <div className="ll-articles-grid">
                  {activeDoc.importantArticles.map((item) => (
                    <div className="ll-article-card" key={item.article}>
                      <code>{highlightText(item.article, query)}</code>
                      <span>{highlightText(item.subject, query)}</span>
                    </div>
                  ))}
                </div>
              </section>

              <section className="ll-section">
                <h3>
                  <Gavel size={15} /> Jurisprudence internationale associée ({activeDoc.decisions.length})
                </h3>
                {activeDoc.decisions.length > 0 ? (
                  <div className="ll-decisions">
                    {activeDoc.decisions.map((decision) => (
                      <a
                        className="ll-decision-card"
                        href={decision.url}
                        target="_blank"
                        rel="noreferrer"
                        key={`${decision.url}-${decision.date}`}
                      >
                        <span className="ll-decision-court">
                          {highlightText(decision.court, query)} · <time>{decision.date}</time>
                        </span>
                        <strong>{highlightText(decision.title, query)}</strong>
                        <p>{highlightText(decision.note, query)}</p>
                        <span className="ll-decision-link">
                          Consulter le dossier au greffe officiel <ExternalLink size={12} />
                        </span>
                      </a>
                    ))}
                  </div>
                ) : (
                  <p className="ll-muted">
                    Aucune décision contentieuse ou consultative n’est rattachée à cette fiche dans la sélection
                    éditoriale actuelle.
                  </p>
                )}
              </section>

              <section className="ll-section">
                <h3>
                  <GitBranch size={15} /> Relations entre textes et architecture conventionnelle
                </h3>
                {relatedDocs.length > 0 ? (
                  <div className="ll-related-grid">
                    {relatedDocs.map((rel) => (
                      <button
                        type="button"
                        key={rel.id}
                        className="ll-related-doc"
                        onClick={() => selectDocument(rel.id)}
                      >
                        <small>
                          {documentYear(rel)} · {rel.matter}
                        </small>
                        <strong>{rel.title}</strong>
                        <span>
                          Ouvrir la fiche <ArrowUpRight size={12} />
                        </span>
                      </button>
                    ))}
                  </div>
                ) : (
                  <p className="ll-muted">Aucun renvoi direct vers un autre instrument du corpus.</p>
                )}

                {sameMatterDocs.length > 0 && (
                  <div className="ll-subblock">
                    <span className="ll-sublabel">Autres instruments de la matière « {activeDoc.matter} »</span>
                    <div className="ll-chip-list">
                      {sameMatterDocs.slice(0, 8).map((doc) => (
                        <button type="button" key={doc.id} className="ll-chip" onClick={() => selectDocument(doc.id)}>
                          {doc.title} ({documentYear(doc)})
                        </button>
                      ))}
                    </div>
                  </div>
                )}
              </section>

              <section className="ll-section">
                <h3>
                  <Landmark size={15} /> Organisations et dossiers pays reliés
                </h3>
                {linkedOrganizations.length > 0 && (
                  <div className="ll-subblock">
                    <span className="ll-sublabel">Institutions et juridictions</span>
                    <div className="ll-chip-list">
                      {linkedOrganizations.map((org) => (
                        <button
                          type="button"
                          key={org.id}
                          className="ll-chip"
                          onClick={() => navigate('organisations', org.id)}
                        >
                          <b>{org.acronym}</b> · {org.name} <ArrowUpRight size={12} />
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                {linkedCountries.length > 0 && (
                  <div className="ll-subblock">
                    <span className="ll-sublabel">États cités (affaires, dépositaires ou sièges)</span>
                    <div className="ll-chip-list">
                      {linkedCountries.map((country) =>
                        country.iso3 ? (
                          <button
                            type="button"
                            key={country.name}
                            className="ll-chip"
                            onClick={() => navigate('monde', country.iso3)}
                          >
                            {country.flag && <span>{country.flag}</span>}
                            <span>{country.name}</span>
                            <code>{country.iso3}</code>
                            <ArrowUpRight size={12} />
                          </button>
                        ) : (
                          <span key={country.name} className="ll-chip is-static">
                            {country.flag && <span>{country.flag}</span>}
                            <span>{country.name}</span>
                          </span>
                        ),
                      )}
                    </div>
                  </div>
                )}

                {linkedOrganizations.length === 0 && linkedCountries.length === 0 && (
                  <p className="ll-muted">Aucune organisation ou fiche pays spécifique associée.</p>
                )}
              </section>

              <section className="ll-section">
                <h3>Actualités internationales thématiquement liées ({relatedEvents.length})</h3>
                <p className="ll-caution">
                  Rapprochement strictement thématique et pédagogique opéré par correspondance lexicale avec le flux
                  d’actualités. Il ne constitue ni une vérification des faits rapportés ni une qualification juridique.
                </p>
                {relatedEvents.length > 0 ? (
                  <ul className="ll-events-list">
                    {relatedEvents.map((event) => (
                      <li key={event.id}>
                        <div>
                          <span className="ll-event-meta">
                            {event.category} · {event.country?.name ?? event.region} ·{' '}
                            {event.sources[0]?.name ?? 'Presse'} · {formatDate(event.publishedAt)}
                          </span>
                          <strong>{event.title}</strong>
                        </div>
                        <button type="button" className="ll-btn" onClick={() => navigate('actualites', event.id)}>
                          Ouvrir <ArrowUpRight size={13} />
                        </button>
                      </li>
                    ))}
                  </ul>
                ) : (
                  <p className="ll-muted">
                    Aucun événement du fil d’actualités en cours ne recoupe directement les mots-clés de cet instrument.
                  </p>
                )}
              </section>

              <section className="ll-section">
                <h3>
                  <Copy size={15} /> Référence bibliographique et citation
                </h3>
                <div className="ll-citation-box">
                  <code>{citation}</code>
                  <button type="button" className="ll-btn" onClick={() => void copyCitation()}>
                    {copiedId === activeDoc.id ? <Check size={13} /> : <Copy size={13} />}
                    {copiedId === activeDoc.id ? 'Copiée' : 'Copier'}
                  </button>
                </div>
              </section>

              <section className="ll-section">
                <div className="ll-notes-head">
                  <h3>
                    <NotebookPen size={15} /> Notes d’étude personnelles
                  </h3>
                  {activeNote && (
                    <div className="ll-notes-meta">
                      <span>Enregistré le {formatDate(activeNote.updatedAt)}</span>
                      <button
                        type="button"
                        className="ll-link"
                        onClick={() => saveNote(activeDoc.id, '')}
                        title="Effacer la note"
                      >
                        <Trash2 size={12} /> Effacer
                      </button>
                    </div>
                  )}
                </div>
                <textarea
                  className="ll-notes-input"
                  rows={4}
                  aria-label={`Notes personnelles sur ${activeDoc.title}`}
                  placeholder="Consigner ici vos repères de révision, réserves d’États à vérifier ou liens avec un cas pratique (sauvegarde locale automatique)…"
                  value={activeNote?.text ?? ''}
                  onChange={(event) => saveNote(activeDoc.id, event.target.value)}
                />
              </section>
            </div>
          </article>
        )}
      </div>
    </section>
  )
}

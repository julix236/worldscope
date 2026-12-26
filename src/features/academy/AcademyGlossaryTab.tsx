import { useMemo, useState } from 'react'
import { ArrowUpRight, Check, ExternalLink, Plus, Search } from 'lucide-react'
import { fold } from '../../lib/format'
import { navigate } from '../../lib/router'
import { legalDocuments, legalMatters, type LegalMatter } from '../law/legalLibrary'
import { glossaryTerms, type GlossaryMatter, type GlossaryTerm } from './academyData'
import type { AcademyStore } from './useAcademyStore'

const alphabet = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('')

export function AcademyGlossaryTab({
  store,
  initialMatter,
}: {
  store: AcademyStore
  initialMatter?: LegalMatter | ''
}) {
  const { saveCustomCard } = store
  const [query, setQuery] = useState('')
  const [matterFilter, setMatterFilter] = useState<GlossaryMatter | ''>(initialMatter ?? '')
  const [latinOnly, setLatinOnly] = useState(false)
  const [letterFilter, setLetterFilter] = useState('')
  const [addedIds, setAddedIds] = useState<Record<string, boolean>>({})

  const sortedTerms = useMemo(() => [...glossaryTerms].sort((a, b) => a.term.localeCompare(b.term, 'fr')), [])

  const latinCount = useMemo(() => glossaryTerms.filter((t) => t.isLatin).length, [])

  const availableLetters = useMemo(() => {
    const set = new Set<string>()
    for (const term of sortedTerms) {
      const first = fold(term.term).charAt(0).toUpperCase()
      if (first) set.add(first)
    }
    return set
  }, [sortedTerms])

  const filtered = useMemo(() => {
    const needle = fold(query)
    return sortedTerms.filter((item) => {
      if (matterFilter && item.matter !== matterFilter) return false
      if (latinOnly && !item.isLatin) return false
      if (letterFilter && fold(item.term).charAt(0).toUpperCase() !== letterFilter) return false
      if (!needle) return true
      return fold(`${item.term} ${item.definition} ${item.example ?? ''} ${item.matter}`).includes(needle)
    })
  }, [sortedTerms, query, matterFilter, latinOnly, letterFilter])

  const addTermAsFlashcard = (item: GlossaryTerm) => {
    const cardMatter: LegalMatter = item.matter === 'Transversal' ? 'Droit international public' : item.matter
    saveCustomCard({
      matter: cardMatter,
      difficulty: item.isLatin ? 'Intermédiaire' : 'Débutant',
      front: `Définissez : « ${item.term} »${item.isLatin ? ' (locution latine)' : ''}`,
      back: item.definition,
      note: item.example ?? (item.article ? `Référence : ${item.article}` : undefined),
      documentId: item.documentId,
    })
    setAddedIds((prev) => ({ ...prev, [item.id]: true }))
  }

  return (
    <div className="academy-view">
      <header className="academy-view-head">
        <div>
          <span className="academy-kicker">
            LEXIQUE UNIVERSITAIRE · {glossaryTerms.length} TERMES · {latinCount} LOCUTIONS LATINES
          </span>
          <h2>Glossaire de droit international</h2>
          <p>
            Recherche instantanée par notion, définition ou locution latine. Chaque terme peut être ajouté en un clic à
            vos flashcards personnelles.
          </p>
        </div>
        <div className="academy-filters">
          <label className="academy-search-box">
            <Search size={14} />
            <input
              type="search"
              placeholder="Chercher un terme (ex. jus cogens, ZEE, dolus…)"
              value={query}
              onChange={(event) => {
                setQuery(event.target.value)
                setLetterFilter('')
              }}
            />
          </label>
          <select
            aria-label="Filtrer le glossaire par matière"
            className="academy-select"
            value={matterFilter}
            onChange={(event) => setMatterFilter(event.target.value as GlossaryMatter | '')}
          >
            <option value="">Toutes les matières</option>
            <option value="Transversal">Transversal</option>
            {legalMatters.map((matter) => (
              <option key={matter} value={matter}>
                {matter}
              </option>
            ))}
          </select>
          <label className="academy-checkbox academy-inline-check">
            <input type="checkbox" checked={latinOnly} onChange={(event) => setLatinOnly(event.target.checked)} />
            Latin juridique uniquement ({latinCount})
          </label>
        </div>
      </header>

      <nav className="academy-alpha-bar" aria-label="Index alphabétique du glossaire">
        <button type="button" className={!letterFilter ? 'is-active' : ''} onClick={() => setLetterFilter('')}>
          Tous
        </button>
        {alphabet.map((letter) => (
          <button
            key={letter}
            type="button"
            disabled={!availableLetters.has(letter)}
            className={letterFilter === letter ? 'is-active' : ''}
            onClick={() => setLetterFilter((current) => (current === letter ? '' : letter))}
          >
            {letter}
          </button>
        ))}
      </nav>

      <p className="academy-mono-muted academy-result-count">
        {filtered.length} résultat{filtered.length > 1 ? 's' : ''} affiché{filtered.length > 1 ? 's' : ''}
      </p>

      <div className="academy-glossary-grid">
        {filtered.map((item) => {
          const doc = item.documentId ? legalDocuments.find((d) => d.id === item.documentId) : undefined
          const isAdded = Boolean(addedIds[item.id])
          return (
            <article key={item.id} className="academy-glossary-card">
              <div className="academy-glossary-top">
                <div className="academy-tag-row">
                  <span className="academy-pill">{item.matter}</span>
                  {item.isLatin && <span className="academy-pill is-accent">Latin juridique</span>}
                </div>
                <button
                  type="button"
                  className="academy-btn academy-btn-sm"
                  onClick={() => addTermAsFlashcard(item)}
                  disabled={isAdded}
                >
                  {isAdded ? <Check size={12} /> : <Plus size={12} />}
                  {isAdded ? 'Ajoutée' : 'Flashcard'}
                </button>
              </div>
              <h3 className={item.isLatin ? 'is-latin' : ''}>{item.term}</h3>
              <p>{item.definition}</p>
              {item.example && <p className="academy-glossary-example">{item.example}</p>}
              {doc && (
                <footer className="academy-glossary-foot">
                  <button type="button" className="academy-link-btn" onClick={() => navigate('droit', doc.id)}>
                    {doc.title}
                    {item.article ? ` · ${item.article}` : ''} <ArrowUpRight size={12} />
                  </button>
                  <a href={doc.officialText} target="_blank" rel="noreferrer" className="academy-ext-link">
                    Source <ExternalLink size={11} />
                  </a>
                </footer>
              )}
            </article>
          )
        })}
      </div>

      {filtered.length === 0 && (
        <div className="academy-empty-state">
          <p>Aucun terme trouvé pour ces filtres.</p>
          <button
            type="button"
            className="academy-btn"
            onClick={() => {
              setQuery('')
              setMatterFilter('')
              setLatinOnly(false)
              setLetterFilter('')
            }}
          >
            Afficher tout le glossaire
          </button>
        </div>
      )}
    </div>
  )
}

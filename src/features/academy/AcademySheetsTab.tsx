import { useMemo, useState } from 'react'
import { ArrowUpRight, Download, ExternalLink, Printer, Search, Star } from 'lucide-react'
import { downloadFile, fold } from '../../lib/format'
import { navigate } from '../../lib/router'
import { legalDocuments, legalMatters, type LegalDocument, type LegalMatter } from '../law/legalLibrary'
import { formatSheetMarkdown, printLegalSheet } from './academyEngine'
import type { AcademyStore } from './useAcademyStore'

export function AcademySheetsTab({ store, initialMatter }: { store: AcademyStore; initialMatter?: LegalMatter | '' }) {
  const { data, toggleFavorite } = store
  const [matterFilter, setMatterFilter] = useState<LegalMatter | ''>(initialMatter ?? '')
  const [query, setQuery] = useState('')

  const filteredDocs = useMemo(() => {
    const needle = fold(query)
    return legalDocuments.filter((doc) => {
      if (matterFilter && doc.matter !== matterFilter) return false
      if (!needle) return true
      const text = fold(
        `${doc.title} ${doc.matter} ${doc.summary} ${doc.institution} ${doc.importantArticles
          .map((a) => `${a.article} ${a.subject}`)
          .join(' ')}`,
      )
      return text.includes(needle)
    })
  }, [matterFilter, query])

  const exportSheet = (doc: LegalDocument) => {
    const content = formatSheetMarkdown(doc)
    downloadFile(`fiche-${doc.id}.md`, content, 'text/markdown;charset=utf-8')
  }

  return (
    <div className="academy-view">
      <header className="academy-view-head">
        <div>
          <span className="academy-kicker">SYNTHÈSES DE RÉVISION</span>
          <h2>Fiches par matière ({filteredDocs.length})</h2>
          <p>
            Chaque fiche synthétise le texte officiel, son statut exact et ses articles pivots. Vous pouvez imprimer ou
            exporter chaque fiche en Markdown.
          </p>
        </div>
        <div className="academy-filters">
          <label className="academy-search-box">
            <Search size={14} />
            <input
              type="search"
              placeholder="Rechercher un traité, un article…"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
            />
          </label>
          <select
            aria-label="Filtrer les fiches par matière"
            className="academy-select"
            value={matterFilter}
            onChange={(event) => setMatterFilter(event.target.value as LegalMatter | '')}
          >
            <option value="">Toutes les matières</option>
            {legalMatters.map((matter) => (
              <option key={matter} value={matter}>
                {matter}
              </option>
            ))}
          </select>
        </div>
      </header>

      <div className="academy-sheet-grid">
        {filteredDocs.map((doc) => {
          const isFav = data.favoriteDocs.includes(doc.id)
          return (
            <article key={doc.id} className="academy-sheet-card">
              <div className="academy-sheet-top">
                <span className="academy-pill">{doc.matter}</span>
                <div className="academy-sheet-tools">
                  <button
                    type="button"
                    className="academy-icon-btn"
                    onClick={() => printLegalSheet(doc)}
                    aria-label={`Imprimer la fiche ${doc.title}`}
                    title="Imprimer la fiche"
                  >
                    <Printer size={14} />
                  </button>
                  <button
                    type="button"
                    className="academy-icon-btn"
                    onClick={() => exportSheet(doc)}
                    aria-label={`Exporter la fiche ${doc.title} en Markdown`}
                    title="Exporter en Markdown (.md)"
                  >
                    <Download size={14} />
                  </button>
                  <button
                    type="button"
                    className={`academy-icon-btn ${isFav ? 'is-active' : ''}`}
                    onClick={() => toggleFavorite('favoriteDocs', doc.id, doc.title)}
                    aria-label={isFav ? 'Retirer des favoris' : 'Ajouter aux favoris'}
                    title={isFav ? 'Retirer des favoris' : 'Ajouter aux favoris'}
                  >
                    <Star size={14} fill={isFav ? 'currentColor' : 'none'} />
                  </button>
                </div>
              </div>

              <h3>{doc.title}</h3>
              <p className="academy-sheet-meta">
                <span>{doc.date}</span>
                <span>{doc.institution}</span>
              </p>
              <p className="academy-sheet-status">{doc.status}</p>
              <p className="academy-sheet-summary">{doc.summary}</p>

              <div className="academy-sheet-articles">
                {doc.importantArticles.map((art) => (
                  <div key={art.article} className="academy-article-row">
                    <strong>{art.article}</strong>
                    <span>{art.subject}</span>
                  </div>
                ))}
              </div>

              {doc.decisions.length > 0 && (
                <div className="academy-sheet-decisions">
                  <span>Jurisprudence liée :</span>
                  {doc.decisions.map((dec) => (
                    <a key={dec.url} href={dec.url} target="_blank" rel="noreferrer">
                      {dec.title} ({dec.date}) <ExternalLink size={11} />
                    </a>
                  ))}
                </div>
              )}

              <footer className="academy-sheet-footer">
                <button type="button" className="academy-link-btn" onClick={() => navigate('droit', doc.id)}>
                  Fiche bibliothèque <ArrowUpRight size={13} />
                </button>
                <a href={doc.officialText} target="_blank" rel="noreferrer" className="academy-ext-link">
                  Texte officiel <ExternalLink size={12} />
                </a>
              </footer>
            </article>
          )
        })}
      </div>

      {filteredDocs.length === 0 && (
        <div className="academy-empty-state">
          <p>Aucune fiche ne correspond à votre recherche.</p>
          <button
            type="button"
            className="academy-btn"
            onClick={() => {
              setQuery('')
              setMatterFilter('')
            }}
          >
            Réinitialiser les filtres
          </button>
        </div>
      )}
    </div>
  )
}

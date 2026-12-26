import { useMemo, useState } from 'react'
import {
  ArrowUpRight,
  BookOpenText,
  CircleHelp,
  Download,
  ExternalLink,
  RefreshCw,
  Search,
  ShieldCheck,
  Star,
} from 'lucide-react'
import { useNews } from '../../api/client'
import type { NewsEvent } from '../../api/types'
import { downloadFile, fold, formatDateTime } from '../../lib/format'
import { navigate } from '../../lib/router'
import { eventLegalQuestions } from './academyData'
import { formatEventAnalysisMarkdown, matchDocumentsForEvent } from './academyEngine'
import type { AcademyStore } from './useAcademyStore'

const emptyEvents: NewsEvent[] = []

export function AcademyEventLawTab({ store }: { store: AcademyStore }) {
  const { data, toggleFavorite } = store
  const { data: newsPayload, loading, error, reload } = useNews()
  const events = newsPayload?.events ?? emptyEvents

  const [selectedId, setSelectedId] = useState('')
  const [searchEvent, setSearchEvent] = useState('')

  const filteredEvents = useMemo(() => {
    const needle = fold(searchEvent)
    if (!needle) return events
    return events.filter((ev) =>
      fold(`${ev.title} ${ev.summary} ${ev.category} ${ev.country?.name ?? ''} ${ev.region}`).includes(needle),
    )
  }, [events, searchEvent])

  const selectedEvent =
    filteredEvents.find((ev) => ev.id === selectedId) ??
    events.find((ev) => ev.id === selectedId) ??
    filteredEvents[0] ??
    null

  const matchedDocuments = useMemo(() => (selectedEvent ? matchDocumentsForEvent(selectedEvent) : []), [selectedEvent])

  const exportAnalysis = () => {
    if (!selectedEvent) return
    const md = formatEventAnalysisMarkdown(selectedEvent, matchedDocuments, eventLegalQuestions)
    downloadFile(`analyse-evenement-${selectedEvent.id.slice(0, 24)}.md`, md, 'text/markdown;charset=utf-8')
  }

  return (
    <div className="academy-view">
      <header className="academy-view-head">
        <div>
          <span className="academy-kicker">ANALYSE PÉDAGOGIQUE · RAPPROCHEMENT THÉMATIQUE UNIQUEMENT</span>
          <h2>Comprendre un événement par le droit</h2>
          <p>
            Sélectionnez une publication du flux d’actualité réel pour structurer les questions de méthode et consulter
            les textes officiels potentiellement liés à la thématique.
          </p>
        </div>
        <button type="button" className="academy-btn" onClick={reload} disabled={loading}>
          <RefreshCw size={14} /> Actualiser le flux
        </button>
      </header>

      <aside className="academy-caution" role="note">
        <ShieldCheck size={16} />
        <p>
          <strong>Prudence juridique :</strong> les rapprochements affichés ci-dessous sont strictement thématiques et
          pédagogiques. Ils ne constituent ni une vérification indépendante des faits rapportés par la presse, ni une
          qualification juridique, ni un constat d’applicabilité ou de violation d’une règle.
        </p>
      </aside>

      {error && !events.length && (
        <div className="academy-empty-state">
          <p>Le flux d’actualité réel est momentanément indisponible ({error}).</p>
          <button type="button" className="academy-btn" onClick={reload}>
            Réessayer
          </button>
        </div>
      )}

      <div className="academy-event-grid">
        <section className="academy-panel academy-event-list-panel">
          <div className="academy-panel-head">
            <h3>Publications du flux ({filteredEvents.length})</h3>
            {newsPayload?.generatedAt && (
              <span className="academy-mono-muted">MàJ {formatDateTime(newsPayload.generatedAt)}</span>
            )}
          </div>

          <label className="academy-search-box">
            <Search size={14} />
            <input
              type="search"
              placeholder="Filtrer les actualités réelles…"
              value={searchEvent}
              onChange={(event) => setSearchEvent(event.target.value)}
            />
          </label>

          {loading && !events.length ? (
            <p className="academy-mono-muted">Chargement du flux d’actualité réel…</p>
          ) : (
            <div className="academy-event-feed-list" role="listbox" aria-label="Publications réelles">
              {filteredEvents.slice(0, 30).map((ev) => {
                const active = selectedEvent?.id === ev.id
                return (
                  <button
                    key={ev.id}
                    type="button"
                    role="option"
                    aria-selected={active}
                    className={`academy-event-pick ${active ? 'is-active' : ''}`}
                    onClick={() => setSelectedId(ev.id)}
                  >
                    <div className="academy-event-pick-meta">
                      <span>{ev.category}</span>
                      <span>{ev.country?.name ?? ev.region}</span>
                    </div>
                    <strong>{ev.title}</strong>
                    <time>{formatDateTime(ev.publishedAt)}</time>
                  </button>
                )
              })}
            </div>
          )}
        </section>

        <section className="academy-event-detail">
          {selectedEvent ? (
            <>
              <article className="academy-panel">
                <div className="academy-case-top">
                  <span className="academy-case-badge is-hypo">
                    Source externe · {selectedEvent.verification.status}
                  </span>
                  <span className="academy-pill">{selectedEvent.category}</span>
                </div>
                <h3>{selectedEvent.title}</h3>
                <p>{selectedEvent.summary}</p>
                <div className="academy-event-meta-row">
                  <span>{selectedEvent.country?.name ?? selectedEvent.region}</span>
                  <time>{formatDateTime(selectedEvent.publishedAt)}</time>
                  {selectedEvent.sources.map((src) => (
                    <a key={src.id} href={src.url} target="_blank" rel="noreferrer" className="academy-ext-link">
                      {src.name} <ExternalLink size={11} />
                    </a>
                  ))}
                </div>
                <div className="academy-actions-row">
                  <button
                    type="button"
                    className="academy-btn academy-btn-sm"
                    onClick={() => toggleFavorite('favoriteEvents', selectedEvent.id, selectedEvent.title)}
                  >
                    <Star size={13} fill={data.favoriteEvents.includes(selectedEvent.id) ? 'currentColor' : 'none'} />
                    {data.favoriteEvents.includes(selectedEvent.id) ? 'Dans ma bibliothèque' : 'Enregistrer'}
                  </button>
                  <button
                    type="button"
                    className="academy-btn academy-btn-sm"
                    onClick={() => navigate('actualites', selectedEvent.id)}
                  >
                    Ouvrir dans Actualités <ArrowUpRight size={13} />
                  </button>
                  <button type="button" className="academy-btn academy-btn-sm" onClick={exportAnalysis}>
                    <Download size={13} /> Exporter la grille (.md)
                  </button>
                </div>
              </article>

              <article className="academy-panel">
                <h3>
                  <CircleHelp size={15} /> Questions juridiques de méthode
                </h3>
                <ol className="academy-case-questions">
                  {eventLegalQuestions.map((question) => (
                    <li key={question}>{question}</li>
                  ))}
                </ol>
              </article>

              <article className="academy-panel">
                <h3>
                  <BookOpenText size={15} /> Textes de référence à consulter ({matchedDocuments.length})
                </h3>
                <p className="academy-mono-muted">
                  Sélectionnés par catégorie et mots-clés thématiques. Vérifiez toujours le statut conventionnel des
                  États et les faits établis avant toute analyse.
                </p>
                <div className="academy-event-docs-grid">
                  {matchedDocuments.map(({ document: doc, reason }) => (
                    <article key={doc.id} className="academy-event-doc-card">
                      <span className="academy-pill">{doc.matter}</span>
                      <h4>{doc.title}</h4>
                      <small className="academy-match-reason">{reason}</small>
                      <p>{doc.summary}</p>
                      <div className="academy-sheet-articles">
                        {doc.importantArticles.slice(0, 2).map((art) => (
                          <div key={art.article} className="academy-article-row">
                            <strong>{art.article}</strong>
                            <span>{art.subject}</span>
                          </div>
                        ))}
                      </div>
                      <div className="academy-sheet-footer">
                        <button type="button" className="academy-link-btn" onClick={() => navigate('droit', doc.id)}>
                          Fiche interne <ArrowUpRight size={12} />
                        </button>
                        <a href={doc.officialText} target="_blank" rel="noreferrer" className="academy-ext-link">
                          Texte officiel <ExternalLink size={11} />
                        </a>
                      </div>
                    </article>
                  ))}
                </div>
              </article>
            </>
          ) : (
            <div className="academy-empty-state">
              <p>Sélectionnez une publication du flux d’actualité réel pour ouvrir sa grille d’analyse.</p>
            </div>
          )}
        </section>
      </div>
    </div>
  )
}

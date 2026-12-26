import { useMemo, useState } from 'react'
import {
  ArrowUpRight,
  BookOpenText,
  Brain,
  Edit3,
  ExternalLink,
  Globe2,
  History,
  Plus,
  RotateCcw,
  Search,
  Trash2,
  X,
} from 'lucide-react'
import { useNews } from '../../api/client'
import type { NewsEvent } from '../../api/types'
import { fold, formatDateTime } from '../../lib/format'
import { navigate } from '../../lib/router'
import { legalDocuments, legalMatters, type LegalMatter } from '../law/legalLibrary'
import type { AcademyDifficulty } from './academyData'
import type { CustomCard } from './academyEngine'
import type { AcademyStore } from './useAcademyStore'

const difficulties: AcademyDifficulty[] = ['Débutant', 'Intermédiaire', 'Avancé']
const emptyEvents: NewsEvent[] = []

export function AcademyLibraryTab({ store }: { store: AcademyStore }) {
  const { data, allCards, toggleFavorite, saveCustomCard, deleteCustomCard, resetProgress } = store
  const { data: newsPayload } = useNews()
  const events = newsPayload?.events ?? emptyEvents

  const [query, setQuery] = useState('')
  const [editingId, setEditingId] = useState<string | null>(null)
  const [showForm, setShowForm] = useState(false)
  const [matter, setMatter] = useState<LegalMatter>(legalMatters[0])
  const [difficulty, setDifficulty] = useState<AcademyDifficulty>('Intermédiaire')
  const [front, setFront] = useState('')
  const [back, setBack] = useState('')
  const [note, setNote] = useState('')
  const [documentId, setDocumentId] = useState('')
  const [confirmReset, setConfirmReset] = useState(false)

  const needle = fold(query)

  const favDocs = useMemo(
    () =>
      legalDocuments.filter(
        (doc) => data.favoriteDocs.includes(doc.id) && (!needle || fold(`${doc.title} ${doc.matter}`).includes(needle)),
      ),
    [data.favoriteDocs, needle],
  )

  const favCards = useMemo(
    () =>
      allCards.filter(
        (card) =>
          data.favoriteCards.includes(card.id) &&
          (!needle || fold(`${card.front} ${card.back} ${card.matter} ${card.label}`).includes(needle)),
      ),
    [allCards, data.favoriteCards, needle],
  )

  const favEvents = useMemo(
    () =>
      events.filter(
        (ev) =>
          data.favoriteEvents.includes(ev.id) &&
          (!needle || fold(`${ev.title} ${ev.category} ${ev.country?.name ?? ''}`).includes(needle)),
      ),
    [events, data.favoriteEvents, needle],
  )

  const filteredCustomCards = useMemo(
    () =>
      data.customCards.filter(
        (card) => !needle || fold(`${card.front} ${card.back} ${card.matter} ${card.note ?? ''}`).includes(needle),
      ),
    [data.customCards, needle],
  )

  const openCreateForm = () => {
    setEditingId(null)
    setMatter(legalMatters[0])
    setDifficulty('Intermédiaire')
    setFront('')
    setBack('')
    setNote('')
    setDocumentId('')
    setShowForm(true)
  }

  const openEditForm = (card: CustomCard) => {
    setEditingId(card.id)
    setMatter(card.matter)
    setDifficulty(card.difficulty)
    setFront(card.front)
    setBack(card.back)
    setNote(card.note ?? '')
    setDocumentId(card.documentId ?? '')
    setShowForm(true)
  }

  const submitForm = (event: React.FormEvent) => {
    event.preventDefault()
    if (!front.trim() || !back.trim()) return
    saveCustomCard({
      id: editingId ?? undefined,
      matter,
      difficulty,
      front,
      back,
      note,
      documentId: documentId || undefined,
    })
    setShowForm(false)
    setEditingId(null)
  }

  return (
    <div className="academy-view">
      <header className="academy-view-head">
        <div>
          <span className="academy-kicker">ESPACE PERSONNEL · STOCKAGE LOCAL</span>
          <h2>Ma bibliothèque et mes cartes</h2>
          <p>
            Retrouvez vos fiches, cartes et événements favoris, créez vos propres flashcards de cours et consultez votre
            historique d’étude.
          </p>
        </div>
        <div className="academy-filters">
          <label className="academy-search-box">
            <Search size={14} />
            <input
              type="search"
              placeholder="Rechercher dans ma bibliothèque…"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
            />
          </label>
          <button type="button" className="academy-btn academy-btn-primary" onClick={openCreateForm}>
            <Plus size={14} /> Créer une carte
          </button>
        </div>
      </header>

      {showForm && (
        <form className="academy-card-form" onSubmit={submitForm}>
          <h3>{editingId ? 'Modifier la carte personnelle' : 'Nouvelle carte personnelle'}</h3>
          <div className="academy-form-row">
            <label>
              Matière
              <select
                className="academy-select"
                value={matter}
                onChange={(event) => setMatter(event.target.value as LegalMatter)}
              >
                {legalMatters.map((item) => (
                  <option key={item} value={item}>
                    {item}
                  </option>
                ))}
              </select>
            </label>
            <label>
              Difficulté
              <select
                className="academy-select"
                value={difficulty}
                onChange={(event) => setDifficulty(event.target.value as AcademyDifficulty)}
              >
                {difficulties.map((level) => (
                  <option key={level} value={level}>
                    {level}
                  </option>
                ))}
              </select>
            </label>
            <label>
              Texte juridique associé
              <select
                className="academy-select"
                value={documentId}
                onChange={(event) => setDocumentId(event.target.value)}
              >
                <option value="">Aucun</option>
                {legalDocuments.map((doc) => (
                  <option key={doc.id} value={doc.id}>
                    {doc.title}
                  </option>
                ))}
              </select>
            </label>
          </div>
          <label>
            Recto (question)
            <textarea rows={2} required value={front} onChange={(event) => setFront(event.target.value)} />
          </label>
          <label>
            Verso (réponse)
            <textarea rows={3} required value={back} onChange={(event) => setBack(event.target.value)} />
          </label>
          <label>
            Note ou référence (optionnel)
            <input type="text" value={note} onChange={(event) => setNote(event.target.value)} />
          </label>
          <div className="academy-form-actions">
            <button type="button" className="academy-btn" onClick={() => setShowForm(false)}>
              Annuler
            </button>
            <button type="submit" className="academy-btn academy-btn-primary">
              {editingId ? 'Mettre à jour' : 'Enregistrer'}
            </button>
          </div>
        </form>
      )}

      <section className="academy-panel">
        <div className="academy-panel-head">
          <div>
            <span className="academy-kicker">CARTES CRÉÉES PAR VOUS</span>
            <h3>Mes flashcards personnelles ({filteredCustomCards.length})</h3>
          </div>
          {data.customCards.length > 0 && (
            <button type="button" className="academy-link-btn" onClick={() => navigate('academy', 'flashcards')}>
              Réviser dans Flashcards <ArrowUpRight size={13} />
            </button>
          )}
        </div>

        {filteredCustomCards.length > 0 ? (
          <div className="academy-custom-grid">
            {filteredCustomCards.map((card) => (
              <article key={card.id} className="academy-custom-card">
                <div className="academy-glossary-top">
                  <div className="academy-tag-row">
                    <span className="academy-pill">{card.matter}</span>
                    <span className="academy-pill">{card.difficulty}</span>
                  </div>
                  <div className="academy-sheet-tools">
                    <button
                      type="button"
                      className="academy-icon-btn"
                      onClick={() => openEditForm(card)}
                      aria-label="Modifier cette carte"
                    >
                      <Edit3 size={13} />
                    </button>
                    <button
                      type="button"
                      className="academy-icon-btn"
                      onClick={() => deleteCustomCard(card.id)}
                      aria-label="Supprimer cette carte"
                    >
                      <Trash2 size={13} />
                    </button>
                  </div>
                </div>
                <h4>{card.front}</h4>
                <p>{card.back}</p>
                {card.note && <small>{card.note}</small>}
              </article>
            ))}
          </div>
        ) : (
          <p className="academy-mono-muted">
            Aucune carte personnelle pour l’instant. Créez vos propres cartes ici ou depuis le glossaire.
          </p>
        )}
      </section>

      <div className="academy-favorites-grid">
        <section className="academy-panel">
          <h3>
            <BookOpenText size={15} /> Fiches favorites ({favDocs.length})
          </h3>
          {favDocs.length > 0 ? (
            <div className="academy-fav-list">
              {favDocs.map((doc) => (
                <article key={doc.id} className="academy-fav-item">
                  <div>
                    <span className="academy-pill">{doc.matter}</span>
                    <strong>{doc.title}</strong>
                    <div className="academy-explanation-links">
                      <button type="button" className="academy-link-btn" onClick={() => navigate('droit', doc.id)}>
                        Fiche <ArrowUpRight size={12} />
                      </button>
                      <a href={doc.officialText} target="_blank" rel="noreferrer" className="academy-ext-link">
                        Source <ExternalLink size={11} />
                      </a>
                    </div>
                  </div>
                  <button
                    type="button"
                    className="academy-icon-btn"
                    onClick={() => toggleFavorite('favoriteDocs', doc.id, doc.title)}
                    aria-label="Retirer des favoris"
                  >
                    <X size={13} />
                  </button>
                </article>
              ))}
            </div>
          ) : (
            <p className="academy-mono-muted">Aucune fiche enregistrée.</p>
          )}
        </section>

        <section className="academy-panel">
          <h3>
            <Brain size={15} /> Flashcards favorites ({favCards.length})
          </h3>
          {favCards.length > 0 ? (
            <div className="academy-fav-list">
              {favCards.map((card) => (
                <article key={card.id} className="academy-fav-item">
                  <div>
                    <span className="academy-pill">
                      {card.matter} · {card.label}
                    </span>
                    <strong>{card.back}</strong>
                  </div>
                  <button
                    type="button"
                    className="academy-icon-btn"
                    onClick={() => toggleFavorite('favoriteCards', card.id, card.label)}
                    aria-label="Retirer des favoris"
                  >
                    <X size={13} />
                  </button>
                </article>
              ))}
            </div>
          ) : (
            <p className="academy-mono-muted">Aucune flashcard enregistrée.</p>
          )}
        </section>

        <section className="academy-panel">
          <h3>
            <Globe2 size={15} /> Événements gardés ({favEvents.length})
          </h3>
          {favEvents.length > 0 ? (
            <div className="academy-fav-list">
              {favEvents.map((ev) => (
                <article key={ev.id} className="academy-fav-item">
                  <div>
                    <span className="academy-pill">
                      {ev.category} · {ev.country?.name ?? ev.region}
                    </span>
                    <strong>{ev.title}</strong>
                    <button type="button" className="academy-link-btn" onClick={() => navigate('actualites', ev.id)}>
                      Ouvrir la fiche <ArrowUpRight size={12} />
                    </button>
                  </div>
                  <button
                    type="button"
                    className="academy-icon-btn"
                    onClick={() => toggleFavorite('favoriteEvents', ev.id, ev.title)}
                    aria-label="Retirer des favoris"
                  >
                    <X size={13} />
                  </button>
                </article>
              ))}
            </div>
          ) : (
            <p className="academy-mono-muted">Aucun événement enregistré dans le flux actif.</p>
          )}
        </section>
      </div>

      <section className="academy-panel">
        <div className="academy-panel-head">
          <div>
            <span className="academy-kicker">JOURNAL LOCAL</span>
            <h3>
              <History size={15} /> Historique récent ({data.history.length})
            </h3>
          </div>
          {!confirmReset ? (
            <button type="button" className="academy-btn academy-btn-sm" onClick={() => setConfirmReset(true)}>
              <RotateCcw size={13} /> Réinitialiser la progression
            </button>
          ) : (
            <div className="academy-actions-row">
              <button
                type="button"
                className="academy-btn academy-btn-sm is-danger"
                onClick={() => {
                  resetProgress()
                  setConfirmReset(false)
                }}
              >
                Confirmer la réinitialisation
              </button>
              <button type="button" className="academy-btn academy-btn-sm" onClick={() => setConfirmReset(false)}>
                Annuler
              </button>
            </div>
          )}
        </div>

        {data.history.length > 0 ? (
          <div className="academy-history-list">
            {data.history.slice(0, 25).map((item) => (
              <article key={item.id} className="academy-history-row">
                <div>
                  <strong>{item.label}</strong>
                  <span>{item.detail}</span>
                </div>
                <time>{formatDateTime(item.at)}</time>
              </article>
            ))}
          </div>
        ) : (
          <p className="academy-mono-muted">Vos révisions de flashcards, QCM, examens et favoris apparaîtront ici.</p>
        )}
      </section>
    </div>
  )
}

import { useCallback, useEffect, useMemo, useState } from 'react'
import { ArrowUpRight, CheckCircle2, ChevronRight, ExternalLink, Keyboard, Plus, Star, X } from 'lucide-react'
import { navigate } from '../../lib/router'
import { legalDocuments, legalMatters, type LegalMatter } from '../law/legalLibrary'
import type { AcademyDifficulty } from './academyData'
import { isCardDue, previewIntervalDays, type ReviewGrade } from './academyEngine'
import type { AcademyStore } from './useAcademyStore'

const difficulties: AcademyDifficulty[] = ['Débutant', 'Intermédiaire', 'Avancé']

export function AcademyFlashcardsTab({
  store,
  initialMatter,
}: {
  store: AcademyStore
  initialMatter?: LegalMatter | ''
}) {
  const { data, allCards, gradeCard, toggleFavorite, saveCustomCard } = store

  const [matterFilter, setMatterFilter] = useState<LegalMatter | ''>(initialMatter ?? '')
  const [difficultyFilter, setDifficultyFilter] = useState<AcademyDifficulty | ''>('')
  const [originFilter, setOriginFilter] = useState<'all' | 'official' | 'custom'>('all')
  const [showAllCards, setShowAllCards] = useState(false)
  const [cardIndex, setCardIndex] = useState(0)
  const [revealed, setRevealed] = useState(false)
  const [showCreator, setShowCreator] = useState(false)

  const [draftMatter, setDraftMatter] = useState<LegalMatter>(initialMatter || legalMatters[0])
  const [draftDifficulty, setDraftDifficulty] = useState<AcademyDifficulty>('Intermédiaire')
  const [draftFront, setDraftFront] = useState('')
  const [draftBack, setDraftBack] = useState('')
  const [draftNote, setDraftNote] = useState('')
  const [draftDocId, setDraftDocId] = useState('')

  const flashcards = useMemo(
    () =>
      allCards.filter((card) => {
        if (matterFilter && card.matter !== matterFilter) return false
        if (difficultyFilter && card.difficulty !== difficultyFilter) return false
        if (originFilter !== 'all' && card.kind !== originFilter) return false
        return showAllCards || isCardDue(data.schedule[card.id])
      }),
    [allCards, matterFilter, difficultyFilter, originFilter, showAllCards, data.schedule],
  )

  const currentCard = flashcards.length ? flashcards[cardIndex % flashcards.length] : null
  const currentSchedule = currentCard ? data.schedule[currentCard.id] : undefined

  const handleGrade = useCallback(
    (grade: ReviewGrade) => {
      if (!currentCard) return
      gradeCard(currentCard, grade)
      setRevealed(false)
      setCardIndex(0)
    },
    [currentCard, gradeCard],
  )

  const handleNext = useCallback(() => {
    setRevealed(false)
    setCardIndex((index) => (flashcards.length ? (index + 1) % flashcards.length : 0))
  }, [flashcards.length])

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      const target = event.target as HTMLElement | null
      if (
        target &&
        (target.tagName === 'INPUT' ||
          target.tagName === 'TEXTAREA' ||
          target.tagName === 'SELECT' ||
          target.isContentEditable)
      ) {
        return
      }
      if (!currentCard) return

      if (event.code === 'Space') {
        event.preventDefault()
        setRevealed((value) => !value)
        return
      }
      if (event.key === 'ArrowRight') {
        event.preventDefault()
        handleNext()
        return
      }
      if (!revealed) return
      if (event.key === '1') {
        event.preventDefault()
        handleGrade('again')
      } else if (event.key === '2') {
        event.preventDefault()
        handleGrade('hard')
      } else if (event.key === '3') {
        event.preventDefault()
        handleGrade('good')
      } else if (event.key === '4') {
        event.preventDefault()
        handleGrade('easy')
      }
    }

    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [currentCard, revealed, handleGrade, handleNext])

  const submitCustomCard = (event: React.FormEvent) => {
    event.preventDefault()
    if (!draftFront.trim() || !draftBack.trim()) return
    saveCustomCard({
      matter: draftMatter,
      difficulty: draftDifficulty,
      front: draftFront,
      back: draftBack,
      note: draftNote,
      documentId: draftDocId || undefined,
    })
    setDraftFront('')
    setDraftBack('')
    setDraftNote('')
    setDraftDocId('')
    setShowCreator(false)
    setCardIndex(0)
    setRevealed(false)
  }

  const dueCount = useMemo(
    () => allCards.filter((card) => isCardDue(data.schedule[card.id])).length,
    [allCards, data.schedule],
  )

  return (
    <div className="academy-view">
      <header className="academy-view-head">
        <div>
          <span className="academy-kicker">
            RÉPÉTITION ESPACÉE · {dueCount} DUE{dueCount > 1 ? 'S' : ''}
          </span>
          <h2>Flashcards</h2>
          <p>
            Évaluez honnêtement votre rappel : l’algorithme ajuste l’intervalle avant la prochaine échéance et conserve
            vos cartes personnelles avec les cartes officielles.
          </p>
        </div>
        <div className="academy-filters">
          <select
            aria-label="Filtrer par matière"
            className="academy-select"
            value={matterFilter}
            onChange={(event) => {
              setMatterFilter(event.target.value as LegalMatter | '')
              setCardIndex(0)
              setRevealed(false)
            }}
          >
            <option value="">Toutes les matières</option>
            {legalMatters.map((matter) => (
              <option key={matter} value={matter}>
                {matter}
              </option>
            ))}
          </select>
          <select
            aria-label="Filtrer par niveau"
            className="academy-select"
            value={difficultyFilter}
            onChange={(event) => {
              setDifficultyFilter(event.target.value as AcademyDifficulty | '')
              setCardIndex(0)
              setRevealed(false)
            }}
          >
            <option value="">Tous les niveaux</option>
            {difficulties.map((level) => (
              <option key={level} value={level}>
                {level}
              </option>
            ))}
          </select>
          <select
            aria-label="Filtrer par origine"
            className="academy-select"
            value={originFilter}
            onChange={(event) => {
              setOriginFilter(event.target.value as 'all' | 'official' | 'custom')
              setCardIndex(0)
              setRevealed(false)
            }}
          >
            <option value="all">Toutes les cartes ({allCards.length})</option>
            <option value="official">Cartes officielles</option>
            <option value="custom">Mes cartes ({data.customCards.length})</option>
          </select>
          <button type="button" className="academy-btn academy-btn-primary" onClick={() => setShowCreator((v) => !v)}>
            {showCreator ? <X size={14} /> : <Plus size={14} />}
            {showCreator ? 'Fermer' : 'Nouvelle carte'}
          </button>
        </div>
      </header>

      {showCreator && (
        <form className="academy-card-form" onSubmit={submitCustomCard}>
          <h3>Créer une flashcard personnelle</h3>
          <div className="academy-form-row">
            <label>
              Matière
              <select
                className="academy-select"
                value={draftMatter}
                onChange={(event) => setDraftMatter(event.target.value as LegalMatter)}
              >
                {legalMatters.map((matter) => (
                  <option key={matter} value={matter}>
                    {matter}
                  </option>
                ))}
              </select>
            </label>
            <label>
              Difficulté
              <select
                className="academy-select"
                value={draftDifficulty}
                onChange={(event) => setDraftDifficulty(event.target.value as AcademyDifficulty)}
              >
                {difficulties.map((level) => (
                  <option key={level} value={level}>
                    {level}
                  </option>
                ))}
              </select>
            </label>
            <label>
              Texte lié (optionnel)
              <select
                className="academy-select"
                value={draftDocId}
                onChange={(event) => setDraftDocId(event.target.value)}
              >
                <option value="">Aucun texte lié</option>
                {legalDocuments.map((doc) => (
                  <option key={doc.id} value={doc.id}>
                    {doc.title}
                  </option>
                ))}
              </select>
            </label>
          </div>
          <label>
            Question (recto)
            <textarea
              rows={2}
              required
              placeholder="Ex. : Quelles sont les conditions de l’article 46 de la Convention de Vienne de 1969 ?"
              value={draftFront}
              onChange={(event) => setDraftFront(event.target.value)}
            />
          </label>
          <label>
            Réponse (verso)
            <textarea
              rows={3}
              required
              placeholder="Ex. : Violation manifeste d’une règle interne d’importance fondamentale relative à la compétence pour conclure des traités."
              value={draftBack}
              onChange={(event) => setDraftBack(event.target.value)}
            />
          </label>
          <label>
            Précision ou arrêt associé (optionnel)
            <input
              type="text"
              placeholder="Ex. : CIJ, Cameroun c. Nigéria (2002)"
              value={draftNote}
              onChange={(event) => setDraftNote(event.target.value)}
            />
          </label>
          <div className="academy-form-actions">
            <button type="button" className="academy-btn" onClick={() => setShowCreator(false)}>
              Annuler
            </button>
            <button type="submit" className="academy-btn academy-btn-primary">
              Enregistrer la carte
            </button>
          </div>
        </form>
      )}

      {currentCard ? (
        <div className="academy-flash-stage">
          <div className="academy-flash-meta">
            <span className="academy-mono-muted">
              Carte {(cardIndex % flashcards.length) + 1} / {flashcards.length}
              {showAllCards ? ' (jeu complet)' : ' due(s)'}
            </span>
            <div className="academy-tag-row">
              {currentCard.kind === 'custom' && <span className="academy-pill is-accent">Carte personnelle</span>}
              <span className="academy-pill">{currentCard.matter}</span>
              <span className="academy-pill">{currentCard.difficulty}</span>
            </div>
          </div>

          <button
            type="button"
            className={`academy-flash-card ${revealed ? 'is-revealed' : ''}`}
            onClick={() => setRevealed((v) => !v)}
            aria-expanded={revealed}
          >
            <span className="academy-kicker">
              {revealed ? 'RÉPONSE' : 'QUESTION'} · {currentCard.label}
            </span>
            <strong>{revealed ? currentCard.back : currentCard.front}</strong>
            {revealed && currentCard.context && <p>{currentCard.context}</p>}
            <small>
              {revealed
                ? 'Cliquez ou appuyez sur Espace pour masquer'
                : 'Cliquez ou appuyez sur Espace pour révéler la réponse'}
            </small>
          </button>

          <div className="academy-flash-controls">
            {!revealed ? (
              <>
                <button
                  type="button"
                  className="academy-btn"
                  onClick={() =>
                    toggleFavorite(
                      'favoriteCards',
                      currentCard.id,
                      `${currentCard.label} · ${currentCard.document?.title ?? currentCard.matter}`,
                    )
                  }
                >
                  <Star size={14} fill={data.favoriteCards.includes(currentCard.id) ? 'currentColor' : 'none'} />
                  {data.favoriteCards.includes(currentCard.id) ? 'Dans mes favoris' : 'Ajouter aux favoris'}
                </button>
                <button type="button" className="academy-btn academy-btn-primary" onClick={() => setRevealed(true)}>
                  Voir la réponse <ChevronRight size={15} />
                </button>
              </>
            ) : (
              <div className="academy-grade-grid" role="group" aria-label="Évaluer le rappel">
                <button type="button" className="academy-grade-btn is-again" onClick={() => handleGrade('again')}>
                  <kbd>1</kbd>
                  <strong>À revoir</strong>
                  <small>{previewIntervalDays(currentSchedule, 'again')} j</small>
                </button>
                <button type="button" className="academy-grade-btn is-hard" onClick={() => handleGrade('hard')}>
                  <kbd>2</kbd>
                  <strong>Difficile</strong>
                  <small>{previewIntervalDays(currentSchedule, 'hard')} j</small>
                </button>
                <button type="button" className="academy-grade-btn is-good" onClick={() => handleGrade('good')}>
                  <kbd>3</kbd>
                  <strong>Bien</strong>
                  <small>{previewIntervalDays(currentSchedule, 'good')} j</small>
                </button>
                <button type="button" className="academy-grade-btn is-easy" onClick={() => handleGrade('easy')}>
                  <kbd>4</kbd>
                  <strong>Facile</strong>
                  <small>{previewIntervalDays(currentSchedule, 'easy')} j</small>
                </button>
              </div>
            )}
          </div>

          <div className="academy-flash-foot">
            <div className="academy-flash-links">
              {currentCard.document && (
                <>
                  <button
                    type="button"
                    className="academy-link-btn"
                    onClick={() => navigate('droit', currentCard.document?.id)}
                  >
                    Fiche {currentCard.document.title} <ArrowUpRight size={13} />
                  </button>
                  <a
                    href={currentCard.document.officialText}
                    target="_blank"
                    rel="noreferrer"
                    className="academy-ext-link"
                  >
                    Texte officiel <ExternalLink size={12} />
                  </a>
                </>
              )}
            </div>
            <button type="button" className="academy-link-btn" onClick={handleNext}>
              Passer cette carte <ChevronRight size={14} />
            </button>
          </div>

          <div className="academy-flash-bottom-bar">
            <label className="academy-checkbox">
              <input
                type="checkbox"
                checked={showAllCards}
                onChange={(event) => {
                  setShowAllCards(event.target.checked)
                  setCardIndex(0)
                }}
              />
              Inclure les cartes pas encore dues
            </label>
            <span className="academy-kbd-hint">
              <Keyboard size={13} /> Raccourcis : <kbd>Espace</kbd> révéler · <kbd>1</kbd>–<kbd>4</kbd> noter ·{' '}
              <kbd>→</kbd> passer
            </span>
          </div>
        </div>
      ) : (
        <div className="academy-empty-state">
          <CheckCircle2 size={24} />
          <h3>Toutes les cartes dues sont à jour</h3>
          <p>
            Aucune carte due ne correspond à vos filtres actuels. Vous pouvez revoir tout le jeu ou créer vos propres
            cartes.
          </p>
          <div className="academy-actions-row">
            <button
              type="button"
              className="academy-btn academy-btn-primary"
              onClick={() => {
                setShowAllCards(true)
                setMatterFilter('')
                setDifficultyFilter('')
                setOriginFilter('all')
              }}
            >
              Afficher le jeu complet
            </button>
            <button type="button" className="academy-btn" onClick={() => setShowCreator(true)}>
              <Plus size={14} /> Créer une carte
            </button>
          </div>
        </div>
      )}
    </div>
  )
}

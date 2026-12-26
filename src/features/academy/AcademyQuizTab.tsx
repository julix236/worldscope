import { useMemo, useState } from 'react'
import {
  ArrowUpRight,
  Award,
  Check,
  CheckCircle2,
  ChevronRight,
  ExternalLink,
  Play,
  RotateCcw,
  SlidersHorizontal,
  XCircle,
} from 'lucide-react'
import { navigate } from '../../lib/router'
import { legalDocuments, legalMatters, type LegalMatter } from '../law/legalLibrary'
import { academyQuestions, type AcademyDifficulty } from './academyData'
import { buildQuizSession, gradeQuizAnswers, type ShuffledQuestion } from './academyEngine'
import type { AcademyStore } from './useAcademyStore'

const difficulties: AcademyDifficulty[] = ['Débutant', 'Intermédiaire', 'Avancé']
const lengths = [5, 10, 15, 20, 0] as const

export function AcademyQuizTab({ store, initialMatter }: { store: AcademyStore; initialMatter?: LegalMatter | '' }) {
  const { data, recordQuestionResult, recordQuizCompletion } = store

  const [matterFilter, setMatterFilter] = useState<LegalMatter | ''>(initialMatter ?? '')
  const [difficultyFilter, setDifficultyFilter] = useState<AcademyDifficulty | ''>('')
  const [lengthChoice, setLengthChoice] = useState<number>(10)
  const [prioritizeWeak, setPrioritizeWeak] = useState(true)

  const [phase, setPhase] = useState<'setup' | 'running' | 'summary'>('setup')
  const [session, setSession] = useState<ShuffledQuestion[]>([])
  const [currentIndex, setCurrentIndex] = useState(0)
  const [pickedIndex, setPickedIndex] = useState<number | null>(null)
  const [checked, setChecked] = useState(false)
  const [selections, setSelections] = useState<Record<string, number>>({})
  const [reviewOnlyMistakes, setReviewOnlyMistakes] = useState(false)

  const matchingPoolCount = useMemo(
    () =>
      academyQuestions.filter(
        (q) => (!matterFilter || q.matter === matterFilter) && (!difficultyFilter || q.difficulty === difficultyFilter),
      ).length,
    [matterFilter, difficultyFilter],
  )

  const launchSession = (onlyIds?: string[]) => {
    const items = buildQuizSession(academyQuestions, {
      matter: onlyIds ? '' : matterFilter,
      difficulty: onlyIds ? '' : difficultyFilter,
      count: onlyIds ? onlyIds.length : lengthChoice,
      prioritizeWeak: !onlyIds && prioritizeWeak,
      questionStats: data.questionStats,
      onlyIds,
    })
    if (items.length === 0) return
    setSession(items)
    setCurrentIndex(0)
    setPickedIndex(null)
    setChecked(false)
    setSelections({})
    setReviewOnlyMistakes(false)
    setPhase('running')
  }

  const currentItem = session[currentIndex]

  const checkAnswer = () => {
    if (!currentItem || pickedIndex === null) return
    const isCorrect = pickedIndex === currentItem.answerIndex
    setSelections((prev) => ({ ...prev, [currentItem.question.id]: pickedIndex }))
    setChecked(true)
    recordQuestionResult(currentItem.question.id, isCorrect)
  }

  const goNext = () => {
    if (!currentItem) return
    if (currentIndex + 1 >= session.length) {
      const result = gradeQuizAnswers(session, selections)
      const scope = matterFilter || 'Toutes matières'
      recordQuizCompletion(result.correct, result.total, scope)
      setPhase('summary')
      return
    }
    setCurrentIndex((i) => i + 1)
    setPickedIndex(null)
    setChecked(false)
  }

  const summary = useMemo(() => gradeQuizAnswers(session, selections), [session, selections])

  const mistakeItems = useMemo(
    () => session.filter((item) => selections[item.question.id] !== item.answerIndex),
    [session, selections],
  )

  return (
    <div className="academy-view">
      <header className="academy-view-head">
        <div>
          <span className="academy-kicker">ENTRAÎNEMENT · {academyQuestions.length} QUESTIONS SOURCÉES</span>
          <h2>QCM configurable</h2>
          <p>
            Configurez la matière, la difficulté et la longueur de votre série. L’ordre des questions et des choix de
            réponse est mélangé à chaque session.
          </p>
        </div>
        {phase !== 'setup' && (
          <button type="button" className="academy-btn" onClick={() => setPhase('setup')}>
            <SlidersHorizontal size={14} /> Reconfigurer
          </button>
        )}
      </header>

      {phase === 'setup' && (
        <section className="academy-setup-card">
          <div className="academy-setup-grid">
            <label>
              Matière
              <select
                className="academy-select"
                value={matterFilter}
                onChange={(event) => setMatterFilter(event.target.value as LegalMatter | '')}
              >
                <option value="">Toutes les matières ({academyQuestions.length} QCM)</option>
                {legalMatters.map((matter) => (
                  <option key={matter} value={matter}>
                    {matter} ({academyQuestions.filter((q) => q.matter === matter).length})
                  </option>
                ))}
              </select>
            </label>

            <label>
              Niveau de difficulté
              <select
                className="academy-select"
                value={difficultyFilter}
                onChange={(event) => setDifficultyFilter(event.target.value as AcademyDifficulty | '')}
              >
                <option value="">Tous les niveaux</option>
                {difficulties.map((level) => (
                  <option key={level} value={level}>
                    {level}
                  </option>
                ))}
              </select>
            </label>

            <label>
              Longueur de la série
              <select
                className="academy-select"
                value={lengthChoice}
                onChange={(event) => setLengthChoice(Number(event.target.value))}
              >
                {lengths.map((len) => (
                  <option key={len} value={len}>
                    {len === 0 ? `Toutes les questions (${matchingPoolCount})` : `${len} questions`}
                  </option>
                ))}
              </select>
            </label>
          </div>

          <label className="academy-checkbox">
            <input
              type="checkbox"
              checked={prioritizeWeak}
              onChange={(event) => setPrioritizeWeak(event.target.checked)}
            />
            Prioriser mes erreurs passées et les questions pas encore vues
          </label>

          <div className="academy-setup-footer">
            <span className="academy-mono-muted">
              {matchingPoolCount} question{matchingPoolCount > 1 ? 's' : ''} disponible
              {matchingPoolCount > 1 ? 's' : ''} avec ces filtres
            </span>
            <button
              type="button"
              className="academy-btn academy-btn-primary"
              disabled={matchingPoolCount === 0}
              onClick={() => launchSession()}
            >
              <Play size={14} /> Démarrer la série
            </button>
          </div>
        </section>
      )}

      {phase === 'running' && currentItem && (
        <article className="academy-quiz-card">
          <div className="academy-quiz-head">
            <div className="academy-tag-row">
              <span className="academy-pill">{currentItem.question.matter}</span>
              <span className="academy-pill">{currentItem.question.difficulty}</span>
            </div>
            <span className="academy-mono-badge">
              Question {currentIndex + 1} / {session.length}
            </span>
          </div>

          <div className="academy-bar" aria-hidden="true">
            <div
              className="academy-bar-fill"
              style={{ width: `${Math.round(((currentIndex + (checked ? 1 : 0)) / session.length) * 100)}%` }}
            />
          </div>

          <h3>{currentItem.question.prompt}</h3>

          <div className="academy-choices" role="radiogroup" aria-label="Choix de réponse">
            {currentItem.choices.map((choice, index) => {
              const isCorrectChoice = checked && index === currentItem.answerIndex
              const isWrongPicked = checked && index === pickedIndex && index !== currentItem.answerIndex
              const isSelected = !checked && index === pickedIndex
              return (
                <button
                  key={`${currentItem.question.id}-${index}`}
                  type="button"
                  disabled={checked}
                  className={`academy-choice-btn ${
                    isCorrectChoice ? 'is-correct' : isWrongPicked ? 'is-wrong' : isSelected ? 'is-selected' : ''
                  }`}
                  onClick={() => setPickedIndex(index)}
                >
                  <span className="academy-choice-letter">{String.fromCharCode(65 + index)}</span>
                  <span className="academy-choice-text">{choice}</span>
                  {isCorrectChoice && <Check size={15} className="academy-choice-icon" />}
                  {isWrongPicked && <XCircle size={15} className="academy-choice-icon" />}
                </button>
              )
            })}
          </div>

          {checked && (
            <div
              className={`academy-explanation ${pickedIndex === currentItem.answerIndex ? 'is-correct' : 'is-wrong'}`}
            >
              <strong>{pickedIndex === currentItem.answerIndex ? 'Bonne réponse' : 'Correction détaillée'}</strong>
              <p>{currentItem.question.explanation}</p>
              {(() => {
                const doc = legalDocuments.find((d) => d.id === currentItem.question.documentId)
                if (!doc) return null
                return (
                  <div className="academy-explanation-links">
                    <button type="button" className="academy-link-btn" onClick={() => navigate('droit', doc.id)}>
                      {doc.title}
                      {currentItem.question.article ? ` · ${currentItem.question.article}` : ''}{' '}
                      <ArrowUpRight size={13} />
                    </button>
                    <a href={doc.officialText} target="_blank" rel="noreferrer" className="academy-ext-link">
                      Texte officiel <ExternalLink size={12} />
                    </a>
                  </div>
                )
              })()}
            </div>
          )}

          <div className="academy-quiz-actions">
            {!checked ? (
              <button
                type="button"
                className="academy-btn academy-btn-primary"
                disabled={pickedIndex === null}
                onClick={checkAnswer}
              >
                <CheckCircle2 size={15} /> Valider ma réponse
              </button>
            ) : (
              <button type="button" className="academy-btn academy-btn-primary" onClick={goNext}>
                {currentIndex + 1 >= session.length ? 'Voir le bilan' : 'Question suivante'} <ChevronRight size={15} />
              </button>
            )}
          </div>
        </article>
      )}

      {phase === 'summary' && (
        <section className="academy-summary-view">
          <div className="academy-summary-hero">
            <Award size={28} />
            <span className="academy-kicker">SÉRIE TERMINÉE</span>
            <h3>
              {summary.correct} / {summary.total} ({summary.percent} %)
            </h3>
            <p>
              {mistakeItems.length === 0
                ? 'Sans faute sur cette série. Vos résultats ont été enregistrés dans votre suivi.'
                : `${mistakeItems.length} erreur${mistakeItems.length > 1 ? 's' : ''} relevée${mistakeItems.length > 1 ? 's' : ''}. Relisez chaque correction ci-dessous ou relancez uniquement vos erreurs.`}
            </p>
            <div className="academy-actions-row">
              {mistakeItems.length > 0 && (
                <button
                  type="button"
                  className="academy-btn academy-btn-primary"
                  onClick={() => launchSession(summary.wrongIds)}
                >
                  <RotateCcw size={14} /> Réviser uniquement mes {mistakeItems.length} erreur
                  {mistakeItems.length > 1 ? 's' : ''}
                </button>
              )}
              <button type="button" className="academy-btn" onClick={() => launchSession()}>
                Nouvelle série identique
              </button>
              <button type="button" className="academy-btn" onClick={() => setPhase('setup')}>
                Changer les réglages
              </button>
            </div>
          </div>

          <div className="academy-review-section">
            <div className="academy-panel-head">
              <h3>Révision des questions</h3>
              {mistakeItems.length > 0 && (
                <label className="academy-checkbox">
                  <input
                    type="checkbox"
                    checked={reviewOnlyMistakes}
                    onChange={(event) => setReviewOnlyMistakes(event.target.checked)}
                  />
                  Afficher uniquement mes erreurs ({mistakeItems.length})
                </label>
              )}
            </div>

            <div className="academy-review-list">
              {(reviewOnlyMistakes ? mistakeItems : session).map((item, idx) => {
                const picked = selections[item.question.id]
                const ok = picked === item.answerIndex
                const doc = legalDocuments.find((d) => d.id === item.question.documentId)
                return (
                  <article key={item.question.id} className={`academy-review-item ${ok ? 'is-correct' : 'is-wrong'}`}>
                    <div className="academy-review-top">
                      <span className="academy-pill">{item.question.matter}</span>
                      <span className={`academy-status-tag ${ok ? 'is-ok' : 'is-err'}`}>
                        {ok ? 'Correct' : 'À revoir'}
                      </span>
                    </div>
                    <h4>
                      {idx + 1}. {item.question.prompt}
                    </h4>
                    <p className="academy-review-picked">
                      <strong>Votre réponse :</strong> {picked !== undefined ? item.choices[picked] : 'Aucune réponse'}
                    </p>
                    {!ok && (
                      <p className="academy-review-answer">
                        <strong>Réponse attendue :</strong> {item.choices[item.answerIndex]}
                      </p>
                    )}
                    <p className="academy-review-expl">{item.question.explanation}</p>
                    {doc && (
                      <div className="academy-explanation-links">
                        <button type="button" className="academy-link-btn" onClick={() => navigate('droit', doc.id)}>
                          {doc.title}
                          {item.question.article ? ` · ${item.question.article}` : ''} <ArrowUpRight size={13} />
                        </button>
                        <a href={doc.officialText} target="_blank" rel="noreferrer" className="academy-ext-link">
                          Source officielle <ExternalLink size={12} />
                        </a>
                      </div>
                    )}
                  </article>
                )
              })}
            </div>
          </div>
        </section>
      )}
    </div>
  )
}

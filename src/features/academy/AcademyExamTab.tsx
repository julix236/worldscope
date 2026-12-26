import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import {
  ArrowUpRight,
  Award,
  ChevronLeft,
  ChevronRight,
  Clock3,
  ExternalLink,
  Flag,
  Play,
  RotateCcw,
  Send,
} from 'lucide-react'
import { formatDateTime } from '../../lib/format'
import { navigate } from '../../lib/router'
import { readStored, writeStored } from '../../lib/storage'
import { legalDocuments, legalMatters, type LegalMatter } from '../law/legalLibrary'
import { academyQuestions } from './academyData'
import {
  buildQuizSession,
  EXAM_STORAGE_KEY,
  gradeExam,
  restoreExam,
  type ExamDraft,
  type ShuffledQuestion,
} from './academyEngine'
import type { AcademyStore } from './useAcademyStore'

const formatClock = (seconds: number) => {
  const safe = Math.max(0, seconds)
  const mins = Math.floor(safe / 60)
  const secs = safe % 60
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`
}

const secondsUntil = (deadline: number) => Math.max(0, Math.ceil((deadline - Date.now()) / 1000))

export function AcademyExamTab({ store, initialMatter }: { store: AcademyStore; initialMatter?: LegalMatter | '' }) {
  const { data, recordExamCompletion } = store

  const [saved] = useState(() => restoreExam(readStored<unknown>(EXAM_STORAGE_KEY, null), academyQuestions))
  const [matterScope, setMatterScope] = useState<LegalMatter | ''>(saved?.matter ?? initialMatter ?? '')
  const [questionCount, setQuestionCount] = useState<number>(15)
  const [durationMinutes, setDurationMinutes] = useState<number>(15)

  const [phase, setPhase] = useState<'setup' | 'running' | 'graded'>(saved ? 'running' : 'setup')
  const [items, setItems] = useState<ShuffledQuestion[]>(saved?.items ?? [])
  const [currentIndex, setCurrentIndex] = useState(saved?.currentIndex ?? 0)
  const [selections, setSelections] = useState<Record<string, number>>(saved?.selections ?? {})
  const [flagged, setFlagged] = useState<Record<string, boolean>>(saved?.flagged ?? {})
  const [deadline, setDeadline] = useState(saved?.deadline ?? 0)
  const [remainingSeconds, setRemainingSeconds] = useState(() => (saved ? secondsUntil(saved.deadline) : 0))
  const [totalDurationSeconds, setTotalDurationSeconds] = useState(saved?.durationSeconds ?? 0)
  const [elapsedSeconds, setElapsedSeconds] = useState(0)
  const [onlyErrorsInCorrection, setOnlyErrorsInCorrection] = useState(false)
  const [confirmSubmit, setConfirmSubmit] = useState(false)

  const poolSize = useMemo(
    () => academyQuestions.filter((q) => !matterScope || q.matter === matterScope).length,
    [matterScope],
  )

  const effectiveCount = Math.min(questionCount, poolSize)

  const finishExam = useCallback(
    (examItems: ShuffledQuestion[], examSelections: Record<string, number>, durationSec: number, leftSec: number) => {
      const graded = gradeExam(examItems, examSelections)
      const spent = Math.max(1, durationSec - Math.max(0, leftSec))
      setElapsedSeconds(spent)
      setPhase('graded')
      setConfirmSubmit(false)
      writeStored(EXAM_STORAGE_KEY, null)
      recordExamCompletion(
        {
          matter: matterScope || 'Général',
          correct: graded.correct,
          total: graded.total,
          scoreOn20: graded.scoreOn20,
          mention: graded.mention,
          elapsedSeconds: spent,
          durationSeconds: durationSec,
        },
        examItems.map((item) => ({
          questionId: item.question.id,
          correct: examSelections[item.question.id] === item.answerIndex,
        })),
      )
    },
    [matterScope, recordExamCompletion],
  )

  const latestRef = useRef({ items, selections, totalDurationSeconds, finishExam })
  useEffect(() => {
    latestRef.current = { items, selections, totalDurationSeconds, finishExam }
  }, [items, selections, totalDurationSeconds, finishExam])

  useEffect(() => {
    if (phase !== 'running') return
    const timer = window.setInterval(() => {
      const left = secondsUntil(deadline)
      setRemainingSeconds(left)
      if (left > 0) return
      window.clearInterval(timer)
      const snap = latestRef.current
      snap.finishExam(snap.items, snap.selections, snap.totalDurationSeconds, 0)
    }, 1000)
    return () => window.clearInterval(timer)
  }, [phase, deadline])

  useEffect(() => {
    if (phase !== 'running') return
    writeStored<ExamDraft>(EXAM_STORAGE_KEY, {
      matter: matterScope,
      items: items.map((item) => ({ id: item.question.id, order: item.originalIndices })),
      selections,
      flagged,
      currentIndex,
      durationSeconds: totalDurationSeconds,
      deadline,
    })
  }, [phase, matterScope, items, selections, flagged, currentIndex, totalDurationSeconds, deadline])

  const startExam = () => {
    const chosen = buildQuizSession(academyQuestions, {
      matter: matterScope,
      count: effectiveCount,
    })
    if (!chosen.length) return
    const sec = durationMinutes * 60
    setItems(chosen)
    setCurrentIndex(0)
    setSelections({})
    setFlagged({})
    setTotalDurationSeconds(sec)
    setRemainingSeconds(sec)
    setDeadline(Date.now() + sec * 1000)
    setElapsedSeconds(0)
    setOnlyErrorsInCorrection(false)
    setPhase('running')
  }

  const currentItem = items[currentIndex]
  const answeredCount = Object.keys(selections).length
  const unanswered = items.length - answeredCount
  const submit = () => finishExam(items, selections, totalDurationSeconds, secondsUntil(deadline))
  const result = useMemo(() => gradeExam(items, selections), [items, selections])

  return (
    <div className="academy-view">
      <header className="academy-view-head">
        <div>
          <span className="academy-kicker">ÉVALUATION CHRONOMÉTRÉE · BARÈME UNIVERSITAIRE /20</span>
          <h2>Mode examen</h2>
          <p>
            Conditions d’épreuve : aucune correction n’apparaît avant le rendu final. La copie est corrigée
            automatiquement à la fin du temps imparti.
          </p>
        </div>
        {phase === 'running' && (
          <div className={`academy-exam-timer ${remainingSeconds <= 60 ? 'is-urgent' : ''}`} role="timer">
            <Clock3 size={15} />
            <strong>{formatClock(remainingSeconds)}</strong>
          </div>
        )}
      </header>

      {phase === 'setup' && (
        <>
          <section className="academy-setup-card">
            <div className="academy-setup-grid">
              <label>
                Périmètre de l’épreuve
                <select
                  className="academy-select"
                  value={matterScope}
                  onChange={(event) => setMatterScope(event.target.value as LegalMatter | '')}
                >
                  <option value="">Examen général — toutes les matières ({academyQuestions.length} QCM)</option>
                  {legalMatters.map((matter) => (
                    <option key={matter} value={matter}>
                      {matter} ({academyQuestions.filter((q) => q.matter === matter).length} QCM)
                    </option>
                  ))}
                </select>
              </label>

              <label>
                Nombre de questions
                <select
                  className="academy-select"
                  value={questionCount}
                  onChange={(event) => setQuestionCount(Number(event.target.value))}
                >
                  {[10, 15, 20, 30].map((n) => (
                    <option key={n} value={n}>
                      {Math.min(n, poolSize)} questions{n > poolSize ? ` (max matière : ${poolSize})` : ''}
                    </option>
                  ))}
                </select>
              </label>

              <label>
                Durée impartie
                <select
                  className="academy-select"
                  value={durationMinutes}
                  onChange={(event) => setDurationMinutes(Number(event.target.value))}
                >
                  {[5, 10, 15, 20, 30].map((m) => (
                    <option key={m} value={m}>
                      {m} minutes
                    </option>
                  ))}
                </select>
              </label>
            </div>

            <div className="academy-setup-footer">
              <span className="academy-mono-muted">
                Épreuve de {effectiveCount} questions en {durationMinutes} min · Note sur 20 et mention
              </span>
              <button
                type="button"
                className="academy-btn academy-btn-primary"
                disabled={effectiveCount === 0}
                onClick={startExam}
              >
                <Play size={14} /> Commencer l’examen
              </button>
            </div>
          </section>

          {data.examHistory.length > 0 && (
            <section className="academy-panel">
              <div className="academy-panel-head">
                <div>
                  <span className="academy-kicker">HISTORIQUE DES COPIES</span>
                  <h3>Vos examens précédents</h3>
                </div>
              </div>
              <div className="academy-exam-summary-list">
                {data.examHistory.slice(0, 8).map((record) => (
                  <article key={record.id} className="academy-exam-summary-row">
                    <div>
                      <strong>{record.matter}</strong>
                      <span>
                        {formatDateTime(record.at)} · temps : {formatClock(record.elapsedSeconds)} /{' '}
                        {formatClock(record.durationSeconds)}
                      </span>
                    </div>
                    <div className="academy-exam-summary-score">
                      <strong>{record.scoreOn20} / 20</strong>
                      <span>
                        {record.mention} ({record.correct}/{record.total})
                      </span>
                    </div>
                  </article>
                ))}
              </div>
            </section>
          )}
        </>
      )}

      {phase === 'running' && currentItem && (
        <div className="academy-exam-layout">
          <article className="academy-quiz-card">
            <div className="academy-quiz-head">
              <div className="academy-tag-row">
                <span className="academy-pill">{currentItem.question.matter}</span>
                <span className="academy-pill">{currentItem.question.difficulty}</span>
              </div>
              <button
                type="button"
                className={`academy-btn academy-btn-sm ${flagged[currentItem.question.id] ? 'is-flagged' : ''}`}
                onClick={() =>
                  setFlagged((prev) => ({
                    ...prev,
                    [currentItem.question.id]: !prev[currentItem.question.id],
                  }))
                }
              >
                <Flag size={13} />
                {flagged[currentItem.question.id] ? 'Marquée à revoir' : 'Marquer à revoir'}
              </button>
            </div>

            <h3>
              Question {currentIndex + 1}. {currentItem.question.prompt}
            </h3>

            <div className="academy-choices" role="radiogroup" aria-label="Réponses de l’examen">
              {currentItem.choices.map((choice, index) => {
                const selected = selections[currentItem.question.id] === index
                return (
                  <button
                    key={`${currentItem.question.id}-${index}`}
                    type="button"
                    className={`academy-choice-btn ${selected ? 'is-selected' : ''}`}
                    onClick={() => setSelections((prev) => ({ ...prev, [currentItem.question.id]: index }))}
                  >
                    <span className="academy-choice-letter">{String.fromCharCode(65 + index)}</span>
                    <span className="academy-choice-text">{choice}</span>
                  </button>
                )
              })}
            </div>

            <div className="academy-exam-nav">
              <button
                type="button"
                className="academy-btn"
                disabled={currentIndex === 0}
                onClick={() => setCurrentIndex((i) => Math.max(0, i - 1))}
              >
                <ChevronLeft size={14} /> Précédente
              </button>
              <button
                type="button"
                className="academy-btn"
                disabled={currentIndex + 1 >= items.length}
                onClick={() => setCurrentIndex((i) => Math.min(items.length - 1, i + 1))}
              >
                Suivante <ChevronRight size={14} />
              </button>
            </div>
          </article>

          <aside className="academy-exam-sidebar">
            <div className="academy-panel">
              <span className="academy-kicker">FEUILLE DE COPIE</span>
              <p className="academy-mono-muted">
                {answeredCount} / {items.length} répondues
              </p>
              <div className="academy-exam-palette" role="navigation" aria-label="Navigation questions">
                {items.map((item, idx) => {
                  const isAnswered = selections[item.question.id] !== undefined
                  const isFlagged = Boolean(flagged[item.question.id])
                  return (
                    <button
                      key={item.question.id}
                      type="button"
                      className={`academy-palette-btn ${idx === currentIndex ? 'is-current' : ''} ${
                        isAnswered ? 'is-answered' : ''
                      } ${isFlagged ? 'is-flagged' : ''}`}
                      onClick={() => setCurrentIndex(idx)}
                      aria-label={`Aller à la question ${idx + 1}`}
                    >
                      {idx + 1}
                    </button>
                  )
                })}
              </div>
              {confirmSubmit && unanswered > 0 ? (
                <div role="alertdialog" aria-label="Copie incomplète" aria-describedby="exam-incomplete">
                  <p id="exam-incomplete">
                    {unanswered} question{unanswered > 1 ? 's' : ''} sans réponse, comptée{unanswered > 1 ? 's' : ''}{' '}
                    comme fausse{unanswered > 1 ? 's' : ''}. Rendre la copie quand même ?
                  </p>
                  <div className="academy-actions-row">
                    <button type="button" className="academy-btn" autoFocus onClick={() => setConfirmSubmit(false)}>
                      Continuer l’examen
                    </button>
                    <button type="button" className="academy-btn is-danger" onClick={submit}>
                      Rendre la copie incomplète
                    </button>
                  </div>
                </div>
              ) : (
                <button
                  type="button"
                  className="academy-btn academy-btn-primary academy-btn-full"
                  onClick={() => (unanswered > 0 ? setConfirmSubmit(true) : submit())}
                >
                  <Send size={14} /> Rendre la copie
                </button>
              )}
            </div>
          </aside>
        </div>
      )}

      {phase === 'graded' && (
        <section className="academy-summary-view">
          <div className="academy-summary-hero">
            <Award size={30} />
            <span className="academy-kicker">COPIE CORRIGÉE</span>
            <h3>
              {result.scoreOn20} / 20 · {result.mention}
            </h3>
            <p>
              {result.correct} bonnes réponses sur {result.total} ({result.percent} %) · Temps utilisé :{' '}
              {formatClock(elapsedSeconds)} / {formatClock(totalDurationSeconds)}.
            </p>
            <div className="academy-actions-row">
              <button type="button" className="academy-btn academy-btn-primary" onClick={startExam}>
                <RotateCcw size={14} /> Nouvel examen
              </button>
              <button type="button" className="academy-btn" onClick={() => setPhase('setup')}>
                Modifier la configuration
              </button>
            </div>
          </div>

          {result.byMatter.length > 1 && (
            <section className="academy-panel">
              <h3>Ventilation par matière</h3>
              <div className="academy-exam-breakdown">
                {result.byMatter.map((row) => (
                  <div key={row.matter} className="academy-breakdown-row">
                    <span>{row.matter}</span>
                    <div className="academy-bar" aria-hidden="true">
                      <div className="academy-bar-fill" style={{ width: `${row.percent}%` }} />
                    </div>
                    <strong className="academy-mono-badge">
                      {row.correct}/{row.total} ({row.percent} %)
                    </strong>
                  </div>
                ))}
              </div>
            </section>
          )}

          <div className="academy-review-section">
            <div className="academy-panel-head">
              <h3>Correction détaillée de la copie</h3>
              {result.wrongIds.length > 0 && (
                <label className="academy-checkbox">
                  <input
                    type="checkbox"
                    checked={onlyErrorsInCorrection}
                    onChange={(event) => setOnlyErrorsInCorrection(event.target.checked)}
                  />
                  Afficher uniquement mes erreurs ({result.wrongIds.length})
                </label>
              )}
            </div>

            <div className="academy-review-list">
              {items
                .filter((item) => !onlyErrorsInCorrection || selections[item.question.id] !== item.answerIndex)
                .map((item, idx) => {
                  const picked = selections[item.question.id]
                  const ok = picked === item.answerIndex
                  const doc = legalDocuments.find((d) => d.id === item.question.documentId)
                  return (
                    <article key={item.question.id} className={`academy-review-item ${ok ? 'is-correct' : 'is-wrong'}`}>
                      <div className="academy-review-top">
                        <span className="academy-pill">{item.question.matter}</span>
                        <span className={`academy-status-tag ${ok ? 'is-ok' : 'is-err'}`}>
                          {ok ? 'Correct' : 'Incorrect'}
                        </span>
                      </div>
                      <h4>
                        {idx + 1}. {item.question.prompt}
                      </h4>
                      <p className="academy-review-picked">
                        <strong>Votre réponse :</strong> {picked !== undefined ? item.choices[picked] : 'Non répondue'}
                      </p>
                      {!ok && (
                        <p className="academy-review-answer">
                          <strong>Réponse exacte :</strong> {item.choices[item.answerIndex]}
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
                            Texte officiel <ExternalLink size={12} />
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

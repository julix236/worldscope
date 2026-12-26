import { useMemo, useState } from 'react'
import { BookA, BookOpenText, Brain, Check, CheckCircle2, ChevronRight, Clock3, Lightbulb } from 'lucide-react'
import { navigate } from '../../lib/router'
import { legalDocuments, type LegalMatter } from '../law/legalLibrary'
import { academyQuestions, learningPaths, type LearningPathStep } from './academyData'
import { computeMatterMastery } from './academyEngine'
import type { AcademyStore } from './useAcademyStore'

const stepIcon: Record<LearningPathStep['kind'], typeof BookOpenText> = {
  fiches: BookOpenText,
  glossaire: BookA,
  flashcards: Brain,
  qcm: CheckCircle2,
  cas: Lightbulb,
}

export function AcademyPathsTab({ store, initialMatter }: { store: AcademyStore; initialMatter?: LegalMatter | '' }) {
  const { data, allCards, toggleStepCompleted } = store
  const [selectedMatter, setSelectedMatter] = useState<LegalMatter | ''>(initialMatter ?? '')

  const masteryByMatter = useMemo(() => {
    const map = new Map<LegalMatter, ReturnType<typeof computeMatterMastery>[number]>()
    for (const item of computeMatterMastery(data, allCards)) map.set(item.matter, item)
    return map
  }, [data, allCards])

  const visiblePaths = useMemo(
    () => (selectedMatter ? learningPaths.filter((p) => p.matter === selectedMatter) : learningPaths),
    [selectedMatter],
  )

  const isStepAutoDone = (matter: LegalMatter, step: LearningPathStep): boolean => {
    if (data.completedSteps.includes(step.id)) return true
    const m = masteryByMatter.get(matter)
    if (!m) return false
    if (step.kind === 'flashcards') {
      const target = Math.min(step.targetCount ?? 4, m.cardsTotal)
      return target > 0 && m.cardsReviewed >= target
    }
    if (step.kind === 'qcm') {
      const answeredInMatter = academyQuestions.filter(
        (q) => q.matter === matter && Boolean(data.questionStats[q.id]),
      ).length
      return answeredInMatter >= (step.targetCount ?? 6)
    }
    return false
  }

  return (
    <div className="academy-view">
      <header className="academy-view-head">
        <div>
          <span className="academy-kicker">PROGRESSION GUIDÉE</span>
          <h2>Parcours d’apprentissage par matière</h2>
          <p>
            Chaque parcours suit un ordre universitaire : lecture des textes, vocabulaire juridique, ancrage par
            flashcards, vérification au QCM et mise en situation sur cas réels et fictifs.
          </p>
        </div>
        <select
          aria-label="Filtrer les parcours par matière"
          className="academy-select"
          value={selectedMatter}
          onChange={(event) => setSelectedMatter(event.target.value as LegalMatter | '')}
        >
          <option value="">Toutes les matières ({learningPaths.length})</option>
          {learningPaths.map((path) => (
            <option key={path.id} value={path.matter}>
              {path.matter}
            </option>
          ))}
        </select>
      </header>

      <div className="academy-path-list">
        {visiblePaths.map((path) => {
          const completedCount = path.steps.filter((step) => isStepAutoDone(path.matter, step)).length
          const percent = Math.round((completedCount / path.steps.length) * 100)
          const matterDocs = path.documentIds
            .map((id) => legalDocuments.find((d) => d.id === id))
            .filter((d): d is NonNullable<typeof d> => Boolean(d))

          return (
            <article key={path.id} className="academy-path-card">
              <div className="academy-path-head">
                <div>
                  <span className="academy-pill">{path.levelLabel}</span>
                  <h3>{path.matter}</h3>
                  <p>{path.summary}</p>
                </div>
                <div className="academy-path-progress">
                  <span className="academy-mono-badge">{percent} %</span>
                  <small>
                    <Clock3 size={12} /> ~{path.estimatedMinutes} min · {completedCount}/{path.steps.length} étapes
                  </small>
                </div>
              </div>

              <div className="academy-bar" aria-hidden="true">
                <div className="academy-bar-fill" style={{ width: `${percent}%` }} />
              </div>

              <div className="academy-path-objectives">
                <strong>Objectifs pédagogiques</strong>
                <ul>
                  {path.objectives.map((obj) => (
                    <li key={obj}>{obj}</li>
                  ))}
                </ul>
              </div>

              <ol className="academy-path-steps">
                {path.steps.map((step, index) => {
                  const Icon = stepIcon[step.kind]
                  const done = isStepAutoDone(path.matter, step)
                  const manual = data.completedSteps.includes(step.id)
                  return (
                    <li key={step.id} className={done ? 'is-done' : ''}>
                      <button
                        type="button"
                        className="academy-step-check"
                        onClick={() => toggleStepCompleted(step.id, `${path.matter} · ${step.title}`)}
                        aria-pressed={manual}
                        title={manual ? 'Marquer comme non validée' : 'Marquer cette étape comme validée'}
                      >
                        {done ? <Check size={13} /> : <span>{index + 1}</span>}
                      </button>
                      <div className="academy-step-body">
                        <div className="academy-step-title">
                          <Icon size={14} />
                          <strong>{step.title}</strong>
                        </div>
                        <p>{step.description}</p>
                      </div>
                      <button
                        type="button"
                        className="academy-btn academy-btn-sm"
                        onClick={() => navigate('academy', step.kind, { matiere: path.matter })}
                      >
                        Ouvrir <ChevronRight size={13} />
                      </button>
                    </li>
                  )
                })}
              </ol>

              <footer className="academy-path-footer">
                <span>Textes de référence :</span>
                <div className="academy-tag-row">
                  {matterDocs.map((doc) => (
                    <button
                      key={doc.id}
                      type="button"
                      className="academy-doc-chip"
                      onClick={() => navigate('droit', doc.id)}
                    >
                      {doc.title}
                    </button>
                  ))}
                </div>
              </footer>
            </article>
          )
        })}
      </div>
    </div>
  )
}

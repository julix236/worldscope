import { useCallback, useMemo } from 'react'
import { useStored } from '../../lib/storage'
import type { LegalMatter } from '../law/legalLibrary'
import type { AcademyDifficulty } from './academyQuestions'
import {
  ACADEMY_STORAGE_KEY,
  computeNextSchedule,
  emptyAcademyData,
  getAllStudyCards,
  normalizeAcademyData,
  toDayKey,
  type AcademyData,
  type CustomCard,
  type ExamRecord,
  type ReviewGrade,
  type StudyCard,
} from './academyEngine'

const nowIso = () => new Date().toISOString()

function recordActivity(activityByDay: Record<string, number>, count = 1): Record<string, number> {
  const key = toDayKey()
  return { ...activityByDay, [key]: (activityByDay[key] ?? 0) + count }
}

function prependHistory(history: AcademyData['history'], label: string, detail: string) {
  return [
    { id: `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`, label, detail, at: nowIso() },
    ...history,
  ].slice(0, 120)
}

export function useAcademyStore() {
  const [rawData, setRawData] = useStored<AcademyData>(ACADEMY_STORAGE_KEY, emptyAcademyData)

  const data = useMemo(() => normalizeAcademyData(rawData), [rawData])
  const allCards = useMemo(() => getAllStudyCards(data.customCards), [data.customCards])

  const update = useCallback(
    (updater: (current: AcademyData) => AcademyData) => {
      setRawData((current) => updater(normalizeAcademyData(current)))
    },
    [setRawData],
  )

  const gradeCard = useCallback(
    (card: StudyCard, grade: ReviewGrade) => {
      update((current) => {
        const next = computeNextSchedule(current.schedule[card.id], grade)
        const gradeText = grade === 'again' ? 'À revoir (1 j)' : `prochaine révision dans ${next.intervalDays} j`
        return {
          ...current,
          schedule: { ...current.schedule, [card.id]: next },
          activityByDay: recordActivity(current.activityByDay, 1),
          history: prependHistory(
            current.history,
            'Flashcard révisée',
            `${card.document?.title ?? card.matter} · ${card.label} · ${gradeText}`,
          ),
        }
      })
    },
    [update],
  )

  const recordQuestionResult = useCallback(
    (questionId: string, correct: boolean) => {
      update((current) => {
        const prev = current.questionStats[questionId] ?? {
          attempts: 0,
          correct: 0,
          lastCorrect: false,
          lastAt: nowIso(),
        }
        return {
          ...current,
          questionStats: {
            ...current.questionStats,
            [questionId]: {
              attempts: prev.attempts + 1,
              correct: prev.correct + (correct ? 1 : 0),
              lastCorrect: correct,
              lastAt: nowIso(),
            },
          },
          activityByDay: recordActivity(current.activityByDay, 1),
        }
      })
    },
    [update],
  )

  const recordQuizCompletion = useCallback(
    (score: number, total: number, scopeLabel: string) => {
      update((current) => ({
        ...current,
        history: prependHistory(
          current.history,
          'QCM terminé',
          `${score} / ${total} réponses correctes · ${scopeLabel}`,
        ),
      }))
    },
    [update],
  )

  const recordExamCompletion = useCallback(
    (record: Omit<ExamRecord, 'id' | 'at'>, questionResults: { questionId: string; correct: boolean }[]) => {
      update((current) => {
        const nextStats = { ...current.questionStats }
        const timestamp = nowIso()
        for (const item of questionResults) {
          const prev = nextStats[item.questionId] ?? {
            attempts: 0,
            correct: 0,
            lastCorrect: false,
            lastAt: timestamp,
          }
          nextStats[item.questionId] = {
            attempts: prev.attempts + 1,
            correct: prev.correct + (item.correct ? 1 : 0),
            lastCorrect: item.correct,
            lastAt: timestamp,
          }
        }
        const entry: ExamRecord = {
          ...record,
          id: `exam-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
          at: timestamp,
        }
        return {
          ...current,
          questionStats: nextStats,
          examHistory: [entry, ...current.examHistory].slice(0, 50),
          activityByDay: recordActivity(current.activityByDay, Math.max(1, questionResults.length)),
          history: prependHistory(
            current.history,
            'Examen chronométré',
            `${record.scoreOn20}/20 (${record.mention}) · ${record.correct}/${record.total} · ${record.matter}`,
          ),
        }
      })
    },
    [update],
  )

  const toggleFavorite = useCallback(
    (kind: 'favoriteDocs' | 'favoriteCards' | 'favoriteEvents', id: string, label: string) => {
      update((current) => {
        const exists = current[kind].includes(id)
        return {
          ...current,
          [kind]: exists ? current[kind].filter((item) => item !== id) : [...current[kind], id],
          history: prependHistory(current.history, exists ? 'Favori retiré' : 'Ajouté aux favoris', label),
        }
      })
    },
    [update],
  )

  const saveCustomCard = useCallback(
    (input: {
      id?: string
      matter: LegalMatter
      difficulty: AcademyDifficulty
      front: string
      back: string
      note?: string
      documentId?: string
    }) => {
      const timestamp = nowIso()
      update((current) => {
        const trimmedFront = input.front.trim()
        const trimmedBack = input.back.trim()
        if (!trimmedFront || !trimmedBack) return current

        if (input.id) {
          const updatedCards = current.customCards.map((card) =>
            card.id === input.id
              ? {
                  ...card,
                  matter: input.matter,
                  difficulty: input.difficulty,
                  front: trimmedFront,
                  back: trimmedBack,
                  note: input.note?.trim() || undefined,
                  documentId: input.documentId || undefined,
                  updatedAt: timestamp,
                }
              : card,
          )
          return {
            ...current,
            customCards: updatedCards,
            history: prependHistory(current.history, 'Carte personnelle modifiée', trimmedFront.slice(0, 72)),
          }
        }

        const created: CustomCard = {
          id: `custom-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
          matter: input.matter,
          difficulty: input.difficulty,
          front: trimmedFront,
          back: trimmedBack,
          note: input.note?.trim() || undefined,
          documentId: input.documentId || undefined,
          createdAt: timestamp,
          updatedAt: timestamp,
        }
        return {
          ...current,
          customCards: [created, ...current.customCards],
          activityByDay: recordActivity(current.activityByDay, 1),
          history: prependHistory(current.history, 'Carte personnelle créée', trimmedFront.slice(0, 72)),
        }
      })
    },
    [update],
  )

  const deleteCustomCard = useCallback(
    (cardId: string) => {
      update((current) => {
        const target = current.customCards.find((card) => card.id === cardId)
        const nextSchedule = { ...current.schedule }
        delete nextSchedule[cardId]
        return {
          ...current,
          customCards: current.customCards.filter((card) => card.id !== cardId),
          favoriteCards: current.favoriteCards.filter((id) => id !== cardId),
          schedule: nextSchedule,
          history: target
            ? prependHistory(current.history, 'Carte personnelle supprimée', target.front.slice(0, 72))
            : current.history,
        }
      })
    },
    [update],
  )

  const toggleStepCompleted = useCallback(
    (stepId: string, label: string) => {
      update((current) => {
        const exists = current.completedSteps.includes(stepId)
        return {
          ...current,
          completedSteps: exists
            ? current.completedSteps.filter((id) => id !== stepId)
            : [...current.completedSteps, stepId],
          activityByDay: exists ? current.activityByDay : recordActivity(current.activityByDay, 1),
          history: exists ? current.history : prependHistory(current.history, 'Étape de parcours validée', label),
        }
      })
    },
    [update],
  )

  const resetProgress = useCallback(() => {
    update((current) => ({
      ...current,
      schedule: {},
      history: [],
      activityByDay: {},
      questionStats: {},
      examHistory: [],
      completedSteps: [],
    }))
  }, [update])

  return {
    data,
    allCards,
    gradeCard,
    recordQuestionResult,
    recordQuizCompletion,
    recordExamCompletion,
    toggleFavorite,
    saveCustomCard,
    deleteCustomCard,
    toggleStepCompleted,
    resetProgress,
  }
}

export type AcademyStore = ReturnType<typeof useAcademyStore>

import { describe, expect, it } from 'vitest'
import { academyQuestions } from './academyQuestions'
import {
  buildActivityGrid,
  buildQuizSession,
  computeMatterMastery,
  computeNextSchedule,
  computeStreak,
  emptyAcademyData,
  examMention,
  formatSheetMarkdown,
  gradeExam,
  gradeQuizAnswers,
  identifyWeakPoints,
  isCardDue,
  normalizeAcademyData,
  officialStudyCards,
  restoreExam,
  shuffleQuestionChoices,
} from './academyEngine'
import { legalDocuments, legalMatters } from '../law/legalLibrary'

describe('Répétition espacée (SM-2) et compatibilité worldscope-academy-v1', () => {
  it('calcule les intervalles initiaux pour chaque note', () => {
    const now = Date.UTC(2026, 5, 1, 12, 0, 0)
    const again = computeNextSchedule(undefined, 'again', now)
    const hard = computeNextSchedule(undefined, 'hard', now)
    const good = computeNextSchedule(undefined, 'good', now)
    const easy = computeNextSchedule(undefined, 'easy', now)

    expect(again.repetitions).toBe(0)
    expect(again.intervalDays).toBe(1)
    expect(again.ease).toBe(2.3)

    expect(hard.repetitions).toBe(1)
    expect(hard.intervalDays).toBe(1)
    expect(hard.ease).toBe(2.35)

    expect(good.repetitions).toBe(1)
    expect(good.intervalDays).toBe(1)
    expect(good.ease).toBe(2.5)

    expect(easy.repetitions).toBe(1)
    expect(easy.intervalDays).toBe(3)
    expect(easy.ease).toBe(2.65)
    expect(Date.parse(easy.dueAt)).toBe(now + 3 * 86_400_000)
  })

  it('augmente les intervalles sur des révisions réussies et borne ease >= 1.3', () => {
    const t0 = Date.UTC(2026, 5, 1)
    const r1 = computeNextSchedule(undefined, 'good', t0)
    const r2 = computeNextSchedule(r1, 'good', t0 + 86_400_000)
    const r3 = computeNextSchedule(r2, 'good', t0 + 4 * 86_400_000)

    expect(r1.intervalDays).toBe(1)
    expect(r2.intervalDays).toBe(3)
    expect(r3.intervalDays).toBe(8)
    expect(r3.repetitions).toBe(3)

    let failed = r3
    for (let i = 0; i < 12; i += 1) {
      failed = computeNextSchedule(failed, 'again', t0)
    }
    expect(failed.repetitions).toBe(0)
    expect(failed.intervalDays).toBe(1)
    expect(failed.ease).toBe(1.3)
  })

  it('détecte correctement si une carte est due', () => {
    const now = Date.UTC(2026, 5, 10)
    expect(isCardDue(undefined, now)).toBe(true)
    expect(
      isCardDue(
        { repetitions: 1, intervalDays: 3, ease: 2.5, dueAt: new Date(now - 1000).toISOString(), lastGrade: 'good' },
        now,
      ),
    ).toBe(true)
    expect(
      isCardDue(
        { repetitions: 1, intervalDays: 3, ease: 2.5, dueAt: new Date(now + 60_000).toISOString(), lastGrade: 'good' },
        now,
      ),
    ).toBe(false)
  })

  it('préserve intégralement les anciennes données worldscope-academy-v1 et dérive activityByDay', () => {
    const legacy = {
      schedule: {
        'un-charter::Article 1': {
          repetitions: 2,
          intervalDays: 3,
          ease: 2.5,
          dueAt: '2026-06-15T10:00:00.000Z',
          lastGrade: 'good' as const,
        },
      },
      history: [
        { id: 'h1', label: 'Flashcard révisée', detail: 'Charte', at: '2026-06-10T09:00:00.000Z' },
        { id: 'h2', label: 'QCM terminé', detail: '8/10', at: '2026-06-10T11:00:00.000Z' },
        { id: 'h3', label: 'Flashcard révisée', detail: 'CNUDM', at: '2026-06-11T10:00:00.000Z' },
      ],
      favoriteDocs: ['un-charter'],
      favoriteCards: ['un-charter::Article 1'],
      favoriteEvents: ['ev-1'],
    }

    const normalized = normalizeAcademyData(legacy)
    expect(normalized.schedule['un-charter::Article 1'].repetitions).toBe(2)
    expect(normalized.favoriteDocs).toEqual(['un-charter'])
    expect(normalized.favoriteCards).toEqual(['un-charter::Article 1'])
    expect(normalized.favoriteEvents).toEqual(['ev-1'])
    expect(normalized.customCards).toEqual([])
    expect(normalized.examHistory).toEqual([])
    expect(Object.values(normalized.activityByDay).reduce((a, b) => a + b, 0)).toBe(3)
  })
})

describe('Mélange des réponses, notation QCM et mode examen', () => {
  it('mélange les choix tout en conservant exactement le texte de la bonne réponse', () => {
    let seed = 42
    const deterministicRng = () => {
      seed = (seed * 1664525 + 1013904223) % 4294967296
      return seed / 4294967296
    }

    let movedCount = 0
    for (const q of academyQuestions) {
      const shuffled = shuffleQuestionChoices(q, deterministicRng)
      expect(shuffled.choices).toHaveLength(q.choices.length)
      expect(shuffled.answerIndex).toBeGreaterThanOrEqual(0)
      expect(shuffled.answerIndex).toBeLessThan(q.choices.length)
      expect(shuffled.choices[shuffled.answerIndex]).toBe(q.choices[q.answer])
      expect([...shuffled.choices].sort()).toEqual([...q.choices].sort())
      if (shuffled.answerIndex !== q.answer) movedCount += 1
    }
    expect(movedCount).toBeGreaterThan(20)
  })

  it('note correctement un QCM et identifie les erreurs', () => {
    const session = buildQuizSession(academyQuestions, { count: 4 }, () => 0.3)
    const selections: Record<string, number> = {
      [session[0].question.id]: session[0].answerIndex,
      [session[1].question.id]: (session[1].answerIndex + 1) % session[1].choices.length,
      [session[2].question.id]: session[2].answerIndex,
      [session[3].question.id]: session[3].answerIndex,
    }
    const result = gradeQuizAnswers(session, selections)
    expect(result.correct).toBe(3)
    expect(result.total).toBe(4)
    expect(result.percent).toBe(75)
    expect(result.wrongIds).toEqual([session[1].question.id])
  })

  it('calcule la note sur 20, les mentions et la ventilation par matière en mode examen', () => {
    const sample = academyQuestions.slice(0, 20).map((q) => shuffleQuestionChoices(q, () => 0.4))
    const selections: Record<string, number> = {}
    sample.forEach((item, index) => {
      selections[item.question.id] = index < 15 ? item.answerIndex : (item.answerIndex + 1) % item.choices.length
    })

    const graded = gradeExam(sample, selections)
    expect(graded.correct).toBe(15)
    expect(graded.total).toBe(20)
    expect(graded.percent).toBe(75)
    expect(graded.scoreOn20).toBe(15)
    expect(graded.mention).toBe('Bien')
    expect(graded.byMatter.reduce((sum, row) => sum + row.total, 0)).toBe(20)

    expect(examMention(17)).toBe('Très bien')
    expect(examMention(14)).toBe('Bien')
    expect(examMention(12.5)).toBe('Assez bien')
    expect(examMention(10)).toBe('Passable')
    expect(examMention(9.5)).toBe('Insuffisant')
  })
})

describe('Série de jours (streak), activité hebdomadaire et maîtrise', () => {
  it('calcule la série courante et le record lorsque le jour courant est actif', () => {
    const activity = {
      '2026-05-01': 2,
      '2026-05-02': 1,
      '2026-05-03': 4,
      '2026-05-04': 1,
      '2026-05-05': 3,
      '2026-05-09': 2,
      '2026-05-10': 5,
    }
    const streak = computeStreak(activity, '2026-05-10')
    expect(streak.activeToday).toBe(true)
    expect(streak.current).toBe(2)
    expect(streak.best).toBe(5)
    expect(streak.totalActiveDays).toBe(7)
    expect(streak.totalActions).toBe(18)
  })

  it('maintient la série si actif hier mais pas encore aujourd’hui, et la remet à 0 après un jour manqué', () => {
    const activity = {
      '2026-05-08': 1,
      '2026-05-09': 3,
    }
    const stillAlive = computeStreak(activity, '2026-05-10')
    expect(stillAlive.activeToday).toBe(false)
    expect(stillAlive.current).toBe(2)
    expect(stillAlive.best).toBe(2)

    const broken = computeStreak(activity, '2026-05-11')
    expect(broken.current).toBe(0)
    expect(broken.best).toBe(2)
  })

  it('construit une grille d’activité ordonnée sur N semaines', () => {
    const grid = buildActivityGrid({ '2026-05-10': 12, '2026-05-09': 3 }, 10, '2026-05-10')
    expect(grid).toHaveLength(70)
    expect(grid[69]).toEqual({ dayKey: '2026-05-10', count: 12, level: 4 })
    expect(grid[68]).toEqual({ dayKey: '2026-05-09', count: 3, level: 2 })
    expect(grid[0].count).toBe(0)
  })

  it('calcule la maîtrise par matière et remonte les points faibles prioritaires', () => {
    const data = {
      ...emptyAcademyData,
      questionStats: {
        'q-unc-los': { attempts: 2, correct: 0, lastCorrect: false, lastAt: '2026-05-10T10:00:00Z' },
        'q-mer-territorial-sea': { attempts: 1, correct: 0, lastCorrect: false, lastAt: '2026-05-10T10:01:00Z' },
      },
    }
    const mastery = computeMatterMastery(data, officialStudyCards)
    const weak = identifyWeakPoints(data, mastery, 3)
    expect(mastery).toHaveLength(legalMatters.length)
    expect(weak[0].matter).toBe('Droit de la mer')
    expect(weak[0].failedQuestions).toBe(2)
  })

  it('formate proprement une fiche juridique en Markdown sourcé', () => {
    const md = formatSheetMarkdown(legalDocuments[0])
    expect(md).toContain(legalDocuments[0].title)
    expect(md).toContain(legalDocuments[0].officialText)
    expect(md).toContain(legalDocuments[0].importantArticles[0].article)
  })
})

describe('Reprise d’un examen en cours', () => {
  const items = buildQuizSession(academyQuestions, { count: 3 })
  const draft = {
    matter: '',
    items: items.map((item) => ({ id: item.question.id, order: item.originalIndices })),
    selections: { [items[0].question.id]: 2 },
    flagged: {},
    currentIndex: 1,
    durationSeconds: 900,
    deadline: 1_800_000_000_000,
  }

  it('retrouve questions, ordre des réponses, sélections et échéance après rechargement', () => {
    const restored = restoreExam(JSON.parse(JSON.stringify(draft)), academyQuestions)
    expect(restored).toMatchObject({ items, selections: draft.selections, currentIndex: 1, deadline: draft.deadline })
  })

  it('ignore une épreuve absente, altérée ou dont une question a disparu', () => {
    expect(restoreExam(null, academyQuestions)).toBeNull()
    expect(restoreExam({ ...draft, deadline: 'demain' }, academyQuestions)).toBeNull()
    expect(restoreExam({ ...draft, items: [{ id: 'inconnue', order: [0] }] }, academyQuestions)).toBeNull()
    expect(restoreExam({ ...draft, items: [{ ...draft.items[0], order: [0, 0, 0, 0] }] }, academyQuestions)).toBeNull()
  })
})

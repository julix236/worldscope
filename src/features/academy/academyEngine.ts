import type { NewsEvent } from '../../api/types'
import { fold, formatDate } from '../../lib/format'
import { legalDocuments, legalMatters, type LegalDocument, type LegalMatter } from '../law/legalLibrary'
import { academyQuestions, type AcademyDifficulty, type AcademyQuestion } from './academyQuestions'

export const ACADEMY_STORAGE_KEY = 'worldscope-academy-v1'
export const DAY_MS = 86_400_000

export type ReviewGrade = 'again' | 'hard' | 'good' | 'easy'

export type CardSchedule = {
  repetitions: number
  intervalDays: number
  ease: number
  dueAt: string
  lastGrade: ReviewGrade
}

export type AcademyHistory = {
  id: string
  label: string
  detail: string
  at: string
}

export type CustomCard = {
  id: string
  matter: LegalMatter
  difficulty: AcademyDifficulty
  front: string
  back: string
  note?: string
  documentId?: string
  createdAt: string
  updatedAt: string
}

export type QuestionStat = {
  attempts: number
  correct: number
  lastCorrect: boolean
  lastAt: string
}

export type ExamRecord = {
  id: string
  at: string
  matter: LegalMatter | 'Général'
  correct: number
  total: number
  scoreOn20: number
  mention: string
  elapsedSeconds: number
  durationSeconds: number
}

export type AcademyData = {
  schedule: Record<string, CardSchedule>
  history: AcademyHistory[]
  favoriteDocs: string[]
  favoriteCards: string[]
  favoriteEvents: string[]
  customCards: CustomCard[]
  activityByDay: Record<string, number>
  questionStats: Record<string, QuestionStat>
  examHistory: ExamRecord[]
  completedSteps: string[]
}

export type StudyCard = {
  id: string
  kind: 'official' | 'custom'
  matter: LegalMatter
  difficulty: AcademyDifficulty
  label: string
  front: string
  back: string
  context?: string
  document?: LegalDocument
  customCard?: CustomCard
}

export type ShuffledQuestion = {
  question: AcademyQuestion
  choices: string[]
  answerIndex: number
  originalIndices: number[]
}

export const emptyAcademyData: AcademyData = {
  schedule: {},
  history: [],
  favoriteDocs: [],
  favoriteCards: [],
  favoriteEvents: [],
  customCards: [],
  activityByDay: {},
  questionStats: {},
  examHistory: [],
  completedSteps: [],
}

const round2 = (value: number) => Math.round(value * 100) / 100

/** Clé calendaire locale YYYY-MM-DD (injectable pour les tests). */
export function toDayKey(input: Date | string | number = new Date()): string {
  const date = input instanceof Date ? input : new Date(input)
  const year = date.getFullYear()
  const month = String(date.getMonth() + 1).padStart(2, '0')
  const day = String(date.getDate()).padStart(2, '0')
  return `${year}-${month}-${day}`
}

export function shiftDayKey(dayKey: string, deltaDays: number): string {
  const [y, m, d] = dayKey.split('-').map(Number)
  const date = new Date(Date.UTC(y, (m || 1) - 1, d || 1))
  date.setUTCDate(date.getUTCDate() + deltaDays)
  const year = date.getUTCFullYear()
  const month = String(date.getUTCMonth() + 1).padStart(2, '0')
  const day = String(date.getUTCDate()).padStart(2, '0')
  return `${year}-${month}-${day}`
}

/**
 * Normalise les données lues depuis `worldscope-academy-v1` en préservant
 * intégralement les clés historiques et en dérivant l'activité journalière
 * si elle n'existait pas encore.
 */
export function normalizeAcademyData(raw: unknown): AcademyData {
  if (!raw || typeof raw !== 'object') return emptyAcademyData
  const source = raw as Partial<AcademyData>
  const history = Array.isArray(source.history) ? source.history : []
  const rawActivity =
    source.activityByDay && typeof source.activityByDay === 'object' ? { ...source.activityByDay } : {}

  if (Object.keys(rawActivity).length === 0 && history.length > 0) {
    for (const item of history) {
      if (item && typeof item.at === 'string' && !Number.isNaN(Date.parse(item.at))) {
        const key = toDayKey(item.at)
        rawActivity[key] = (rawActivity[key] ?? 0) + 1
      }
    }
  }

  return {
    schedule: source.schedule && typeof source.schedule === 'object' ? { ...source.schedule } : {},
    history,
    favoriteDocs: Array.isArray(source.favoriteDocs) ? source.favoriteDocs : [],
    favoriteCards: Array.isArray(source.favoriteCards) ? source.favoriteCards : [],
    favoriteEvents: Array.isArray(source.favoriteEvents) ? source.favoriteEvents : [],
    customCards: Array.isArray(source.customCards) ? source.customCards : [],
    activityByDay: rawActivity,
    questionStats: source.questionStats && typeof source.questionStats === 'object' ? { ...source.questionStats } : {},
    examHistory: Array.isArray(source.examHistory) ? source.examHistory : [],
    completedSteps: Array.isArray(source.completedSteps) ? source.completedSteps : [],
  }
}

/** Algorithme de répétition espacée (variante SM-2 compatible avec worldscope-academy-v1). */
export function computeNextSchedule(
  previous: CardSchedule | undefined,
  grade: ReviewGrade,
  nowMs = Date.now(),
): CardSchedule {
  const base: CardSchedule = previous ?? {
    repetitions: 0,
    intervalDays: 0,
    ease: 2.5,
    dueAt: new Date(nowMs).toISOString(),
    lastGrade: 'again',
  }

  let repetitions = base.repetitions
  let intervalDays = base.intervalDays
  let ease = base.ease

  if (grade === 'again') {
    repetitions = 0
    intervalDays = 1
    ease = Math.max(1.3, round2(ease - 0.2))
  } else if (grade === 'hard') {
    intervalDays = repetitions === 0 ? 1 : Math.max(1, Math.round(Math.max(intervalDays, 1) * 1.2))
    ease = Math.max(1.3, round2(ease - 0.15))
    repetitions += 1
  } else if (grade === 'good') {
    intervalDays = repetitions === 0 ? 1 : repetitions === 1 ? 3 : Math.max(1, Math.round(intervalDays * ease))
    repetitions += 1
  } else {
    intervalDays = repetitions === 0 ? 3 : Math.max(2, Math.ceil(Math.max(intervalDays, 1) * ease * 1.3))
    ease = round2(ease + 0.15)
    repetitions += 1
  }

  return {
    repetitions,
    intervalDays,
    ease,
    dueAt: new Date(nowMs + intervalDays * DAY_MS).toISOString(),
    lastGrade: grade,
  }
}

export function previewIntervalDays(previous: CardSchedule | undefined, grade: ReviewGrade): number {
  return computeNextSchedule(previous, grade, 0).intervalDays
}

export function isCardDue(schedule: CardSchedule | undefined, nowMs = Date.now()): boolean {
  if (!schedule) return true
  const parsed = Date.parse(schedule.dueAt)
  return Number.isNaN(parsed) || parsed <= nowMs
}

export function buildOfficialStudyCards(): StudyCard[] {
  return legalDocuments.flatMap((document) =>
    document.importantArticles.map((article, index) => ({
      id: `${document.id}::${article.article}`,
      kind: 'official' as const,
      matter: document.matter,
      difficulty: (index === 0 ? 'Débutant' : index < 3 ? 'Intermédiaire' : 'Avancé') as AcademyDifficulty,
      label: article.article,
      front: `${article.article} de « ${document.title} » : que prévoit ce passage ?`,
      back: article.subject,
      context: document.summary,
      document,
    })),
  )
}

export const officialStudyCards: StudyCard[] = buildOfficialStudyCards()

export function getAllStudyCards(customCards: CustomCard[]): StudyCard[] {
  const custom: StudyCard[] = customCards.map((card) => ({
    id: card.id,
    kind: 'custom',
    matter: card.matter,
    difficulty: card.difficulty,
    label: 'Carte personnelle',
    front: card.front,
    back: card.back,
    context: card.note,
    document: card.documentId ? legalDocuments.find((doc) => doc.id === card.documentId) : undefined,
    customCard: card,
  }))
  return [...custom, ...officialStudyCards]
}

/** Mélange Fisher-Yates pur. */
export function shuffleArray<T>(items: readonly T[], rng: () => number = Math.random): T[] {
  const copy = [...items]
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = Math.floor(rng() * (i + 1))
    const temp = copy[i]
    copy[i] = copy[j]
    copy[j] = temp
  }
  return copy
}

/** Mélange l'ordre des choix d'un QCM en recalculant l'index exact de la bonne réponse. */
export function shuffleQuestionChoices(question: AcademyQuestion, rng: () => number = Math.random): ShuffledQuestion {
  const indices = question.choices.map((_, index) => index)
  const originalIndices = shuffleArray(indices, rng)
  const choices = originalIndices.map((index) => question.choices[index])
  const answerIndex = originalIndices.indexOf(question.answer)
  return { question, choices, answerIndex, originalIndices }
}

export function buildQuizSession(
  questions: readonly AcademyQuestion[],
  options: {
    matter?: LegalMatter | ''
    difficulty?: AcademyDifficulty | ''
    count?: number
    prioritizeWeak?: boolean
    questionStats?: Record<string, QuestionStat>
    onlyIds?: string[]
  },
  rng: () => number = Math.random,
): ShuffledQuestion[] {
  let pool = questions.filter((q) => {
    if (options.onlyIds && !options.onlyIds.includes(q.id)) return false
    if (options.matter && q.matter !== options.matter) return false
    if (options.difficulty && q.difficulty !== options.difficulty) return false
    return true
  })

  if (options.prioritizeWeak && options.questionStats) {
    const stats = options.questionStats
    const weak = shuffleArray(
      pool.filter((q) => {
        const s = stats[q.id]
        return s && (!s.lastCorrect || s.correct / Math.max(s.attempts, 1) < 0.7)
      }),
      rng,
    )
    const unseen = shuffleArray(
      pool.filter((q) => !stats[q.id]),
      rng,
    )
    const strong = shuffleArray(
      pool.filter((q) => {
        const s = stats[q.id]
        return s && s.lastCorrect && s.correct / Math.max(s.attempts, 1) >= 0.7
      }),
      rng,
    )
    pool = [...weak, ...unseen, ...strong]
  } else {
    pool = shuffleArray(pool, rng)
  }

  const limited = options.count && options.count > 0 ? pool.slice(0, options.count) : pool
  return limited.map((q) => shuffleQuestionChoices(q, rng))
}

export const EXAM_STORAGE_KEY = 'worldscope-academy-exam-v1'

export type ExamDraft = {
  matter: LegalMatter | ''
  /** Identifiant de la question et ordre de présentation de ses réponses. */
  items: { id: string; order: number[] }[]
  selections: Record<string, number>
  flagged: Record<string, boolean>
  currentIndex: number
  durationSeconds: number
  /** Échéance absolue : le chronomètre court aussi page fermée. */
  deadline: number
}

/** Reconstitue une épreuve enregistrée ; null si elle est absente, illisible ou si son contenu a changé. */
export function restoreExam(raw: unknown, questions: readonly AcademyQuestion[]) {
  const draft = raw as Partial<ExamDraft> | null
  if (!draft || typeof draft !== 'object' || !Array.isArray(draft.items) || !draft.items.length) return null
  if (!Number.isFinite(draft.deadline) || !Number.isFinite(draft.durationSeconds)) return null
  const items: ShuffledQuestion[] = []
  for (const saved of draft.items) {
    const question = questions.find((item) => item.id === saved?.id)
    const order: unknown = saved?.order
    if (
      !question ||
      !Array.isArray(order) ||
      order.length !== question.choices.length ||
      !question.choices.every((_, index) => order.includes(index))
    )
      return null
    items.push({
      question,
      choices: order.map((index) => question.choices[index]),
      answerIndex: order.indexOf(question.answer),
      originalIndices: order,
    })
  }
  const index = Number(draft.currentIndex)
  return {
    items,
    matter: draft.matter ?? '',
    selections: draft.selections ?? {},
    flagged: draft.flagged ?? {},
    currentIndex: index > 0 && index < items.length ? Math.floor(index) : 0,
    durationSeconds: draft.durationSeconds!,
    deadline: draft.deadline!,
  }
}

export type QuizGradeResult = {
  correct: number
  total: number
  percent: number
  wrongIds: string[]
}

export function gradeQuizAnswers(
  items: readonly ShuffledQuestion[],
  selections: Readonly<Record<string, number | null | undefined>>,
): QuizGradeResult {
  let correct = 0
  const wrongIds: string[] = []
  for (const item of items) {
    const picked = selections[item.question.id]
    if (picked === item.answerIndex) correct += 1
    else wrongIds.push(item.question.id)
  }
  const total = items.length
  const percent = total > 0 ? Math.round((correct / total) * 100) : 0
  return { correct, total, percent, wrongIds }
}

export function examMention(scoreOn20: number): string {
  if (scoreOn20 >= 16) return 'Très bien'
  if (scoreOn20 >= 14) return 'Bien'
  if (scoreOn20 >= 12) return 'Assez bien'
  if (scoreOn20 >= 10) return 'Passable'
  return 'Insuffisant'
}

export type ExamMatterBreakdown = {
  matter: LegalMatter
  correct: number
  total: number
  percent: number
}

export type ExamGradeResult = QuizGradeResult & {
  scoreOn20: number
  mention: string
  byMatter: ExamMatterBreakdown[]
}

export function gradeExam(
  items: readonly ShuffledQuestion[],
  selections: Readonly<Record<string, number | null | undefined>>,
): ExamGradeResult {
  const base = gradeQuizAnswers(items, selections)
  const scoreOn20 = base.total > 0 ? Math.round((base.correct / base.total) * 20 * 10) / 10 : 0
  const mention = examMention(scoreOn20)

  const map = new Map<LegalMatter, { correct: number; total: number }>()
  for (const item of items) {
    const entry = map.get(item.question.matter) ?? { correct: 0, total: 0 }
    entry.total += 1
    if (selections[item.question.id] === item.answerIndex) entry.correct += 1
    map.set(item.question.matter, entry)
  }

  const byMatter: ExamMatterBreakdown[] = [...map.entries()].map(([matter, entry]) => ({
    matter,
    correct: entry.correct,
    total: entry.total,
    percent: entry.total > 0 ? Math.round((entry.correct / entry.total) * 100) : 0,
  }))

  return { ...base, scoreOn20, mention, byMatter }
}

export type StreakSummary = {
  current: number
  best: number
  activeToday: boolean
  totalActiveDays: number
  totalActions: number
}

/** Calcule la série de jours en cours, le record et les totaux à partir de `activityByDay`. */
export function computeStreak(activityByDay: Readonly<Record<string, number>>, todayKey = toDayKey()): StreakSummary {
  const activeDays = Object.entries(activityByDay)
    .filter(([, count]) => typeof count === 'number' && count > 0)
    .map(([key]) => key)
    .sort()

  const activeSet = new Set(activeDays)
  const totalActions = activeDays.reduce((sum, key) => sum + (activityByDay[key] ?? 0), 0)
  const activeToday = activeSet.has(todayKey)

  let current = 0
  const startKey = activeToday ? todayKey : activeSet.has(shiftDayKey(todayKey, -1)) ? shiftDayKey(todayKey, -1) : null
  if (startKey) {
    let cursor = startKey
    while (activeSet.has(cursor)) {
      current += 1
      cursor = shiftDayKey(cursor, -1)
    }
  }

  let best = 0
  let run = 0
  let prev: string | null = null
  for (const key of activeDays) {
    if (prev && shiftDayKey(prev, 1) === key) {
      run += 1
    } else {
      run = 1
    }
    if (run > best) best = run
    prev = key
  }

  return { current, best, activeToday, totalActiveDays: activeDays.length, totalActions }
}

export type ActivityCell = {
  dayKey: string
  count: number
  level: 0 | 1 | 2 | 3 | 4
}

export function buildActivityGrid(
  activityByDay: Readonly<Record<string, number>>,
  weeks = 10,
  todayKey = toDayKey(),
): ActivityCell[] {
  const totalDays = Math.max(1, weeks) * 7
  const cells: ActivityCell[] = []
  for (let offset = totalDays - 1; offset >= 0; offset -= 1) {
    const dayKey = shiftDayKey(todayKey, -offset)
    const count = activityByDay[dayKey] ?? 0
    const level: ActivityCell['level'] = count === 0 ? 0 : count <= 2 ? 1 : count <= 5 ? 2 : count <= 10 ? 3 : 4
    cells.push({ dayKey, count, level })
  }
  return cells
}

export type MatterMastery = {
  matter: LegalMatter
  cardsTotal: number
  cardsReviewed: number
  cardsMastered: number
  cardsDue: number
  quizAttempts: number
  quizAccuracy: number | null
  masteryPercent: number
}

export function computeMatterMastery(
  data: AcademyData,
  cards: readonly StudyCard[] = officialStudyCards,
  nowMs = Date.now(),
): MatterMastery[] {
  return legalMatters.map((matter) => {
    const matterCards = cards.filter((c) => c.matter === matter)
    let cardsReviewed = 0
    let cardsMastered = 0
    let cardsDue = 0

    for (const card of matterCards) {
      const sched = data.schedule[card.id]
      if (sched) {
        cardsReviewed += 1
        if (sched.repetitions >= 1 && (sched.lastGrade === 'good' || sched.lastGrade === 'easy')) {
          cardsMastered += 1
        }
      }
      if (isCardDue(sched, nowMs)) cardsDue += 1
    }

    const matterQuestions = academyQuestions.filter((q) => q.matter === matter)
    let quizAttempts = 0
    let quizCorrect = 0
    for (const q of matterQuestions) {
      const stat = data.questionStats[q.id]
      if (stat) {
        quizAttempts += stat.attempts
        quizCorrect += stat.correct
      }
    }

    const cardScore = matterCards.length > 0 ? (cardsMastered / matterCards.length) * 100 : 0
    const quizAccuracy = quizAttempts > 0 ? Math.round((quizCorrect / quizAttempts) * 100) : null
    const masteryPercent =
      quizAccuracy !== null ? Math.round(cardScore * 0.5 + quizAccuracy * 0.5) : Math.round(cardScore)

    return {
      matter,
      cardsTotal: matterCards.length,
      cardsReviewed,
      cardsMastered,
      cardsDue,
      quizAttempts,
      quizAccuracy,
      masteryPercent,
    }
  })
}

export type WeakPoint = {
  matter: LegalMatter
  reason: string
  masteryPercent: number
  dueCards: number
  failedQuestions: number
}

export function identifyWeakPoints(data: AcademyData, mastery: readonly MatterMastery[], limit = 3): WeakPoint[] {
  const scored = mastery.map((item) => {
    const failedQuestions = academyQuestions.filter((q) => {
      if (q.matter !== item.matter) return false
      const stat = data.questionStats[q.id]
      return stat && !stat.lastCorrect
    }).length

    const againCards = Object.entries(data.schedule).filter(([id, sched]) => {
      if (sched.lastGrade !== 'again' && sched.lastGrade !== 'hard') return false
      return officialStudyCards.some((card) => card.id === id && card.matter === item.matter)
    }).length

    let reason = 'Matière peu travaillée pour le moment'
    if (failedQuestions > 0) {
      reason = `${failedQuestions} question${failedQuestions > 1 ? 's' : ''} QCM à consolider`
    } else if (againCards > 0) {
      reason = `${againCards} flashcard${againCards > 1 ? 's' : ''} jugée${againCards > 1 ? 's' : ''} difficile${againCards > 1 ? 's' : ''}`
    } else if (item.quizAccuracy !== null && item.quizAccuracy < 75) {
      reason = `Réussite QCM de ${item.quizAccuracy} %`
    } else if (item.cardsDue > 0) {
      reason = `${item.cardsDue} carte${item.cardsDue > 1 ? 's' : ''} due${item.cardsDue > 1 ? 's' : ''}`
    }

    const urgency = failedQuestions * 30 + againCards * 15 + (100 - item.masteryPercent)
    return {
      matter: item.matter,
      reason,
      masteryPercent: item.masteryPercent,
      dueCards: item.cardsDue,
      failedQuestions,
      urgency,
    }
  })

  return scored
    .sort((a, b) => b.urgency - a.urgency)
    .slice(0, limit)
    .map(({ urgency: _u, ...rest }) => rest)
}

const matterByEventCategory: Record<string, LegalMatter[]> = {
  Diplomatie: [
    'Droit international public',
    'Droit des traités',
    'Responsabilité internationale',
    'Règlement pacifique des différends',
    'Relations diplomatiques et consulaires',
    'Désarmement et maîtrise des armements',
  ],
  Humanitaire: [
    'Droit international humanitaire',
    'Droit international des droits de l’homme',
    'Droit pénal international',
    'Droit des réfugiés',
  ],
  Sécurité: [
    'Droit international public',
    'Droit international humanitaire',
    'Droit pénal international',
    'Responsabilité internationale',
    'Désarmement et maîtrise des armements',
    'Espaces internationaux',
  ],
  Politique: [
    'Droit international public',
    'Droit des traités',
    'Droit international des droits de l’homme',
    'Relations diplomatiques et consulaires',
    'Droit des réfugiés',
  ],
  Économie: ['Droit des traités', 'Droit de la mer'],
  Environnement: [
    'Droit international de l’environnement',
    'Droit de la mer',
    'Espaces internationaux',
    'Responsabilité internationale',
  ],
  Autre: ['Droit international public', 'Règlement pacifique des différends'],
}

export type EventDocumentMatch = {
  document: LegalDocument
  reason: string
  score: number
}

/** Rapprochement strictement thématique entre une publication du flux et la bibliothèque juridique. */
export function matchDocumentsForEvent(event: NewsEvent): EventDocumentMatch[] {
  const haystack = fold(`${event.title} ${event.summary} ${event.country?.name ?? ''} ${event.region}`)
  const fallbackMatters = matterByEventCategory[event.category] ?? matterByEventCategory.Autre

  const matches: EventDocumentMatch[] = []
  for (const doc of legalDocuments) {
    const matchedKeywords = doc.eventKeywords.filter((kw) => haystack.includes(fold(kw)))
    const categoryMatch = doc.eventCategories.includes(event.category)
    const matterMatch = fallbackMatters.includes(doc.matter)
    const score = matchedKeywords.length * 4 + (categoryMatch ? 2 : 0) + (matterMatch ? 1 : 0)

    if (score >= 2) {
      const reason =
        matchedKeywords.length > 0
          ? `Repères thématiques : ${matchedKeywords.slice(0, 3).join(', ')}`
          : `Rapprochement par catégorie de flux (${event.category})`
      matches.push({ document: doc, reason, score })
    }
  }

  return matches.sort((a, b) => b.score - a.score).slice(0, 6)
}

export function formatSheetMarkdown(doc: LegalDocument): string {
  const lines = [
    `# ${doc.title}`,
    '',
    `- **Matière** : ${doc.matter}`,
    `- **Institution** : ${doc.institution}`,
    `- **Date** : ${doc.date}`,
    `- **Statut** : ${doc.status}`,
    `- **Source officielle** : ${doc.officialText}`,
    '',
    '## Synthèse',
    doc.summary,
    '',
    '## Articles importants',
    ...doc.importantArticles.map((art) => `- **${art.article}** : ${art.subject}`),
  ]

  if (doc.decisions.length > 0) {
    lines.push(
      '',
      '## Décisions de jurisprudence liées',
      ...doc.decisions.map((dec) => `- **${dec.title}** (${dec.court}, ${dec.date}) — ${dec.note} [${dec.url}]`),
    )
  }

  lines.push(
    '',
    '---',
    '_Fiche pédagogique exportée depuis WorldScope Academy. Vérifiez toujours le texte intégral et le statut des parties auprès du dépositaire officiel._',
  )
  return lines.join('\n')
}

export function formatEventAnalysisMarkdown(
  event: NewsEvent,
  matches: readonly EventDocumentMatch[],
  questions: readonly string[],
): string {
  const lines = [
    `# Grille d’analyse pédagogique — ${event.title}`,
    '',
    `- **Catégorie** : ${event.category}`,
    `- **Zone / pays** : ${event.country?.name ?? event.region}`,
    `- **Date de publication** : ${formatDate(event.publishedAt)}`,
    `- **Sources** : ${event.sources.map((s) => `${s.name} (${s.url})`).join(', ') || 'Non renseignée'}`,
    '',
    '> **Prudence juridique** : ce rapprochement est exclusivement thématique et pédagogique. Il ne constitue ni une vérification des faits ni une qualification juridique.',
    '',
    '## Résumé de la publication',
    event.summary,
    '',
    '## Questions de méthode',
    ...questions.map((q, i) => `${i + 1}. ${q}`),
    '',
    '## Textes juridiques à consulter',
    ...matches.map(
      (m) => `- **${m.document.title}** (${m.document.matter}) — ${m.reason} — ${m.document.officialText}`,
    ),
  ]
  return lines.join('\n')
}

function escapeHtml(value: string): string {
  return value.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')
}

/** Ouvre une vue imprimable sobre (repli sur window.print si popup bloquée). */
export function printLegalSheet(doc: LegalDocument): void {
  const popup = window.open('', '_blank', 'width=820,height=920')
  if (!popup) {
    window.print()
    return
  }

  const articlesHtml = doc.importantArticles
    .map((art) => `<li><strong>${escapeHtml(art.article)}</strong> — ${escapeHtml(art.subject)}</li>`)
    .join('')

  const decisionsHtml = doc.decisions.length
    ? `<h2>Décisions de référence</h2><ul>${doc.decisions
        .map(
          (d) =>
            `<li><strong>${escapeHtml(d.title)}</strong> (${escapeHtml(d.court)}, ${escapeHtml(d.date)})<br />${escapeHtml(d.note)}<br /><span class="url">${escapeHtml(d.url)}</span></li>`,
        )
        .join('')}</ul>`
    : ''

  popup.document.write(`<!doctype html>
<html lang="fr">
<head>
<meta charset="utf-8" />
<title>${escapeHtml(doc.title)} — Fiche WorldScope Academy</title>
<style>
  body { font-family: Georgia, 'Times New Roman', serif; color: #101828; background: #fff; margin: 36px auto; max-width: 720px; line-height: 1.55; padding: 0 20px; }
  .kicker { font-family: -apple-system, BlinkMacSystemFont, sans-serif; font-size: 11px; letter-spacing: 0.08em; text-transform: uppercase; color: #505a6b; margin-bottom: 6px; }
  h1 { font-size: 24px; margin: 0 0 8px; line-height: 1.25; }
  .meta { font-family: -apple-system, BlinkMacSystemFont, sans-serif; font-size: 12px; color: #505a6b; border-top: 1px solid #dce0e6; border-bottom: 1px solid #dce0e6; padding: 10px 0; margin: 14px 0 20px; }
  .meta div { margin: 3px 0; }
  h2 { font-size: 15px; margin: 22px 0 8px; border-bottom: 1px solid #dce0e6; padding-bottom: 4px; }
  p, li { font-size: 14px; }
  ul { padding-left: 18px; }
  li { margin-bottom: 7px; }
  .url { font-family: monospace; font-size: 11px; color: #1b365d; word-break: break-all; }
  .note { margin-top: 28px; padding-top: 12px; border-top: 1px solid #dce0e6; font-family: -apple-system, BlinkMacSystemFont, sans-serif; font-size: 11px; color: #505a6b; }
</style>
</head>
<body>
  <div class="kicker">WorldScope Academy · Fiche de révision · ${escapeHtml(doc.matter)}</div>
  <h1>${escapeHtml(doc.title)}</h1>
  <div class="meta">
    <div><strong>Date :</strong> ${escapeHtml(doc.date)}</div>
    <div><strong>Institution :</strong> ${escapeHtml(doc.institution)}</div>
    <div><strong>Statut :</strong> ${escapeHtml(doc.status)}</div>
    <div><strong>Source officielle :</strong> <span class="url">${escapeHtml(doc.officialText)}</span></div>
  </div>
  <h2>Synthèse</h2>
  <p>${escapeHtml(doc.summary)}</p>
  <h2>Articles importants</h2>
  <ul>${articlesHtml}</ul>
  ${decisionsHtml}
  <div class="note">Document pédagogique général. Vérifiez systématiquement le texte intégral et le statut conventionnel des États auprès du dépositaire officiel.</div>
</body>
</html>`)
  popup.document.close()
  popup.focus()
  popup.print()
}

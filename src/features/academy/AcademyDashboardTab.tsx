import { useMemo } from 'react'
import {
  AlertTriangle,
  Award,
  BookA,
  BookOpenText,
  Brain,
  CheckCircle2,
  ChevronRight,
  Clock3,
  Compass,
  Flame,
  Globe2,
  ShieldCheck,
  Timer,
} from 'lucide-react'
import { formatDate, formatDateTime } from '../../lib/format'
import { navigate } from '../../lib/router'
import { academyQuestions, caseStudies, glossaryTerms } from './academyData'
import { buildActivityGrid, computeMatterMastery, computeStreak, identifyWeakPoints, isCardDue } from './academyEngine'
import type { AcademyStore } from './useAcademyStore'

export function AcademyDashboardTab({ store }: { store: AcademyStore }) {
  const { data, allCards } = store

  const dueCount = useMemo(
    () => allCards.filter((card) => isCardDue(data.schedule[card.id])).length,
    [allCards, data.schedule],
  )
  const reviewedCount = useMemo(
    () => allCards.filter((card) => Boolean(data.schedule[card.id])).length,
    [allCards, data.schedule],
  )
  const streak = useMemo(() => computeStreak(data.activityByDay), [data.activityByDay])
  const activityCells = useMemo(() => buildActivityGrid(data.activityByDay, 10), [data.activityByDay])
  const matterMastery = useMemo(() => computeMatterMastery(data, allCards), [data, allCards])
  const weakPoints = useMemo(() => identifyWeakPoints(data, matterMastery, 3), [data, matterMastery])

  const globalMastery = useMemo(() => {
    if (!matterMastery.length) return 0
    return Math.round(matterMastery.reduce((sum, item) => sum + item.masteryPercent, 0) / matterMastery.length)
  }, [matterMastery])

  const answeredQuestionsCount = Object.keys(data.questionStats).length

  return (
    <div className="academy-view">
      <section className="academy-hero">
        <div className="academy-hero-main">
          <span className="academy-kicker">ESPACE UNIVERSITAIRE · DROIT INTERNATIONAL</span>
          <h2>Réviser avec méthode, textes officiels à l’appui</h2>
          <p>
            {allCards.length} flashcards en répétition espacée, {academyQuestions.length} QCM sourcés,{' '}
            {caseStudies.length} études de cas et {glossaryTerms.length} définitions juridiques. Toute votre progression
            reste enregistrée localement sur cet appareil.
          </p>
          <div className="academy-actions-row">
            <button
              type="button"
              className="academy-btn academy-btn-primary"
              onClick={() => navigate('academy', 'flashcards')}
            >
              <Brain size={15} />
              Réviser {dueCount} carte{dueCount === 1 ? '' : 's'} due{dueCount === 1 ? '' : 's'}
            </button>
            <button type="button" className="academy-btn" onClick={() => navigate('academy', 'qcm')}>
              <CheckCircle2 size={15} />
              Lancer un QCM
            </button>
            <button type="button" className="academy-btn" onClick={() => navigate('academy', 'examen')}>
              <Timer size={15} />
              Mode examen
            </button>
            <button type="button" className="academy-btn" onClick={() => navigate('academy', 'parcours')}>
              <Compass size={15} />
              Parcours guidés
            </button>
          </div>
        </div>

        <div className="academy-kpi-grid" aria-label="Indicateurs de progression">
          <article className="academy-kpi-card">
            <span className="academy-kpi-label">
              <Flame size={14} /> Série en cours
            </span>
            <strong className="academy-kpi-value">
              {streak.current} <small>jour{streak.current > 1 ? 's' : ''}</small>
            </strong>
            <span className="academy-kpi-meta">
              Record : {streak.best} j · {streak.activeToday ? 'Actif aujourd’hui' : 'Aucune révision aujourd’hui'}
            </span>
          </article>

          <article className="academy-kpi-card">
            <span className="academy-kpi-label">
              <Clock3 size={14} /> Cartes dues
            </span>
            <strong className="academy-kpi-value">{dueCount}</strong>
            <span className="academy-kpi-meta">
              {reviewedCount} / {allCards.length} déjà revues
            </span>
          </article>

          <article className="academy-kpi-card">
            <span className="academy-kpi-label">
              <Award size={14} /> Maîtrise globale
            </span>
            <strong className="academy-kpi-value">{globalMastery} %</strong>
            <span className="academy-kpi-meta">
              {answeredQuestionsCount} / {academyQuestions.length} QCM tentés
            </span>
          </article>

          <article className="academy-kpi-card">
            <span className="academy-kpi-label">
              <BookA size={14} /> Corpus disponible
            </span>
            <strong className="academy-kpi-value">{glossaryTerms.length}</strong>
            <span className="academy-kpi-meta">
              termes au glossaire · {data.customCards.length} carte{data.customCards.length > 1 ? 's' : ''} perso
            </span>
          </article>
        </div>
      </section>

      <div className="academy-dashboard-columns">
        <section className="academy-panel" aria-labelledby="academy-activity-title">
          <div className="academy-panel-head">
            <div>
              <span className="academy-kicker">ASSIDUITÉ</span>
              <h3 id="academy-activity-title">Activité des 10 dernières semaines</h3>
            </div>
            <span className="academy-mono-muted">
              {streak.totalActions} action{streak.totalActions > 1 ? 's' : ''} · {streak.totalActiveDays} jour
              {streak.totalActiveDays > 1 ? 's' : ''} actif{streak.totalActiveDays > 1 ? 's' : ''}
            </span>
          </div>

          <div className="academy-heatmap" role="list" aria-label="Activité quotidienne sur 70 jours">
            {activityCells.map((cell) => (
              <span
                key={cell.dayKey}
                role="listitem"
                className={`academy-heat-cell level-${cell.level}`}
                title={`${formatDate(`${cell.dayKey}T12:00:00`)} : ${cell.count} action${cell.count > 1 ? 's' : ''}`}
                aria-label={`${cell.dayKey} : ${cell.count} actions`}
              />
            ))}
          </div>

          <div className="academy-heatmap-legend">
            <span>Il y a 10 semaines</span>
            <div className="academy-heatmap-scale" aria-hidden="true">
              <span>Moins</span>
              <i className="level-0" />
              <i className="level-1" />
              <i className="level-2" />
              <i className="level-3" />
              <i className="level-4" />
              <span>Plus</span>
            </div>
            <span>Aujourd’hui</span>
          </div>
        </section>

        <section className="academy-panel" aria-labelledby="academy-weak-title">
          <div className="academy-panel-head">
            <div>
              <span className="academy-kicker">PRIORITÉS DE RÉVISION</span>
              <h3 id="academy-weak-title">Points faibles à consolider</h3>
            </div>
          </div>

          <div className="academy-weak-list">
            {weakPoints.map((point) => (
              <article key={point.matter} className="academy-weak-item">
                <div className="academy-weak-info">
                  <div className="academy-weak-title">
                    <AlertTriangle size={14} />
                    <strong>{point.matter}</strong>
                  </div>
                  <p>{point.reason}</p>
                </div>
                <div className="academy-weak-actions">
                  <button
                    type="button"
                    className="academy-btn academy-btn-sm"
                    onClick={() => navigate('academy', 'qcm', { matiere: point.matter })}
                  >
                    QCM
                  </button>
                  <button
                    type="button"
                    className="academy-btn academy-btn-sm"
                    onClick={() => navigate('academy', 'flashcards', { matiere: point.matter })}
                  >
                    Cartes ({point.dueCards})
                  </button>
                </div>
              </article>
            ))}
          </div>
        </section>
      </div>

      <section className="academy-panel" aria-labelledby="academy-mastery-title">
        <div className="academy-panel-head">
          <div>
            <span className="academy-kicker">PROGRESSION PAR DISCIPLINE</span>
            <h3 id="academy-mastery-title">Maîtrise par matière</h3>
          </div>
          <button type="button" className="academy-link-btn" onClick={() => navigate('academy', 'parcours')}>
            Voir les parcours guidés <ChevronRight size={14} />
          </button>
        </div>

        <div className="academy-mastery-grid">
          {matterMastery.map((item) => (
            <article key={item.matter} className="academy-mastery-card">
              <div className="academy-mastery-top">
                <strong>{item.matter}</strong>
                <span className="academy-mono-badge">{item.masteryPercent} %</span>
              </div>
              <div className="academy-bar" aria-hidden="true">
                <div className="academy-bar-fill" style={{ width: `${item.masteryPercent}%` }} />
              </div>
              <div className="academy-mastery-meta">
                <span>
                  Cartes : {item.cardsMastered}/{item.cardsTotal} ({item.cardsDue} dues)
                </span>
                <span>
                  QCM :{' '}
                  {item.quizAccuracy !== null ? `${item.quizAccuracy} % (${item.quizAttempts} rép.)` : 'Non tenté'}
                </span>
              </div>
              <div className="academy-mastery-links">
                <button type="button" onClick={() => navigate('academy', 'fiches', { matiere: item.matter })}>
                  <BookOpenText size={13} /> Fiches
                </button>
                <button type="button" onClick={() => navigate('academy', 'flashcards', { matiere: item.matter })}>
                  <Brain size={13} /> Cartes
                </button>
                <button type="button" onClick={() => navigate('academy', 'qcm', { matiere: item.matter })}>
                  <CheckCircle2 size={13} /> QCM
                </button>
              </div>
            </article>
          ))}
        </div>
      </section>

      {data.examHistory.length > 0 && (
        <section className="academy-panel" aria-labelledby="academy-exams-title">
          <div className="academy-panel-head">
            <div>
              <span className="academy-kicker">ÉVALUATIONS</span>
              <h3 id="academy-exams-title">Derniers examens chronométrés</h3>
            </div>
            <button type="button" className="academy-link-btn" onClick={() => navigate('academy', 'examen')}>
              Nouvel examen <ChevronRight size={14} />
            </button>
          </div>
          <div className="academy-exam-summary-list">
            {data.examHistory.slice(0, 5).map((exam) => (
              <article key={exam.id} className="academy-exam-summary-row">
                <div>
                  <strong>{exam.matter}</strong>
                  <span>{formatDateTime(exam.at)}</span>
                </div>
                <div className="academy-exam-summary-score">
                  <strong>{exam.scoreOn20} / 20</strong>
                  <span>
                    {exam.mention} · {exam.correct}/{exam.total}
                  </span>
                </div>
              </article>
            ))}
          </div>
        </section>
      )}

      <div className="academy-shortcuts-strip">
        <button type="button" onClick={() => navigate('academy', 'evenement')}>
          <Globe2 size={15} />
          <div>
            <strong>Événement & droit</strong>
            <span>Relier l’actualité internationale aux textes avec méthode</span>
          </div>
          <ChevronRight size={14} />
        </button>
        <button type="button" onClick={() => navigate('academy', 'glossaire')}>
          <BookA size={15} />
          <div>
            <strong>Glossaire juridique ({glossaryTerms.length})</strong>
            <span>Notions de cours et locutions latines sourcées</span>
          </div>
          <ChevronRight size={14} />
        </button>
      </div>

      <aside className="academy-caution" role="note">
        <ShieldCheck size={16} />
        <p>
          Contenus pédagogiques généraux fondés sur les textes officiels. Ils ne constituent ni un avis juridique
          personnalisé ni une qualification juridique d’événements d’actualité.
        </p>
      </aside>
    </div>
  )
}

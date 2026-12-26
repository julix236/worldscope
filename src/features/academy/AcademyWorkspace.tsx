import { useMemo } from 'react'
import { Flame, GraduationCap } from 'lucide-react'
import { navigate, useRoute } from '../../lib/router'
import { legalMatters, type LegalMatter } from '../law/legalLibrary'
import { AcademyCasesTab } from './AcademyCasesTab'
import { AcademyDashboardTab } from './AcademyDashboardTab'
import { AcademyEventLawTab } from './AcademyEventLawTab'
import { AcademyExamTab } from './AcademyExamTab'
import { AcademyFlashcardsTab } from './AcademyFlashcardsTab'
import { AcademyGlossaryTab } from './AcademyGlossaryTab'
import { AcademyLibraryTab } from './AcademyLibraryTab'
import { AcademyPathsTab } from './AcademyPathsTab'
import { AcademyQuizTab } from './AcademyQuizTab'
import { AcademySheetsTab } from './AcademySheetsTab'
import { computeStreak, isCardDue } from './academyEngine'
import { academyTabs, resolveAcademyTab } from './tabs'
import { useAcademyStore } from './useAcademyStore'
import './AcademyWorkspace.css'

const legalMatterSet = new Set<string>(legalMatters)

export function AcademyWorkspace() {
  const route = useRoute()
  const store = useAcademyStore()
  const activeTab = resolveAcademyTab(route.id)

  const rawMatter = route.params.get('matiere') ?? ''
  const initialMatter: LegalMatter | '' = legalMatterSet.has(rawMatter) ? (rawMatter as LegalMatter) : ''

  const dueCount = useMemo(
    () => store.allCards.filter((card) => isCardDue(store.data.schedule[card.id])).length,
    [store.allCards, store.data.schedule],
  )
  const streak = useMemo(() => computeStreak(store.data.activityByDay), [store.data.activityByDay])

  return (
    <section className="academy-workspace" aria-label="WorldScope Academy">
      <header className="academy-header">
        <div className="academy-header-brand">
          <span className="academy-kicker">
            <GraduationCap size={14} /> WORLDSCOPE · ACADEMY
          </span>
          <h1>WorldScope Academy</h1>
          <p>
            Espace universitaire de droit international : textes officiels, répétition espacée, QCM sourcés, examens
            chronométrés et jurisprudence.
          </p>
        </div>

        <div className="academy-header-metrics" aria-label="Synthèse rapide">
          <button type="button" className="academy-metric-chip" onClick={() => navigate('academy', 'accueil')}>
            <Flame size={14} />
            <strong>{streak.current} j</strong>
            <span>série</span>
          </button>
          <button type="button" className="academy-metric-chip" onClick={() => navigate('academy', 'flashcards')}>
            <strong>{dueCount}</strong>
            <span>cartes dues</span>
          </button>
        </div>
      </header>

      <nav className="academy-tabs" aria-label="Sections Academy" role="tablist">
        {academyTabs.map((item) => {
          const Icon = item.icon
          const isActive = activeTab === item.slug
          return (
            <button
              key={item.slug}
              type="button"
              role="tab"
              aria-selected={isActive}
              className={`academy-tab-btn ${isActive ? 'is-active' : ''}`}
              onClick={() => navigate('academy', item.slug)}
            >
              <Icon size={14} />
              <span>{item.label}</span>
              {item.slug === 'flashcards' && dueCount > 0 && <b className="academy-tab-count">{dueCount}</b>}
            </button>
          )
        })}
      </nav>

      <div className="academy-body">
        {activeTab === 'accueil' && <AcademyDashboardTab store={store} />}
        {activeTab === 'parcours' && (
          <AcademyPathsTab key={`paths-${initialMatter}`} store={store} initialMatter={initialMatter} />
        )}
        {activeTab === 'fiches' && (
          <AcademySheetsTab key={`sheets-${initialMatter}`} store={store} initialMatter={initialMatter} />
        )}
        {activeTab === 'flashcards' && (
          <AcademyFlashcardsTab key={`flash-${initialMatter}`} store={store} initialMatter={initialMatter} />
        )}
        {activeTab === 'qcm' && (
          <AcademyQuizTab key={`quiz-${initialMatter}`} store={store} initialMatter={initialMatter} />
        )}
        {activeTab === 'examen' && (
          <AcademyExamTab key={`exam-${initialMatter}`} store={store} initialMatter={initialMatter} />
        )}
        {activeTab === 'cas' && <AcademyCasesTab key={`cases-${initialMatter}`} initialMatter={initialMatter} />}
        {activeTab === 'glossaire' && (
          <AcademyGlossaryTab key={`glossary-${initialMatter}`} store={store} initialMatter={initialMatter} />
        )}
        {activeTab === 'evenement' && <AcademyEventLawTab store={store} />}
        {activeTab === 'bibliotheque' && <AcademyLibraryTab store={store} />}
      </div>

      <footer className="academy-footer">
        <span>Contenu pédagogique général · Sources officielles liées dans chaque module</span>
        <span>Données enregistrées localement (worldscope-academy-v1)</span>
      </footer>
    </section>
  )
}

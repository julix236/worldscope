import { useEffect, useMemo, useRef } from 'react'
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
import { isCardDue } from './academyEngine'
import { academyTabs, resolveAcademyTab } from './tabs'
import { useAcademyStore } from './useAcademyStore'
import './AcademyWorkspace.css'

const legalMatterSet = new Set<string>(legalMatters)

export function AcademyWorkspace() {
  const route = useRoute()
  const store = useAcademyStore()
  const activeTab = resolveAcademyTab(route.id)
  const tabsRef = useRef<HTMLElement>(null)
  useEffect(() => {
    tabsRef.current?.querySelector('[aria-selected="true"]')?.scrollIntoView({ block: 'nearest', inline: 'nearest' })
  }, [activeTab])

  const rawMatter = route.params.get('matiere') ?? ''
  const initialMatter: LegalMatter | '' = legalMatterSet.has(rawMatter) ? (rawMatter as LegalMatter) : ''

  const dueCount = useMemo(
    () => store.allCards.filter((card) => isCardDue(store.data.schedule[card.id])).length,
    [store.allCards, store.data.schedule],
  )

  return (
    <section className="academy-workspace" aria-label="WorldScope Academy">
      <header className="academy-header">
        <div className="academy-header-brand">
          <h1>Academy</h1>
          <p>Réviser le droit international à partir des textes officiels.</p>
        </div>
      </header>

      <nav ref={tabsRef} className="academy-tabs" aria-label="Sections Academy" role="tablist">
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
        <span>Progression enregistrée dans ce navigateur</span>
      </footer>
    </section>
  )
}

import { useMemo, useState } from 'react'
import { ArrowUpRight, ChevronDown, ChevronUp, ExternalLink, Lightbulb, Search } from 'lucide-react'
import { fold } from '../../lib/format'
import { navigate } from '../../lib/router'
import { legalDocuments, legalMatters, type LegalMatter } from '../law/legalLibrary'
import { caseStudies, reflectionPrompts, type AcademyDifficulty } from './academyData'

const difficulties: AcademyDifficulty[] = ['Débutant', 'Intermédiaire', 'Avancé']

export function AcademyCasesTab({ initialMatter }: { initialMatter?: LegalMatter | '' }) {
  const [matterFilter, setMatterFilter] = useState<LegalMatter | ''>(initialMatter ?? '')
  const [difficultyFilter, setDifficultyFilter] = useState<AcademyDifficulty | ''>('')
  const [kindFilter, setKindFilter] = useState<'all' | 'real' | 'hypothetical'>('all')
  const [query, setQuery] = useState('')
  const [openCaseAnalysis, setOpenCaseAnalysis] = useState<Record<string, boolean>>({})
  const [openReflectionPlan, setOpenReflectionPlan] = useState<Record<string, boolean>>({})

  const filteredCases = useMemo(() => {
    const needle = fold(query)
    return caseStudies.filter((item) => {
      if (matterFilter && item.matter !== matterFilter) return false
      if (difficultyFilter && item.difficulty !== difficultyFilter) return false
      if (kindFilter === 'real' && item.isHypothetical) return false
      if (kindFilter === 'hypothetical' && !item.isHypothetical) return false
      if (!needle) return true
      return fold(`${item.title} ${item.prompt} ${item.matter} ${item.court ?? ''}`).includes(needle)
    })
  }, [matterFilter, difficultyFilter, kindFilter, query])

  const filteredReflections = useMemo(() => {
    const needle = fold(query)
    return reflectionPrompts.filter((item) => {
      if (matterFilter && item.matter !== matterFilter) return false
      if (difficultyFilter && item.difficulty !== difficultyFilter) return false
      if (!needle) return true
      return fold(`${item.prompt} ${item.matter} ${item.plan.problematique}`).includes(needle)
    })
  }, [matterFilter, difficultyFilter, query])

  const realCount = caseStudies.filter((c) => !c.isHypothetical).length
  const hypoCount = caseStudies.filter((c) => c.isHypothetical).length

  return (
    <div className="academy-view">
      <header className="academy-view-head">
        <div>
          <span className="academy-kicker">
            MÉTHODE & JURISPRUDENCE · {realCount} AFFAIRES RÉELLES · {hypoCount} HYPOTHÈSES FICTIVES
          </span>
          <h2>Études de cas et questions de réflexion</h2>
          <p>
            Les affaires réelles (CIJ, CPI, CEDH, TIDM) renvoient à leur dossier institutionnel officiel. Les cas
            pédagogiques fictifs sont explicitement signalés comme tels.
          </p>
        </div>
        <div className="academy-filters">
          <label className="academy-search-box">
            <Search size={14} />
            <input
              type="search"
              placeholder="Rechercher un arrêt, une juridiction…"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
            />
          </label>
          <select
            aria-label="Filtrer par matière"
            className="academy-select"
            value={matterFilter}
            onChange={(event) => setMatterFilter(event.target.value as LegalMatter | '')}
          >
            <option value="">Toutes les matières</option>
            {legalMatters.map((matter) => (
              <option key={matter} value={matter}>
                {matter}
              </option>
            ))}
          </select>
          <select
            aria-label="Filtrer par difficulté"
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
          <select
            aria-label="Filtrer par nature de cas"
            className="academy-select"
            value={kindFilter}
            onChange={(event) => setKindFilter(event.target.value as 'all' | 'real' | 'hypothetical')}
          >
            <option value="all">Tous les cas ({caseStudies.length})</option>
            <option value="real">Affaires réelles ({realCount})</option>
            <option value="hypothetical">Hypothèses fictives ({hypoCount})</option>
          </select>
        </div>
      </header>

      <div className="academy-case-grid">
        {filteredCases.map((item) => {
          const isOpen = Boolean(openCaseAnalysis[item.id])
          return (
            <article key={item.id} className="academy-case-card">
              <div className="academy-case-top">
                <span className={`academy-case-badge ${item.isHypothetical ? 'is-hypo' : 'is-real'}`}>{item.type}</span>
                <span className="academy-pill">{item.difficulty}</span>
              </div>

              <div className="academy-case-submeta">
                <span>{item.matter}</span>
                {item.court && (
                  <span>
                    {item.court}
                    {item.decisionDate ? ` · ${item.decisionDate}` : ''}
                  </span>
                )}
              </div>

              <h3>{item.title}</h3>
              <p>{item.prompt}</p>

              <h4>Questions à traiter</h4>
              <ol className="academy-case-questions">
                {item.questions.map((question) => (
                  <li key={question}>{question}</li>
                ))}
              </ol>

              {item.analysisPoints && item.analysisPoints.length > 0 && (
                <div className="academy-collapsible">
                  <button
                    type="button"
                    className="academy-collapse-btn"
                    aria-expanded={isOpen}
                    onClick={() => setOpenCaseAnalysis((prev) => ({ ...prev, [item.id]: !prev[item.id] }))}
                  >
                    {isOpen ? <ChevronUp size={14} /> : <ChevronDown size={14} />}
                    {isOpen ? 'Masquer les repères d’analyse' : 'Afficher les repères d’analyse'}
                  </button>
                  {isOpen && (
                    <ul className="academy-analysis-list">
                      {item.analysisPoints.map((point) => (
                        <li key={point}>{point}</li>
                      ))}
                    </ul>
                  )}
                </div>
              )}

              <footer className="academy-case-footer">
                <a href={item.sourceUrl} target="_blank" rel="noreferrer" className="academy-ext-link">
                  {item.sourceLabel} <ExternalLink size={12} />
                </a>
                <div className="academy-tag-row">
                  {item.documentIds.map((id) => {
                    const doc = legalDocuments.find((entry) => entry.id === id)
                    if (!doc) return null
                    return (
                      <button
                        key={id}
                        type="button"
                        className="academy-doc-chip"
                        onClick={() => navigate('droit', doc.id)}
                      >
                        {doc.title} <ArrowUpRight size={11} />
                      </button>
                    )
                  })}
                </div>
              </footer>
            </article>
          )
        })}
      </div>

      {filteredCases.length === 0 && (
        <div className="academy-empty-state">
          <p>Aucune étude de cas ne correspond à ces critères.</p>
        </div>
      )}

      <section className="academy-reflections-section" aria-labelledby="academy-reflections-title">
        <div className="academy-panel-head">
          <div>
            <span className="academy-kicker">DISSERTATION & ORAL · {filteredReflections.length} SUJETS</span>
            <h3 id="academy-reflections-title">Questions de réflexion avec plan de réponse</h3>
          </div>
        </div>

        <div className="academy-reflection-list">
          {filteredReflections.map((item) => {
            const expanded = Boolean(openReflectionPlan[item.id])
            return (
              <article key={item.id} className="academy-reflection-card">
                <div className="academy-reflection-head">
                  <div className="academy-tag-row">
                    <span className="academy-pill">{item.matter}</span>
                    <span className="academy-pill">{item.difficulty}</span>
                  </div>
                </div>
                <h4>
                  <Lightbulb size={15} /> {item.prompt}
                </h4>

                <button
                  type="button"
                  className="academy-collapse-btn"
                  aria-expanded={expanded}
                  onClick={() => setOpenReflectionPlan((prev) => ({ ...prev, [item.id]: !prev[item.id] }))}
                >
                  {expanded ? <ChevronUp size={14} /> : <ChevronDown size={14} />}
                  {expanded ? 'Masquer le plan de réponse' : 'Voir le plan de réponse structuré'}
                </button>

                {expanded && (
                  <div className="academy-reflection-plan">
                    <p className="academy-plan-problem">
                      <strong>Problématique :</strong> {item.plan.problematique}
                    </p>
                    <div className="academy-plan-sections">
                      {item.plan.sections.map((sec) => (
                        <div key={sec.heading} className="academy-plan-part">
                          <strong>{sec.heading}</strong>
                          <ul>
                            {sec.points.map((pt) => (
                              <li key={pt}>{pt}</li>
                            ))}
                          </ul>
                        </div>
                      ))}
                    </div>
                    <div className="academy-plan-meta">
                      <div>
                        <strong>Références clés :</strong> {item.plan.references.join(' · ')}
                      </div>
                      <div>
                        <strong>Écueils à éviter :</strong> {item.plan.pitfalls.join(' ')}
                      </div>
                    </div>
                    <div className="academy-tag-row">
                      {item.documentIds.map((id) => {
                        const doc = legalDocuments.find((d) => d.id === id)
                        if (!doc) return null
                        return (
                          <button
                            key={id}
                            type="button"
                            className="academy-doc-chip"
                            onClick={() => navigate('droit', doc.id)}
                          >
                            {doc.title} <ArrowUpRight size={11} />
                          </button>
                        )
                      })}
                    </div>
                  </div>
                )}
              </article>
            )
          })}
        </div>
      </section>
    </div>
  )
}

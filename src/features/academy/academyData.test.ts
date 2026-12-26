import { describe, expect, it } from 'vitest'
import { legalDocuments, legalMatters } from '../law/legalLibrary'
import {
  academyQuestions,
  caseStudies,
  glossaryTerms,
  learningPaths,
  reflectionPrompts,
  type AcademyDifficulty,
} from './academyData'

const existingDocumentIds = new Set(legalDocuments.map((doc) => doc.id))
const difficulties: AcademyDifficulty[] = ['Débutant', 'Intermédiaire', 'Avancé']

describe('Intégrité du corpus WorldScope Academy', () => {
  it('contient au moins 80 QCM avec IDs uniques, toutes les matières, 3 difficultés et index de réponse valides', () => {
    expect(academyQuestions.length).toBeGreaterThanOrEqual(80)

    const ids = new Set<string>()
    for (const q of academyQuestions) {
      expect(ids.has(q.id), `ID QCM dupliqué : ${q.id}`).toBe(false)
      ids.add(q.id)

      expect(q.choices.length).toBeGreaterThanOrEqual(3)
      expect(new Set(q.choices).size, `Choix dupliqués dans ${q.id}`).toBe(q.choices.length)
      expect(Number.isInteger(q.answer)).toBe(true)
      expect(q.answer).toBeGreaterThanOrEqual(0)
      expect(q.answer).toBeLessThan(q.choices.length)
      expect(q.explanation.trim().length).toBeGreaterThan(20)
      expect(existingDocumentIds.has(q.documentId), `documentId inexistant dans ${q.id}: ${q.documentId}`).toBe(true)
    }

    for (const matter of legalMatters) {
      const byMatter = academyQuestions.filter((q) => q.matter === matter)
      expect(byMatter.length, `Trop peu de QCM pour ${matter}`).toBeGreaterThanOrEqual(8)
      for (const diff of difficulties) {
        expect(
          byMatter.some((q) => q.difficulty === diff),
          `Difficulté ${diff} manquante pour ${matter}`,
        ).toBe(true)
      }
    }
  })

  it('contient au moins 12 études de cas avec IDs uniques, documentIds valides et distinction réel/fictif', () => {
    expect(caseStudies.length).toBeGreaterThanOrEqual(12)

    const ids = new Set<string>()
    let realCount = 0
    let hypoCount = 0

    for (const item of caseStudies) {
      expect(ids.has(item.id), `ID étude de cas dupliqué : ${item.id}`).toBe(false)
      ids.add(item.id)
      expect(item.sourceUrl.startsWith('https://'), `URL invalide dans ${item.id}`).toBe(true)
      expect(item.documentIds.length).toBeGreaterThan(0)
      for (const docId of item.documentIds) {
        expect(existingDocumentIds.has(docId), `documentId inexistant dans ${item.id}: ${docId}`).toBe(true)
      }
      expect(item.questions.length).toBeGreaterThanOrEqual(3)
      if (item.isHypothetical) {
        hypoCount += 1
        expect(item.type.toLowerCase()).toContain('fictif')
      } else {
        realCount += 1
        expect(item.court).toBeTruthy()
      }
    }

    expect(realCount).toBeGreaterThanOrEqual(10)
    expect(hypoCount).toBeGreaterThanOrEqual(2)
  })

  it('fournit des questions de réflexion avec plan structuré pour chaque matière', () => {
    expect(reflectionPrompts.length).toBeGreaterThanOrEqual(legalMatters.length)
    const ids = new Set<string>()
    for (const item of reflectionPrompts) {
      expect(ids.has(item.id), `ID réflexion dupliqué : ${item.id}`).toBe(false)
      ids.add(item.id)
      expect(item.plan.problematique.length).toBeGreaterThan(20)
      expect(item.plan.sections.length).toBeGreaterThanOrEqual(2)
      expect(item.plan.references.length).toBeGreaterThan(0)
      for (const docId of item.documentIds) {
        expect(existingDocumentIds.has(docId), `documentId inexistant dans ${item.id}: ${docId}`).toBe(true)
      }
    }
    for (const matter of legalMatters) {
      expect(reflectionPrompts.some((r) => r.matter === matter)).toBe(true)
    }
  })

  it('contient un glossaire de 100+ termes incluant du latin juridique et des documentId valides', () => {
    expect(glossaryTerms.length).toBeGreaterThanOrEqual(100)
    const ids = new Set<string>()
    let latinCount = 0

    for (const term of glossaryTerms) {
      expect(ids.has(term.id), `ID glossaire dupliqué : ${term.id}`).toBe(false)
      ids.add(term.id)
      expect(term.term.trim().length).toBeGreaterThan(1)
      expect(term.definition.trim().length).toBeGreaterThan(20)
      if (term.isLatin) latinCount += 1
      if (term.documentId) {
        expect(existingDocumentIds.has(term.documentId), `documentId inexistant dans ${term.id}`).toBe(true)
      }
    }

    expect(latinCount).toBeGreaterThanOrEqual(25)
  })

  it('définit un parcours guidé cohérent pour chaque matière', () => {
    expect(learningPaths).toHaveLength(legalMatters.length)
    const pathIds = new Set<string>()
    const stepIds = new Set<string>()
    const caseIds = new Set(caseStudies.map((c) => c.id))

    for (const matter of legalMatters) {
      expect(learningPaths.some((p) => p.matter === matter)).toBe(true)
    }

    for (const path of learningPaths) {
      expect(pathIds.has(path.id)).toBe(false)
      pathIds.add(path.id)
      expect(path.steps.length).toBeGreaterThanOrEqual(4)
      for (const step of path.steps) {
        expect(stepIds.has(step.id)).toBe(false)
        stepIds.add(step.id)
      }
      for (const docId of path.documentIds) {
        expect(existingDocumentIds.has(docId), `documentId inexistant dans ${path.id}`).toBe(true)
      }
      for (const caseId of path.caseIds) {
        expect(caseIds.has(caseId), `caseId inexistant dans ${path.id}`).toBe(true)
      }
    }
  })
})

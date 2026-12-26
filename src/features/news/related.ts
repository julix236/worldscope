import type { NewsEvent } from '../../api/types'
import { fold } from '../../lib/format'
import { siteCountryName } from '../law/lawHelpers'
import { legalDocuments } from '../law/legalLibrary'
import { organizations } from '../law/organizations'
import { byDate } from './filters'

const titleWords = (event: NewsEvent) =>
  new Set(
    fold(event.title)
      .split(' ')
      .filter((word) => word.length > 4),
  )

export function similarEvents(event: NewsEvent, events: NewsEvent[], limit = 4) {
  const words = titleWords(event)
  const countries = new Set(event.countries.map((country) => country.iso3))
  return events
    .filter((other) => other.id !== event.id)
    .map((other) => ({
      other,
      score:
        other.countries.filter((country) => countries.has(country.iso3)).length * 3 +
        [...titleWords(other)].filter((word) => words.has(word)).length * 2 +
        Number(other.category === event.category) +
        Number(other.region === event.region),
    }))
    .filter(({ score }) => score >= 4)
    .sort((a, b) => b.score - a.score || byDate(a.other, b.other))
    .slice(0, limit)
    .map(({ other }) => other)
}

/** Rapprochement thématique : un mot-clé doit coïncider, un pays ou la catégorie seuls ne suffisent pas. */
export function relatedLaw(event: NewsEvent) {
  // Sans les noms de sources : « ONU Info » rattacherait tout à l’ONU.
  const text = ` ${fold(
    [
      event.title,
      event.summary,
      ...event.articles.map((article) => article.title),
      ...event.countries.map((country) => country.name),
    ].join(' '),
  )} `
  const hits = (values: string[]) => values.filter((value) => text.includes(` ${fold(value)} `))
  const countries = new Set(event.countries.map((country) => fold(country.name)))

  const documents = legalDocuments
    .map((document) => {
      const keywords = hits(document.eventKeywords)
      const named = document.countryNames.filter((name) => countries.has(fold(siteCountryName(name))))
      const reasons = [...keywords, ...named]
      const score = reasons.length * 2 + Number(document.eventCategories.includes(event.category))
      return { document, reasons, score: keywords.length ? score : 0 }
    })
    .filter(({ score }) => score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, 4)

  const linked = organizations
    .map((organization) => ({
      organization,
      reasons: hits([organization.name, organization.acronym, ...organization.keywords]),
    }))
    .filter(({ reasons }) => reasons.length)
    .sort((a, b) => b.reasons.length - a.reasons.length)
    .slice(0, 4)

  return { documents, organizations: linked }
}

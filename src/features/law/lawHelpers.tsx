import { Fragment, type ReactNode } from 'react'
import type { CountrySummary, NewsEvent } from '../../api/types'
import { fold } from '../../lib/format'
import { legalDocuments, type LegalDocument } from './legalLibrary'
import { organizations, type Organization } from './organizations'

// Le corpus emploie les noms Intl ; les fiches pays et les actualités, ceux de server/geo.ts.
const siteNames: Record<string, string> = {
  'Congo-Brazzaville': 'République du Congo',
  'Congo-Kinshasa': 'République démocratique du Congo',
  'Myanmar (Birmanie)': 'Birmanie',
  'R.A.S. chinoise de Hong Kong': 'Hong Kong',
  'R.A.S. chinoise de Macao': 'Macao',
  'Territoires palestiniens': 'Palestine',
  'État de la Cité du Vatican': 'Vatican',
}
export const siteCountryName = (name: string) => siteNames[name] ?? name

export type DocumentNature = 'in-force' | 'not-in-force' | 'non-treaty'

const EXCLUDED_REGION_CODES = new Set([
  'AC',
  'AN',
  'BU',
  'CP',
  'CS',
  'DD',
  'DG',
  'DY',
  'EA',
  'EU',
  'EZ',
  'FX',
  'HV',
  'IC',
  'NH',
  'QO',
  'RH',
  'SU',
  'TA',
  'TP',
  'UK',
  'UN',
  'VD',
  'XA',
  'XB',
  'YD',
  'YU',
  'ZR',
  'ZZ',
])

const regionDisplay = new Intl.DisplayNames(['fr'], { type: 'region' })

const frenchNameToIso2 = (() => {
  const map = new Map<string, string>()
  for (let first = 65; first <= 90; first += 1) {
    for (let second = 65; second <= 90; second += 1) {
      const code = String.fromCharCode(first) + String.fromCharCode(second)
      if (EXCLUDED_REGION_CODES.has(code)) continue
      const label = regionDisplay.of(code)
      if (label && label !== code && !/^[A-Z]{2}$/.test(label)) {
        map.set(fold(label), code)
      }
    }
  }
  return map
})()

export function iso2FromFrenchName(name: string): string | undefined {
  return frenchNameToIso2.get(fold(name))
}

export function flagFromIso2(iso2?: string): string {
  if (!iso2 || !/^[A-Z]{2}$/i.test(iso2)) return ''
  return [...iso2.toUpperCase()].map((char) => String.fromCodePoint(127397 + char.charCodeAt(0))).join('')
}

export type ResolvedCountry = {
  name: string
  iso2?: string
  iso3?: string
  flag: string
  region?: string
}

export function buildCountryLookup(countries?: CountrySummary[]) {
  const byIso2 = new Map<string, CountrySummary>()
  const byFoldedName = new Map<string, CountrySummary>()
  for (const country of countries ?? []) {
    if (country.iso2) byIso2.set(country.iso2.toUpperCase(), country)
    if (country.name) byFoldedName.set(fold(country.name), country)
  }
  return (name: string, explicitIso2?: string): ResolvedCountry => {
    const iso2 = (explicitIso2 ?? iso2FromFrenchName(name))?.toUpperCase()
    const summary = (iso2 ? byIso2.get(iso2) : undefined) ?? byFoldedName.get(fold(name))
    return {
      name,
      iso2: summary?.iso2?.toUpperCase() ?? iso2,
      iso3: summary?.iso3,
      flag: summary?.flag || flagFromIso2(summary?.iso2 ?? iso2),
      region: summary?.region,
    }
  }
}

export function documentYear(doc: LegalDocument): number {
  return doc.adoptedYear ?? Number(doc.date.match(/(?:18|19|20)\d{2}/)?.[0] ?? 0)
}

export function documentNature(doc: LegalDocument): DocumentNature {
  if (doc.entryIntoForce) return 'in-force'
  if (fold(doc.status).includes('non entree en vigueur')) return 'not-in-force'
  return 'non-treaty'
}

export function documentNatureLabel(nature: DocumentNature): string {
  if (nature === 'in-force') return 'Traité en vigueur'
  if (nature === 'not-in-force') return 'Adopté · non en vigueur'
  return 'Instrument non conventionnel'
}

export function buildLegalCitation(doc: LegalDocument): string {
  return `${doc.title} (${doc.date}), ${doc.institution}. Source officielle : ${doc.officialText}`
}

export function getRelatedDocuments(target: LegalDocument): LegalDocument[] {
  const ids = new Set<string>(target.relatedDocumentIds ?? [])
  for (const candidate of legalDocuments) {
    if (candidate.id !== target.id && candidate.relatedDocumentIds?.includes(target.id)) {
      ids.add(candidate.id)
    }
  }
  return legalDocuments.filter((doc) => ids.has(doc.id))
}

export function getLinkedOrganizationsForDocument(target: LegalDocument): Organization[] {
  const ids = new Set<string>(target.organizationIds)
  for (const org of organizations) {
    if (org.relatedDocumentIds?.includes(target.id)) {
      ids.add(org.id)
    }
  }
  return organizations.filter((org) => ids.has(org.id))
}

export function getLinkedDocumentsForOrganization(target: Organization): LegalDocument[] {
  const ids = new Set<string>(target.relatedDocumentIds ?? [])
  for (const doc of legalDocuments) {
    if (doc.organizationIds.includes(target.id)) {
      ids.add(doc.id)
    }
  }
  return legalDocuments.filter((doc) => ids.has(doc.id))
}

function stripDiacriticsWithMap(source: string) {
  let normalized = ''
  const indexMap: number[] = []
  for (let i = 0; i < source.length;) {
    const codePoint = source.codePointAt(i)!
    const charLen = codePoint > 0xffff ? 2 : 1
    const rawChar = source.slice(i, i + charLen)
    const stripped = rawChar
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .toLocaleLowerCase('fr')
    for (let k = 0; k < stripped.length; k += 1) {
      normalized += stripped[k]
      indexMap.push(i)
    }
    i += charLen
  }
  indexMap.push(source.length)
  return { normalized, indexMap }
}

export function tokenizeQuery(query: string): string[] {
  const cleaned = query
    .trim()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLocaleLowerCase('fr')
  if (!cleaned) return []
  return [...new Set(cleaned.split(/\s+/).filter((token) => token.length >= 2 || /^\d+$/.test(token)))]
}

export function findHighlightRanges(source: string, query: string): [number, number][] {
  const tokens = tokenizeQuery(query)
  if (!tokens.length || !source) return []
  const { normalized, indexMap } = stripDiacriticsWithMap(source)
  const rawRanges: [number, number][] = []

  for (const token of tokens) {
    let cursor = 0
    while (cursor <= normalized.length - token.length) {
      const hit = normalized.indexOf(token, cursor)
      if (hit === -1) break
      const origStart = indexMap[hit]
      const endPos = hit + token.length
      // Avance jusqu'à la frontière du caractère original complet.
      let origEnd = indexMap[endPos]
      while (origEnd === origStart && endPos < indexMap.length - 1) {
        origEnd = indexMap[endPos + 1]
        break
      }
      if (origEnd > origStart) rawRanges.push([origStart, origEnd])
      cursor = hit + Math.max(1, token.length)
    }
  }

  if (!rawRanges.length) return []
  rawRanges.sort((a, b) => a[0] - b[0] || b[1] - a[1])
  const merged: [number, number][] = [rawRanges[0]]
  for (let i = 1; i < rawRanges.length; i += 1) {
    const prev = merged[merged.length - 1]
    const curr = rawRanges[i]
    if (curr[0] <= prev[1]) {
      prev[1] = Math.max(prev[1], curr[1])
    } else {
      merged.push([curr[0], curr[1]])
    }
  }
  return merged
}

export function highlightText(text: string, query: string, markClass = 'll-mark'): ReactNode {
  const ranges = findHighlightRanges(text, query)
  if (!ranges.length) return text
  const parts: ReactNode[] = []
  let last = 0
  ranges.forEach(([start, end], index) => {
    if (start > last) parts.push(<Fragment key={`t-${index}`}>{text.slice(last, start)}</Fragment>)
    parts.push(
      <mark key={`m-${index}`} className={markClass}>
        {text.slice(start, end)}
      </mark>,
    )
    last = end
  })
  if (last < text.length) parts.push(<Fragment key="tail">{text.slice(last)}</Fragment>)
  return parts
}

export function matchesAllTokens(haystack: string, query: string): boolean {
  const tokens = tokenizeQuery(query)
  if (!tokens.length) return true
  const normalized = haystack
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLocaleLowerCase('fr')
  // Début de mot seulement : « mer » ne doit pas trouver « commerce ».
  return tokens.every((token) =>
    new RegExp(`(^|[^a-z0-9])${token.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}`).test(normalized),
  )
}

export function matchRelatedEventsForDocument(doc: LegalDocument, events: NewsEvent[], limit = 6): NewsEvent[] {
  const keywords = doc.eventKeywords.map(fold).filter(Boolean)
  const docCountries = new Set(doc.countryNames.map((name) => fold(siteCountryName(name))))
  const scored: { event: NewsEvent; score: number }[] = []

  for (const event of events) {
    const text = ` ${fold([event.title, event.summary, event.region, ...event.countries.map((c) => c.name)].join(' '))} `
    let score = 0
    for (const kw of keywords) {
      if (text.includes(` ${kw} `) || (kw.includes(' ') && text.includes(kw))) {
        score += 3
      }
    }
    const countryHit = event.countries.some((c) => docCountries.has(fold(c.name)))
    const categoryHit = doc.eventCategories.includes(event.category)
    if (score > 0 && categoryHit) score += 1
    if (score === 0 && countryHit && categoryHit && docCountries.size <= 4) score += 1
    if (score > 0) scored.push({ event, score })
  }

  return scored
    .sort((a, b) => b.score - a.score || Date.parse(b.event.publishedAt) - Date.parse(a.event.publishedAt))
    .slice(0, limit)
    .map((entry) => entry.event)
}

export function matchRelatedEventsForOrganization(
  org: Organization,
  events: NewsEvent[],
  includeMembers: boolean,
  limit = 10,
): NewsEvent[] {
  const terms = [...new Set([org.acronym, org.name, ...org.keywords].map(fold).filter((t) => t.length >= 2))]
  const memberSet = new Set(org.memberCountryNames.map((name) => fold(siteCountryName(name))))
  const scored: { event: NewsEvent; score: number }[] = []

  for (const event of events) {
    const text = ` ${fold([event.title, event.summary, ...event.sources.map((s) => s.name)].join(' '))} `
    let score = 0
    for (const term of terms) {
      if (text.includes(` ${term} `)) score += 4
    }
    if (includeMembers && event.countries.some((country) => memberSet.has(fold(country.name)))) {
      score += 1
    }
    if (score > 0) scored.push({ event, score })
  }

  return scored
    .sort((a, b) => b.score - a.score || Date.parse(b.event.publishedAt) - Date.parse(a.event.publishedAt))
    .slice(0, limit)
    .map((entry) => entry.event)
}

export function organizationsForCountry(countryName: string): Organization[] {
  const target = fold(countryName)
  return organizations.filter((org) => org.memberCountryNames.some((member) => fold(member) === target))
}

export function compareOrganizationMembers(orgA: Organization, orgB: Organization) {
  const mapA = new Map(orgA.memberCountryNames.map((name) => [fold(name), name]))
  const mapB = new Map(orgB.memberCountryNames.map((name) => [fold(name), name]))
  const shared: string[] = []
  const onlyA: string[] = []
  const onlyB: string[] = []

  for (const [key, label] of mapA) {
    if (mapB.has(key)) shared.push(label)
    else onlyA.push(label)
  }
  for (const [key, label] of mapB) {
    if (!mapA.has(key)) onlyB.push(label)
  }

  const sortFr = (a: string, b: string) => a.localeCompare(b, 'fr')
  shared.sort(sortFr)
  onlyA.sort(sortFr)
  onlyB.sort(sortFr)
  const unionCount = shared.length + onlyA.length + onlyB.length
  return {
    shared,
    onlyA,
    onlyB,
    unionCount,
    jaccardPercent: unionCount > 0 ? Math.round((shared.length / unionCount) * 100) : 0,
  }
}

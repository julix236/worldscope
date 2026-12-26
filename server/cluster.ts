import type { NewsCategory } from '../src/api/types.ts'
import { findMentions, type Location } from './geo.ts'
import { concept } from './lexicon.ts'
import { fold, type Token } from './text.ts'

export type Doc = {
  id: string
  sourceId: string
  title: string
  summary: string
  lang: string
  time: number
  category: NewsCategory
  location: Location
}

/** Parution d'une série : « (novembre 2026) », « Update 381 », « Situation Report N.º 2 ». */
export function issueOf(title: string) {
  const text = fold(title.replace(/n\s*\.?\s*[º°]/gi, 'no '))
  const month = new RegExp(`\\b(?:(\\d{1,2}) )?(${months.join('|')})(?: (\\d{1,2}))? (20\\d\\d)\\b`).exec(text)
  const number = /\b(?:update|issue|bulletin|edition|numero|no|report|rapport|sitrep|flash)(?: no)? (\d{1,4})\b/.exec(
    text,
  )
  return {
    date: month && `${month[4]}-${months.indexOf(month[2]) % 12}-${month[1] ?? month[3] ?? ''}`,
    number: number && !/^20\d\d$/.test(number[1]) ? number[1] : null,
  }
}

type Features = {
  issue: ReturnType<typeof issueOf>

  /** Termes du titre et du résumé, pondérés. */
  weights: Map<string, number>
  title: Set<string>
  /** Indices du titre comparables d'une langue à l'autre : nombres, noms propres, lieux précis, vocabulaire traduit. */
  shared: Set<string>
  norm: number
}

const HOUR = 3_600_000

// Deux séries de douze : français puis anglais, le rang modulo 12 donne le mois.
const months = (
  'janvier fevrier mars avril mai juin juillet aout septembre octobre novembre decembre ' +
  'january february march april may june july august september october november december'
).split(' ')

const stopwords = new Set(
  fold(`le la les l un une des de du d et ou a au aux en dans par pour sur avec sans sous entre vers chez ce cet cette ces
  son sa ses leur leurs notre nos votre il elle ils elles on nous vous qui que quoi dont ou se s ne n pas plus moins tres
  est sont etait ete etre a ont avait avoir fait faire dit selon apres avant pendant depuis alors comme mais si y c j qu
  tout tous toute toutes meme encore aussi deja contre face lors afin ainsi quand comment pourquoi quel quelle quels
  peut doit va vont deux trois un premier premiere jour jours an ans annee annees mois semaine direct video photos
  the a an of to in on at by for with from as is are was were be been being has have had it its this that these those
  he she they we you i his her their our and or but not no nor so than then after before over under into out up down off
  about against amid more most what when where who why how which while will would could should may might can says said say
  new year years day days week two three one first live update updates watch news report reports analysis explained
  world monde pays country countries people personnes international internationale government gouvernement president
  minister ministre monday tuesday wednesday thursday friday saturday sunday lundi mardi mercredi jeudi vendredi samedi
  dimanche december decembre january janvier november novembre`).split(' '),
)

const stem = (word: string) =>
  word.length > 5 ? word.replace(/(?:ements?|ations?|ing|ed|es|s)$/, '').slice(0, 9) : word.replace(/(?<=\w{3})s$/, '')

const isName = (token: Token) => /^\p{Lu}/u.test(token.raw)

function features(doc: Doc): Features {
  const weights = new Map<string, number>()
  const title = new Set<string>()
  const shared = new Set<string>()
  const read = (text: string, weight: number, inTitle: boolean) => {
    const { tokens, mentions } = findMentions(text)
    const covered = new Set<number>()
    const add = (term: string, value: number) => {
      weights.set(term, Math.max(weights.get(term) ?? 0, value))
      if (inTitle) title.add(term)
    }
    for (const mention of mentions) {
      for (let offset = 0; offset < mention.length; offset++) covered.add(mention.first + offset)
      add(`@${mention.iso3}`, weight * 0.6)
      if (mention.spot && mention.kind !== 'capital') add(`#${mention.spot.label}`, weight)
      if (mention.spot && inTitle) shared.add(`#${mention.spot.label}`)
      if (inTitle && mention.kind === 'actor' && !mention.spot) {
        const actor = concept(tokens[mention.first].text)
        if (actor) shared.add(actor)
      }
    }
    tokens.forEach((token, at) => {
      if (covered.has(at) || stopwords.has(token.text) || (token.text.length < 3 && !/^\d+$/.test(token.text))) return
      const term = stem(token.text)
      add(term, weight)
      if (!inTitle) return
      const translated = concept(token.text)
      if (translated) shared.add(translated)
      else if (/^\d{2,}$/.test(token.text) && !/^20\d\d$/.test(token.text)) shared.add(token.text)
      else if (at > 0 && isName(token) && token.text.length > 3) {
        // « Sheikh Hasina » compte pour un indice, pas deux.
        const previous = tokens[at - 1]
        if (isName(previous) && token.start - previous.end === 1) shared.delete(previous.text)
        shared.add(token.text)
      }
    })
  }
  // « 7 000 » et « 7,000 » deviennent 7000.
  read(doc.title.replace(/(\d)[\s,.\u202f](?=\d{3}\b)/g, '$1'), 1, true)
  read(doc.summary.slice(0, 260), 0.4, false)
  return { issue: issueOf(doc.title), weights, title, shared, norm: 0 }
}

const mentions = (doc: Doc, iso3: string) => doc.location.countries.some((country) => country.iso3 === iso3)

/** Deux articles ne sont rapprochés que sur des indices concordants : mieux vaut rater un lien que fusionner deux sujets. */
export function cluster(docs: Doc[]): Doc[][] {
  const known = new Map(docs.map((doc) => [doc, features(doc)]))
  const frequency = new Map<string, number>()
  for (const item of known.values())
    for (const term of item.weights.keys()) frequency.set(term, (frequency.get(term) ?? 0) + 1)
  const total = Math.max(docs.length, 50)
  const idf = (term: string) => Math.log(1 + total / (frequency.get(term) ?? 1))
  const rare = Math.log(1 + total / Math.max(4, total * 0.03))
  for (const item of known.values()) {
    let sum = 0
    for (const [term, weight] of item.weights) {
      const value = weight * idf(term)
      item.weights.set(term, value)
      sum += value * value
    }
    item.norm = Math.sqrt(sum) || 1
  }

  // « Frappes israéliennes à Gaza » et « au Liban » partagent un acteur, pas un lieu.
  const compatible = (a: Doc, b: Doc) => {
    const left = a.location.country?.iso3
    const right = b.location.country?.iso3
    return !left || !right || left === right || (mentions(a, right) && mentions(b, left))
  }

  const sameIssue = (a: Doc, b: Doc) => {
    const left = known.get(a)!.issue
    const right = known.get(b)!.issue
    if (left.date && right.date && left.date !== right.date) return false
    if (left.number && right.number && left.number !== right.number) return false
    // Une même source ne publie pas deux fois le même rapport : ce sont deux zones ou deux thèmes.
    return a.sourceId !== b.sourceId || !(left.date || left.number) || !(right.date || right.number)
  }

  const related = (a: Doc, b: Doc) => {
    const left = known.get(a)!
    const right = known.get(b)!
    if (a.lang !== b.lang || !compatible(a, b)) return false
    let dot = 0
    for (const [term, value] of left.weights) dot += value * (right.weights.get(term) ?? 0)
    const similarity = dot / (left.norm * right.norm)
    const headline = [...left.title].filter((term) => right.title.has(term))
    const strong = headline.filter((term) => !term.startsWith('@') && idf(term) >= rare)
    if (similarity >= 0.6 && strong.length >= 2) return true
    return similarity >= 0.36 && strong.length >= 2 && headline.length >= 3
  }

  const groups: Doc[][] = []
  for (const doc of [...docs].sort((a, b) => a.time - b.time)) {
    let best: Doc[] | undefined
    let bestShare = 0
    for (const group of groups) {
      if (doc.time - group[group.length - 1].time > 30 * HOUR || doc.time - group[0].time > 72 * HOUR) continue
      // Un seul article proche ne suffit pas : sinon les sujets s'enchaînent de proche en proche.
      if (!group.every((member) => sameIssue(doc, member))) continue
      const share = group.filter((member) => related(doc, member)).length / group.length
      if (share >= 0.5 && share > bestShare) {
        best = group
        bestShare = share
      }
    }
    if (best) best.push(doc)
    else groups.push([doc])
  }
  return consolidate(groups, known, sameIssue)
}

const mainCountry = (group: Doc[]) => {
  const votes = new Map<string, number>()
  for (const { location } of group)
    if (location.country) votes.set(location.country.iso3, (votes.get(location.country.iso3) ?? 0) + 1)
  return [...votes].sort((a, b) => b[1] - a[1])[0]?.[0]
}

/**
 * Second passage : réunit les fragments d'un même sujet (autre langue ou autre formulation) quand ils portent sur le
 * même pays, au même moment, et que leurs titres partagent assez d'indices.
 */
function consolidate(groups: Doc[][], known: Map<Doc, Features>, sameIssue: (a: Doc, b: Doc) => boolean) {
  const profile = (group: Doc[]) => {
    const counts = new Map<string, number>()
    for (const doc of group) for (const term of known.get(doc)!.shared) counts.set(term, (counts.get(term) ?? 0) + 1)
    const terms = new Set(
      [...counts].filter(([, count]) => count >= Math.max(1, group.length / 3)).map(([term]) => term),
    )
    const times = group.map((doc) => doc.time)
    return { group, terms, country: mainCountry(group), start: Math.min(...times), end: Math.max(...times) }
  }
  let profiles = groups.map(profile)
  const frequency = new Map<string, number>()
  for (const { terms } of profiles) for (const term of terms) frequency.set(term, (frequency.get(term) ?? 0) + 1)
  const total = Math.max(profiles.length, 50)
  const idf = (term: string) => Math.log(1 + total / (frequency.get(term) ?? 1))
  const weigh = (terms: Iterable<string>) => [...terms].reduce((sum, term) => sum + idf(term), 0)

  type Profile = (typeof profiles)[number]
  // Un raid au Tchad près du Niger peut être rattaché à l'un ou à l'autre.
  const cites = (group: Doc[], iso3: string) => group.filter((doc) => mentions(doc, iso3)).length >= group.length / 2
  const affinity = (left: Profile, right: Profile) => {
    if (!left.country || !right.country) return 0
    if (left.country !== right.country && !(cites(left.group, right.country) && cites(right.group, left.country)))
      return 0
    if (left.start - right.end > 14 * HOUR || right.start - left.end > 14 * HOUR) return 0
    if (Math.max(left.end, right.end) - Math.min(left.start, right.start) > 36 * HOUR) return 0
    const common = [...left.terms].filter((term) => right.terms.has(term))
    const enough = common.length >= 3 || (common.length === 2 && common.some((term) => /^\d+$/.test(term)))
    if (!enough || !common.some((term) => idf(term) >= Math.log(1 + total / 12))) return 0
    const weight = weigh(common)
    const share = weight / Math.min(weigh(left.terms), weigh(right.terms))
    const breadth = weight / weigh(new Set([...left.terms, ...right.terms]))
    if (weight < 8 || share < 0.45 || breadth < 0.25) return 0
    return left.group.every((a) => right.group.every((b) => sameIssue(a, b))) ? weight : 0
  }

  // Chaque tour réunit les meilleures paires ; un sujet scindé en quatre demande donc deux tours.
  for (;;) {
    const pairs = profiles
      .flatMap((left, at) => profiles.slice(at + 1).map((right) => ({ left, right, weight: affinity(left, right) })))
      .filter((pair) => pair.weight)
      .sort((a, b) => b.weight - a.weight)
    if (!pairs.length) return profiles.map((item) => item.group)
    const merged = new Set<Profile>()
    const next: Profile[] = []
    for (const { left, right } of pairs) {
      if (merged.has(left) || merged.has(right)) continue
      merged.add(left).add(right)
      next.push(profile([...left.group, ...right.group].sort((a, b) => a.time - b.time)))
    }
    profiles = [...next, ...profiles.filter((item) => !merged.has(item))]
  }
}

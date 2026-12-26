import type { NewsArticle, NewsCategory, NewsEvent, NewsPayload, NewsSource } from '../src/api/types.ts'
import { categorize, categoryColors } from './categorize.ts'
import { cluster, type Doc } from './cluster.ts'
import { locate } from './geo.ts'
import { cached, fetchText, messageOf, track } from './http.ts'
import { pageSummary, parseFeed, parseWho, type RawArticle } from './parse.ts'
import { feeds, type Feed } from './sources.ts'
import { escapeXml } from './text.ts'

const DAY = 86_400_000
// Les institutions publient peu : leurs textes restent visibles plus longtemps.
const retention = (feed: Feed) => (feed.official || feed.ngo ? 21 : 7) * DAY
const MAX_ARTICLES = 1800
const MAX_PER_FEED = 60

const feedById = new Map(feeds.map((feed) => [feed.id, feed]))

type Classified = RawArticle & Doc

export function classify(article: RawArticle, feed: Feed): Classified {
  return {
    ...article,
    time: Date.parse(article.publishedAt),
    location: locate(article.title, article.summary),
    category: categorize(article.title, article.summary, article.tags, feed.fallback),
  }
}

export function verify(sources: Feed[]): NewsEvent['verification'] {
  const official = sources.filter((source) => source.official)
  const media = new Set(sources.filter((source) => !source.official).map((source) => source.publisher))
  if (media.size + (official.length ? 1 : 0) >= 2 && media.size) {
    const count = media.size + new Set(official.map((source) => source.publisher)).size
    return {
      level: 'corroborated',
      status: `Repris par ${count} éditeurs indépendants`,
      explanation:
        'Plusieurs éditeurs distincts traitent le même événement. Le rapprochement est automatique et les articles peuvent s’appuyer sur une même dépêche d’agence : ce n’est pas une vérification des faits.',
    }
  }
  if (official.length)
    return {
      level: 'official',
      status: 'Source institutionnelle',
      explanation: `Publication de ${official[0].name}. Elle fait foi sur la position de l’institution, pas sur l’ensemble des faits rapportés, et aucun autre éditeur du flux ne l’a encore reprise.`,
    }
  const only = sources[0]
  return {
    level: 'single',
    status: only.ngo ? 'Source unique (organisation non gouvernementale)' : 'Source unique',
    explanation: `Un seul éditeur du flux rapporte cet événement (${only.name}). WorldScope n’a pas recoupé le contenu auprès d’une seconde source.`,
  }
}

const majority = (group: Classified[]) => {
  const counts = new Map<NewsCategory, number>()
  for (const doc of group)
    counts.set(doc.category, (counts.get(doc.category) ?? 0) + (doc.category === 'Autre' ? 0.1 : 1))
  return [...counts].sort((a, b) => b[1] - a[1])[0][0]
}

const publicArticle = (doc: Classified): NewsArticle => ({
  id: doc.id,
  title: doc.title,
  summary: doc.summary,
  publishedAt: doc.publishedAt,
  url: doc.url,
  imageUrl: doc.imageUrl,
  sourceId: doc.sourceId,
  sourceName: doc.sourceName,
  lang: doc.lang,
})

export function toEvent(group: Classified[], id = group[0].id): NewsEvent {
  const oldest = group.reduce((a, b) => (a.time <= b.time ? a : b))
  const recent = [...group].sort((a, b) => b.time - a.time)
  // Titre affiché : l'article français le plus récent s'il existe, avec un résumé de préférence.
  const lead =
    recent.find((doc) => doc.lang === 'fr' && doc.summary) ??
    recent.find((doc) => doc.lang === 'fr') ??
    recent.find((doc) => doc.summary) ??
    recent[0]
  const category = majority(group)
  const votes = new Map<string, number>()
  for (const doc of group) {
    const iso3 = doc.location.country?.iso3
    if (iso3) votes.set(iso3, (votes.get(iso3) ?? 0) + 1)
  }
  const main = [...votes].sort((a, b) => b[1] - a[1])[0]?.[0]
  const located = [lead, ...recent].filter((doc) => doc.location.country?.iso3 === main)
  const location =
    located.find((doc) => doc.location.locationPrecision === 'city')?.location ?? located[0]?.location ?? lead.location
  // Dans un groupe, un pays cité par un seul article est une mention incidente.
  const citations = new Map<string, number>()
  for (const doc of group)
    for (const { iso3 } of doc.location.countries) citations.set(iso3, (citations.get(iso3) ?? 0) + 1)
  const quorum = group.length < 3 ? 1 : Math.max(2, group.length / 4)
  const countries = [
    ...new Map(
      [...location.countries, ...recent.flatMap((doc) => doc.location.countries)].map((ref) => [ref.iso3, ref]),
    ).values(),
  ].filter(({ iso3 }) => iso3 === location.country?.iso3 || citations.get(iso3)! >= quorum)
  const used = [...new Set(recent.map((doc) => doc.sourceId))].map((sourceId) => feedById.get(sourceId)!)
  const sources: NewsSource[] = used.map((feed) => ({
    id: feed.id,
    name: feed.name,
    url: feed.site,
    kind: feed.official || feed.ngo ? 'institution' : 'presse',
    lang: feed.lang,
  }))
  return {
    id,
    title: lead.title,
    summary: lead.summary,
    publishedAt: recent[0].publishedAt,
    firstSeenAt: oldest.publishedAt,
    category,
    color: categoryColors[category],
    ...location,
    countries,
    imageUrl: lead.imageUrl ?? recent.find((doc) => doc.imageUrl)?.imageUrl,
    lang: lead.lang,
    sources,
    articles: recent.map(publicArticle),
    verification: verify(used),
  }
}

// Mémoire des articles déjà vus : les flux courts perdent les leurs en quelques heures.
const archive = new Map<string, Classified>()
const eventIds = new Map<string, string>()

export function buildEvents(docs: Classified[]): NewsEvent[] {
  const unique = new Map<string, Classified>()
  for (const doc of docs) {
    const key = `${feedById.get(doc.sourceId)!.publisher}|${doc.lang}|${doc.title.toLowerCase()}`
    const existing = unique.get(key)
    if (!existing || existing.time < doc.time) unique.set(key, doc)
  }
  const taken = new Set<string>()
  const events = (cluster([...unique.values()]) as Classified[][]).map((group) => {
    // L'identifiant survit à l'arrivée de nouveaux articles : liens et favoris restent valides.
    const id = group.map((doc) => eventIds.get(doc.id)).find((known) => known && !taken.has(known)) ?? group[0].id
    taken.add(id)
    for (const doc of group) eventIds.set(doc.id, id)
    return toEvent(group, id)
  })
  return events.sort((a, b) => Date.parse(b.publishedAt) - Date.parse(a.publishedAt))
}

// Extraits lus sur la page de l'article quand le flux n'en donne pas ; '' = page déjà consultée, sans description.
const pageSummaries = new Map<string, string>()
const refusals = new Set<string>()

export async function fillSummaries(articles: RawArticle[], feed: Feed): Promise<RawArticle[]> {
  const host = new URL(feed.site).host
  const missing = articles.filter(
    (item) => !item.summary && !pageSummaries.has(item.id) && new URL(item.url).host === host,
  )
  for (let at = 0; at < missing.length && at < 30 && !refusals.has(feed.id); at += 5)
    await Promise.all(
      missing.slice(at, at + 5).map(async (item) => {
        try {
          const page = await fetchText(item.url, { timeout: 5_000, accept: 'text/html' })
          pageSummaries.set(item.id, pageSummary(page, item.title))
        } catch (error) {
          // Un site qui refuse la lecture de ses pages n'est plus sollicité ; une panne passagère sera retentée.
          if (/HTTP 40[13]/.test(messageOf(error))) refusals.add(feed.id)
        }
      }),
    )
  return articles.map((item) => (item.summary ? item : { ...item, summary: pageSummaries.get(item.id) ?? '' }))
}

/** Reprend une collecte précédente quand le processus ne dure pas (publication statique). */
export function restore(events: NewsEvent[]) {
  for (const event of events)
    for (const article of event.articles) {
      const feed = feedById.get(article.sourceId)
      if (!feed) continue
      // Les étiquettes du flux ne sont pas publiées : reclasser sans elles changerait la catégorie.
      archive.set(article.id, { ...classify({ ...article, tags: '' }, feed), category: event.category })
      eventIds.set(article.id, event.id)
    }
}

async function collect(): Promise<NewsPayload> {
  const now = Date.now()
  const results = await Promise.all(
    feeds.map((feed) =>
      track(
        { id: feed.id, name: feed.name, url: feed.site },
        async () => {
          const text = await fetchText(feed.url)
          const articles = feed.format === 'who' ? parseWho(text, feed, now) : parseFeed(text, feed, now)
          const recent = articles
            .filter((article) => now - Date.parse(article.publishedAt) < retention(feed))
            .sort((a, b) => Date.parse(b.publishedAt) - Date.parse(a.publishedAt))
            .slice(0, MAX_PER_FEED)
          return (await fillSummaries(recent, feed)).map((article) => classify(article, feed))
        },
        (articles) => articles.length,
      ),
    ),
  )
  for (const { value } of results) for (const article of value ?? []) archive.set(article.id, article)
  const kept = [...archive.values()]
    .filter((article) => now - article.time < retention(feedById.get(article.sourceId)!))
    .sort((a, b) => b.time - a.time)
    .slice(0, MAX_ARTICLES)
  if (!kept.length) throw new Error('Aucune source d’actualité ne répond.')
  archive.clear()
  for (const article of kept) archive.set(article.id, article)
  for (const known of [eventIds, pageSummaries]) for (const id of known.keys()) if (!archive.has(id)) known.delete(id)
  return {
    events: buildEvents(kept),
    sources: results.map((result) => result.status),
    generatedAt: new Date(now).toISOString(),
  }
}

export const getNews = () => cached('news', 5 * 60_000, collect, 3 * 3_600_000)

export type FeedFilter = { country?: string; category?: NewsCategory }

export function toRss(events: NewsEvent[], filter: FeedFilter, self: string, generatedAt: string) {
  const label = [filter.country, filter.category].filter(Boolean).join(' · ')
  const items = events
    .filter(
      (event) =>
        (!filter.country || event.countries.some((country) => country.iso3 === filter.country)) &&
        (!filter.category || event.category === filter.category),
    )
    .slice(0, 100)
    .map((event) => {
      const article = event.articles.find((entry) => entry.title === event.title) ?? event.articles[0]
      const credits = `Sources : ${event.sources.map((source) => source.name).join(', ')}. ${event.verification.status}.`
      return `<item><title>${escapeXml(event.title)}</title><link>${escapeXml(article.url)}</link><guid isPermaLink="false">${event.id}</guid><pubDate>${new Date(event.publishedAt).toUTCString()}</pubDate><category>${escapeXml(event.category)}</category><description>${escapeXml([event.summary, credits].filter(Boolean).join(' — '))}</description></item>`
    })
  return `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom"><channel><title>${escapeXml(`WorldScope${label ? ` · ${label}` : ''}`)}</title><link>${escapeXml(new URL('/', self).href)}</link><atom:link href="${escapeXml(self)}" rel="self" type="application/rss+xml"/><description>Actualités internationales agrégées et sourcées.</description><language>fr</language><lastBuildDate>${new Date(generatedAt).toUTCString()}</lastBuildDate>${items.join('')}</channel></rss>`
}

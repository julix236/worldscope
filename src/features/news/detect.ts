import type { NewsEvent } from '../../api/types'
import { matchesWatch, type Preferences } from '../../lib/watch'
import { findCurrent, newArticles } from './filters'

const MAX_SEEN = 6000

/** `seen` mêle identifiants d'événements et d'articles. Vide au premier passage : on mémorise sans notifier. */
export function detectNews(events: NewsEvent[], prefs: Preferences, seen: string[]) {
  const known = new Set(seen)
  const unseen = (event: NewsEvent) => !known.has(event.id) && !event.articles.some((article) => known.has(article.id))
  const first = seen.length === 0

  const fresh = first ? [] : events.filter((event) => unseen(event) && matchesWatch(event, prefs))
  const updates = first
    ? []
    : prefs.savedEvents.flatMap((saved) => {
        const current = findCurrent(saved, events)
        if (!current) return []
        const articles = newArticles(saved, current).filter((article) => !known.has(article.id))
        return articles.length ? [{ event: current, count: articles.length }] : []
      })

  const present = events.flatMap((event) => [event.id, ...event.articles.map((article) => article.id)])
  const next = [...new Set([...present, ...seen])].slice(0, MAX_SEEN)
  return { fresh, updates, seen: next }
}

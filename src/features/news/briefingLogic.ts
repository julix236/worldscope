import type { Hazard, NewsEvent } from '../../api/types'
import { formatDateTime } from '../../lib/format'
import { matchesWatch, type Preferences } from '../../lib/watch'
import { byCoverage } from './filters'
import { mdLink, mdText } from './exports'

export type Section = { title: string; events: NewsEvent[] }

const group = (events: NewsEvent[], key: (event: NewsEvent) => string, limit: number): Section[] => {
  const groups = new Map<string, NewsEvent[]>()
  for (const event of events) groups.set(key(event), [...(groups.get(key(event)) ?? []), event])
  return [...groups]
    .sort((a, b) => b[1].length - a[1].length || a[0].localeCompare(b[0], 'fr'))
    .map(([title, items]) => ({ title, events: items.slice(0, limit) }))
}

export function buildBriefing(
  events: NewsEvent[],
  hazards: Hazard[],
  prefs: Preferences,
  hours: number,
  now = Date.now(),
) {
  const recent = (date: string) => Date.parse(date) >= now - hours * 3_600_000
  const window = events.filter((event) => recent(event.publishedAt)).sort(byCoverage)
  const top = window.slice(0, 8)
  const followed = window.filter((event) => matchesWatch(event, prefs)).slice(0, 10)
  const regions = group(window, (event) => event.region, 4)
  const themes = group(window, (event) => event.category, 4)
  const majorHazards = hazards
    .filter((hazard) => hazard.severity !== 'info' && recent(hazard.at))
    .sort(
      (a, b) =>
        Number(b.severity === 'critical') - Number(a.severity === 'critical') || Date.parse(b.at) - Date.parse(a.at),
    )
    .slice(0, 10)

  const read = [
    ...[...top, ...followed].flatMap((event) => [event.title, event.summary]),
    ...[...regions, ...themes].flatMap((section) => section.events.map((event) => event.title)),
    ...majorHazards.map((hazard) => hazard.title),
  ]
  const words = read.join(' ').split(/\s+/).filter(Boolean).length
  return {
    total: window.length,
    top,
    followed,
    regions,
    themes,
    hazards: majorHazards,
    minutes: Math.max(1, Math.round(words / 200)),
  }
}

export type Briefing = ReturnType<typeof buildBriefing>

export function briefingMarkdown(briefing: Briefing, label: string, now = new Date()) {
  const link = (event: NewsEvent) => {
    const article = event.articles[0]
    const sources = event.sources.map((source) => source.name).join(', ')
    return `- ${article ? mdLink(event.title, article.url) : mdText(event.title)} · ${mdText(sources)}, ${formatDateTime(event.publishedAt)}`
  }
  const full = (event: NewsEvent) => `${link(event)}\n  > ${mdText(event.summary)}`
  const lines = [
    `# Revue de presse · ${label}`,
    '',
    `Établie le ${formatDateTime(now.toISOString())} à partir de ${briefing.total} événements. Titres et extraits des sources citées.`,
  ]
  const add = (title: string, body: string[]) => {
    if (body.length) lines.push('', `## ${title}`, '', ...body)
  }
  add('À la une', briefing.top.map(full))
  add('Mes suivis', briefing.followed.map(full))
  add(
    'Aléas majeurs',
    briefing.hazards.map(
      (hazard) => `- ${mdLink(hazard.title, hazard.url)} · ${mdText(hazard.source)}, ${formatDateTime(hazard.at)}`,
    ),
  )
  for (const section of briefing.regions) add(`Région : ${section.title}`, section.events.map(link))
  for (const section of briefing.themes) add(`Thème : ${section.title}`, section.events.map(link))
  return lines.join('\n') + '\n'
}

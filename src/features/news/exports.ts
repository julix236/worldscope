import type { NewsEvent } from '../../api/types'
import { formatDateTime } from '../../lib/format'

export const mdText = (value: string) => value.replace(/\s+/g, ' ').replace(/([\\`*_[\]<>#|])/g, '\\$1')
export const mdLink = (label: string, url: string) =>
  `[${mdText(label)}](${url.replace(/\(/g, '%28').replace(/\)/g, '%29').replace(/\s/g, '%20')})`

export const citation = (title: string, source: string, publishedAt: string, url: string, now = new Date()) =>
  `« ${title} », ${source}, ${formatDateTime(publishedAt)}. ${url} (consulté le ${now.toLocaleDateString('fr-FR')}).`

export function csvCell(value: string) {
  // Les titres viennent de flux externes : on neutralise les formules de tableur.
  const safe = /^[=+\-@\t\r]/.test(value) ? `'${value}` : value
  return `"${safe.replace(/"/g, '""')}"`
}

export function savedToCsv(events: NewsEvent[], notes: Record<string, string>) {
  const header = ['Titre', 'Publication', 'Catégorie', 'Pays', 'Région', 'Recoupement', 'Sources', 'Liens', 'Note']
  const rows = events.map((event) => [
    event.title,
    event.publishedAt,
    event.category,
    event.countries.map((country) => country.name).join(', '),
    event.region,
    event.verification.status,
    event.sources.map((source) => source.name).join(', '),
    event.articles.map((article) => article.url).join(' '),
    notes[event.id] ?? '',
  ])
  return [header, ...rows].map((row) => row.map(csvCell).join(',')).join('\r\n')
}

export const articleLines = (event: NewsEvent) =>
  event.articles.map(
    (article) =>
      `- ${mdLink(article.title, article.url)} · ${mdText(article.sourceName)}, ${formatDateTime(article.publishedAt)}`,
  )

export function savedToMarkdown(events: NewsEvent[], notes: Record<string, string>) {
  const blocks = events.map((event) =>
    [
      `## ${mdText(event.title)}`,
      '',
      `${event.category} · ${event.region} · ${formatDateTime(event.publishedAt)} · ${event.verification.status}`,
      '',
      `> ${mdText(event.summary)}`,
      '',
      ...articleLines(event),
      ...(notes[event.id] ? ['', `Note : ${mdText(notes[event.id])}`] : []),
    ].join('\n'),
  )
  return ['# Événements enregistrés · WorldScope', ...blocks].join('\n\n') + '\n'
}

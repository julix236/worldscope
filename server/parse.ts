import { XMLParser } from 'fast-xml-parser'
import type { NewsArticle } from '../src/api/types.ts'
import type { Feed } from './sources.ts'
import { cleanText, excerpt, fold, safeUrl, truncate } from './text.ts'
import { shortHash } from './http.ts'

export type RawArticle = NewsArticle & { tags: string }
type Node = Record<string, unknown>

// Les entités sont décodées après coup : le parseur n'en développe aucune, donc pas d'expansion en cascade.
const parser = new XMLParser({
  ignoreAttributes: false,
  attributeNamePrefix: '@',
  textNodeName: '#',
  processEntities: false,
  parseTagValue: false,
  parseAttributeValue: false,
})

const list = (value: unknown): unknown[] =>
  Array.isArray(value) ? value : value == null || value === '' ? [] : [value]
const node = (value: unknown): Node => (value && typeof value === 'object' ? (value as Node) : {})
export const textOf = (value: unknown): string => {
  const first = list(value)[0]
  if (typeof first === 'string') return first
  return typeof node(first)['#'] === 'string' ? (node(first)['#'] as string) : ''
}
export const attribute = (value: unknown, name: string) => {
  const found = node(value)[`@${name}`]
  return typeof found === 'string' ? found : ''
}

export function parseXml(xml: string): Node {
  return parser.parse(xml.replace(/^\ufeff/, '')) as Node
}

export function parseItems(xml: string): Node[] {
  const root = parseXml(xml)
  const items =
    node(node(root.rss).channel).item ?? node(root['rdf:RDF']).item ?? node(root.feed).entry ?? node(root.channel).item
  if (items === undefined && !root.rss && !root.feed && !root['rdf:RDF']) throw new Error('Format de flux inconnu')
  return list(items).map(node)
}

const frenchMonths = ['janv', 'fevr', 'mars', 'avr', 'mai', 'juin', 'juil', 'aout', 'sept', 'oct', 'nov', 'dec']

/** Accepte aussi « mar, 22 Déc 2026 11:49:48 +0100 » (CICR). */
export function parseDate(value: string) {
  const time = Date.parse(value.trim())
  if (Number.isFinite(time)) return time
  const parts = /(\d{1,2}) (\p{L}+)\.? (\d{4}) (\d{2}:\d{2}(?::\d{2})?) ?(\S*)/u.exec(value)
  const month = parts ? frenchMonths.findIndex((name) => fold(parts[2]).startsWith(name)) : -1
  return parts && month >= 0
    ? Date.parse(
        `${parts[1]} ${new Date(2000, month).toLocaleString('en', { month: 'short' })} ${parts[3]} ${parts[4]} ${parts[5]}`,
      )
    : NaN
}

function linkOf(item: Node) {
  const links = list(item.link)
  const atom = links.find((link) => ['', 'alternate'].includes(attribute(link, 'rel')) && attribute(link, 'href'))
  return cleanText(atom ? attribute(atom, 'href') : textOf(links))
}

function imageOf(item: Node, html: string) {
  const media = [
    ...list(item['media:content']),
    ...list(item['media:thumbnail']),
    ...list(item['media:group']).flatMap((group) => [
      ...list(node(group)['media:content']),
      ...list(node(group)['media:thumbnail']),
    ]),
    ...list(item.enclosure),
  ]
  const candidates = media
    .filter((entry) => {
      const type = attribute(entry, 'type') || attribute(entry, 'medium')
      return !type || type.startsWith('image')
    })
    .map((entry) => ({ url: attribute(entry, 'url'), width: Number(attribute(entry, 'width')) || 0 }))
    .filter((entry) => entry.url && !/\.(mp4|mp3|m3u8|webm)(\?|$)/i.test(entry.url))
    .sort((a, b) => b.width - a.width)
  const inline = /<img[^>]+src=["']([^"']+)["']/i.exec(
    html
      .replace(/&lt;/g, '<')
      .replace(/&gt;/g, '>')
      .replace(/&quot;/g, '"'),
  )
  const url = safeUrl(cleanText(candidates[0]?.url ?? inline?.[1] ?? ''))
  if (!url) return undefined
  url.protocol = 'https:'
  // Le flux France 24 pointe une variante JFIF de suivi 1×1 ; la même image existe en JPEG.
  return url.href.endsWith('.jfif') ? url.href.replace('/w:1024/', '/w:1280/').replace(/\.jfif$/, '.jpg') : url.href
}

// Sport, culture et divertissement : hors du champ de l'observatoire.
const offTopic =
  /\/(sports?|football|soccer|cricket|rugby|tennis|olympics|jeux-olympiques|cultures?|music|musique|cinema|movies|celebrity|people|lifestyle|travel|voyages?|food|cuisine|recipes|fashion|mode|horoscope|jeux|games|puzzles|crosswords|video-games|entertainment|arts?|books|livres|tv-and-radio|wellness|style|quiz|culture-hub)\//i

// Bulletins et journaux : un sommaire, pas un événement.
const bulletin = /^(l['’]info du jour|latest news bulletin|le journal de|journal (monde|afrique))\b/i

const tracking = /^(utm_\w+|at_\w+|cmp|xtor|traffic_source|ref|rss|partner|emc|smid|maca)$/i

function article(
  feed: Feed,
  now: number,
  raw: { title: string; url: string; summary: string; date: string; imageUrl?: string; tags?: string },
): RawArticle | null {
  const title = truncate(cleanText(raw.title), 300)
  const url = safeUrl(raw.url, feed.site)
  const time = parseDate(raw.date)
  if (
    !title ||
    !url ||
    !Number.isFinite(time) ||
    time > now + 3_600_000 ||
    offTopic.test(url.pathname) ||
    bulletin.test(title)
  )
    return null
  for (const key of [...url.searchParams.keys()]) if (tracking.test(key)) url.searchParams.delete(key)
  return {
    id: shortHash(url.href),
    title,
    summary: truncate(excerpt(raw.summary, title), 420),
    publishedAt: new Date(Math.min(time, now)).toISOString(),
    url: url.href,
    imageUrl: raw.imageUrl,
    sourceId: feed.id,
    sourceName: feed.name,
    lang: feed.lang,
    tags: cleanText(raw.tags ?? ''),
  }
}

export function parseFeed(xml: string, feed: Feed, now = Date.now()): RawArticle[] {
  const found = parseItems(xml).map((item) => {
    const html =
      textOf(item.description) || textOf(item.summary) || textOf(item.content) || textOf(item['content:encoded'])
    return article(feed, now, {
      title: textOf(item.title),
      url: linkOf(item) || (attribute(list(item.guid)[0], 'isPermaLink') === 'false' ? '' : textOf(item.guid)),
      summary: html,
      date: cleanText(
        textOf(item.pubDate) ||
          textOf(item['dc:date']) ||
          textOf(item.published) ||
          textOf(item.updated) ||
          textOf(item['a10:updated']) ||
          textOf(item['atom:updated']),
      ),
      imageUrl: imageOf(item, html),
      tags: list(item.category)
        .map((entry) => textOf(entry) || attribute(entry, 'term'))
        .join(' · '),
    })
  })
  return found.filter((entry) => entry !== null)
}

/** Description publiée dans l'en-tête d'une page d'article. */
export function pageSummary(html: string, title: string) {
  const metas = (html.slice(0, 400_000).match(/<meta\b[^>]*>/gi) ?? []).map((tag) => ({
    name: /\b(?:name|property)=["']([^"']+)/i.exec(tag)?.[1].toLowerCase(),
    content: /\bcontent=(?:"([^"]*)"|'([^']*)')/i.exec(tag),
  }))
  for (const name of ['og:description', 'description']) {
    const content = metas.find((meta) => meta.name === name)?.content
    const text = excerpt(content?.[1] ?? content?.[2] ?? '', title)
    if (text) return truncate(text, 420)
  }
  return ''
}

/** L'OMS a abandonné son flux RSS au profit d'une API JSON publique. */
export function parseWho(json: string, feed: Feed, now = Date.now()): RawArticle[] {
  const items = list(node(JSON.parse(json)).value).map(node)
  const string = (value: unknown) => (typeof value === 'string' ? value : '')
  return items
    .map((item) =>
      article(feed, now, {
        title: string(item.Title),
        url: `https://www.who.int/news/item${string(item.ItemDefaultUrl)}`,
        summary: '',
        date: string(item.PublicationDateAndTime),
        imageUrl: safeUrl(string(item.ThumbnailUrl))?.href,
      }),
    )
    .filter((entry) => entry !== null)
}

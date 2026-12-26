import { fold } from '../lib/format'

export type Searchable = { key: string; group: string; title: string; detail: string; keywords?: string }

export type Indexed<T extends Searchable> = { item: T; title: string; all: string }

export const indexItems = <T extends Searchable>(items: T[]): Indexed<T>[] =>
  items.map((item) => {
    const title = fold(item.title)
    return { item, title, all: `${title} ${fold(`${item.detail} ${item.keywords ?? ''}`)}` }
  })

function score({ title, all }: Indexed<Searchable>, phrase: string, words: string[]) {
  if (title === phrase) return 100
  if (title.startsWith(phrase)) return 80
  if (` ${title}`.includes(` ${phrase}`)) return 60
  if (words.every((word) => ` ${title}`.includes(` ${word}`))) return 50
  if (words.every((word) => ` ${all}`.includes(` ${word}`))) return 30
  return words.every((word) => all.includes(word)) ? 10 : 0
}

/** Résultats groupés ; le groupe qui contient la meilleure correspondance vient en premier. */
export function search<T extends Searchable>(index: Indexed<T>[], query: string, perGroup = 6) {
  const phrase = fold(query)
  if (!phrase) return []
  const words = phrase.split(' ')
  const ranked = index
    .map((entry) => ({ item: entry.item, score: score(entry, phrase, words) }))
    .filter((entry) => entry.score)
    .sort((a, b) => b.score - a.score)
  const groups = new Map<string, T[]>()
  for (const { item } of ranked) {
    const group = groups.get(item.group) ?? []
    if (!group.length) groups.set(item.group, group)
    if (group.length < perGroup) group.push(item)
  }
  return [...groups].map(([name, items]) => ({ name, items }))
}

// Sans accents mais de même longueur que l'original, pour reporter les positions sur le texte affiché.
const flatten = (value: string) =>
  value
    .split('')
    .map((char) => char.normalize('NFD')[0].toLowerCase()[0])
    .join('')

export function highlight(text: string, query: string) {
  const flat = flatten(text)
  const marked = new Array<boolean>(text.length).fill(false)
  for (const word of fold(query).split(' ').filter(Boolean)) {
    for (let at = flat.indexOf(word); at >= 0; at = flat.indexOf(word, at + word.length)) {
      marked.fill(true, at, at + word.length)
    }
  }
  const parts: { text: string; match: boolean }[] = []
  for (let i = 0; i < text.length; i++) {
    const last = parts.at(-1)
    if (last && last.match === marked[i]) last.text += text[i]
    else parts.push({ text: text[i], match: marked[i] })
  }
  return parts
}

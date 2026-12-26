import { WATCH_KEY } from '../../lib/watch'
import { writeStored } from '../../lib/storage'

const PREFIX = 'worldscope-'
export const NOTES_KEY = 'worldscope-watch-notes-v1'

export type Backup = { app: 'worldscope'; version: 1; exportedAt: string; data: Record<string, unknown> }

export function buildBackup(storage: Pick<Storage, 'length' | 'key' | 'getItem'>): Backup {
  const data: Record<string, unknown> = {}
  for (let index = 0; index < storage.length; index++) {
    const key = storage.key(index)
    if (!key?.startsWith(PREFIX)) continue
    try {
      data[key] = JSON.parse(storage.getItem(key) ?? '')
    } catch {
      /* valeur illisible : non exportée */
    }
  }
  return { app: 'worldscope', version: 1, exportedAt: new Date().toISOString(), data }
}

const isObject = (value: unknown): value is Record<string, unknown> =>
  typeof value === 'object' && value !== null && !Array.isArray(value)
const isString = (value: unknown) => typeof value === 'string'
const strings = (value: unknown) => Array.isArray(value) && value.every(isString)
const webUrl = (value: unknown) => typeof value === 'string' && /^https?:\/\//i.test(value)

const isEvent = (value: unknown) =>
  isObject(value) &&
  [value.id, value.title, value.summary, value.publishedAt, value.category, value.region].every(isString) &&
  isObject(value.verification) &&
  Array.isArray(value.countries) &&
  value.countries.every((country) => isObject(country) && isString(country.iso3) && isString(country.name)) &&
  Array.isArray(value.sources) &&
  value.sources.every((source) => isObject(source) && isString(source.name) && webUrl(source.url)) &&
  Array.isArray(value.articles) &&
  value.articles.every((article) => isObject(article) && isString(article.title) && webUrl(article.url))

function isPreferences(value: unknown) {
  if (!isObject(value)) return false
  const lists = ['countries', 'regions', 'themes', 'organizations']
  return (
    lists.every((key) => value[key] === undefined || strings(value[key])) &&
    (value.savedEvents === undefined || (Array.isArray(value.savedEvents) && value.savedEvents.every(isEvent))) &&
    (value.history === undefined ||
      (Array.isArray(value.history) &&
        value.history.every((item) => isObject(item) && [item.id, item.label, item.at].every(isString)))) &&
    (value.notifications === undefined || isObject(value.notifications))
  )
}

const validators: Record<string, (value: unknown) => boolean> = {
  [WATCH_KEY]: isPreferences,
  [NOTES_KEY]: (value) => isObject(value) && Object.values(value).every(isString),
  'worldscope-news-read-v1': strings,
}

/** Lève une erreur lisible ; rien n'est écrit tant que tout le fichier n'est pas valide. */
export function parseBackup(text: string): Backup {
  let file: unknown
  try {
    file = JSON.parse(text)
  } catch {
    throw new Error('Ce fichier n’est pas du JSON valide.')
  }
  if (!isObject(file) || file.app !== 'worldscope' || file.version !== 1 || !isObject(file.data))
    throw new Error('Ce fichier n’est pas un export WorldScope.')
  const entries = Object.entries(file.data)
  if (!entries.length) throw new Error('L’export ne contient aucune donnée.')
  for (const [key, value] of entries) {
    if (!key.startsWith(PREFIX)) throw new Error(`Clé refusée : ${key}`)
    const valid = validators[key] ?? ((item: unknown) => item !== null)
    if (!valid(value)) throw new Error(`Données invalides pour ${key}.`)
  }
  return file as Backup
}

export function restoreBackup(backup: Backup) {
  for (const [key, value] of Object.entries(backup.data)) writeStored(key, value)
}

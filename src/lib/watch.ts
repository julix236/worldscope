import type { NewsEvent } from '../api/types'
import { fold } from './format'
import { useStored } from './storage'

export type FollowKind = 'countries' | 'regions' | 'themes' | 'organizations'
export type WatchAction = { id: string; label: string; at: string }
export type Preferences = {
  countries: string[]
  regions: string[]
  themes: string[]
  organizations: string[]
  savedEvents: NewsEvent[]
  history: WatchAction[]
  notifications: { newEvents: boolean; savedUpdates: boolean; dailySummary: boolean }
}

export const WATCH_KEY = 'worldscope-watch-preferences-v1'
const empty: Preferences = {
  countries: [],
  regions: [],
  themes: [],
  organizations: [],
  savedEvents: [],
  history: [],
  notifications: { newEvents: false, savedUpdates: false, dailySummary: false },
}

const log = (history: WatchAction[], label: string) =>
  [{ id: crypto.randomUUID(), label, at: new Date().toISOString() }, ...history].slice(0, 60)

const followCount = (prefs: Preferences) =>
  prefs.countries.length + prefs.regions.length + prefs.themes.length + prefs.organizations.length

/** Faux si rien n'est suivi. */
export function matchesWatch(event: NewsEvent, prefs: Preferences) {
  if (!followCount(prefs)) return false
  const text = ` ${fold([event.title, event.summary, event.category, event.region].join(' '))} `
  const has = (value: string) => text.includes(` ${fold(value)} `)
  const countries = event.countries.map((country) => fold(country.name))
  return (
    prefs.countries.some((name) => countries.includes(fold(name))) ||
    prefs.regions.some((name) => fold(name) === fold(event.region)) ||
    prefs.themes.some(has) ||
    prefs.organizations.some(has)
  )
}

export function useWatch() {
  const [stored, setPreferences] = useStored(WATCH_KEY, empty)
  // Les événements enregistrés par l'ancien format n'ont pas de liste de pays.
  const preferences = {
    ...stored,
    savedEvents: stored.savedEvents.filter((event) => Array.isArray(event.countries)),
  }

  const toggleFollow = (kind: FollowKind, value: string) => {
    const name = value.trim()
    if (!name) return
    setPreferences((current) => {
      const exists = current[kind].some((item) => fold(item) === fold(name))
      return {
        ...current,
        [kind]: exists ? current[kind].filter((item) => fold(item) !== fold(name)) : [...current[kind], name],
        history: log(current.history, `${exists ? 'Suivi retiré' : 'Suivi ajouté'} : ${name}`),
      }
    })
  }

  const toggleSaved = (event: NewsEvent) =>
    setPreferences((current) => {
      const exists = current.savedEvents.some((item) => item.id === event.id)
      return {
        ...current,
        savedEvents: exists
          ? current.savedEvents.filter((item) => item.id !== event.id)
          : [event, ...current.savedEvents],
        history: log(
          current.history,
          `${exists ? 'Événement retiré des enregistrements' : 'Événement enregistré'} : ${event.title}`,
        ),
      }
    })

  return {
    preferences,
    setPreferences,
    toggleFollow,
    toggleSaved,
    followCount: followCount(preferences),
    isFollowed: (kind: FollowKind, value: string) => preferences[kind].some((item) => fold(item) === fold(value)),
    isSaved: (id: string) => preferences.savedEvents.some((item) => item.id === id),
  }
}

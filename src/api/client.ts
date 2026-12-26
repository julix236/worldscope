import { useCallback, useEffect, useSyncExternalStore } from 'react'
import type { CountrySummary, HazardPayload, NewsPayload } from './types'

type State<T> = { data?: T; error?: string; loading: boolean; at: number }

const cache = new Map<string, State<unknown>>()
const listeners = new Set<() => void>()
const pending: State<never> = { loading: true, at: 0 }
const idle: State<never> = { loading: false, at: 0 }

const emit = () => listeners.forEach((listener) => listener())
const subscribe = (listener: () => void) => {
  listeners.add(listener)
  return () => void listeners.delete(listener)
}

async function load(url: string) {
  const previous = cache.get(url)
  if (previous?.loading) return
  cache.set(url, { data: previous?.data, at: previous?.at ?? 0, loading: true })
  emit()
  try {
    const response = await fetch(url)
    const body = await response.json().catch(() => null)
    if (!response.ok || body === null) throw new Error(body?.error ?? `HTTP ${response.status}`)
    cache.set(url, { data: body, loading: false, at: Date.now() })
  } catch (error) {
    // fetch échoue avec un TypeError dont le texte, en anglais, dépend du navigateur.
    const message =
      error instanceof TypeError ? 'Connexion impossible.' : error instanceof Error ? error.message : String(error)
    cache.set(url, { data: previous?.data, error: message, loading: false, at: Date.now() })
  }
  emit()
}

/** Réponse partagée entre composants ; les données précédentes restent visibles pendant un rafraîchissement. */
export function useApi<T>(url: string | null, refreshMs?: number) {
  const state = useSyncExternalStore(subscribe, () => (url ? (cache.get(url) ?? pending) : idle)) as State<T>
  useEffect(() => {
    if (!url) return
    const entry = cache.get(url)
    const age = entry ? Date.now() - entry.at : 0
    // Une fiche dont une source a échoué est redemandée à la prochaine ouverture.
    const partial = (entry?.data as { sources?: { ok: boolean }[] })?.sources?.some((source) => !source.ok)
    if (!entry || entry.error || (partial && age > 60_000) || (refreshMs && age > refreshMs)) void load(url)
    if (!refreshMs) return
    const timer = setInterval(() => void load(url), refreshMs)
    return () => clearInterval(timer)
  }, [url, refreshMs])
  const reload = useCallback(() => {
    if (url) void load(url)
  }, [url])
  return { ...state, reload }
}

export const useNews = () => useApi<NewsPayload>('/api/news', 5 * 60_000)
export const useHazards = () => useApi<HazardPayload>('/api/hazards', 10 * 60_000)
export const useCountries = () => useApi<CountrySummary[]>('/api/countries')

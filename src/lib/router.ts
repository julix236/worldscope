import { useMemo, useSyncExternalStore } from 'react'

export const pages = [
  'monde',
  'actualites',
  'briefing',
  'veille',
  'comparateur',
  'organisations',
  'droit',
  'academy',
  'sources',
] as const

export type Page = (typeof pages)[number]
export type Route = { page: Page; id?: string; params: URLSearchParams }

const decode = (value: string) => {
  try {
    return decodeURIComponent(value)
  } catch {
    return value
  }
}

export function parseRoute(hash: string): Route {
  const [path, query] = hash.replace(/^#\/?/, '').split('?')
  const [page, id] = path.split('/')
  return {
    page: pages.includes(page as Page) ? (page as Page) : 'monde',
    id: id ? decode(id) : undefined,
    params: new URLSearchParams(query),
  }
}

export function href(page: Page, id?: string, params?: Record<string, string>) {
  const query = new URLSearchParams(params).toString()
  return `#/${page}${id ? `/${encodeURIComponent(id)}` : ''}${query ? `?${query}` : ''}`
}

export function navigate(page: Page, id?: string, params?: Record<string, string>) {
  window.location.hash = href(page, id, params)
}

const subscribe = (listener: () => void) => {
  window.addEventListener('hashchange', listener)
  return () => window.removeEventListener('hashchange', listener)
}

export function useRoute() {
  const hash = useSyncExternalStore(subscribe, () => window.location.hash)
  return useMemo(() => parseRoute(hash), [hash])
}

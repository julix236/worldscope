import { useCallback, useSyncExternalStore } from 'react'

const values = new Map<string, unknown>()
const listeners = new Set<() => void>()

function parse<T>(raw: string | null, initial: T): T {
  if (raw === null) return initial
  try {
    const saved = JSON.parse(raw)
    if (Array.isArray(initial)) return Array.isArray(saved) ? (saved as T) : initial
    if (initial && typeof initial === 'object')
      return saved && typeof saved === 'object' ? { ...initial, ...saved } : initial
    return typeof saved === typeof initial ? (saved as T) : initial
  } catch {
    return initial
  }
}

export function readStored<T>(key: string, initial: T): T {
  if (!values.has(key)) {
    let raw: string | null = null
    try {
      raw = localStorage.getItem(key)
    } catch {
      /* stockage bloqué : la valeur reste en mémoire */
    }
    values.set(key, parse(raw, initial))
  }
  return values.get(key) as T
}

export function writeStored<T>(key: string, value: T) {
  values.set(key, value)
  try {
    localStorage.setItem(key, JSON.stringify(value))
  } catch {
    /* quota dépassé ou stockage bloqué : la valeur reste en mémoire */
  }
  listeners.forEach((listener) => listener())
}

const subscribe = (listener: () => void) => {
  const onStorage = (event: StorageEvent) => {
    if (event.key) values.delete(event.key)
    else values.clear()
    listener()
  }
  listeners.add(listener)
  window.addEventListener('storage', onStorage)
  return () => {
    listeners.delete(listener)
    window.removeEventListener('storage', onStorage)
  }
}

/** localStorage partagé entre composants et onglets. */
export function useStored<T>(key: string, initial: T) {
  const value = useSyncExternalStore(subscribe, () => readStored(key, initial))
  const setValue = useCallback(
    (next: T | ((current: T) => T)) => {
      const current = readStored(key, initial)
      writeStored(key, typeof next === 'function' ? (next as (current: T) => T)(current) : next)
    },
    [key, initial],
  )
  return [value, setValue] as const
}

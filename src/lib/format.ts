import type { SeriesFormat } from '../api/types'

/** Minuscules, sans accents ni ponctuation : pour comparer et chercher. */
export const fold = (value: string) =>
  value
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLocaleLowerCase('fr')
    .replace(/[^a-z0-9]+/g, ' ')
    .trim()

export const formatDate = (value: string) =>
  new Date(value).toLocaleDateString('fr-FR', { day: 'numeric', month: 'short', year: 'numeric' })

export const formatDateTime = (value: string) =>
  new Date(value).toLocaleString('fr-FR', { dateStyle: 'medium', timeStyle: 'short' })

const relative = new Intl.RelativeTimeFormat('fr', { numeric: 'auto' })

export function timeAgo(value: string, now = Date.now()) {
  const seconds = (Date.parse(value) - now) / 1000
  if (Math.abs(seconds) < 3600) return relative.format(Math.round(seconds / 60), 'minute')
  if (Math.abs(seconds) < 86_400) return relative.format(Math.round(seconds / 3600), 'hour')
  return relative.format(Math.round(seconds / 86_400), 'day')
}

export function formatValue(value: number, format: SeriesFormat, compact = false) {
  const options: Intl.NumberFormatOptions = {
    signDisplay: 'negative',
    ...(compact && { notation: 'compact', maximumFractionDigits: 1 }),
  }
  const number = (extra: Intl.NumberFormatOptions) =>
    new Intl.NumberFormat('fr-FR', { ...options, ...extra }).format(value)
  if (format === 'usd') return number({ style: 'currency', currency: 'USD', maximumFractionDigits: compact ? 1 : 0 })
  if (format === 'percent') return `${number({ maximumFractionDigits: 1 })} %`
  if (format === 'years') return `${number({ maximumFractionDigits: 1 })} ans`
  if (format === 'area') return `${number({ maximumFractionDigits: 0 })} km²`
  return number({ maximumFractionDigits: compact ? 1 : 0 })
}

export function downloadFile(name: string, content: string, type: string) {
  const link = document.createElement('a')
  link.href = URL.createObjectURL(new Blob([content], { type }))
  link.download = name
  link.click()
  URL.revokeObjectURL(link.href)
}

/** Position d'atlas, au degré près : « 46° N, 2° E ». */
export const formatPosition = (lat: number, lng: number) =>
  `${Math.abs(Math.round(lat))}° ${lat < 0 ? 'S' : 'N'}, ${Math.abs(Math.round(lng))}° ${lng < 0 ? 'O' : 'E'}`

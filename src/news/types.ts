import type { Country } from '../data'

export type NewsCategory = 'Diplomatie' | 'Humanitaire' | 'Sécurité' | 'Politique' | 'Économie' | 'Environnement' | 'Autre'
export type NewsLocation = { name: string; flag: string; lat: number; lng: number; precision: 'city' | 'country'; placeLabel: string }

export type NewsEvent = {
  id: string
  groupId: string
  title: string
  publishedAt: string
  occurredAt?: string
  country?: Pick<Country, 'name' | 'flag'>
  region: string
  category: NewsCategory
  summary: string
  lat?: number
  lng?: number
  locationPrecision?: 'city' | 'country'
  placeLabel?: string
  color: string
  type: NewsCategory
  severity?: Country['risk']
  time?: string
  sources: { name: string; url: string; kind: string }[]
  imageUrl?: string
  articles: { id: string; title: string; publishedAt: string; sourceName: string; url: string; imageUrl?: string }[]
  updates: { at: string; text: string }[]
  verification: { status: string; explanation: string }
}

/** A common interface for demo, RSS and public API event providers. */
export type NewsProvider = {
  id: string
  label: string
  mode: 'demo' | 'live'
  loadEvents(signal?: AbortSignal): Promise<NewsEvent[]>
}

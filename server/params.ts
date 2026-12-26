// Partagé avec le Worker : aucun module Node ici.
import type { NewsCategory } from '../src/api/types.ts'
import { categories } from './categorize.ts'
import type { FeedFilter } from './news.ts'

const MAX_COMPARED = 7
const ISO3 = /^[A-Z]{3}$/

export class HttpError extends Error {
  status: number
  constructor(status: number, message: string) {
    super(message)
    this.status = status
  }
}

export function parseCodes(value: string | null) {
  const codes = [...new Set((value ?? '').toUpperCase().split(',').filter(Boolean))]
  if (!codes.length || codes.some((code) => !ISO3.test(code)))
    throw new HttpError(400, 'Paramètre iso3 invalide : codes à trois lettres séparés par des virgules.')
  if (codes.length > MAX_COMPARED) throw new HttpError(400, `La comparaison est limitée à ${MAX_COMPARED} pays.`)
  return codes
}

export function parseCountry(pathname: string) {
  const iso3 = pathname.slice('/api/countries/'.length).toUpperCase()
  if (!ISO3.test(iso3)) throw new HttpError(400, 'Code pays invalide : trois lettres attendues.')
  return iso3
}

export function parseFilter(params: URLSearchParams): FeedFilter {
  const country = params.get('country')?.toUpperCase() || undefined
  const category = params.get('category') || undefined
  if (country && !ISO3.test(country)) throw new HttpError(400, 'Paramètre country invalide : code à trois lettres.')
  if (category && !categories.includes(category as NewsCategory))
    throw new HttpError(400, 'Paramètre category inconnu.')
  return { country, category: category as NewsCategory | undefined }
}

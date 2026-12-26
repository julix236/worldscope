import { demoEvents } from '../data'
import type { NewsProvider } from './types'

/** Demo provider implementing the same contract intended for future RSS/API adapters. */
export const demoNewsProvider: NewsProvider = {
  id: 'worldscope-demo',
  label: 'Données fictives WorldScope',
  mode: 'demo',
  async loadEvents(signal) {
    if (signal?.aborted) throw new DOMException('Chargement annulé', 'AbortError')
    return demoEvents
  },
}

import { lazy, type ComponentType, type LazyExoticComponent } from 'react'
import type { Page } from '../lib/router'

const loaders: Record<Page, () => Promise<ComponentType>> = {
  monde: () => import('../features/world/WorldMonitor').then((module) => module.WorldMonitor),
  actualites: () => import('../features/news/NewsWorkspace').then((module) => module.NewsWorkspace),
  briefing: () => import('../features/news/Briefing').then((module) => module.Briefing),
  veille: () => import('../features/news/WatchWorkspace').then((module) => module.WatchWorkspace),
  comparateur: () => import('../features/country/Comparator').then((module) => module.Comparator),
  organisations: () => import('../features/law/OrganizationsWorkspace').then((module) => module.OrganizationsWorkspace),
  droit: () => import('../features/law/LegalLibraryWorkspace').then((module) => module.LegalLibraryWorkspace),
  academy: () => import('../features/academy/AcademyWorkspace').then((module) => module.AcademyWorkspace),
  sources: () => import('../features/news/SourcesPage').then((module) => module.SourcesPage),
}

const cache = new Map<Page, LazyExoticComponent<ComponentType>>()

export function lazyPage(page: Page) {
  let component = cache.get(page)
  if (!component) {
    component = lazy(() => loaders[page]().then((loaded) => ({ default: loaded })))
    cache.set(page, component)
  }
  return component
}

/** React mémorise un chargement en échec : on repart d'un composant neuf pour réessayer. */
export const resetPage = (page: Page) => cache.delete(page)

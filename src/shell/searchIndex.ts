import {
  Activity,
  ArrowLeftRight,
  BookOpenText,
  Building2,
  FileText,
  Gavel,
  GraduationCap,
  MapPin,
  Star,
} from 'lucide-react'
import type { LucideIcon } from 'lucide-react'
import type { CountrySummary, NewsEvent } from '../api/types'
import { academyQuestions, caseStudies, glossaryTerms } from '../features/academy/academyData'
import { legalDocuments } from '../features/law/legalLibrary'
import { organizations } from '../features/law/organizations'
import { formatDate } from '../lib/format'
import { navigate, pages, parseRoute } from '../lib/router'
import { navItems } from './nav'
import type { Searchable } from './search'

export type SearchItem = Searchable & { icon: LucideIcon; run: () => void }

export const pageItems: SearchItem[] = pages.map((page) => ({
  key: `page:${page}`,
  group: 'Pages',
  title: navItems[page].label,
  detail: `Aller à la page · g puis ${navItems[page].key}`,
  keywords: 'ouvrir aller',
  icon: navItems[page].icon,
  run: () => navigate(page),
}))

function compare(iso3: string) {
  const route = parseRoute(window.location.hash)
  const current = route.page === 'comparateur' ? (route.params.get('pays')?.split(',').filter(Boolean) ?? []) : []
  navigate('comparateur', undefined, { pays: [...new Set([...current, iso3])].join(',') })
}

export function countryItems(
  countries: CountrySummary[],
  isFollowed: (name: string) => boolean,
  toggleFollow: (name: string) => void,
): SearchItem[] {
  return countries.flatMap((country) => {
    const followed = isFollowed(country.name)
    const keywords = `${country.iso3} ${country.capital} ${country.region}`
    return [
      {
        key: `country:${country.iso3}`,
        group: 'Pays',
        title: country.name,
        detail: [country.region, country.capital].filter(Boolean).join(' · '),
        keywords,
        icon: MapPin,
        run: () => navigate('monde', country.iso3),
      },
      {
        key: `compare:${country.iso3}`,
        group: 'Actions',
        title: `Comparer ${country.name}`,
        detail: 'Ouvrir dans le comparateur',
        keywords,
        icon: ArrowLeftRight,
        run: () => compare(country.iso3),
      },
      {
        key: `follow:${country.iso3}`,
        group: 'Actions',
        title: `${followed ? 'Ne plus suivre' : 'Suivre'} ${country.name}`,
        detail: followed ? 'Retirer de Mes pays' : 'Ajouter à Mes pays',
        keywords: `suivre ${keywords}`,
        icon: Star,
        run: () => toggleFollow(country.name),
      },
    ]
  })
}

export const eventItems = (events: NewsEvent[]): SearchItem[] =>
  events.map((event) => ({
    key: `event:${event.id}`,
    group: 'Événements',
    title: event.title,
    detail: [event.country?.name ?? event.region, event.category, formatDate(event.publishedAt)].join(' · '),
    keywords: `${event.summary} ${event.countries.map((country) => country.name).join(' ')} ${event.sources.map((source) => source.name).join(' ')}`,
    icon: Activity,
    run: () => navigate('actualites', event.id),
  }))

export const libraryItems: SearchItem[] = [
  ...organizations.map((org) => ({
    key: `org:${org.id}`,
    group: 'Organisations',
    title: org.name,
    detail: `${org.acronym} · ${org.type}`,
    keywords: org.keywords.join(' '),
    icon: Building2,
    run: () => navigate('organisations', org.id),
  })),
  ...legalDocuments.flatMap((doc) => {
    const run = () => navigate('droit', doc.id)
    return [
      {
        key: `doc:${doc.id}`,
        group: 'Textes juridiques',
        title: doc.title,
        detail: `${doc.matter} · ${doc.institution}`,
        keywords: `${doc.status} ${doc.summary}`,
        icon: FileText,
        run,
      },
      ...doc.importantArticles.map(({ article, subject }) => ({
        key: `article:${doc.id}:${article}`,
        group: 'Articles et décisions',
        title: `${article} · ${subject}`,
        detail: doc.title,
        icon: BookOpenText,
        run,
      })),
      ...doc.decisions.map((decision) => ({
        key: `decision:${doc.id}:${decision.url}:${decision.title}`,
        group: 'Articles et décisions',
        title: decision.title,
        detail: `${decision.court} · ${decision.date} · ${doc.title}`,
        icon: Gavel,
        run,
      })),
    ]
  }),
  ...academyQuestions.map((question) => ({
    key: `question:${question.id}`,
    group: 'Academy',
    title: question.prompt,
    detail: `QCM · ${question.matter} · ${question.difficulty}`,
    icon: GraduationCap,
    run: () => navigate('academy', 'qcm', { matiere: question.matter }),
  })),
  ...caseStudies.map((study) => ({
    key: `case:${study.id}`,
    group: 'Academy',
    title: study.title,
    detail: `Étude de cas · ${study.matter} · ${study.difficulty}`,
    icon: GraduationCap,
    run: () => navigate('academy', 'cas', { matiere: study.matter }),
  })),
  ...glossaryTerms.map((entry) => ({
    key: `term:${entry.id}`,
    group: 'Academy',
    title: entry.term,
    detail: `Glossaire · ${entry.matter}`,
    keywords: entry.definition,
    icon: BookOpenText,
    run: () => navigate('academy', 'glossaire'),
  })),
]

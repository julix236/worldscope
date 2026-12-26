import {
  Activity,
  ArrowLeftRight,
  BookOpenText,
  Building2,
  Database,
  Eye,
  Globe2,
  GraduationCap,
  Newspaper,
  type LucideIcon,
} from 'lucide-react'
import type { Page } from '../lib/router'

export type NavItem = { label: string; icon: LucideIcon; key: string }

export const navItems: Record<Page, NavItem> = {
  monde: { label: 'Monde', icon: Globe2, key: 'm' },
  actualites: { label: 'Actualités', icon: Activity, key: 'a' },
  briefing: { label: 'Briefing', icon: Newspaper, key: 'b' },
  veille: { label: 'Ma veille', icon: Eye, key: 'v' },
  comparateur: { label: 'Comparateur', icon: ArrowLeftRight, key: 'c' },
  organisations: { label: 'Organisations', icon: Building2, key: 'o' },
  droit: { label: 'Bibliothèque', icon: BookOpenText, key: 'd' },
  academy: { label: 'Academy', icon: GraduationCap, key: 'e' },
  sources: { label: 'Sources & état', icon: Database, key: 's' },
}

// Effectifs affichés dans le menu sans charger les textes (vérifiés par lawData.test.ts).
export const lawCounts = { organisations: 37, droit: 47 }

export const navGroups: { name: string; pages: Page[] }[] = [
  { name: 'World Monitor', pages: ['monde', 'actualites', 'briefing', 'veille', 'comparateur'] },
  { name: 'International Law', pages: ['organisations', 'droit'] },
  { name: 'Academy', pages: ['academy'] },
  { name: 'Système', pages: ['sources'] },
]

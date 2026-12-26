import {
  BookA,
  BookOpenText,
  BookmarkCheck,
  Brain,
  CheckCircle2,
  Compass,
  Globe2,
  GraduationCap,
  Lightbulb,
  Timer,
} from 'lucide-react'

export type AcademyTabSlug =
  | 'accueil'
  | 'parcours'
  | 'fiches'
  | 'flashcards'
  | 'qcm'
  | 'examen'
  | 'cas'
  | 'glossaire'
  | 'evenement'
  | 'bibliotheque'

export type AcademyTabDef = {
  slug: AcademyTabSlug
  label: string
  icon: typeof GraduationCap
}

export const academyTabs: AcademyTabDef[] = [
  { slug: 'accueil', label: 'Tableau de bord', icon: GraduationCap },
  { slug: 'parcours', label: 'Parcours', icon: Compass },
  { slug: 'fiches', label: 'Fiches', icon: BookOpenText },
  { slug: 'flashcards', label: 'Flashcards', icon: Brain },
  { slug: 'qcm', label: 'QCM', icon: CheckCircle2 },
  { slug: 'examen', label: 'Examen', icon: Timer },
  { slug: 'cas', label: 'Études de cas', icon: Lightbulb },
  { slug: 'glossaire', label: 'Glossaire', icon: BookA },
  { slug: 'evenement', label: 'Événement & droit', icon: Globe2 },
  { slug: 'bibliotheque', label: 'Ma bibliothèque', icon: BookmarkCheck },
]

export const academyTabSlugs = new Set<string>(academyTabs.map((t) => t.slug))

export function resolveAcademyTab(routeId?: string): AcademyTabSlug {
  if (!routeId) return 'accueil'
  const normalized = routeId.toLowerCase()
  if (academyTabSlugs.has(normalized)) return normalized as AcademyTabSlug
  if (normalized === 'progression') return 'accueil'
  return 'accueil'
}

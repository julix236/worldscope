import { Globe2, Keyboard, PanelLeftClose, PanelLeftOpen, Search } from 'lucide-react'
import { useEffect } from 'react'
import { useApi, useCountries, useNews } from '../api/client'
import type { HealthPayload } from '../api/types'
import { organizations } from '../features/law/organizations'
import { legalDocuments } from '../features/law/legalLibrary'
import { fold } from '../lib/format'
import { href, type Page, type Route } from '../lib/router'
import { useWatch } from '../lib/watch'
import { navGroups, navItems } from './nav'

type Props = {
  route: Route
  collapsed?: boolean
  onToggle?: () => void
  onSearch: () => void
  onHelp: () => void
  onNavigate?: () => void
}

function MyCountries({ route, onNavigate }: Pick<Props, 'route' | 'onNavigate'>) {
  const { preferences } = useWatch()
  const countries = useCountries().data ?? []
  const events = useNews().data?.events ?? []
  return (
    <section className="shell-countries">
      <h2>Mes pays</h2>
      {preferences.countries.length === 0 ? (
        <p>Suivez un pays depuis sa fiche ou la recherche pour le retrouver ici.</p>
      ) : (
        <ul>
          {preferences.countries.map((name) => {
            const country = countries.find((item) => fold(item.name) === fold(name))
            const count = events.filter((event) => event.countries.some((ref) => fold(ref.name) === fold(name))).length
            return (
              <li key={name}>
                <a
                  href={country ? href('monde', country.iso3) : href('veille')}
                  aria-current={country && route.page === 'monde' && route.id === country.iso3 ? 'page' : undefined}
                  onClick={onNavigate}
                >
                  <span aria-hidden>{country?.flag}</span>
                  <span>{name}</span>
                  {count > 0 && <small title={`${count} événement(s) dans le flux actuel`}>{count}</small>}
                </a>
              </li>
            )
          })}
        </ul>
      )}
    </section>
  )
}

function SourcesStatus({ onNavigate }: Pick<Props, 'onNavigate'>) {
  const health = useApi<HealthPayload>('/api/health', 60_000)
  const news = useNews().data
  const { reload } = health
  // Le serveur ne connaît l'état d'une source qu'après l'avoir interrogée : on revérifie à l'arrivée des actualités.
  useEffect(() => {
    if (news) reload()
  }, [news, reload])
  const sources = health.data?.sources ?? []
  const up = sources.filter((source) => source.ok).length
  const [state, label] = health.error
    ? ['down', 'Serveur injoignable']
    : !health.data
      ? ['idle', 'Vérification des sources…']
      : !sources.length
        ? ['idle', 'Aucune source encore interrogée']
        : up === sources.length
          ? ['ok', `${up}/${sources.length} sources disponibles`]
          : [up ? 'partial' : 'down', `${up}/${sources.length} sources disponibles`]
  return (
    <a className="shell-status" href={href('sources')} onClick={onNavigate} title={label}>
      <i data-state={state} aria-hidden />
      <span>{label}</span>
    </a>
  )
}

export function Sidebar({ route, collapsed, onToggle, onSearch, onHelp, onNavigate }: Props) {
  const news = useNews().data
  const { followCount } = useWatch()
  const counts: Partial<Record<Page, number>> = {
    actualites: news?.events.length,
    veille: followCount || undefined,
    organisations: organizations.length,
    droit: legalDocuments.length,
  }
  return (
    <div className="shell-sidebar">
      <a className="shell-wordmark" href={href('monde')} onClick={onNavigate} aria-label="WorldScope, accueil">
        <Globe2 size={20} aria-hidden />
        <span>
          WorldScope
          <small>Global Affairs Monitor</small>
        </span>
      </a>
      <button type="button" className="shell-search-trigger" onClick={onSearch} aria-label="Recherche globale">
        <Search size={15} aria-hidden />
        <span>Rechercher</span>
        <kbd>⌘K</kbd>
      </button>
      <nav aria-label="Navigation principale">
        {navGroups.map((group) => (
          <section key={group.name}>
            <h2>{group.name}</h2>
            {group.pages.map((page) => {
              const { label, icon: Icon } = navItems[page]
              return (
                <a
                  key={page}
                  href={href(page)}
                  title={collapsed ? label : undefined}
                  aria-current={route.page === page && !(page === 'monde' && route.id) ? 'page' : undefined}
                  onClick={onNavigate}
                >
                  <Icon size={16} aria-hidden />
                  <span>{label}</span>
                  {counts[page] !== undefined && <small>{counts[page]}</small>}
                </a>
              )
            })}
          </section>
        ))}
      </nav>
      <MyCountries route={route} onNavigate={onNavigate} />
      <footer>
        <SourcesStatus onNavigate={onNavigate} />
        <div>
          <button
            type="button"
            className="shell-icon-button"
            onClick={onHelp}
            aria-label="Raccourcis clavier"
            title="Raccourcis clavier (?)"
          >
            <Keyboard size={16} />
          </button>
          {onToggle && (
            <button
              type="button"
              className="shell-icon-button"
              onClick={onToggle}
              aria-label={collapsed ? 'Déplier la barre latérale' : 'Replier la barre latérale'}
              aria-expanded={!collapsed}
            >
              {collapsed ? <PanelLeftOpen size={16} /> : <PanelLeftClose size={16} />}
            </button>
          )}
        </div>
      </footer>
    </div>
  )
}

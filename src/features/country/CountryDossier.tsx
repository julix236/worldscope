import { useEffect, useState } from 'react'
import { createPortal } from 'react-dom'
import {
  BarChart3,
  BookOpen,
  Building2,
  Download,
  GitCompare,
  Globe2,
  History as HistoryIcon,
  Landmark,
  Maximize2,
  Minimize2,
  Newspaper,
  Printer,
  Scale,
  Star,
  Users,
  X,
} from 'lucide-react'
import { useApi, useCountries, useNews } from '../../api/client'
import type { CountryDetail } from '../../api/types'
import { downloadFile, formatPosition } from '../../lib/format'
import { navigate } from '../../lib/router'
import { useWatch } from '../../lib/watch'
import { Economy } from './EconomyTab'
import { Diplomacy, Law, News, Sources } from './linkSections'
import { dossierMarkdown } from './logic'
import { Displacement, History, Institutions, Overview } from './sections'
import { Empty, Skeleton, Tabs } from './ui'

const tabs = [
  { id: 'overview', label: 'Vue d’ensemble', icon: <Globe2 size={13} /> },
  { id: 'institutions', label: 'Institutions', icon: <Building2 size={13} /> },
  { id: 'economy', label: 'Économie & société', icon: <BarChart3 size={13} /> },
  { id: 'displacement', label: 'Déplacements', icon: <Users size={13} /> },
  { id: 'news', label: 'Actualités', icon: <Newspaper size={13} /> },
  { id: 'diplomacy', label: 'Diplomatie & organisations', icon: <Landmark size={13} /> },
  { id: 'history', label: 'Histoire', icon: <HistoryIcon size={13} /> },
  { id: 'law', label: 'Droit', icon: <Scale size={13} /> },
  { id: 'sources', label: 'Sources', icon: <BookOpen size={13} /> },
] as const

type Tab = (typeof tabs)[number]['id']

export function CountryDossier({ iso3, onClose }: { iso3: string; onClose: () => void }) {
  const { data: detail, error, loading, reload } = useApi<CountryDetail>(`/api/countries/${iso3}`)
  const countries = useCountries()
  const news = useNews()
  const { toggleFollow, isFollowed } = useWatch()
  const [tab, setTab] = useState<Tab>('overview')
  const [expanded, setExpanded] = useState(false)
  const [printing, setPrinting] = useState(false)

  const country = detail?.country ?? countries.data?.find((item) => item.iso3 === iso3)
  const events = (news.data?.events ?? []).filter((event) => event.countries.some((item) => item.iso3 === iso3))
  const followed = country ? isFollowed('countries', country.name) : false

  useEffect(() => {
    if (!expanded) return
    const onKeyDown = (event: KeyboardEvent) => event.key === 'Escape' && setExpanded(false)
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [expanded])

  useEffect(() => {
    if (!printing) return
    const done = () => setPrinting(false)
    window.addEventListener('afterprint', done)
    window.print()
    return () => window.removeEventListener('afterprint', done)
  }, [printing])

  const panel = (id: Tab) => {
    // Ces deux onglets n'ont pas besoin de la fiche : ils restent lisibles si elle manque.
    if (id === 'news') return <News events={events} loading={news.loading} error={news.error} reload={news.reload} />
    if (id === 'law' && country) return <Law country={country} />
    if (!detail) return null
    if (id === 'overview') return <Overview detail={detail} />
    if (id === 'institutions') return <Institutions detail={detail} />
    if (id === 'economy') return <Economy detail={detail} />
    if (id === 'displacement') return <Displacement detail={detail} />
    if (id === 'diplomacy') return <Diplomacy detail={detail} />
    if (id === 'history') return <History detail={detail} />
    return <Sources detail={detail} />
  }
  const content = panel(tab)

  return (
    <aside
      className={`cty-dossier${expanded ? ' cty-expanded' : ''}`}
      aria-label={`Fiche pays ${country?.name ?? iso3}`}
    >
      <header className="cty-head">
        <div>
          <h2>{country?.name ?? iso3}</h2>
          {country && (
            <p>
              {country.region}
              {' · '}
              {country.capital && ` Capitale : ${country.capital}. `}
              {country.lat !== undefined && country.lng !== undefined && (
                <i className="cty-position">Centre : {formatPosition(country.lat, country.lng)}</i>
              )}
            </p>
          )}
        </div>
        <div className="cty-head-buttons">
          <button
            type="button"
            className="cty-icon"
            onClick={() => setExpanded(!expanded)}
            aria-pressed={expanded}
            aria-label={expanded ? 'Réduire la fiche' : 'Élargir la fiche'}
            title={expanded ? 'Réduire' : 'Élargir'}
          >
            {expanded ? <Minimize2 size={15} /> : <Maximize2 size={15} />}
          </button>
          <button type="button" className="cty-icon" onClick={onClose} aria-label="Fermer la fiche" title="Fermer">
            <X size={16} />
          </button>
        </div>
        <div className="cty-actions">
          <button
            type="button"
            className="cty-btn"
            aria-pressed={followed}
            disabled={!country}
            onClick={() => country && toggleFollow('countries', country.name)}
          >
            <Star size={13} fill={followed ? 'currentColor' : 'none'} />
            {followed ? 'Suivi' : 'Suivre'}
          </button>
          <button type="button" className="cty-btn" onClick={() => navigate('comparateur', undefined, { pays: iso3 })}>
            <GitCompare size={13} />
            Comparer
          </button>
          <button
            type="button"
            className="cty-btn"
            disabled={!detail}
            onClick={() =>
              detail && downloadFile(`fiche-${iso3}.md`, dossierMarkdown(detail, events), 'text/markdown;charset=utf-8')
            }
          >
            <Download size={13} />
            Markdown
          </button>
          <button type="button" className="cty-btn" disabled={!detail} onClick={() => setPrinting(true)}>
            <Printer size={13} />
            Imprimer
          </button>
        </div>
      </header>
      <Tabs tabs={[...tabs]} active={tab} onChange={setTab} prefix="cty" label="Rubriques de la fiche" />
      <div className="cty-body" role="tabpanel" id="cty-panel" aria-labelledby={`cty-tab-${tab}`} tabIndex={0}>
        {error && (detail || !content) && (
          <div className="cty-alert" role="alert">
            {detail ? 'Actualisation impossible, données précédentes affichées' : 'Fiche indisponible'} : {error}
            <button type="button" className="cty-btn" onClick={reload}>
              Réessayer
            </button>
            {!detail && country && <p>Les onglets Actualités et Droit restent consultables.</p>}
          </div>
        )}
        {content ?? (loading ? <Skeleton lines={9} /> : !error && <Empty title="Aucune donnée" />)}
      </div>
      {printing &&
        detail &&
        createPortal(
          <div className="cty-print">
            <h1>{detail.country.name}</h1>
            <p>
              {detail.country.region}
              {detail.country.capital && ` · Capitale : ${detail.country.capital}`}
            </p>
            {tabs
              .filter((item) => item.id !== 'economy')
              .map((item) => (
                <div key={item.id}>
                  <h2>{item.label}</h2>
                  {panel(item.id)}
                </div>
              ))}
          </div>,
          document.body,
        )}
    </aside>
  )
}

import { useState } from 'react'
import { Search, SlidersHorizontal } from 'lucide-react'
import type { NewsEvent } from '../../api/types'
import type { FilterKey, Filters } from './filters'

type Option = [value: string, label: string]

const unique = (options: Option[]) => [...new Map(options).entries()].sort((a, b) => a[1].localeCompare(b[1], 'fr'))
const plain = (values: string[]) => unique(values.map((value) => [value, value]))

export function NewsFilters({
  events,
  filters,
  onChange,
}: {
  events: NewsEvent[]
  filters: Filters
  onChange: (filters: Filters) => void
}) {
  const [open, setOpen] = useState(false)
  const active = Object.keys(filters).filter((key) => !['q', 'tri', 'vue'].includes(key)).length

  const select = (key: FilterKey, label: string, empty: string, options: Option[]) => (
    <select
      aria-label={label}
      value={filters[key] ?? ''}
      onChange={(e) => onChange({ ...filters, [key]: e.target.value })}
    >
      <option value="">{empty}</option>
      {options.map(([value, text]) => (
        <option key={value} value={value}>
          {text}
        </option>
      ))}
    </select>
  )

  return (
    <div className="nw-filters" role="search">
      <div className="nw-filters-top">
        <label className="nw-search">
          <Search size={14} aria-hidden="true" />
          <input
            type="search"
            aria-label="Rechercher dans les événements"
            placeholder="Mots-clés, pays, source"
            value={filters.q ?? ''}
            onChange={(e) => onChange({ ...filters, q: e.target.value })}
          />
        </label>
        <div className="nw-views" role="group" aria-label="Affichage">
          {(
            [
              ['', 'Tous'],
              ['nonlus', 'Non lus'],
              ['favoris', 'Favoris'],
            ] as const
          ).map(([value, label]) => (
            <button
              type="button"
              key={value}
              aria-pressed={(filters.vue ?? '') === value}
              onClick={() => onChange({ ...filters, vue: value })}
            >
              {label}
            </button>
          ))}
        </div>
        <button
          type="button"
          className="nw-button nw-filters-toggle"
          aria-expanded={open}
          onClick={() => setOpen(!open)}
        >
          <SlidersHorizontal size={13} /> Filtres{active ? ` (${active})` : ''}
        </button>
      </div>
      <div className={`nw-selects${open ? ' is-open' : ''}`}>
        {select(
          'pays',
          'Pays',
          'Tous les pays',
          unique(events.flatMap((event) => event.countries.map((c): Option => [c.iso3, c.name]))),
        )}
        {select('region', 'Région', 'Toutes les régions', plain(events.map((event) => event.region)))}
        {select('categorie', 'Catégorie', 'Toutes les catégories', plain(events.map((event) => event.category)))}
        {select(
          'source',
          'Source',
          'Toutes les sources',
          unique(events.flatMap((event) => event.sources.map((s): Option => [s.id, s.name]))),
        )}
        {select('langue', 'Langue', 'Toutes les langues', [
          ['fr', 'Français'],
          ['en', 'Anglais'],
        ])}
        {select('niveau', 'Niveau de recoupement', 'Tout recoupement', [
          ['corroborated', 'Plusieurs sources'],
          ['official', 'Source institutionnelle'],
          ['single', 'Source unique'],
        ])}
        {select('periode', 'Période', 'Toute la période', [
          ['24h', '24 dernières heures'],
          ['7j', '7 derniers jours'],
          ['30j', '30 derniers jours'],
        ])}
        {select('tri', 'Tri', 'Plus récents', [
          ['anciens', 'Plus anciens'],
          ['recoupement', 'Plus recoupés'],
        ])}
        {Object.keys(filters).length > 0 && (
          <button type="button" className="nw-link" onClick={() => onChange({})}>
            Réinitialiser
          </button>
        )}
      </div>
    </div>
  )
}

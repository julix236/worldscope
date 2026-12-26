import { useState } from 'react'
import { Plus, X } from 'lucide-react'
import { useCountries } from '../../api/client'
import type { NewsCategory, NewsEvent } from '../../api/types'
import { fold } from '../../lib/format'
import { useWatch, type FollowKind } from '../../lib/watch'
import { organizations } from '../law/organizations'

const categories: NewsCategory[] = ['Diplomatie', 'Humanitaire', 'Sécurité', 'Politique', 'Économie', 'Environnement']

const ranked = (values: string[]) => {
  const counts = new Map<string, number>()
  for (const value of values) counts.set(value, (counts.get(value) ?? 0) + 1)
  return [...counts].sort((a, b) => b[1] - a[1])
}

function AddForm({
  kind,
  label,
  placeholder,
  options = [],
}: {
  kind: FollowKind
  label: string
  placeholder: string
  options?: string[]
}) {
  const { toggleFollow, isFollowed } = useWatch()
  const [value, setValue] = useState('')
  return (
    <form
      className="wt-add"
      onSubmit={(e) => {
        e.preventDefault()
        const match = options.find((option) => fold(option) === fold(value))
        const name = match ?? value.trim()
        if (name && !isFollowed(kind, name)) toggleFollow(kind, name)
        setValue('')
      }}
    >
      <label>
        {label}
        <span>
          <input
            list={`wt-${kind}`}
            value={value}
            placeholder={placeholder}
            onChange={(e) => setValue(e.target.value)}
          />
          <button type="submit" className="nw-icon-button" aria-label={`Ajouter : ${label}`}>
            <Plus size={15} />
          </button>
        </span>
      </label>
      <datalist id={`wt-${kind}`}>
        {options.map((option) => (
          <option key={option} value={option} />
        ))}
      </datalist>
    </form>
  )
}

export function FollowPanel({ events }: { events: NewsEvent[] }) {
  const { preferences, toggleFollow, isFollowed, followCount } = useWatch()
  const { data: countries } = useCountries()
  const countryNames = [
    ...new Set([
      ...(countries ?? []).map((country) => country.name),
      ...events.flatMap((event) => event.countries.map((country) => country.name)),
    ]),
  ].sort((a, b) => a.localeCompare(b, 'fr'))
  const regions = [...new Set(events.map((event) => event.region))].sort((a, b) => a.localeCompare(b, 'fr'))
  const suggestions = [
    ...ranked(events.flatMap((event) => event.countries.map((country) => country.name)))
      .filter(([name]) => !isFollowed('countries', name))
      .slice(0, 5)
      .map(([name, count]) => ({ kind: 'countries' as const, name, count })),
    ...ranked(events.map((event) => event.region))
      .filter(([name]) => !isFollowed('regions', name))
      .slice(0, 3)
      .map(([name, count]) => ({ kind: 'regions' as const, name, count })),
  ]
  const chips = (['countries', 'regions', 'organizations', 'themes'] as const).flatMap((kind) =>
    preferences[kind]
      .filter((value) => kind !== 'themes' || !categories.includes(value as NewsCategory))
      .map((value) => ({ kind, value })),
  )

  return (
    <div className="wt-follow">
      <h2>Suivis</h2>
      {chips.length > 0 && (
        <ul className="wt-chips">
          {chips.map(({ kind, value }) => (
            <li key={`${kind}-${value}`}>
              <button type="button" onClick={() => toggleFollow(kind, value)} aria-label={`Ne plus suivre ${value}`}>
                {value} <X size={11} aria-hidden="true" />
              </button>
            </li>
          ))}
        </ul>
      )}
      {!followCount && <p className="wt-hint">Sans suivi, le fil montre tous les événements.</p>}
      <fieldset className="wt-themes">
        <legend>Thèmes</legend>
        {categories.map((category) => (
          <button
            type="button"
            key={category}
            className="nw-button"
            aria-pressed={isFollowed('themes', category)}
            onClick={() => toggleFollow('themes', category)}
          >
            {category}
          </button>
        ))}
      </fieldset>
      <AddForm kind="countries" label="Pays" placeholder="Ex. Soudan" options={countryNames} />
      <AddForm kind="regions" label="Région" placeholder="Ex. Europe" options={regions} />
      <AddForm
        kind="organizations"
        label="Organisation"
        placeholder="Ex. OTAN"
        options={organizations.flatMap((organization) => [organization.acronym, organization.name])}
      />
      <AddForm kind="themes" label="Mot-clé libre" placeholder="Ex. cessez-le-feu" />
      {suggestions.length > 0 && (
        <>
          <h3>Présents dans le flux</h3>
          <ul className="wt-chips">
            {suggestions.map(({ kind, name, count }) => (
              <li key={`${kind}-${name}`}>
                <button type="button" onClick={() => toggleFollow(kind, name)} aria-label={`Suivre ${name}`}>
                  <Plus size={11} aria-hidden="true" /> {name} <small>{count}</small>
                </button>
              </li>
            ))}
          </ul>
        </>
      )}
    </div>
  )
}

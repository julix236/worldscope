import { useMemo, useState } from 'react'
import { ArrowLeftRight, ArrowUpRight, Download, GitCompare, Globe2, Search } from 'lucide-react'
import { downloadFile, fold } from '../../lib/format'
import { navigate } from '../../lib/router'
import { organizations, type Organization, type OrganizationType } from './organizations'
import { compareOrganizationMembers, organizationsForCountry, type ResolvedCountry } from './lawHelpers'

const ORG_TYPES: OrganizationType[] = [
  'Universelle',
  'Régionale',
  'Sécurité',
  'Économique',
  'Juridiction',
  'Spécialisée',
]

const COMPARE_PRESETS: { label: string; a: string; b: string }[] = [
  { label: 'UE ↔ OTAN', a: 'eu', b: 'nato' },
  { label: 'UE ↔ Conseil de l’Europe', a: 'eu', b: 'coe' },
  { label: 'BRICS ↔ G20', a: 'brics', b: 'g20' },
  { label: 'CEDEAO ↔ AES', a: 'ecowas', b: 'aes' },
  { label: 'CEDEAO ↔ OIF', a: 'ecowas', b: 'oif' },
  { label: 'CPI ↔ CPA', a: 'icc', b: 'pca' },
  { label: 'FMI ↔ OMC', a: 'imf', b: 'wto' },
]

export function CountryMembershipsTool({
  selectedCountry,
  onSelectCountry,
  resolveCountry,
  onOpenOrganization,
}: {
  selectedCountry: string
  onSelectCountry: (name: string) => void
  resolveCountry: (name: string) => ResolvedCountry
  onOpenOrganization: (id: string) => void
}) {
  const [countrySearch, setCountrySearch] = useState('')
  const [typeFilter, setTypeFilter] = useState<OrganizationType | ''>('')
  const [showNonMember, setShowNonMember] = useState(false)

  const allCountries = useMemo(() => {
    const counts = new Map<string, number>()
    for (const org of organizations) {
      for (const name of org.memberCountryNames) {
        counts.set(name, (counts.get(name) ?? 0) + 1)
      }
    }
    return [...counts.entries()]
      .map(([name, count]) => ({ ...resolveCountry(name), count }))
      .sort((a, b) => a.name.localeCompare(b.name, 'fr'))
  }, [resolveCountry])

  const filteredCountries = useMemo(() => {
    const needle = fold(countrySearch)
    if (!needle) return allCountries
    return allCountries.filter(
      (item) => fold(item.name).includes(needle) || (item.iso3 && fold(item.iso3).includes(needle)),
    )
  }, [allCountries, countrySearch])

  const activeName =
    allCountries.find((item) => fold(item.name) === fold(selectedCountry))?.name ??
    allCountries.find((item) => item.name === 'France')?.name ??
    allCountries[0]?.name ??
    'France'

  const activeCountry = useMemo(() => resolveCountry(activeName), [resolveCountry, activeName])
  const memberOrgs = useMemo(() => organizationsForCountry(activeName), [activeName])
  const memberOrgIds = useMemo(() => new Set(memberOrgs.map((org) => org.id)), [memberOrgs])

  const displayedOrgs = useMemo(() => {
    const pool = showNonMember ? organizations.filter((org) => !memberOrgIds.has(org.id)) : memberOrgs
    return typeFilter ? pool.filter((org) => org.type === typeFilter) : pool
  }, [showNonMember, memberOrgIds, memberOrgs, typeFilter])

  const countsByType = useMemo(() => {
    const map = new Map<OrganizationType, number>()
    for (const org of memberOrgs) {
      map.set(org.type, (map.get(org.type) ?? 0) + 1)
    }
    return map
  }, [memberOrgs])

  return (
    <div className="org-tool-layout">
      <aside className="org-country-picker" aria-label="Sélection d’un pays">
        <div className="org-picker-search">
          <label className="org-search">
            <Search size={14} />
            <input
              type="search"
              aria-label="Chercher un pays ou code ISO3"
              placeholder="Filtrer (ex. France, BRA)…"
              value={countrySearch}
              onChange={(event) => setCountrySearch(event.target.value)}
            />
          </label>
        </div>
        <ul className="org-picker-list">
          {filteredCountries.map((country) => (
            <li key={country.name}>
              <button
                type="button"
                className={`org-picker-row${country.name === activeName ? ' is-selected' : ''}`}
                onClick={() => onSelectCountry(country.name)}
              >
                <span className="org-picker-name">
                  {country.flag && <span>{country.flag}</span>}
                  <b>{country.name}</b>
                </span>
                <code>{country.count}</code>
              </button>
            </li>
          ))}
        </ul>
      </aside>

      <div className="org-tool-main">
        <header className="org-tool-hero">
          <div>
            <span className="org-eyebrow">APPARTENANCES MULTILATÉRALES · ÉTAT VÉRIFIÉ FIN 2026</span>
            <h2>
              {activeCountry.name}{' '}
              {activeCountry.iso3 ? <code className="org-iso-tag">{activeCountry.iso3}</code> : null}
            </h2>
            <p>
              Membre ou État partie de <b>{memberOrgs.length}</b> sur <b>{organizations.length}</b> organisations et
              juridictions internationales référencées dans WorldScope.
            </p>
          </div>
          <div className="org-hero-actions">
            {activeCountry.iso3 && (
              <>
                <button
                  type="button"
                  className="org-btn org-btn-primary"
                  onClick={() => navigate('monde', activeCountry.iso3)}
                >
                  <Globe2 size={14} /> Dossier pays <ArrowUpRight size={13} />
                </button>
                <button
                  type="button"
                  className="org-btn"
                  onClick={() => navigate('comparateur', undefined, { pays: activeCountry.iso3! })}
                >
                  Comparateur économique
                </button>
              </>
            )}
          </div>
        </header>

        <div className="org-tool-controls">
          <div className="org-type-chips" role="group" aria-label="Filtrer par catégorie d’organisation">
            <button
              type="button"
              className="org-btn"
              aria-pressed={typeFilter === ''}
              onClick={() => setTypeFilter('')}
            >
              Tous ({memberOrgs.length})
            </button>
            {ORG_TYPES.map((t) => (
              <button
                type="button"
                key={t}
                className="org-btn"
                aria-pressed={typeFilter === t}
                onClick={() => setTypeFilter(t)}
              >
                {t} ({countsByType.get(t) ?? 0})
              </button>
            ))}
          </div>
          <div className="org-toggle-group" role="group" aria-label="Statut d’appartenance">
            <button
              type="button"
              className="org-btn"
              aria-pressed={!showNonMember}
              onClick={() => setShowNonMember(false)}
            >
              Membre ({memberOrgs.length})
            </button>
            <button
              type="button"
              className="org-btn"
              aria-pressed={showNonMember}
              onClick={() => setShowNonMember(true)}
            >
              Non membre ({organizations.length - memberOrgs.length})
            </button>
          </div>
        </div>

        {displayedOrgs.length > 0 ? (
          <div className="org-membership-grid">
            {displayedOrgs.map((org) => (
              <button
                type="button"
                key={org.id}
                className="org-membership-card"
                onClick={() => onOpenOrganization(org.id)}
              >
                <div className="org-membership-top">
                  <span className="org-type-badge">{org.type}</span>
                  <code>{org.acronym}</code>
                </div>
                <strong>{org.name}</strong>
                <small>{org.headquarters}</small>
                <span className="org-membership-foot">
                  <span>{org.memberCountryNames.length} États/territoires</span>
                  <span>
                    Fiche <ArrowUpRight size={12} />
                  </span>
                </span>
              </button>
            ))}
          </div>
        ) : (
          <p className="org-empty">Aucune organisation dans cette catégorie pour {activeCountry.name}.</p>
        )}
      </div>
    </div>
  )
}

function filterByCountryQuery(names: string[], rawQuery: string) {
  const needle = fold(rawQuery)
  if (!needle) return names
  return names.filter((name) => fold(name).includes(needle))
}

export function OrganizationCompareTool({
  initialOrgA,
  resolveCountry,
  onInspectCountryOrgs,
}: {
  initialOrgA: string
  resolveCountry: (name: string) => ResolvedCountry
  onInspectCountryOrgs: (name: string) => void
}) {
  const [orgAId, setOrgAId] = useState(() => initialOrgA || 'eu')
  const [orgBId, setOrgBId] = useState(() => (initialOrgA === 'nato' ? 'eu' : 'nato'))
  const [countryFilter, setCountryFilter] = useState('')
  const [bucket, setBucket] = useState<'all' | 'shared' | 'onlyA' | 'onlyB'>('all')

  const orgA: Organization = organizations.find((item) => item.id === orgAId) ?? organizations[0]
  const orgB: Organization = organizations.find((item) => item.id === orgBId) ?? organizations[1] ?? organizations[0]

  const comparison = useMemo(() => compareOrganizationMembers(orgA, orgB), [orgA, orgB])

  const sharedFiltered = useMemo(
    () => filterByCountryQuery(comparison.shared, countryFilter),
    [comparison.shared, countryFilter],
  )
  const onlyAFiltered = useMemo(
    () => filterByCountryQuery(comparison.onlyA, countryFilter),
    [comparison.onlyA, countryFilter],
  )
  const onlyBFiltered = useMemo(
    () => filterByCountryQuery(comparison.onlyB, countryFilter),
    [comparison.onlyB, countryFilter],
  )

  const pctOfA = orgA.memberCountryNames.length
    ? Math.round((comparison.shared.length / orgA.memberCountryNames.length) * 100)
    : 0
  const pctOfB = orgB.memberCountryNames.length
    ? Math.round((comparison.shared.length / orgB.memberCountryNames.length) * 100)
    : 0

  const exportComparison = () => {
    const content = [
      `# Comparaison des membres : ${orgA.acronym} (${orgA.name}) vs ${orgB.acronym} (${orgB.name})`,
      '',
      `- **${orgA.acronym}** : ${orgA.memberCountryNames.length} membres (${orgA.membersAsOf ?? '2026'})`,
      `- **${orgB.acronym}** : ${orgB.memberCountryNames.length} membres (${orgB.membersAsOf ?? '2026'})`,
      `- **Membres communs** : ${comparison.shared.length} (${pctOfA} % de ${orgA.acronym}, ${pctOfB} % de ${orgB.acronym})`,
      `- **Indice de recouvrement (Jaccard)** : ${comparison.jaccardPercent} % sur ${comparison.unionCount} États/territoires distincts`,
      '',
      `## Membres communs (${comparison.shared.length})`,
      comparison.shared.join(', ') || 'Aucun',
      '',
      `## Uniquement dans ${orgA.acronym} (${comparison.onlyA.length})`,
      comparison.onlyA.join(', ') || 'Aucun',
      '',
      `## Uniquement dans ${orgB.acronym} (${comparison.onlyB.length})`,
      comparison.onlyB.join(', ') || 'Aucun',
      '',
    ].join('\n')
    downloadFile(`comparaison-${orgA.id}-${orgB.id}.md`, content, 'text/markdown;charset=utf-8')
  }

  const renderCountryList = (names: string[], emptyLabel: string) => {
    if (!names.length) return <p className="org-muted">{emptyLabel}</p>
    return (
      <div className="org-country-grid">
        {names.map((name) => {
          const resolved = resolveCountry(name)
          return (
            <div className="org-country-pill" key={name}>
              {resolved.iso3 ? (
                <button
                  type="button"
                  className="org-country-main"
                  onClick={() => navigate('monde', resolved.iso3)}
                  title={`Ouvrir le dossier ${resolved.name} (${resolved.iso3})`}
                >
                  {resolved.flag && <span>{resolved.flag}</span>}
                  <span>{resolved.name}</span>
                  <code>{resolved.iso3}</code>
                </button>
              ) : (
                <span className="org-country-main is-static">
                  {resolved.flag && <span>{resolved.flag}</span>}
                  <span>{resolved.name}</span>
                </span>
              )}
              <button
                type="button"
                className="org-country-orgs"
                onClick={() => onInspectCountryOrgs(name)}
                title={`Voir toutes les organisations de ${name}`}
                aria-label={`Organisations de ${name}`}
              >
                Orgs
              </button>
            </div>
          )
        })}
      </div>
    )
  }

  const unionTotal = Math.max(1, comparison.unionCount)
  const wOnlyA = (comparison.onlyA.length / unionTotal) * 100
  const wShared = (comparison.shared.length / unionTotal) * 100
  const wOnlyB = (comparison.onlyB.length / unionTotal) * 100

  return (
    <div className="org-compare-pane">
      <header className="org-tool-hero">
        <div>
          <span className="org-eyebrow">ANALYSE CROISÉE DES ADHÉSIONS · GÉOMÉTRIE VARIABLE</span>
          <h2>
            <GitCompare size={20} /> Comparaison de membres entre organisations
          </h2>
          <p>
            Croisez deux organisations ou juridictions pour identifier leurs membres communs et leurs écarts de
            périmètre.
          </p>
        </div>
        <button type="button" className="org-btn" onClick={exportComparison}>
          <Download size={14} /> Exporter (.md)
        </button>
      </header>

      <div className="org-compare-presets">
        <span>Comparaisons rapides :</span>
        {COMPARE_PRESETS.map((preset) => (
          <button
            type="button"
            key={preset.label}
            className="org-btn"
            aria-pressed={orgA.id === preset.a && orgB.id === preset.b}
            onClick={() => {
              setOrgAId(preset.a)
              setOrgBId(preset.b)
            }}
          >
            {preset.label}
          </button>
        ))}
      </div>

      <div className="org-compare-selectors">
        <label>
          <span>Organisation A</span>
          <select value={orgA.id} onChange={(event) => setOrgAId(event.target.value)}>
            {organizations.map((item) => (
              <option key={item.id} value={item.id}>
                {item.acronym} — {item.name} ({item.memberCountryNames.length})
              </option>
            ))}
          </select>
        </label>

        <button
          type="button"
          className="org-btn org-swap-btn"
          onClick={() => {
            setOrgAId(orgB.id)
            setOrgBId(orgA.id)
          }}
          title="Inverser A et B"
          aria-label="Inverser l’organisation A et l’organisation B"
        >
          <ArrowLeftRight size={15} />
        </button>

        <label>
          <span>Organisation B</span>
          <select value={orgB.id} onChange={(event) => setOrgBId(event.target.value)}>
            {organizations.map((item) => (
              <option key={item.id} value={item.id}>
                {item.acronym} — {item.name} ({item.memberCountryNames.length})
              </option>
            ))}
          </select>
        </label>
      </div>

      <div className="org-compare-stats">
        <div className="org-stat-box">
          <span>
            En commun ({orgA.acronym} ∩ {orgB.acronym})
          </span>
          <b>{comparison.shared.length}</b>
          <small>
            {pctOfA} % de {orgA.acronym} · {pctOfB} % de {orgB.acronym}
          </small>
        </div>
        <div className="org-stat-box">
          <span>Uniquement {orgA.acronym}</span>
          <b>{comparison.onlyA.length}</b>
          <small>sur {orgA.memberCountryNames.length} membres</small>
        </div>
        <div className="org-stat-box">
          <span>Uniquement {orgB.acronym}</span>
          <b>{comparison.onlyB.length}</b>
          <small>sur {orgB.memberCountryNames.length} membres</small>
        </div>
        <div className="org-stat-box">
          <span>Recouvrement (Jaccard)</span>
          <b>{comparison.jaccardPercent} %</b>
          <small>Union totale : {comparison.unionCount} États</small>
        </div>
      </div>

      <div className="org-venn-bar" aria-hidden="true">
        <span className="is-only-a" style={{ width: `${wOnlyA}%` }} />
        <span className="is-shared" style={{ width: `${wShared}%` }} />
        <span className="is-only-b" style={{ width: `${wOnlyB}%` }} />
      </div>

      <div className="org-compare-filterbar">
        <label className="org-search">
          <Search size={14} />
          <input
            type="search"
            aria-label="Filtrer les pays dans la comparaison"
            placeholder="Rechercher un pays dans les résultats…"
            value={countryFilter}
            onChange={(event) => setCountryFilter(event.target.value)}
          />
        </label>
        <div className="org-type-chips" role="group" aria-label="Afficher un sous-ensemble">
          <button type="button" className="org-btn" aria-pressed={bucket === 'all'} onClick={() => setBucket('all')}>
            Trois ensembles
          </button>
          <button
            type="button"
            className="org-btn"
            aria-pressed={bucket === 'shared'}
            onClick={() => setBucket('shared')}
          >
            Communs ({sharedFiltered.length})
          </button>
          <button
            type="button"
            className="org-btn"
            aria-pressed={bucket === 'onlyA'}
            onClick={() => setBucket('onlyA')}
          >
            Seulement {orgA.acronym} ({onlyAFiltered.length})
          </button>
          <button
            type="button"
            className="org-btn"
            aria-pressed={bucket === 'onlyB'}
            onClick={() => setBucket('onlyB')}
          >
            Seulement {orgB.acronym} ({onlyBFiltered.length})
          </button>
        </div>
      </div>

      <div className={`org-compare-columns${bucket !== 'all' ? ' is-single' : ''}`}>
        {(bucket === 'all' || bucket === 'shared') && (
          <section className="org-compare-col">
            <h3>Membres communs ({sharedFiltered.length})</h3>
            {renderCountryList(sharedFiltered, 'Aucun État commun selon ce filtre.')}
          </section>
        )}
        {(bucket === 'all' || bucket === 'onlyA') && (
          <section className="org-compare-col">
            <h3>
              Uniquement dans {orgA.acronym} ({onlyAFiltered.length})
            </h3>
            {renderCountryList(onlyAFiltered, `Aucun État propre à ${orgA.acronym}.`)}
          </section>
        )}
        {(bucket === 'all' || bucket === 'onlyB') && (
          <section className="org-compare-col">
            <h3>
              Uniquement dans {orgB.acronym} ({onlyBFiltered.length})
            </h3>
            {renderCountryList(onlyBFiltered, `Aucun État propre à ${orgB.acronym}.`)}
          </section>
        )}
      </div>
    </div>
  )
}

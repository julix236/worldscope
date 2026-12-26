import { useState } from 'react'
import { Download, Link2, Search, X } from 'lucide-react'
import { useApi, useCountries } from '../../api/client'
import type { ComparePayload, CountrySummary, Series } from '../../api/types'
import { downloadFile, fold, formatValue } from '../../lib/format'
import { href, navigate, useRoute } from '../../lib/router'
import {
  chartData,
  COMPARE_GROUPS,
  compareRows,
  comparisonCsv,
  MAX_PICKED,
  parseCountriesParam,
  type CompareRow,
} from './logic'
import { Chart, Empty, Skeleton, SourceLine } from './ui'

const COLORS = ['#1b365d', '#c83e37', '#3a7d8c', '#d9822b', '#6b4e8e', '#5c7a29', '#141413']

const select = (codes: readonly string[]) =>
  navigate('comparateur', undefined, codes.length ? { pays: codes.join(',') } : undefined)

function Picker({ codes, countries }: { codes: string[]; countries: CountrySummary[] }) {
  const [query, setQuery] = useState('')
  const full = codes.length >= MAX_PICKED
  const needle = fold(query)
  const results = needle
    ? countries
        .filter((c) => !codes.includes(c.iso3) && fold(`${c.name} ${c.iso3}`).includes(needle))
        .sort((a, b) => Number(fold(b.name).startsWith(needle)) - Number(fold(a.name).startsWith(needle)))
        .slice(0, 8)
    : []
  const add = (iso3: string) => {
    setQuery('')
    select([...codes, iso3])
  }
  return (
    <section className="cty-picker" aria-label="Sélection des pays">
      <ul className="cty-chips">
        {codes.map((iso3, index) => {
          const name = countries.find((c) => c.iso3 === iso3)?.name ?? iso3
          return (
            <li key={iso3} style={{ borderColor: COLORS[index] }}>
              <i style={{ background: COLORS[index] }} aria-hidden="true" />
              {name}
              <button
                type="button"
                onClick={() => select(codes.filter((c) => c !== iso3))}
                aria-label={`Retirer ${name}`}
              >
                <X size={12} />
              </button>
            </li>
          )
        })}
      </ul>
      <form
        className="cty-search"
        onSubmit={(event) => {
          event.preventDefault()
          if (results[0] && !full) add(results[0].iso3)
        }}
      >
        <Search size={14} aria-hidden="true" />
        <input
          type="search"
          value={query}
          disabled={full}
          onChange={(event) => setQuery(event.target.value)}
          placeholder={full ? 'Retirez un pays pour en ajouter un autre' : 'Ajouter un pays'}
          aria-label="Rechercher un pays à ajouter"
        />
      </form>
      {needle && !full && (
        <ul className="cty-results">
          {results.map((c) => (
            <li key={c.iso3}>
              <button type="button" onClick={() => add(c.iso3)}>
                {c.flag} {c.name}
              </button>
            </li>
          ))}
          {!results.length && <li className="cty-note">Aucun pays trouvé.</li>}
        </ul>
      )}
      <div className="cty-groups">
        <span>Groupes :</span>
        {COMPARE_GROUPS.map((group) => (
          <button key={group.label} type="button" className="cty-btn" onClick={() => select(group.iso3)}>
            {group.label}
          </button>
        ))}
        {!!codes.length && (
          <button type="button" className="cty-btn" onClick={() => select([])}>
            Tout retirer
          </button>
        )}
      </div>
    </section>
  )
}

function IndicatorCard({
  row,
  payload,
  names,
}: {
  row: CompareRow
  payload: ComparePayload
  names: Map<string, string>
}) {
  const { series } = row
  const ranked = row.cells.filter((cell) => cell.point).sort((a, b) => a.rank! - b.rank!)
  return (
    <article className="cty-card">
      <h3>{series.label}</h3>
      {ranked.length ? (
        <>
          <Chart
            label={`${series.label}, évolution par pays`}
            data={chartData(payload, series.id)}
            lines={payload.countries.map(({ country }, index) => ({
              key: country.iso3,
              name: country.name,
              color: COLORS[index],
            }))}
            format={series.format}
            height={220}
          />
          <ol className="cty-ranking" aria-label={`Classement : ${series.label}`}>
            {ranked.map((cell) => (
              <li key={cell.iso3}>
                <b>{cell.rank}</b>
                <span>{names.get(cell.iso3)}</span>
                <span>{formatValue(cell.point!.value, series.format, true)}</span>
                <small>{cell.point!.year}</small>
              </li>
            ))}
          </ol>
          {row.mixedYears && <p className="cty-warn">Classement à lire avec prudence : les années diffèrent.</p>}
        </>
      ) : (
        <Empty title="Aucune donnée pour cette sélection" />
      )}
      <SourceLine
        href={
          /^[A-Z]{2}\./.test(series.id)
            ? `https://data.worldbank.org/indicator/${series.id}`
            : 'https://data.worldbank.org/'
        }
        name="Banque mondiale"
      />
    </article>
  )
}

function Results({ payload }: { payload: ComparePayload }) {
  const rows = compareRows(payload)
  const groups = [...new Set(rows.map((row) => row.series.group))]
  const [picked, setPicked] = useState<Series['group']>()
  const group = picked && groups.includes(picked) ? picked : groups[0]
  const names = new Map(payload.countries.map(({ country }) => [country.iso3, country.name]))
  if (!rows.length) return <Empty title="Aucun indicateur disponible pour ces pays" />
  const shown = rows.filter((row) => row.series.group === group)
  return (
    <>
      <div className="cty-filter" role="group" aria-label="Famille d’indicateurs">
        {groups.map((item) => (
          <button
            key={item}
            type="button"
            className="cty-btn"
            aria-pressed={item === group}
            onClick={() => setPicked(item)}
          >
            {item}
          </button>
        ))}
      </div>
      <section>
        <h3>Dernières valeurs disponibles</h3>
        <div className="cty-table" tabIndex={0} role="region" aria-label="Tableau comparatif">
          <table>
            <thead>
              <tr>
                <th scope="col">Indicateur</th>
                {payload.countries.map(({ country }) => (
                  <th scope="col" key={country.iso3}>
                    {country.name}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {shown.map(({ series, cells, mixedYears }) => (
                <tr key={series.id}>
                  <th scope="row">
                    {series.label}
                    {mixedYears && <small className="cty-warn">Années différentes</small>}
                  </th>
                  {cells.map((cell) => (
                    <td key={cell.iso3}>
                      {cell.point ? (
                        <>
                          {formatValue(cell.point.value, series.format, true)}
                          <small>
                            {cell.point.year} · rang {cell.rank}
                          </small>
                        </>
                      ) : (
                        <small>Indisponible</small>
                      )}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="cty-note">Rang 1 = valeur la plus élevée, sans jugement sur la performance.</p>
        <SourceLine href="https://data.worldbank.org/" name="Banque mondiale · World Development Indicators" />
      </section>
      <div className="cty-compare-grid">
        {shown.map((row) => (
          <IndicatorCard key={row.series.id} row={row} payload={payload} names={names} />
        ))}
      </div>
    </>
  )
}

export function Comparator() {
  const codes = parseCountriesParam(useRoute().params.get('pays'))
  const countries = useCountries()
  const { data, error, loading, reload } = useApi<ComparePayload>(
    codes.length ? `/api/compare?iso3=${codes.join(',')}` : null,
  )
  const [copied, setCopied] = useState('')
  const missing = data
    ? codes.filter((iso3) => !data.countries.find((item) => item.country.iso3 === iso3)?.indicators.length)
    : []

  const copyLink = async () => {
    const url = `${location.origin}${location.pathname}${href('comparateur', undefined, { pays: codes.join(',') })}`
    try {
      await navigator.clipboard.writeText(url)
      setCopied('Lien copié')
    } catch {
      setCopied(`Copie impossible, lien : ${url}`)
    }
  }

  const exportCsv = () => {
    if (!data) return
    const csv = comparisonCsv(
      compareRows(data),
      data.countries.map((item) => item.country),
    )
    downloadFile(`comparaison-${codes.join('-')}.csv`, `\ufeff${csv}`, 'text/csv;charset=utf-8')
  }

  return (
    <div className="cty-compare">
      <header className="cty-compare-head">
        <div>
          <span className="cty-overline">Données publiques</span>
          <h2>Comparateur de pays</h2>
          <p>Chaque valeur est accompagnée de son année d’observation.</p>
        </div>
        <div className="cty-actions">
          <button type="button" className="cty-btn" disabled={!codes.length} onClick={copyLink}>
            <Link2 size={13} />
            Copier le lien
          </button>
          <button type="button" className="cty-btn" disabled={!data?.countries.length} onClick={exportCsv}>
            <Download size={13} />
            Exporter en CSV
          </button>
        </div>
        <p className="cty-note" role="status">
          {copied}
        </p>
      </header>
      <Picker codes={codes} countries={countries.data ?? []} />
      {countries.error && !countries.data && (
        <div className="cty-alert" role="alert">
          Liste des pays indisponible : {countries.error}
          <button type="button" className="cty-btn" onClick={countries.reload}>
            Réessayer
          </button>
        </div>
      )}
      {!codes.length && (
        <Empty title="Aucun pays sélectionné">Ajoutez des pays par la recherche ou choisissez un groupe.</Empty>
      )}
      {error && (
        <div className="cty-alert" role="alert">
          Comparaison indisponible : {error}
          <button type="button" className="cty-btn" onClick={reload}>
            Réessayer
          </button>
        </div>
      )}
      {!!missing.length && (
        <div className="cty-alert" role="alert">
          Aucune donnée renvoyée par la Banque mondiale pour : {missing.join(', ')}
          <button type="button" className="cty-btn" disabled={loading} onClick={reload}>
            Réessayer
          </button>
        </div>
      )}
      {data ? <Results payload={data} /> : loading && !!codes.length && <Skeleton lines={8} />}
    </div>
  )
}

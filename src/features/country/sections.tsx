import type { CountryDetail, WikidataFact } from '../../api/types'
import { formatDateTime, formatValue } from '../../lib/format'
import { factSection, keyFigures, safeDate, worldBankUrl } from './logic'
import { Empty, ExternalA, SourceLine } from './ui'

export function Overview({ detail }: { detail: CountryDetail }) {
  const { summary, indicators, country } = detail
  const figures = keyFigures(indicators)
  return (
    <>
      <section>
        <h3>Résumé</h3>
        {summary ? (
          <>
            {summary.thumbnail && <img className="cty-thumb" src={summary.thumbnail} alt="" />}
            <p>{summary.extract}</p>
            <SourceLine href={summary.url} name="Wikipédia" />
          </>
        ) : (
          <Empty title="Aucun résumé disponible">Wikipédia n’a pas renvoyé de présentation.</Empty>
        )}
      </section>
      <section>
        <h3>Chiffres clés</h3>
        {figures.length ? (
          <>
            <dl className="cty-figures">
              {figures.map(({ series, point }) => (
                <div key={series.id}>
                  <dt>{series.label}</dt>
                  <dd>{formatValue(point.value, series.format, true)}</dd>
                  <small>{point.year}</small>
                </div>
              ))}
            </dl>
            <SourceLine href={worldBankUrl(detail)} name="Banque mondiale" />
          </>
        ) : (
          <Empty title="Indicateurs indisponibles" />
        )}
        {country.incomeLevel && (
          <p className="cty-note">Catégorie de revenu (Banque mondiale) : {country.incomeLevel}</p>
        )}
      </section>
    </>
  )
}

export function FactList({ facts }: { facts: WikidataFact[] }) {
  return (
    <ul className="cty-list">
      {facts.map((fact) => (
        <li key={`${fact.kind}-${fact.url}-${fact.label}-${fact.date}`}>
          <ExternalA href={fact.url}>{fact.label}</ExternalA>
          {fact.date && <small>{safeDate(fact.date)}</small>}
        </li>
      ))}
    </ul>
  )
}

const wikidataDate = (detail: CountryDetail) => {
  const source = detail.sources.find((item) => /wikidata/i.test(`${item.id} ${item.name}`))
  return source && `relevé le ${formatDateTime(source.fetchedAt)}`
}

export function Institutions({ detail }: { detail: CountryDetail }) {
  const facts = detail.facts.filter((fact) => factSection(fact) === 'institutions')
  if (!facts.length) return <Empty title="Aucune donnée institutionnelle renvoyée par Wikidata" />
  return (
    <>
      {[...new Set(facts.map((fact) => fact.kind))].map((kind) => (
        <section key={kind}>
          <h3>{kind}</h3>
          <FactList facts={facts.filter((fact) => fact.kind === kind)} />
        </section>
      ))}
      <p className="cty-note">Données structurées pouvant être incomplètes ou en retard sur l’actualité.</p>
      <SourceLine href="https://www.wikidata.org/" name="Wikidata" date={wikidataDate(detail)} />
    </>
  )
}

export function History({ detail }: { detail: CountryDetail }) {
  const facts = detail.facts
    .filter((fact) => factSection(fact) === 'history')
    .sort((a, b) => (a.date ?? '').localeCompare(b.date ?? ''))
  if (!facts.length && !detail.history)
    return <Empty title="Aucun événement daté renvoyé">Cela ne dit rien de l’histoire du pays.</Empty>
  return (
    <section>
      {detail.history && (
        <>
          <h3>En bref</h3>
          <p>{detail.history.extract}</p>
          <SourceLine href={detail.history.url} name="Wikipédia" />
        </>
      )}
      <h3>Repères chronologiques</h3>
      <ol className="cty-timeline">
        {facts.map((fact) => (
          <li key={`${fact.url}-${fact.label}-${fact.date}`}>
            <time>{safeDate(fact.date) || 'Date non fournie'}</time>
            <ExternalA href={fact.url}>{fact.label}</ExternalA>
          </li>
        ))}
      </ol>
      <p className="cty-note">Chronologie non exhaustive.</p>
      <SourceLine href="https://www.wikidata.org/" name="Wikidata" date={wikidataDate(detail)} />
    </section>
  )
}

export function Displacement({ detail }: { detail: CountryDetail }) {
  const data = detail.displacement
  if (!data) return <Empty title="Aucune donnée de déplacement disponible">Le HCR n’a rien renvoyé.</Empty>
  const figures: [string, number][] = [
    ['Réfugiés originaires du pays', data.refugeesFrom],
    ['Réfugiés accueillis', data.refugeesHosted],
    ['Demandeurs d’asile', data.asylumSeekers],
    ['Déplacés internes', data.idps],
  ]
  return (
    <section>
      <h3>Déplacements de population · {data.year}</h3>
      <dl className="cty-figures">
        {figures.map(([label, value]) => (
          <div key={label}>
            <dt>{label}</dt>
            <dd>{formatValue(value, 'number')}</dd>
            <small>{data.year}</small>
          </div>
        ))}
      </dl>
      {data.note && <p className="cty-note">{data.note}</p>}
      <SourceLine href={data.url} name="HCR · Refugee Data Finder" date={String(data.year)} />
    </section>
  )
}

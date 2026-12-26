import type { CountryDetail, CountrySummary, NewsEvent } from '../../api/types'
import { formatDateTime } from '../../lib/format'
import { href } from '../../lib/router'
import { siteCountryName } from '../law/lawHelpers'
import { legalDocuments } from '../law/legalLibrary'
import { organizations } from '../law/organizations'
import { factSection, mentions } from './logic'
import { FactList } from './sections'
import { Empty, ExternalA, Skeleton, SourceLine } from './ui'

export function News({
  events,
  loading,
  error,
  reload,
}: {
  events: NewsEvent[]
  loading: boolean
  error?: string
  reload: () => void
}) {
  if (loading && !events.length) return <Skeleton />
  if (error && !events.length)
    return (
      <Empty title="Actualités indisponibles">
        {error}{' '}
        <button type="button" className="cty-btn" onClick={reload}>
          Réessayer
        </button>
      </Empty>
    )
  if (!events.length) return <Empty title="Aucune publication du flux actuel n’est associée à ce pays" />
  return (
    <ul className="cty-events">
      {events.map((event) => (
        <li key={event.id}>
          <small>
            <i style={{ background: event.color }} aria-hidden="true" />
            {formatDateTime(event.publishedAt)} · {event.category} · {event.verification.status}
          </small>
          <a href={href('actualites', event.id)}>{event.title}</a>
          <p>{event.summary}</p>
          <p className="cty-source">
            {event.sources.map((source) => (
              <ExternalA key={source.id} href={source.url}>
                {source.name}
              </ExternalA>
            ))}
          </p>
        </li>
      ))}
    </ul>
  )
}

export function Diplomacy({ detail }: { detail: CountryDetail }) {
  const facts = detail.facts.filter((fact) => factSection(fact) === 'diplomacy')
  const { name } = detail.country
  const linked = organizations.filter(
    (org) =>
      org.memberCountryNames.some((member) => siteCountryName(member) === name) ||
      facts.some((fact) => mentions([fact.label], org.name) || mentions([fact.label], org.acronym)),
  )
  return (
    <>
      <section>
        <h3>Fiches d’organisations liées</h3>
        {linked.length ? (
          <ul className="cty-list">
            {linked.map((org) => (
              <li key={org.id}>
                <a href={href('organisations', org.id)}>
                  {org.acronym} · {org.name}
                </a>
              </li>
            ))}
          </ul>
        ) : (
          <Empty title="Aucune fiche rattachée">
            <a href={href('organisations')}>Parcourir les organisations</a>
          </Empty>
        )}
        <p className="cty-note">Rattachement indicatif : vérifiez le statut de membre auprès de l’organisation.</p>
      </section>
      {[...new Set(facts.map((fact) => fact.kind))].map((kind) => (
        <section key={kind}>
          <h3>{kind}</h3>
          <FactList facts={facts.filter((fact) => fact.kind === kind)} />
        </section>
      ))}
      {!!facts.length && <SourceLine href="https://www.wikidata.org/" name="Wikidata" />}
    </>
  )
}

const treatyDatabases = (iso3: string) => [
  {
    name: 'Collection des traités des Nations unies',
    url: 'https://treaties.un.org/Pages/ParticipationStatus.aspx',
  },
  {
    name: 'Droits de l’homme : statut de ratification du pays (HCDH)',
    url: `https://tbinternet.ohchr.org/_layouts/15/TreatyBodyExternal/Countries.aspx?CountryCode=${iso3}&Lang=FR`,
  },
  { name: 'Droit international humanitaire (CICR)', url: 'https://ihl-databases.icrc.org/en/ihl-treaties' },
  { name: 'États parties au Statut de Rome', url: 'https://asp.icc-cpi.int/states-parties' },
  { name: 'Affaires devant la Cour internationale de Justice', url: 'https://www.icj-cij.org/list-of-all-cases' },
]

export function Law({ country }: { country: CountrySummary }) {
  const { name, iso3 } = country
  const documents = legalDocuments.filter((doc) =>
    mentions(
      [
        ...doc.countryNames.map(siteCountryName),
        doc.title,
        doc.summary,
        ...doc.decisions.map((decision) => decision.title),
      ],
      name,
    ),
  )
  return (
    <>
      <section>
        <h3>Textes de la bibliothèque mentionnant ce pays</h3>
        {documents.length ? (
          <ul className="cty-list">
            {documents.map((doc) => (
              <li key={doc.id}>
                <a href={href('droit', doc.id)}>{doc.title}</a>
                <small>
                  {doc.institution} · {doc.date}
                </small>
              </li>
            ))}
          </ul>
        ) : (
          <Empty title="Aucun texte rattaché">
            <a href={href('droit')}>Ouvrir la bibliothèque juridique</a>
          </Empty>
        )}
        <p className="cty-note">
          Rapprochement thématique : il ne dit rien des ratifications ni d’une quelconque qualification.
        </p>
      </section>
      <section>
        <h3>Bases officielles des traités</h3>
        <ul className="cty-list">
          {treatyDatabases(iso3).map((base) => (
            <li key={base.url}>
              <ExternalA href={base.url}>{base.name}</ExternalA>
            </li>
          ))}
        </ul>
      </section>
    </>
  )
}

export function Sources({ detail }: { detail: CountryDetail }) {
  if (!detail.sources.length) return <Empty title="Aucune source déclarée pour cette fiche" />
  return (
    <section>
      <h3>État des sources</h3>
      <ul className="cty-list">
        {detail.sources.map((source) => (
          <li key={source.id}>
            <ExternalA href={source.url}>{source.name}</ExternalA>
            <small className={source.ok ? '' : 'cty-warn'}>
              {source.ok ? `Disponible · ${source.count} élément(s)` : 'Indisponible'} ·{' '}
              {formatDateTime(source.fetchedAt)}
              {source.error ? ` · ${source.error}` : ''}
            </small>
          </li>
        ))}
      </ul>
    </section>
  )
}

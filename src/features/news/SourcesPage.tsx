import { useEffect, useState } from 'react'
import { ExternalLink, RefreshCw, Rss } from 'lucide-react'
import { useApi, useCountries, useHazards, useNews } from '../../api/client'
import type { HealthPayload, NewsCategory, SourceStatus } from '../../api/types'
import { formatDateTime, timeAgo } from '../../lib/format'
import { useRoute } from '../../lib/router'
import './NewsWorkspace.css'
import './SourcesPage.css'

const categories: NewsCategory[] = [
  'Diplomatie',
  'Humanitaire',
  'Sécurité',
  'Politique',
  'Économie',
  'Environnement',
  'Autre',
]

function Methodology() {
  return (
    <section id="methode" className="so-method">
      <h2>Méthodologie</h2>
      <h3>Collecte</h3>
      <p>
        Le serveur lit les flux publics, gratuits et sans clé, de médias et d’institutions, en français et en anglais.
        Seuls le titre, l’extrait, la date, l’image et le lien fournis par la source sont repris. Rien n’est réécrit ni
        traduit.
      </p>
      <h3>Regroupement et recoupement</h3>
      <p>
        Les publications qui semblent porter sur le même fait sont réunies en un événement, à partir de la proximité de
        leurs titres, de leurs dates et des pays mentionnés. « Source unique » : un seul éditeur. « Repris par plusieurs
        éditeurs indépendants » : les flux d’un même groupe ne comptent qu’une fois. « Source institutionnelle » : une
        institution officielle publie sur le sujet. Ce niveau compte des publications ; il ne prouve pas l’exactitude
        des faits, d’autant que plusieurs médias peuvent reprendre la même dépêche.
      </p>
      <h3>Géolocalisation</h3>
      <p>
        Les pays et les villes sont repérés dans le texte publié. Quand seul un pays est identifié, le point sur le
        globe est une position approximative du pays, et non le lieu des faits. Sans mention exploitable, l’événement
        n’est pas placé.
      </p>
      <h3>Catégories</h3>
      <p>
        Chaque événement reçoit une catégorie à partir de mots-clés : {categories.join(', ')}. « Autre » regroupe ce
        qu’aucune règle ne classe.
      </p>
      <h3>Limites</h3>
      <ul>
        <li>Le classement automatique peut se tromper : regroupement abusif, pays manqué, catégorie discutable.</li>
        <li>La couverture dépend des flux disponibles : certaines régions et langues sont peu représentées.</li>
        <li>Les flux ne contiennent que les publications récentes ; ce n’est pas une archive.</li>
        <li>
          Les rapprochements avec les textes juridiques sont thématiques et pédagogiques, jamais une qualification.
        </li>
      </ul>
    </section>
  )
}

export function SourcesPage() {
  const { params } = useRoute()
  const health = useApi<HealthPayload>('/api/health', 60_000)
  const news = useNews()
  const hazards = useHazards()
  const { data: countries } = useCountries()
  const [country, setCountry] = useState('')
  const [category, setCategory] = useState('')

  const section = params.get('section')
  useEffect(() => {
    if (section === 'methode') document.getElementById('methode')?.scrollIntoView()
  }, [section])

  const events = news.data?.events ?? []
  const described = new Map(events.flatMap((event) => event.sources.map((source) => [source.id, source])))
  const sources = [
    ...new Map(
      [...(news.data?.sources ?? []), ...(hazards.data?.sources ?? []), ...(health.data?.sources ?? [])].map(
        (source): [string, SourceStatus] => [source.id, source],
      ),
    ).values(),
  ].sort((a, b) => Number(a.ok) - Number(b.ok) || a.name.localeCompare(b.name, 'fr'))
  const failing = sources.filter((source) => !source.ok).length

  const query = new URLSearchParams({ ...(country && { country }), ...(category && { category }) }).toString()
  const feed = `/api/feed.xml${query ? `?${query}` : ''}`

  return (
    <section className="nw-page so-page" aria-label="Sources et méthode">
      <div className="so-sheet">
        <header className="so-head">
          <div>
            <h1>Sources et méthode</h1>
            <p>
              {sources.length} sources · {failing ? `${failing} en échec` : 'aucune en échec'} · {events.length}{' '}
              événements dans le flux
            </p>
          </div>
          <button
            type="button"
            className="nw-button"
            onClick={() => {
              health.reload()
              news.reload()
              hazards.reload()
            }}
          >
            <RefreshCw size={13} /> Actualiser
          </button>
        </header>
        {(health.error || news.error) && (
          <p className="nw-error" role="alert">
            Serveur injoignable ou incomplet : {health.error ?? news.error}
          </p>
        )}
        {!sources.length && (health.loading || news.loading) && <p className="nw-empty">Interrogation des sources…</p>}
        {sources.length > 0 && (
          <div className="so-table">
            <table>
              <thead>
                <tr>
                  <th scope="col">Source</th>
                  <th scope="col">État</th>
                  <th scope="col">Éléments</th>
                  <th scope="col">Dernière récupération</th>
                </tr>
              </thead>
              <tbody>
                {sources.map((source) => {
                  const info = described.get(source.id)
                  return (
                    <tr key={source.id}>
                      <th scope="row">
                        <a href={source.url} target="_blank" rel="noreferrer">
                          {source.name} <ExternalLink size={11} />
                        </a>
                        {info && (
                          <small>
                            {info.kind === 'institution' ? 'Institution' : 'Presse'} ·{' '}
                            {info.lang === 'fr' ? 'français' : 'anglais'}
                          </small>
                        )}
                      </th>
                      <td className={source.ok ? 'so-ok' : 'so-ko'}>
                        {source.ok ? 'Disponible' : 'En échec'}
                        {source.error && <small>{source.error}</small>}
                      </td>
                      <td>{source.count}</td>
                      <td>
                        <time dateTime={source.fetchedAt} title={formatDateTime(source.fetchedAt)}>
                          {timeAgo(source.fetchedAt)}
                        </time>
                      </td>
                    </tr>
                  )
                })}
              </tbody>
            </table>
          </div>
        )}

        <section>
          <h2>Flux RSS agrégé</h2>
          <p>Suivez les publications regroupées dans votre lecteur RSS, avec un filtre facultatif.</p>
          <div className="nw-actions">
            <select aria-label="Pays du flux RSS" value={country} onChange={(e) => setCountry(e.target.value)}>
              <option value="">Tous les pays</option>
              {(countries ?? []).map((item) => (
                <option key={item.iso3} value={item.iso3}>
                  {item.name}
                </option>
              ))}
            </select>
            <select aria-label="Catégorie du flux RSS" value={category} onChange={(e) => setCategory(e.target.value)}>
              <option value="">Toutes les catégories</option>
              {categories.map((name) => (
                <option key={name}>{name}</option>
              ))}
            </select>
            <a className="nw-button" href={feed} target="_blank" rel="noreferrer">
              <Rss size={13} /> Ouvrir le flux
            </a>
          </div>
          <p className="so-feed">
            <code>{feed}</code>
          </p>
        </section>

        <Methodology />
      </div>
    </section>
  )
}

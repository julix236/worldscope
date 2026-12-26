import { useMemo, useState } from 'react'
import { ArrowLeft, Check, Copy, ExternalLink, Globe2, Plus, Quote, Share2 } from 'lucide-react'
import type { NewsEvent } from '../../api/types'
import { formatDateTime, timeAgo } from '../../lib/format'
import { href, navigate } from '../../lib/router'
import { useWatch } from '../../lib/watch'
import { CATEGORY_COLORS, tagStyle } from '../world/worldData'
import { citation } from './exports'
import { Badge, EventImage, SaveButton } from './parts'
import { relatedLaw, similarEvents } from './related'

export function EventDetail({
  event,
  events,
  read,
  onToggleRead,
  onBack,
}: {
  event: NewsEvent
  events: NewsEvent[]
  read: boolean
  onToggleRead: () => void
  onBack: () => void
}) {
  const { isSaved, toggleSaved, isFollowed, toggleFollow } = useWatch()
  const [notice, setNotice] = useState('')
  const law = useMemo(() => relatedLaw(event), [event])
  const similar = useMemo(() => similarEvents(event, events), [event, events])
  const timeline = [...event.articles].sort((a, b) => Date.parse(a.publishedAt) - Date.parse(b.publishedAt))
  const link = `${location.origin}${location.pathname}${href('actualites', event.id)}`

  const copy = async (text: string, done: string) => {
    try {
      await navigator.clipboard.writeText(text)
      setNotice(done)
    } catch {
      setNotice(`Copie refusée par le navigateur : ${text}`)
    }
  }
  const share = async () => {
    if (!navigator.share) return copy(link, 'Lien copié.')
    try {
      await navigator.share({ title: event.title, url: link })
    } catch {
      /* partage annulé */
    }
  }
  const main = event.articles[0]

  return (
    <article className="nw-detail" aria-label={event.title}>
      <div className="nw-toolbar">
        <button type="button" className="nw-button nw-back" onClick={onBack}>
          <ArrowLeft size={14} /> Liste
        </button>
        {event.country && (
          <button type="button" className="nw-button" onClick={() => navigate('monde', event.country?.iso3)}>
            <Globe2 size={13} /> Voir sur le globe
          </button>
        )}
        <button type="button" className="nw-button" onClick={share}>
          <Share2 size={13} /> Partager
        </button>
        <button type="button" className="nw-button" onClick={() => copy(link, 'Lien copié.')}>
          <Copy size={13} /> Copier le lien
        </button>
        {main && (
          <button
            type="button"
            className="nw-button"
            onClick={() => copy(citation(main.title, main.sourceName, main.publishedAt, main.url), 'Citation copiée.')}
          >
            <Quote size={13} /> Citer
          </button>
        )}
        <button type="button" className="nw-button" onClick={onToggleRead}>
          <Check size={13} /> {read ? 'Marquer non lu' : 'Marquer lu'}
        </button>
        <SaveButton saved={isSaved(event.id)} onClick={() => toggleSaved(event)} title={event.title} />
      </div>
      <p className="nw-notice" role="status">
        {notice}
      </p>

      <header>
        <p className="nw-meta">
          <b className="ws-tag" style={tagStyle(CATEGORY_COLORS[event.category])}>
            {event.category}
          </b>
          <span>{event.region}</span>
          {event.placeLabel && (
            <span>
              {event.placeLabel}
              {event.locationPrecision === 'country' && !event.placeLabel.includes('approximatif')
                ? ' (position approximative du pays)'
                : ''}
            </span>
          )}
        </p>
        <h2 lang={event.lang}>{event.title}</h2>
        <p className="nw-summary" lang={event.lang}>
          {event.summary}
        </p>
        <p className="nw-meta">
          <time dateTime={event.publishedAt}>Publié le {formatDateTime(event.publishedAt)}</time>
          <span>Repéré {timeAgo(event.firstSeenAt)}</span>
        </p>
      </header>

      {event.imageUrl && (
        <figure className="nw-cover">
          <EventImage src={event.imageUrl} className="nw-cover-image" alt="" />
          <figcaption>
            Image : {event.articles.find((a) => a.imageUrl === event.imageUrl)?.sourceName ?? 'source'}
          </figcaption>
        </figure>
      )}

      <section className="nw-verification">
        <Badge event={event} />
        <p>
          {event.verification.explanation}{' '}
          <a href={href('sources', undefined, { section: 'methode' })}>Méthode de recoupement</a>
        </p>
      </section>

      <section>
        <h3>
          Sources et articles <small>{event.articles.length}</small>
        </h3>
        <div className="nw-articles">
          {event.articles.map((article) => {
            const source = event.sources.find((item) => item.id === article.sourceId)
            return (
              <div className="nw-article" key={article.id}>
                <p className="nw-meta">
                  <b>{article.sourceName}</b>
                  <span>{source?.kind === 'institution' ? 'Institution' : 'Presse'}</span>
                  <span>{article.lang.toUpperCase()}</span>
                </p>
                <h4 lang={article.lang}>{article.title}</h4>
                <p lang={article.lang}>{article.summary}</p>
                <p className="nw-meta">
                  <time dateTime={article.publishedAt}>{formatDateTime(article.publishedAt)}</time>
                </p>
                <div className="nw-actions">
                  <a href={article.url} target="_blank" rel="noreferrer">
                    Lire l’article <ExternalLink size={11} />
                  </a>
                  <button
                    type="button"
                    className="nw-link"
                    onClick={() =>
                      copy(
                        citation(article.title, article.sourceName, article.publishedAt, article.url),
                        `Citation copiée (${article.sourceName}).`,
                      )
                    }
                  >
                    Citer
                  </button>
                </div>
              </div>
            )
          })}
        </div>
      </section>

      <section>
        <h3>Chronologie des publications</h3>
        <ol className="nw-timeline">
          {timeline.map((article) => (
            <li key={article.id}>
              <time dateTime={article.publishedAt}>{formatDateTime(article.publishedAt)}</time>
              <a href={article.url} target="_blank" rel="noreferrer">
                {article.sourceName} : {article.title}
              </a>
            </li>
          ))}
        </ol>
      </section>

      {event.countries.length > 0 && (
        <section>
          <h3>Pays concernés</h3>
          <ul className="nw-lines">
            {event.countries.map((country) => (
              <li key={country.iso3}>
                <span>
                  {country.flag} {country.name}
                </span>
                <button type="button" className="nw-link" onClick={() => navigate('monde', country.iso3)}>
                  Dossier pays
                </button>
                <button
                  type="button"
                  className="nw-button"
                  aria-pressed={isFollowed('countries', country.name)}
                  onClick={() => toggleFollow('countries', country.name)}
                >
                  {isFollowed('countries', country.name) ? <Check size={12} /> : <Plus size={12} />}
                  {isFollowed('countries', country.name) ? 'Suivi' : 'Suivre'}
                </button>
              </li>
            ))}
          </ul>
        </section>
      )}

      {(law.documents.length > 0 || law.organizations.length > 0) && (
        <section>
          <h3>Repères juridiques et organisations</h3>
          <p className="nw-caution">
            Rapprochement thématique et pédagogique, établi à partir de mots-clés. Il ne constitue ni une vérification
            des faits ni une qualification juridique.
          </p>
          <ul className="nw-lines">
            {law.documents.map(({ document, reasons }) => (
              <li key={document.id}>
                <a href={href('droit', document.id)}>{document.title}</a>
                <small>Terme commun : {reasons.join(', ')}</small>
              </li>
            ))}
            {law.organizations.map(({ organization, reasons }) => (
              <li key={organization.id}>
                <a href={href('organisations', organization.id)}>{organization.name}</a>
                <small>Terme commun : {reasons[0]}</small>
              </li>
            ))}
          </ul>
        </section>
      )}

      {similar.length > 0 && (
        <section>
          <h3>Événements similaires</h3>
          <ul className="nw-lines">
            {similar.map((other) => (
              <li key={other.id}>
                <a href={href('actualites', other.id)}>{other.title}</a>
                <small>{timeAgo(other.publishedAt)}</small>
              </li>
            ))}
          </ul>
        </section>
      )}
    </article>
  )
}

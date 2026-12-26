import { Download, Printer } from 'lucide-react'
import { useHazards, useNews } from '../../api/client'
import type { NewsEvent } from '../../api/types'
import { downloadFile, formatDateTime } from '../../lib/format'
import { href, navigate, useRoute } from '../../lib/router'
import { useWatch } from '../../lib/watch'
import { CATEGORY_COLORS, SEVERITY_META, tagStyle } from '../world/worldData'
import { briefingMarkdown, buildBriefing, type Section } from './briefingLogic'
import './NewsWorkspace.css'
import './Briefing.css'

function Story({ event }: { event: NewsEvent }) {
  return (
    <article className="bf-story" style={tagStyle(CATEGORY_COLORS[event.category])}>
      <h3 lang={event.lang}>
        <a href={href('actualites', event.id)}>{event.title}</a>
      </h3>
      <p lang={event.lang}>{event.summary}</p>
      <p className="nw-meta">
        <b className="ws-tag">{event.category}</b>
        <span>{event.verification.status}</span>
        <time dateTime={event.publishedAt}>{formatDateTime(event.publishedAt)}</time>
        {event.articles.slice(0, 4).map((article) => (
          <a key={article.id} href={article.url} target="_blank" rel="noreferrer">
            {article.sourceName}
          </a>
        ))}
      </p>
    </article>
  )
}

function Columns({ title, sections }: { title: string; sections: Section[] }) {
  if (!sections.length) return null
  return (
    <section>
      <h2>{title}</h2>
      <div className="bf-columns">
        {sections.map((section) => (
          <div
            key={section.title}
            data-region={section.title}
            style={
              section.title in CATEGORY_COLORS
                ? tagStyle(CATEGORY_COLORS[section.title as NewsEvent['category']])
                : undefined
            }
          >
            <h3>{section.title}</h3>
            <ul>
              {section.events.map((event) => (
                <li key={event.id}>
                  <a href={href('actualites', event.id)} lang={event.lang}>
                    {event.title}
                  </a>
                  <small>{event.sources.map((source) => source.name).join(', ')}</small>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  )
}

export function Briefing() {
  const { params } = useRoute()
  const week = params.get('p') === '7j'
  const label = week ? '7 derniers jours' : '24 dernières heures'
  const news = useNews()
  const hazards = useHazards()
  const { preferences, followCount } = useWatch()
  const briefing = buildBriefing(news.data?.events ?? [], hazards.data?.hazards ?? [], preferences, week ? 168 : 24)

  return (
    <section className="nw-page bf-page" aria-label="Revue de presse">
      <div className="bf-sheet">
        <header className="bf-head">
          <div>
            <h1>Revue de presse</h1>
            <p>
              {label} · {briefing.total} événements · lecture {briefing.minutes} min
              {news.data && ` · flux du ${formatDateTime(news.data.generatedAt)}`}
            </p>
          </div>
          <div className="nw-actions bf-controls">
            {[
              ['24h', '24 h', !week],
              ['7j', '7 jours', week],
            ].map(([value, text, active]) => (
              <button
                type="button"
                key={String(value)}
                className="nw-button"
                aria-pressed={Boolean(active)}
                onClick={() => navigate('briefing', undefined, { p: String(value) })}
              >
                {text}
              </button>
            ))}
            <button
              type="button"
              className="nw-button"
              disabled={!briefing.total}
              onClick={() =>
                downloadFile(
                  `worldscope-revue-${new Date().toLocaleDateString('fr-CA')}.md`,
                  briefingMarkdown(briefing, label),
                  'text/markdown;charset=utf-8',
                )
              }
            >
              <Download size={13} /> Markdown
            </button>
            <button type="button" className="nw-button" onClick={() => window.print()}>
              <Printer size={13} /> Imprimer
            </button>
          </div>
        </header>
        <p className="bf-note">
          Composée automatiquement à partir des titres et extraits publiés par les sources citées. Aucun texte n’est
          rédigé par WorldScope.
        </p>

        {news.error && (
          <p className="nw-error" role="alert">
            Flux indisponible : {news.error}
          </p>
        )}
        {news.loading && !news.data && <p className="nw-empty">Chargement du flux…</p>}
        {news.data && !briefing.total && <p className="nw-empty">Aucune publication sur cette période.</p>}

        {briefing.top.length > 0 && (
          <section>
            <h2>À la une</h2>
            <p className="bf-note">Les événements couverts par le plus de sources.</p>
            {briefing.top.map((event) => (
              <Story key={event.id} event={event} />
            ))}
          </section>
        )}
        <section>
          <h2>Mes suivis</h2>
          {briefing.followed.length ? (
            briefing.followed.map((event) => <Story key={event.id} event={event} />)
          ) : (
            <p className="bf-note">
              {followCount ? (
                'Rien sur vos suivis pendant cette période.'
              ) : (
                <>
                  Vous ne suivez encore rien. <a href={href('veille')}>Configurer ma veille</a>
                </>
              )}
            </p>
          )}
        </section>
        <section>
          <h2>Aléas majeurs</h2>
          {hazards.error && <p className="nw-error">Données indisponibles : {hazards.error}</p>}
          <ul className="nw-lines">
            {briefing.hazards.map((hazard) => (
              <li key={hazard.id}>
                <a href={hazard.url} target="_blank" rel="noreferrer">
                  {hazard.title}
                </a>
                <small>
                  <b className="ws-tag" style={tagStyle(SEVERITY_META[hazard.severity].color)}>
                    {hazard.severity === 'critical' ? 'Critique' : 'Alerte'}
                  </b>{' '}
                  {hazard.source} · {formatDateTime(hazard.at)}
                </small>
              </li>
            ))}
          </ul>
          {hazards.data && !briefing.hazards.length && <p className="bf-note">Aucune alerte majeure signalée.</p>}
        </section>
        <Columns title="Par région" sections={briefing.regions} />
        <Columns title="Par thème" sections={briefing.themes} />
      </div>
    </section>
  )
}

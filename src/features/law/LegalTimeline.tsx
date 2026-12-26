import { useMemo } from 'react'
import { Star } from 'lucide-react'
import { formatDate } from '../../lib/format'
import type { LegalDocument } from './legalLibrary'
import { documentNature, documentNatureLabel, documentYear, highlightText } from './lawHelpers'

type Era = {
  id: string
  label: string
  span: string
  from: number
  to: number
}

const ERAS: Era[] = [
  { id: 'pre-1945', label: 'Fondations de La Haye', span: 'Avant 1945', from: 0, to: 1944 },
  { id: '1945-1969', label: 'Ordre onusien & codification de Vienne', span: '1945 – 1969', from: 1945, to: 1969 },
  { id: '1970-1989', label: 'DIH, droits humains & maîtrise des armements', span: '1970 – 1989', from: 1970, to: 1989 },
  { id: '1990-2009', label: 'Justice pénale internationale, climat & mer', span: '1990 – 2009', from: 1990, to: 2009 },
  {
    id: '2010-2026',
    label: 'Nouveaux régimes globaux (TCA, Paris, TIAN, BBNJ)',
    span: '2010 – 2026',
    from: 2010,
    to: 2100,
  },
]

export function LegalTimeline({
  documents,
  selectedId,
  query,
  favorites,
  onSelect,
}: {
  documents: LegalDocument[]
  selectedId?: string
  query: string
  favorites: Set<string>
  onSelect: (id: string) => void
}) {
  const grouped = useMemo(() => {
    const asc = [...documents].sort((a, b) => documentYear(a) - documentYear(b) || a.title.localeCompare(b.title, 'fr'))
    return ERAS.map((era) => ({
      ...era,
      items: asc.filter((doc) => {
        const y = documentYear(doc)
        return y >= era.from && y <= era.to
      }),
    })).filter((era) => era.items.length > 0)
  }, [documents])

  if (!documents.length) {
    return (
      <p className="ll-empty" role="status">
        Aucun instrument ne correspond aux filtres actifs sur la frise chronologique.
      </p>
    )
  }

  return (
    <div className="ll-timeline" aria-label="Frise chronologique des instruments de droit international">
      <div className="ll-timeline-legend">
        <span>
          <i className="ll-dot is-in-force" /> Traité en vigueur
        </span>
        <span>
          <i className="ll-dot is-not-in-force" /> Adopté · non en vigueur
        </span>
        <span>
          <i className="ll-dot is-non-treaty" /> Déclaration / codification
        </span>
      </div>
      {grouped.map((era) => (
        <section key={era.id} className="ll-era">
          <header className="ll-era-head">
            <span className="ll-era-span">{era.span}</span>
            <h3>{era.label}</h3>
            <small>
              {era.items.length} texte{era.items.length > 1 ? 's' : ''}
            </small>
          </header>
          <ol className="ll-era-track">
            {era.items.map((doc) => {
              const year = documentYear(doc)
              const nature = documentNature(doc)
              const forceYear = doc.entryIntoForce ? Number(doc.entryIntoForce.slice(0, 4)) : undefined
              const delayYears = forceYear && forceYear > year ? forceYear - year : 0
              const isSelected = doc.id === selectedId
              return (
                <li key={doc.id} className={`ll-era-node${isSelected ? ' is-selected' : ''}`}>
                  <button type="button" onClick={() => onSelect(doc.id)}>
                    <span className="ll-era-year">
                      <i className={`ll-dot is-${nature}`} />
                      <b>{year || '—'}</b>
                    </span>
                    <span className="ll-era-card">
                      <span className="ll-era-top">
                        <small>{doc.matter}</small>
                        {favorites.has(doc.id) && <Star size={12} className="ll-star-inline" aria-label="Favori" />}
                      </span>
                      <strong>{highlightText(doc.title, query)}</strong>
                      <span className="ll-era-meta">
                        <span>{documentNatureLabel(nature)}</span>
                        {doc.entryIntoForce && (
                          <span>
                            Entrée en vigueur : {formatDate(doc.entryIntoForce)}
                            {delayYears > 0 ? ` (+${delayYears} an${delayYears > 1 ? 's' : ''})` : ''}
                          </span>
                        )}
                      </span>
                    </span>
                  </button>
                </li>
              )
            })}
          </ol>
        </section>
      ))}
    </div>
  )
}

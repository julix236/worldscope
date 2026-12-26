import { Download } from 'lucide-react'
import type { NewsEvent } from '../../api/types'
import { downloadFile } from '../../lib/format'
import { navigate } from '../../lib/router'
import { useWatch } from '../../lib/watch'
import { EventRow } from './EventList'
import { savedToCsv, savedToMarkdown } from './exports'
import { findCurrent, newArticles } from './filters'
import { useNotes } from './marks'

export function SavedList({ events }: { events: NewsEvent[] }) {
  const { preferences, setPreferences, toggleSaved } = useWatch()
  const [notes, setNotes] = useNotes()
  const entries = preferences.savedEvents.map((saved) => {
    const current = findCurrent(saved, events) ?? saved
    return { saved, current, added: newArticles(saved, current).length }
  })
  const current = entries.map((entry) => entry.current)

  const acknowledge = (id: string, event: NewsEvent) =>
    setPreferences((prefs) => ({
      ...prefs,
      savedEvents: prefs.savedEvents.map((item) => (item.id === id ? { ...event, id } : item)),
    }))

  if (!entries.length)
    return (
      <p className="nw-empty">Ajoutez un favori avec l’étoile d’un événement pour le retrouver ici, avec vos notes.</p>
    )

  return (
    <div className="wt-panel">
      <div className="wt-panel-head">
        <h2>Enregistrés</h2>
        <button
          type="button"
          className="nw-button"
          onClick={() =>
            downloadFile('worldscope-enregistres.md', savedToMarkdown(current, notes), 'text/markdown;charset=utf-8')
          }
        >
          <Download size={13} /> Markdown
        </button>
        <button
          type="button"
          className="nw-button"
          onClick={() =>
            downloadFile('worldscope-enregistres.csv', `\ufeff${savedToCsv(current, notes)}`, 'text/csv;charset=utf-8')
          }
        >
          <Download size={13} /> CSV
        </button>
      </div>
      <ul className="nw-list">
        {entries.map(({ saved, current: event, added }) => (
          <EventRow
            key={saved.id}
            event={event}
            saved
            onOpen={() => navigate('actualites', saved.id)}
            onToggleSaved={() => toggleSaved(saved)}
          >
            <div className="wt-note">
              {added > 0 && (
                <p>
                  <b>
                    {added} nouvelle{added > 1 ? 's' : ''} publication{added > 1 ? 's' : ''}
                  </b>{' '}
                  <button type="button" className="nw-link" onClick={() => acknowledge(saved.id, event)}>
                    Marquer comme vu
                  </button>
                </p>
              )}
              <textarea
                rows={2}
                aria-label={`Note personnelle : ${event.title}`}
                placeholder="Note personnelle"
                value={notes[saved.id] ?? ''}
                onChange={(e) => setNotes((all) => ({ ...all, [saved.id]: e.target.value }))}
              />
            </div>
          </EventRow>
        ))}
      </ul>
    </div>
  )
}

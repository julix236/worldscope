import { useEffect } from 'react'
import { useNews } from '../../api/client'
import { readStored, writeStored } from '../../lib/storage'
import { href } from '../../lib/router'
import { matchesWatch, useWatch } from '../../lib/watch'
import { detectNews } from './detect'
import { findCurrent } from './filters'
import { useNotes } from './marks'

const STATE_KEY = 'worldscope-notifier-v1'
const initial = { seen: [] as string[], day: '' }

async function notify(title: string, body: string, tag: string, target: string) {
  if (!('Notification' in window) || Notification.permission !== 'granted') return
  const options = { body, tag, icon: '/icon-192.png', lang: 'fr' }
  try {
    const notification = new Notification(title, options)
    notification.onclick = () => {
      window.focus()
      window.location.hash = target
      notification.close()
    }
  } catch {
    // Les navigateurs mobiles n'acceptent que les notifications du service worker.
    const registration = await navigator.serviceWorker?.getRegistration()
    await registration?.showNotification(title, options)
  }
}

export function Notifier() {
  const { data } = useNews()
  const { preferences, setPreferences } = useWatch()
  const [, setNotes] = useNotes()
  const events = data?.events

  useEffect(() => {
    if (!events?.length) return
    const { savedEvents, notifications } = preferences

    const renames = new Map(
      savedEvents.flatMap((saved) => {
        const current = findCurrent(saved, events)
        return current && current.id !== saved.id ? [[saved.id, current.id] as const] : []
      }),
    )
    if (renames.size) {
      setPreferences((current) => ({
        ...current,
        savedEvents: [
          ...new Map(
            current.savedEvents.map((event) => {
              const id = renames.get(event.id) ?? event.id
              return [id, { ...event, id }]
            }),
          ).values(),
        ],
      }))
      setNotes((notes) => Object.fromEntries(Object.entries(notes).map(([id, note]) => [renames.get(id) ?? id, note])))
      return
    }

    const state = readStored(STATE_KEY, initial)
    const { fresh, updates, seen } = detectNews(events, preferences, state.seen)
    const today = new Date().toLocaleDateString('fr-CA')
    writeStored(STATE_KEY, { seen, day: today })

    if (notifications.newEvents && fresh.length > 3)
      void notify(
        `${fresh.length} nouveaux événements dans votre veille`,
        fresh
          .slice(0, 3)
          .map((event) => event.title)
          .join('\n'),
        'worldscope-new',
        href('veille'),
      )
    else if (notifications.newEvents)
      for (const event of fresh)
        void notify(
          event.title,
          event.sources.map((source) => source.name).join(', '),
          event.id,
          href('actualites', event.id),
        )

    if (notifications.savedUpdates)
      for (const { event, count } of updates)
        void notify(
          `${count} nouvelle${count > 1 ? 's' : ''} publication${count > 1 ? 's' : ''} sur un favori`,
          event.title,
          `update-${event.id}`,
          href('actualites', event.id),
        )

    if (notifications.dailySummary && state.day !== today) {
      const recent = events.filter((event) => Date.parse(event.publishedAt) > Date.now() - 86_400_000)
      const followed = recent.filter((event) => matchesWatch(event, preferences)).length
      void notify(
        'Résumé du jour',
        `${recent.length} événements sur 24 h, dont ${followed} dans vos suivis.`,
        'worldscope-daily',
        href('briefing'),
      )
    }
  })

  return null
}

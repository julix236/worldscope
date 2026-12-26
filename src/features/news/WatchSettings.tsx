import { useState, type ChangeEvent } from 'react'
import { Download, Upload } from 'lucide-react'
import { downloadFile, formatDateTime } from '../../lib/format'
import { useWatch, type Preferences } from '../../lib/watch'
import { buildBackup, parseBackup, restoreBackup, type Backup } from './backup'

const options: { key: keyof Preferences['notifications']; title: string; description: string }[] = [
  {
    key: 'newEvents',
    title: 'Nouveaux événements de mes suivis',
    description: 'Une alerte quand le flux apporte un événement correspondant.',
  },
  {
    key: 'savedUpdates',
    title: 'Nouvelles publications sur mes favoris',
    description: 'Une alerte quand une source publie à propos d’un événement enregistré.',
  },
  {
    key: 'dailySummary',
    title: 'Résumé quotidien',
    description: 'À la première ouverture de la journée.',
  },
]

const permissionText: Record<string, string> = {
  granted: 'Notifications autorisées par le navigateur.',
  denied: 'Notifications bloquées : autorisez-les dans les réglages du site de votre navigateur.',
  default: 'Le navigateur demandera votre autorisation à la première activation.',
  unsupported: 'Ce navigateur ne propose pas les notifications.',
}

export function WatchSettings() {
  const { preferences, setPreferences } = useWatch()
  const [permission, setPermission] = useState<string>(() =>
    'Notification' in window ? Notification.permission : 'unsupported',
  )
  const [pending, setPending] = useState<Backup>()
  const [message, setMessage] = useState('')

  const toggle = async (key: keyof Preferences['notifications'], enabled: boolean) => {
    if (enabled) {
      const granted = permission === 'granted' ? permission : await Notification.requestPermission()
      setPermission(granted)
      if (granted !== 'granted') return
    }
    setPreferences((current) => ({ ...current, notifications: { ...current.notifications, [key]: enabled } }))
  }

  const pick = async (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    e.target.value = ''
    if (!file) return
    try {
      setPending(parseBackup(await file.text()))
      setMessage('')
    } catch (error) {
      setPending(undefined)
      setMessage(error instanceof Error ? error.message : String(error))
    }
  }

  return (
    <div className="wt-panel">
      <h2>Notifications</h2>
      <p className="wt-hint">{permissionText[permission]} Les alertes ne partent que lorsque WorldScope est ouvert.</p>
      {options.map(({ key, title, description }) => (
        <label className="wt-option" key={key}>
          <input
            type="checkbox"
            checked={preferences.notifications[key] && permission === 'granted'}
            disabled={permission === 'denied' || permission === 'unsupported'}
            onChange={(e) => void toggle(key, e.target.checked)}
          />
          <span>
            <b>{title}</b>
            <small>{description}</small>
          </span>
        </label>
      ))}

      <h2>Mes données</h2>
      <p className="wt-hint">
        Suivis, favoris, notes et progression restent dans ce navigateur. L’export permet de les sauvegarder ou de les
        transférer.
      </p>
      <div className="nw-actions">
        <button
          type="button"
          className="nw-button"
          onClick={() =>
            downloadFile(
              `worldscope-donnees-${new Date().toLocaleDateString('fr-CA')}.json`,
              JSON.stringify(buildBackup(localStorage), null, 2),
              'application/json',
            )
          }
        >
          <Download size={13} /> Exporter en JSON
        </button>
        <label className="nw-button wt-file">
          <Upload size={13} /> Importer
          <input type="file" accept="application/json,.json" onChange={pick} />
        </label>
      </div>
      {pending && (
        <div className="wt-confirm" role="alertdialog" aria-label="Confirmer l’import">
          <p>
            Export du {formatDateTime(pending.exportedAt)}, {Object.keys(pending.data).length} rubrique(s). Les données
            actuelles de ces rubriques seront remplacées.
          </p>
          <button
            type="button"
            className="nw-button"
            onClick={() => {
              restoreBackup(pending)
              setPending(undefined)
              setMessage('Données importées.')
            }}
          >
            Remplacer mes données
          </button>
          <button type="button" className="nw-link" onClick={() => setPending(undefined)}>
            Annuler
          </button>
        </div>
      )}
      <p role="status">{message}</p>
    </div>
  )
}

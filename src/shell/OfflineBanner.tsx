import { WifiOff } from 'lucide-react'
import { useSyncExternalStore } from 'react'

const subscribe = (listener: () => void) => {
  window.addEventListener('online', listener)
  window.addEventListener('offline', listener)
  return () => {
    window.removeEventListener('online', listener)
    window.removeEventListener('offline', listener)
  }
}

export function OfflineBanner() {
  const online = useSyncExternalStore(subscribe, () => navigator.onLine)
  return (
    <div role="status">
      {!online && (
        <p className="shell-offline">
          <WifiOff size={14} aria-hidden />
          Hors ligne : les données affichées proviennent du cache et peuvent être anciennes. Vérifiez leur date.
        </p>
      )}
    </div>
  )
}

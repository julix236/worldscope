import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)

if (import.meta.env.PROD && 'serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    void navigator.serviceWorker.register('/sw.js')
    // À la première visite, les fichiers ont été chargés avant que le service worker ne prenne la main.
    void navigator.serviceWorker.ready.then(({ active }) =>
      active?.postMessage({ type: 'CACHE', urls: performance.getEntriesByType('resource').map((entry) => entry.name) }),
    )
  })
}

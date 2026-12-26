import { createElement, lazy, Suspense, useCallback, useEffect, useRef, useState } from 'react'
import { useCountries, useNews } from './api/client'
import { useRoute, type Route } from './lib/router'
import { useStored } from './lib/storage'
import { lazyPage, resetPage } from './shell/lazyPages'
import { MobileTabs } from './shell/MobileTabs'
import { Modal } from './shell/Modal'
import { navItems } from './shell/nav'
import { OfflineBanner } from './shell/OfflineBanner'
import { Onboarding } from './shell/Onboarding'
import { PageBoundary } from './shell/PageBoundary'
import { ShortcutsHelp } from './shell/ShortcutsHelp'
import { Sidebar } from './shell/Sidebar'
import { useShortcuts } from './shell/useShortcuts'
import './EditorialShell.css'
import './AppShell.css'

const Notifier = lazy(() => import('./features/news/Notifier').then((module) => ({ default: module.Notifier })))

// Chargée à la demande : son index embarque tout le contenu juridique et Academy.
const SearchPalette = lazy(() => import('./shell/SearchPalette').then((module) => ({ default: module.SearchPalette })))

function useDocumentTitle({ page, id }: Route) {
  const countries = useCountries().data
  const news = useNews().data
  const detail =
    id &&
    (page === 'monde'
      ? countries?.find((country) => country.iso3 === id)?.name
      : page === 'actualites'
        ? news?.events.find((event) => event.id === id)?.title
        : undefined)
  useEffect(() => {
    const show = (title?: string) => (document.title = `${title || navItems[page].label} · WorldScope`)
    show(detail)
    // Import à la demande : ces textes ne doivent pas peser sur le premier chargement.
    const title =
      id &&
      (page === 'organisations'
        ? import('./features/law/organizations').then((m) => m.organizations.find((org) => org.id === id)?.name)
        : page === 'droit'
          ? import('./features/law/legalLibrary').then((m) => m.legalDocuments.find((doc) => doc.id === id)?.title)
          : undefined)
    if (!title) return
    let stale = false
    void title.then(
      (value) => void (stale || show(value)),
      () => {},
    )
    return () => void (stale = true)
  }, [page, id, detail])
}

function App() {
  const route = useRoute()
  const [overlay, setOverlay] = useState<'search' | 'help' | 'menu'>()
  const [collapsed, setCollapsed] = useStored('worldscope-rail-collapsed-v1', false)
  const main = useRef<HTMLElement>(null)
  const openSearch = useCallback(() => setOverlay('search'), [])
  const openHelp = useCallback(() => setOverlay('help'), [])
  const close = useCallback(() => setOverlay(undefined), [])
  useShortcuts(openSearch, openHelp)
  useDocumentTitle(route)

  useEffect(() => {
    window.addEventListener('hashchange', close)
    return () => window.removeEventListener('hashchange', close)
  }, [close])

  return (
    <div className={`shell ${collapsed ? 'shell-collapsed' : ''}`}>
      <button type="button" className="shell-skip" onClick={() => main.current?.focus()}>
        Aller au contenu
      </button>
      <aside className="shell-rail">
        <Sidebar
          route={route}
          collapsed={collapsed}
          onToggle={() => setCollapsed((value) => !value)}
          onSearch={openSearch}
          onHelp={openHelp}
        />
      </aside>
      <main className="shell-main" ref={main} tabIndex={-1}>
        <OfflineBanner />
        <Onboarding onSearch={openSearch} />
        <div className="shell-page">
          <PageBoundary key={route.page} onRetry={() => resetPage(route.page)}>
            <Suspense
              fallback={
                <p className="shell-message" role="status">
                  Chargement…
                </p>
              }
            >
              {createElement(lazyPage(route.page))}
            </Suspense>
          </PageBoundary>
        </div>
      </main>
      <MobileTabs page={route.page} onSearch={openSearch} onMenu={() => setOverlay('menu')} />
      {overlay === 'menu' && (
        <Modal label="Menu" className="shell-dialog shell-drawer" onClose={close}>
          <Sidebar route={route} onSearch={openSearch} onHelp={openHelp} onNavigate={close} />
        </Modal>
      )}
      {overlay === 'search' && (
        <PageBoundary onRetry={close}>
          <Suspense>
            <SearchPalette onClose={close} />
          </Suspense>
        </PageBoundary>
      )}
      {overlay === 'help' && <ShortcutsHelp onClose={close} />}
      <PageBoundary onRetry={() => {}}>
        <Suspense>
          <Notifier />
        </Suspense>
      </PageBoundary>
    </div>
  )
}

export default App

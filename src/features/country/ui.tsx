import { lazy, Suspense, useRef, type ComponentProps, type KeyboardEvent, type ReactNode } from 'react'
import { ExternalLink } from 'lucide-react'
import './country.css'

const SeriesChart = lazy(() => import('./SeriesChart'))

export function Chart({ label, ...props }: ComponentProps<typeof SeriesChart> & { label: string }) {
  return (
    <div className="cty-chart" role="group" aria-label={label}>
      <Suspense fallback={<Skeleton lines={4} />}>
        <SeriesChart {...props} />
      </Suspense>
    </div>
  )
}

export function Skeleton({ lines = 5 }: { lines?: number }) {
  return (
    <div className="cty-skeleton" role="status" aria-label="Chargement en cours">
      {Array.from({ length: lines }, (_, index) => (
        <i key={index} style={{ width: `${95 - ((index * 17) % 45)}%` }} />
      ))}
    </div>
  )
}

export function Empty({ title, children }: { title: string; children?: ReactNode }) {
  return (
    <div className="cty-empty">
      <b>{title}</b>
      {children && <p>{children}</p>}
    </div>
  )
}

export function ExternalA({ href, children }: { href: string; children: ReactNode }) {
  return (
    <a className="cty-link" href={href} target="_blank" rel="noopener noreferrer">
      {children}
      <ExternalLink size={11} aria-hidden="true" />
    </a>
  )
}

export function SourceLine({ href, name, date }: { href?: string; name: string; date?: string }) {
  return (
    <p className="cty-source">
      Source : {href ? <ExternalA href={href}>{name}</ExternalA> : name}
      {date ? ` · ${date}` : ''}
    </p>
  )
}

type TabItem<T extends string> = { id: T; label: string; icon: ReactNode }

export function Tabs<T extends string>({
  tabs,
  active,
  onChange,
  prefix,
  label,
}: {
  tabs: TabItem<T>[]
  active: T
  onChange: (id: T) => void
  prefix: string
  label: string
}) {
  const list = useRef<HTMLDivElement>(null)
  const onKeyDown = (event: KeyboardEvent) => {
    const index = tabs.findIndex((tab) => tab.id === active)
    const target: Record<string, number> = {
      ArrowRight: (index + 1) % tabs.length,
      ArrowLeft: (index - 1 + tabs.length) % tabs.length,
      Home: 0,
      End: tabs.length - 1,
    }
    if (!(event.key in target)) return
    event.preventDefault()
    const next = tabs[target[event.key]]
    onChange(next.id)
    list.current?.querySelector<HTMLElement>(`[data-tab="${next.id}"]`)?.focus()
  }
  return (
    <div className="cty-tabs" role="tablist" aria-label={label} ref={list} onKeyDown={onKeyDown}>
      {tabs.map((tab) => (
        <button
          key={tab.id}
          type="button"
          role="tab"
          id={`${prefix}-tab-${tab.id}`}
          data-tab={tab.id}
          aria-selected={tab.id === active}
          aria-controls={`${prefix}-panel`}
          tabIndex={tab.id === active ? 0 : -1}
          onClick={() => onChange(tab.id)}
        >
          {tab.icon}
          {tab.label}
        </button>
      ))}
    </div>
  )
}

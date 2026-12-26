import { useEffect } from 'react'
import { navigate, pages } from '../lib/router'
import { navItems } from './nav'

const isTyping = (target: EventTarget | null) =>
  target instanceof HTMLElement && (target.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(target.tagName))

export function useShortcuts(openSearch: () => void, openHelp: () => void) {
  useEffect(() => {
    let prefixAt = 0
    const onKeyDown = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault()
        openSearch()
        return
      }
      if (event.metaKey || event.ctrlKey || event.altKey || event.defaultPrevented) return
      if (isTyping(event.target) || document.querySelector('dialog[open]')) return
      const page = Date.now() - prefixAt < 1500 ? pages.find((item) => navItems[item].key === event.key) : undefined
      prefixAt = event.key === 'g' ? Date.now() : 0
      if (page) navigate(page)
      else if (event.key === '/') openSearch()
      else if (event.key === '?') openHelp()
      else return
      event.preventDefault()
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [openSearch, openHelp])
}

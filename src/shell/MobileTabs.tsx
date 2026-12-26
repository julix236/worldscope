import { Menu, Search } from 'lucide-react'
import { href, type Page } from '../lib/router'
import { navItems } from './nav'

const tabs: Page[] = ['monde', 'actualites', 'veille']

type Props = { page: Page; onSearch: () => void; onMenu: () => void }

export function MobileTabs({ page, onSearch, onMenu }: Props) {
  return (
    <nav className="shell-tabs" aria-label="Navigation rapide">
      {tabs.map((tab) => {
        const { label, icon: Icon } = navItems[tab]
        return (
          <a key={tab} href={href(tab)} aria-current={page === tab ? 'page' : undefined}>
            <Icon size={18} aria-hidden />
            {label}
          </a>
        )
      })}
      <button type="button" onClick={onSearch}>
        <Search size={18} aria-hidden />
        Chercher
      </button>
      <button type="button" onClick={onMenu} aria-haspopup="dialog">
        <Menu size={18} aria-hidden />
        Menu
      </button>
    </nav>
  )
}

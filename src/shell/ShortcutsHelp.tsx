import { X } from 'lucide-react'
import { pages } from '../lib/router'
import { Modal } from './Modal'
import { navItems } from './nav'

export function ShortcutsHelp({ onClose }: { onClose: () => void }) {
  return (
    <Modal label="Raccourcis clavier" className="shell-dialog shell-help" onClose={onClose}>
      <header>
        <h2>Raccourcis clavier</h2>
        <button type="button" className="shell-icon-button" onClick={onClose} aria-label="Fermer" data-autofocus>
          <X size={16} />
        </button>
      </header>
      <dl>
        <div>
          <dt>
            <kbd>⌘</kbd> / <kbd>Ctrl</kbd> + <kbd>K</kbd> ou <kbd>/</kbd>
          </dt>
          <dd>Recherche globale</dd>
        </div>
        {pages.map((page) => (
          <div key={page}>
            <dt>
              <kbd>g</kbd> puis <kbd>{navItems[page].key}</kbd>
            </dt>
            <dd>{navItems[page].label}</dd>
          </div>
        ))}
        <div>
          <dt>
            <kbd>?</kbd>
          </dt>
          <dd>Cette aide</dd>
        </div>
        <div>
          <dt>
            <kbd>Échap</kbd>
          </dt>
          <dd>Fermer une fenêtre</dd>
        </div>
      </dl>
    </Modal>
  )
}

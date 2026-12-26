import { useLayoutEffect, useRef, type ReactNode } from 'react'

type Props = { label: string; className: string; onClose: () => void; children: ReactNode }

/** <dialog> natif : piège à focus, Échap et restauration du focus sont gérés par le navigateur. */
export function Modal({ label, className, onClose, children }: Props) {
  const ref = useRef<HTMLDialogElement>(null)
  useLayoutEffect(() => {
    const dialog = ref.current!
    dialog.showModal()
    dialog.querySelector<HTMLElement>('[data-autofocus]')?.focus()
    return () => dialog.close()
  }, [])
  return (
    <dialog
      ref={ref}
      className={className}
      aria-label={label}
      // L'événement est différé : il peut arriver après une réouverture, qu'il ne doit pas annuler.
      onClose={() => !ref.current?.open && onClose()}
      onClick={(event) => event.target === ref.current && onClose()}
    >
      {children}
    </dialog>
  )
}

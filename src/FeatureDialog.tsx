import { useEffect, useId, useRef, type ReactNode } from 'react'
import { X } from 'lucide-react'
import { t } from './domain/language'

export function FeatureDialog({ title, close, busy = false, children }: {
  title: string; close: () => void; busy?: boolean; children: ReactNode;
}) {
  const dialog = useRef<HTMLDialogElement>(null)
  const titleId = useId()
  useEffect(() => {
    const element = dialog.current
    const opener = document.activeElement
    element?.showModal()
    return () => {
      element?.close()
      if (opener instanceof HTMLElement) opener.focus({ preventScroll: true })
    }
  }, [])
  return <dialog ref={dialog} className="dialog" aria-labelledby={titleId} data-no-swipe
    onCancel={event => { event.preventDefault(); if (!busy) close() }}>
    <div className="dialog-heading">
      <h2 id={titleId}>{title}</h2>
      <button type="button" className="icon-button" aria-label={t('Tutup')} disabled={busy} onClick={close}><X size={20} aria-hidden="true" /></button>
    </div>
    {children}
  </dialog>
}

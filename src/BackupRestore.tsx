import { useEffect, useRef, useState } from 'react'
import { FileUp } from 'lucide-react'
import { shortDate, today, validateLedger, type Ledger } from './domain/finance.ts'
import { t } from './domain/language.ts'
import type { Commit } from './Editors'
import { download } from './ui'

function BackupSummary({ title, ledger }: { title: string; ledger: Ledger }) {
  const last = ledger.transactions.reduce((date, item) => item.date > date ? item.date : date, '')
  return <section className="restore-summary">
    <h3>{title}</h3>
    <dl>
      <div><dt>{t('Jumlah transaksi')}</dt><dd>{ledger.transactions.length}</dd></div>
      <div><dt>{t('Jumlah sumber dana')}</dt><dd>{ledger.accounts.length}</dd></div>
      <div><dt>{t('Tanggal transaksi terakhir')}</dt><dd>{last ? shortDate(last, true) : t('Belum ada transaksi')}</dd></div>
    </dl>
  </section>
}

export function downloadBackup(data: Ledger) {
  download(`pocketpulse-backup-${today()}.json`, JSON.stringify(data, null, 2), 'application/json')
}

export function BackupRestore({ data, save, notify }: { data: Ledger; save: Commit; notify: (message: string) => void }) {
  const upload = useRef<HTMLInputElement>(null)
  const trigger = useRef<HTMLButtonElement>(null)
  const dialog = useRef<HTMLDialogElement>(null)
  const [backup, setBackup] = useState<Ledger>()
  const [reading, setReading] = useState(false)
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState('')
  useEffect(() => {
    const modal = dialog.current
    modal?.showModal()
    return () => modal?.close()
  }, [backup])

  async function preview(file: File) {
    setError('')
    setReading(true)
    try {
      setBackup(validateLedger(JSON.parse(await file.text())))
    } catch {
      setError(t('File ini bukan backup PocketPulse yang valid.'))
    } finally {
      setReading(false)
    }
  }

  function close() {
    dialog.current?.close()
    setBackup(undefined)
    setError('')
    trigger.current?.focus()
  }

  async function restore() {
    if (!backup || saving) return
    setSaving(true)
    setError('')
    try {
      const reviewed = JSON.stringify(data)
      await save(latest => {
        if (JSON.stringify(latest) !== reviewed) throw new Error(t('Catatan berubah. Buka ulang halaman backup sebelum mencoba lagi.'))
        return backup
      })
      close()
      notify(t('Backup berhasil dipulihkan'))
    } catch (failure) {
      setError(failure instanceof Error ? failure.message : t('Backup tidak dapat dibaca.'))
    } finally {
      setSaving(false)
    }
  }

  return <>
    <button ref={trigger} type="button" className="button secondary" aria-busy={reading} aria-disabled={reading}
      onClick={() => { if (!reading) upload.current?.click() }}><FileUp size={16} aria-hidden="true" /> {t('Pulihkan backup')}</button>
    <input ref={upload} type="file" accept=".json,application/json" hidden onChange={event => {
      const file = event.currentTarget.files?.[0]
      event.currentTarget.value = ''
      if (file) void preview(file)
    }} />
    {!backup && error && <p className="form-error restore-error" role="alert">{error}</p>}
    {backup && <dialog ref={dialog} className="dialog" aria-labelledby="restore-title" aria-describedby="restore-description" data-no-swipe
      onCancel={event => { event.preventDefault(); if (!saving) close() }}>
      <div className="dialog-heading"><h2 id="restore-title">{t('Pratinjau pemulihan backup')}</h2></div>
      <div className="restore-body">
        <p id="restore-description">{t('Memulihkan backup akan mengganti catatan di ruang ini dengan isi file.')}</p>
        <div className="restore-comparison">
          <BackupSummary title={t('Di perangkat ini')} ledger={data} />
          <BackupSummary title={t('Di file backup')} ledger={backup} />
        </div>
        {error && <p className="form-error" role="alert">{error}</p>}
        <div className="dialog-actions restore-actions">
          <button type="button" className="button secondary" autoFocus disabled={saving} onClick={close}>{t('Batal')}</button>
          <button type="button" className="button secondary" disabled={saving} onClick={() => downloadBackup(data)}>{t('Unduh backup saat ini')}</button>
          <button type="button" className="button primary" disabled={saving} onClick={() => void restore()}>{t('Ganti dengan isi file')}</button>
        </div>
      </div>
    </dialog>}
  </>
}

import { useEffect, useId, useRef, useState, type FormEvent } from 'react'
import { Plus, ScanLine, X } from 'lucide-react'
import type { Commit } from './Editors'
import { categoryLabel, transactionNames, type Ledger } from './domain/finance.ts'
import { digitsFromAmount, groupedAmount } from './domain/amount.ts'
import { getLanguage, t } from './domain/language.ts'
import { commitStatement, importTransaction, possibleImportDuplicate, statementFormats, type ImportRow, type StatementFormat, type StatementRow } from './domain/statement.ts'
import { titheCategory } from './domain/tithe.ts'
import { Select } from './ui'

type Draft = ImportRow & { verified: boolean }

function draft(row: StatementRow, key: number): Draft {
  return { ...row, note: row.note.slice(0, 160), key, type: row.direction, included: true, category: '', counterparty: '', allowDuplicate: false, verified: false }
}

function CategorySelect({ data, type, value, change, label }: {
  data: Ledger; type: 'income' | 'expense'; value: string; change: (value: string) => void; label: string;
}) {
  return <label className="field"><span>{label}</span><Select value={value} onChange={event => change(event.target.value)}>
    <option value="">{t('Pilih kategori')}</option>
    {data.categories.filter(category => category.type === type && !category.archived && category.id !== titheCategory.id)
      .map(category => <option key={category.id} value={category.id}>{categoryLabel(data.categories, category)}</option>)}
  </Select></label>
}

export function StatementImport({ data, day, account, save, notify }: {
  data: Ledger; day: string; account: string; save: Commit; notify: (message: string) => void;
}) {
  const [open, setOpen] = useState(false)
  const dialog = useRef<HTMLDialogElement>(null)
  const trigger = useRef<HTMLButtonElement>(null)
  const review = useRef<HTMLHeadingElement>(null)
  const operation = useRef(false)
  const title = useId()
  const [accountId, selectAccount] = useState('')
  const [format, setFormat] = useState<StatementFormat>('BNI')
  const [year, setYear] = useState('')
  const [file, setFile] = useState<File>()
  const [preview, setPreview] = useState('')
  const [progress, setProgress] = useState<number>()
  const [scanning, setScanning] = useState(false)
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState('')
  const [fingerprint, setFingerprint] = useState('')
  const [rows, setRows] = useState<Draft[]>([])
  const [bulkType, setBulkType] = useState<'income' | 'expense'>('expense')
  const [bulkCategory, setBulkCategory] = useState('')

  useEffect(() => {
    if (!open) return
    const element = dialog.current
    element?.showModal()
    return () => {
      element?.close()
      trigger.current?.focus({ preventScroll: true })
    }
  }, [open])
  useEffect(() => {
    if (!file) return
    const url = URL.createObjectURL(file)
    setPreview(url)
    return () => URL.revokeObjectURL(url)
  }, [file])
  useEffect(() => {
    if (fingerprint) review.current?.focus()
  }, [fingerprint])

  const sourceAccount = data.accounts.find(item => item.id === accountId)
  const idFor = (row: Draft) => `statement:${accountId}:${format}:${fingerprint}:${row.key}`
  const existing = new Set(data.transactions.map(tx => tx.id))
  const selected = rows.filter(row => row.included && !existing.has(idFor(row)))
  const prepared = selected.flatMap(row => {
    const tx = importTransaction(row, idFor(row), accountId, data, day)
    return tx ? [{ row, tx }] : []
  })
  const others = [...data.transactions, ...prepared.map(item => item.tx)]
  const duplicates = new Set(prepared.filter(({ tx }) => possibleImportDuplicate(tx, others, accountId)).map(({ row }) => row.key))
  const ready = prepared.filter(({ row }) => (!row.uncertain || row.verified) && (!duplicates.has(row.key) || row.allowDuplicate))
  const busy = scanning || saving

  function close() {
    if (operation.current) return
    setOpen(false)
    setFile(undefined)
    setPreview('')
    setFingerprint('')
    setRows([])
    setError('')
    setYear('')
    setBulkCategory('')
  }

  function changeRow(key: number, patch: Partial<Draft>) {
    setRows(current => current.map(row => row.key === key ? {
      ...row, ...('date' in patch || 'amount' in patch || 'type' in patch || 'direction' in patch ? { allowDuplicate: false } : {}), ...patch,
    } : row))
  }

  async function scan(event: FormEvent) {
    event.preventDefault()
    if (!file || !accountId || operation.current) return
    operation.current = true
    setError('')
    setProgress(undefined)
    setScanning(true)
    try {
      const { scanStatement } = await import('./statementScan')
      const result = await scanStatement(file, format, year, setProgress)
      setRows(result.rows.map((row, key) => draft(row, key)))
      setFingerprint(result.fingerprint)
    } catch {
      setError(t('Gambar gagal dibaca. Coba PNG atau JPG yang lebih jelas saat koneksi tersedia.'))
    } finally {
      operation.current = false
      setScanning(false)
    }
  }

  async function apply() {
    if (!ready.length || ready.length !== selected.length || operation.current) return
    operation.current = true
    setSaving(true)
    setError('')
    let inserted = 0
    try {
      await save(current => {
        const currentIds = new Set(current.transactions.map(tx => tx.id))
        const pending = ready.filter(({ tx }) => !currentIds.has(tx.id)).map(({ row, tx }) => {
          const validated = importTransaction(row, tx.id, accountId, current, day)
          if (!validated) throw new Error(t('Data akun atau kategori berubah. Tinjau ulang draf.'))
          return { tx: validated, allowDuplicate: row.allowDuplicate }
        })
        const updated = commitStatement(current, pending, accountId)
        inserted = updated.transactions.length - current.transactions.length
        return updated
      })
      operation.current = false
      close()
      notify(inserted ? t('{count} transaksi impor tersimpan', { count: inserted }) : t('Semua baris terpilih sudah tersimpan.'))
    } catch (failure) {
      setError(failure instanceof Error ? failure.message : t('Data gagal disimpan.'))
    } finally { operation.current = false; setSaving(false) }
  }

  return <>
    <button type="button" className="button secondary history-import-trigger" ref={trigger} onClick={() => {
      selectAccount(data.accounts.some(item => item.id === account) ? account : data.accounts.length === 1 ? data.accounts[0].id : '')
      setOpen(true)
    }}><ScanLine size={18} aria-hidden="true" />{t('Impor mutasi')}</button>
    {open && <dialog ref={dialog} className="dialog statement-dialog" aria-labelledby={title} data-no-swipe
      onCancel={event => { event.preventDefault(); close() }}>
      <div className="dialog-heading"><h2 id={title}>{t('Impor mutasi')}</h2>
        <button className="icon-button" type="button" disabled={busy} onClick={close} aria-label={t('Tutup')}><X size={22} aria-hidden="true" /></button>
      </div>
      {!fingerprint ? <form className="fields" onSubmit={scan}>
        <fieldset className="fields" disabled={busy}>
          <p className="muted">{t('Pindai tangkapan layar di perangkat, lalu tinjau transaksi sebelum menyimpan.')}</p>
          <label className="field"><span>{t('Sumber dana')}</span><Select required value={accountId} onChange={event => selectAccount(event.target.value)}>
            <option value="">{t('Pilih sumber dana')}</option>
            {data.accounts.map(item => <option key={item.id} value={item.id}>{item.name}</option>)}
          </Select></label>
          <label className="field"><span>{t('Format mutasi')}</span><Select value={format} onChange={event => setFormat(event.target.value as StatementFormat)}>
            {statementFormats.map(item => <option key={item} value={item}>{item}</option>)}
          </Select></label>
          <label className="field"><span>{t('Tangkapan layar (PNG atau JPG)')}</span>
            <input type="file" accept="image/png,image/jpeg" required onChange={event => {
              setError('')
              setFile(event.target.files?.[0])
            }} />
          </label>
          <label className="field"><span>{t('Tahun jika gambar tidak menampilkannya (opsional)')}</span>
            <input type="text" inputMode="numeric" pattern="[0-9]{4}" maxLength={4} value={year} onChange={event => setYear(event.target.value)} />
          </label>
        </fieldset>
        {scanning && <div role="status"><p>{t('Membaca gambar…')}</p><progress aria-label={t('Membaca gambar…')} max={1} value={progress} /></div>}
        {error && <p className="form-error" role="alert">{error}</p>}
        <div className="dialog-actions"><button className="button primary" type="submit" disabled={busy}>{t('Pindai gambar')}</button></div>
      </form> : <>
        <div className="statement-review">
          <h3 tabIndex={-1} ref={review}>{t('Tinjau draf')}</h3>
          <p className="muted">{format} · {sourceAccount?.name}</p>
          <details className="statement-preview">
            <summary>{t('Lihat gambar sumber')}</summary>
            {preview && <img src={preview} alt={t('Gambar mutasi sumber')} />}
          </details>
          {!rows.length && <p>{t('Belum ada transaksi yang terbaca. Tambah baris manual atau ulangi dengan gambar yang lebih jelas.')}</p>}
          {!!selected.length && <fieldset className="statement-bulk" disabled={busy}>
            <label className="field"><span>{t('Jenis')}</span><Select value={bulkType} onChange={event => {
              setBulkType(event.target.value as typeof bulkType)
              setBulkCategory('')
            }}>
              <option value="expense">{t(transactionNames.expense)}</option><option value="income">{t(transactionNames.income)}</option>
            </Select></label>
            <CategorySelect data={data} type={bulkType} value={bulkCategory} change={setBulkCategory} label={t('Kategori beberapa baris')} />
            <button className="button secondary" type="button" disabled={!bulkCategory || !selected.some(row => row.type === bulkType)}
              onClick={() => setRows(current => current.map(row => row.type === bulkType && selected.some(item => item.key === row.key)
                ? { ...row, category: bulkCategory } : row))}>{t('Terapkan ke baris terpilih')}</button>
          </fieldset>}
          <div className="statement-rows">{rows.map((row, index) => {
            const imported = existing.has(idFor(row))
            return <fieldset key={row.key} className="statement-row" disabled={busy || imported}>
              <legend>{t('Baris {count}', { count: index + 1 })}</legend>
              <label className="checkbox statement-check"><input type="checkbox" checked={row.included && !imported}
                onChange={event => changeRow(row.key, { included: event.target.checked })} />{t(imported ? 'Sudah diimpor dari gambar ini' : 'Sertakan baris')}</label>
              {row.included && !imported && <>
                <div className="form-columns">
                  <label className="field"><span>{t('Tanggal')}</span><input type="date" min={sourceAccount?.openingDate} max={day} value={row.date}
                    onChange={event => changeRow(row.key, { date: event.target.value })} />
                    {row.date && (row.date > day || (sourceAccount && row.date < sourceAccount.openingDate)) &&
                      <small className="danger-text">{t('Pilih tanggal di antara saldo awal dan hari ini.')}</small>}</label>
                  <label className="field"><span>{t('Nominal (Rp)')}</span><input type="text" inputMode="numeric" value={groupedAmount(row.amount, getLanguage())}
                    onChange={event => { const amount = digitsFromAmount(event.target.value); if (amount !== null) changeRow(row.key, { amount }) }} />
                    {!row.amount && row.observed && <small>{t('Terbaca {amount}. Masukkan Rupiah utuh.', { amount: row.observed })}</small>}</label>
                  <label className="field"><span>{t('Jenis')}</span><Select value={row.type} onChange={event => {
                    const type = event.target.value as Draft['type']
                    changeRow(row.key, { type, category: '', ...(type === 'income' || type === 'expense' ? { direction: type } : {}) })
                  }}>
                    <option value="">{t('Pilih jenis')}</option>
                    {Object.entries(transactionNames).map(([key, name]) => <option key={key} value={key}>{t(name)}</option>)}
                  </Select></label>
                  {row.type === 'expense' || row.type === 'income' ? <CategorySelect data={data} type={row.type} value={row.category}
                    change={category => changeRow(row.key, { category })} label={t('Kategori')} /> : row.type === 'transfer' && <>
                    <label className="field"><span>{t('Arah transfer')}</span><Select value={row.direction}
                      onChange={event => changeRow(row.key, { direction: event.target.value as Draft['direction'] })}>
                      <option value="">{t('Pilih arah')}</option><option value="expense">{t('Keluar dari rekening ini')}</option><option value="income">{t('Masuk ke rekening ini')}</option>
                    </Select></label>
                    <label className="field"><span>{t('Akun lawan transfer')}</span><Select value={row.counterparty} onChange={event => changeRow(row.key, { counterparty: event.target.value })}>
                      <option value="">{t('Pilih sumber dana')}</option>
                      {data.accounts.filter(item => item.id !== accountId).map(item => <option key={item.id} value={item.id}>{item.name}</option>)}
                    </Select></label>
                  </>}
                </div>
                <label className="field"><span>{t('Catatan (opsional)')}</span><input maxLength={160} value={row.note}
                  onChange={event => changeRow(row.key, { note: event.target.value })} /></label>
                {row.uncertain && <label className="checkbox statement-check"><input type="checkbox" checked={row.verified}
                  onChange={event => changeRow(row.key, { verified: event.target.checked })} />{t('Hasil pindai kurang jelas. Saya sudah memeriksa baris ini.')}</label>}
                {duplicates.has(row.key) && <label className="checkbox statement-check"><input type="checkbox" checked={row.allowDuplicate}
                  onChange={event => changeRow(row.key, { allowDuplicate: event.target.checked })} />{t('Kemungkinan duplikat. Simpan sebagai transaksi terpisah.')}</label>}
              </>}
            </fieldset>
          })}</div>
          <button className="button secondary statement-add" type="button" disabled={busy} onClick={() => {
            setRows(current => [...current, draft({ date: '', amount: '', observed: '', direction: '', note: '', uncertain: false }, current.length)])
          }}><Plus size={17} aria-hidden="true" />{t('Tambah baris manual')}</button>
        </div>
        <div className="statement-footer">
          {error && <p className="form-error" role="alert">{error}</p>}
          <p role="status">{t('{ready} dari {selected} baris terpilih siap disimpan', { ready: ready.length, selected: selected.length })}</p>
          <div className="dialog-actions">
            <button className="button secondary" type="button" disabled={busy} onClick={close}>{t('Batal')}</button>
            <button className="button primary" type="button" disabled={busy || !ready.length || ready.length !== selected.length} onClick={() => void apply()}>
              {t(saving ? 'Menyimpan…' : 'Simpan transaksi impor')}</button>
          </div>
        </div>
      </>}
    </dialog>}
  </>
}

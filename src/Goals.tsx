import { useEffect, useRef, useState, type FormEvent } from 'react'
import { Plus, X } from 'lucide-react'
import type { Change, Commit } from './Editors.tsx'
import { balanceFor, balanceSummary, parseMoney, rupiah, shortDate, sum, type Ledger, type Pocket } from './domain/finance.ts'
import { t } from './domain/language.ts'
import { AmountInput, Empty, Glyph, Select } from './ui.tsx'

type Editor = { kind: 'goal' } | { kind: 'pocket'; accountId: string; pocket?: Pocket }

export function Goals({ data, save, notify }: { data: Ledger; save: Commit; notify: (message: string) => void }) {
  const [editor, setEditor] = useState<Editor>()
  const [error, setError] = useState('')
  const [busy, setBusy] = useState(false)
  const saving = useRef(false)
  const dialog = useRef<HTMLDialogElement>(null)
  const goals = data.goals ?? []
  const { sources } = balanceSummary(data)
  const account = editor?.kind === 'pocket' ? sources.find(item => item.id === editor.accountId) : undefined

  useEffect(() => { if (editor) dialog.current?.showModal() }, [editor])

  function open(next: Editor) {
    setError('')
    setEditor(next)
  }

  async function commit(change: Change, message: string) {
    if (saving.current) return
    saving.current = true
    setBusy(true)
    setError('')
    try {
      await save(change)
      setEditor(undefined)
      notify(t(message))
    } catch (failure) {
      setError(failure instanceof Error ? failure.message : t('Data gagal disimpan.'))
    } finally {
      saving.current = false
      setBusy(false)
    }
  }

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (!editor) return
    const form = new FormData(event.currentTarget)
    const name = String(form.get('name') ?? '').trim()
    const id = editor.kind === 'pocket' ? editor.pocket?.id ?? crypto.randomUUID() : crypto.randomUUID()
    void commit(current => {
      if (!name) throw new Error(t('Isi nama terlebih dahulu.'))
      if (editor.kind === 'goal') {
        const deadline = String(form.get('deadline') ?? '')
        const goal = { id, name, targetIdr: parseMoney(String(form.get('amount') ?? ''), 1), ...(deadline ? { deadline } : {}) }
        return { ...current, goals: [...(current.goals ?? []), goal] }
      }
      const selected = current.accounts.find(item => item.id === editor.accountId)
      if (!selected) throw new Error(t('Sumber dana tidak ditemukan.'))
      if (selected.pockets === undefined) throw new Error(t('Atur kantong terlebih dahulu.'))
      if (editor.pocket && !selected.pockets.some(item => item.id === id)) throw new Error(t('Kantong sudah dihapus.'))
      const goalId = String(form.get('goal') ?? '')
      if (goalId && !(current.goals ?? []).some(goal => goal.id === goalId)) throw new Error(t('Tujuan sudah dihapus. Pilih tujuan lain.'))
      const pocket: Pocket = { id, name, amountIdr: parseMoney(String(form.get('amount') ?? ''), 0), ...(goalId ? { goalId } : {}) }
      const pockets = editor.pocket ? selected.pockets.map(item => item.id === id ? pocket : item) : [...selected.pockets, pocket]
      return { ...current, accounts: current.accounts.map(item => item.id === selected.id ? { ...item, pockets } : item) }
    }, editor.kind === 'goal' ? 'Tujuan tersimpan' : 'Kantong tersimpan')
  }

  function initialize(accountId: string) {
    void commit(current => {
      const selected = current.accounts.find(item => item.id === accountId)
      if (!selected) throw new Error(t('Sumber dana tidak ditemukan.'))
      if (selected.pockets !== undefined) return current
      const pockets: Pocket[] = selected.isSavings
        ? [{ id: crypto.randomUUID(), name: 'Tabungan', amountIdr: Math.max(balanceFor(selected, current.transactions), 0) }]
        : []
      return { ...current, accounts: current.accounts.map(item => item.id === accountId ? { ...item, pockets } : item) }
    }, 'Kantong siap diatur')
  }

  function removeGoal(id: string) {
    if (!window.confirm(t('Hapus tujuan ini? Kantong dan nominalnya tetap disisihkan; hanya tautan tujuan yang dilepas.'))) return
    void commit(current => ({
      ...current,
      goals: (current.goals ?? []).filter(goal => goal.id !== id),
      accounts: current.accounts.map(item => item.pockets === undefined ? item : {
        ...item, pockets: item.pockets.map(pocket => {
          if (pocket.goalId !== id) return pocket
          const { goalId: _goalId, ...unlinked } = pocket
          return unlinked
        }),
      }),
    }), 'Tujuan dihapus; kantong tetap tersimpan')
  }

  function removePocket(accountId: string, id: string) {
    if (!window.confirm(t('Hapus kantong ini? Alokasinya kembali menjadi Dana Bebas dan progres tujuan ikut berubah.'))) return
    void commit(current => ({ ...current, accounts: current.accounts.map(item => item.id !== accountId ? item : {
      ...item, pockets: (item.pockets ?? []).filter(pocket => pocket.id !== id),
    }) }), 'Kantong dihapus')
  }

  return <>
    <div className="page-title goals-title"><div><h1>Goals</h1><p>{t('Hubungkan kantong dana dengan tujuan tabunganmu.')}</p></div>
      <button className="button primary" disabled={busy} onClick={() => open({ kind: 'goal' })}><Plus size={16} />{t('Tambah tujuan')}</button></div>
    {!editor && error && <p className="form-error" role="alert">{error}</p>}
    <div className="settings-grid">
      <section className="panel" aria-labelledby="goals-heading">
        <div className="panel-heading"><h2 id="goals-heading">{t('Tujuan tabungan')}</h2></div>
        {!goals.length && <Empty>{t('Belum ada tujuan. Buat tujuan lalu hubungkan kantong dana.')}</Empty>}
        {goals.map(goal => {
          const funding = sources.flatMap(source => (source.pockets ?? []).filter(pocket => pocket.goalId === goal.id)
            .map(pocket => ({ account: source, pocket })))
          const collected = sum(funding.map(item => item.pocket.amountIdr))
          const percent = goal.targetIdr > 0 ? Math.round(collected / goal.targetIdr * 100) : 0
          return <article key={goal.id}>
            <div className="panel-heading"><div><h3>{goal.name}</h3>
              <p>{goal.deadline ? `${t('Target tanggal')} ${shortDate(goal.deadline, true)}` : t('Tanpa tenggat')}</p></div>
              <button className="text-button" disabled={busy} onClick={() => removeGoal(goal.id)} aria-label={`${t('Hapus tujuan')} ${goal.name}`}>{t('Hapus')}</button></div>
            <p><strong>{rupiah(collected)}</strong> / {rupiah(goal.targetIdr)} · {percent}%</p>
            <div className="progress" role="progressbar" aria-label={goal.name} aria-valuemin={0} aria-valuemax={100}
              aria-valuenow={Math.min(100, Math.max(0, percent))} aria-valuetext={`${rupiah(collected)} / ${rupiah(goal.targetIdr)}`}>
              <i style={{ width: `${Math.min(100, Math.max(0, percent))}%` }} /></div>
            <p className="muted">{collected >= goal.targetIdr ? t('Target tercapai') : `${t('Sisa target')}: ${rupiah(goal.targetIdr - collected)}`}</p>
            {funding.map(({ account: source, pocket }) => <div className="manage-row" key={`${source.id}:${pocket.id}`}>
              <Glyph item={source} /><span><strong>{pocket.name}</strong><small>{source.name}</small></span><strong>{rupiah(pocket.amountIdr)}</strong>
            </div>)}
            {!funding.length && <p className="muted">{t('Pilih tujuan ini saat menambah atau mengedit kantong di bawah.')}</p>}
          </article>
        })}
      </section>
      <section className="panel" aria-labelledby="pockets-heading">
        <div className="panel-heading"><div><h2 id="pockets-heading">{t('Kantong dana')}</h2><p>{t('Alokasi kantong tidak memindahkan uang antar rekening.')}</p></div></div>
        {!sources.length && <Empty>{t('Tambahkan sumber dana di Pengaturan terlebih dahulu.')}</Empty>}
        {sources.map(source => <article key={source.id}>
          <div className="account-row"><Glyph item={source} /><strong>{source.name}</strong><strong>{rupiah(source.balance)}</strong></div>
          <p className="muted">{t('Dana Bebas')}: {rupiah(source.available)} · {t('Disisihkan')}: {rupiah(source.reserved)}</p>
          {source.pockets === undefined ? <>
            <p className="muted">{source.isSavings ? t('Seluruh saldo rekening ini masih disisihkan. Atur kantong untuk mengubah pembagiannya.') : t('Atur kantong untuk mulai menyisihkan sebagian saldo.')}</p>
            <button className="button secondary" disabled={busy} onClick={() => initialize(source.id)}>{t('Atur kantong')}</button>
          </> : <>
            {source.pockets.map(pocket => <div className="manage-row" key={pocket.id}>
              <span className="item-main"><strong>{pocket.name}</strong><small>{rupiah(pocket.amountIdr)} · {goals.find(goal => goal.id === pocket.goalId)?.name ?? t('Tanpa tujuan')}</small></span>
              <button className="text-button" disabled={busy} onClick={() => open({ kind: 'pocket', accountId: source.id, pocket })} aria-label={`${t('Edit kantong')} ${pocket.name}`}>{t('Edit')}</button>
              <button className="text-button" disabled={busy} onClick={() => removePocket(source.id, pocket.id)} aria-label={`${t('Hapus kantong')} ${pocket.name}`}>{t('Hapus')}</button>
            </div>)}
            {!source.pockets.length && <p className="muted">{t('Belum ada kantong dana.')}</p>}
            <button className="button secondary" disabled={busy} onClick={() => open({ kind: 'pocket', accountId: source.id })}><Plus size={16} />{t('Tambah kantong')}</button>
          </>}
        </article>)}
      </section>
    </div>
    {editor && <dialog ref={dialog} className="dialog" aria-labelledby="goal-editor-heading" onCancel={event => { event.preventDefault(); if (!busy) setEditor(undefined) }}>
      <div className="dialog-heading"><h2 id="goal-editor-heading">{editor.kind === 'goal' ? t('Tambah tujuan') : editor.pocket ? t('Edit kantong') : t('Tambah kantong')}</h2>
        <button type="button" className="icon-button" disabled={busy} aria-label={t('Tutup')} onClick={() => setEditor(undefined)}><X size={22} /></button></div>
      <form onSubmit={submit}>
        <fieldset className="fields" disabled={busy}>
          <label className="field"><span>{t('Nama')}</span><input name="name" required autoFocus defaultValue={editor.kind === 'pocket' ? editor.pocket?.name : ''} /></label>
          <AmountInput name="amount" prefix="Rp" label={editor.kind === 'goal' ? t('Nominal target') : t('Nominal kantong')} initial={editor.kind === 'pocket' ? editor.pocket?.amountIdr : undefined} />
          {editor.kind === 'goal' ? <label className="field"><span>{t('Tanggal target (opsional)')}</span><input name="deadline" type="date" /></label> : <>
            <p className="muted">{account?.name} · {t('Dana Bebas')}: {rupiah(account?.available ?? 0)}</p>
            <label className="field"><span>{t('Tujuan (opsional)')}</span><Select name="goal" defaultValue={editor.pocket?.goalId ?? ''}>
              <option value="">{t('Tanpa tujuan')}</option>{goals.map(goal => <option key={goal.id} value={goal.id}>{goal.name}</option>)}
            </Select></label>
          </>}
        </fieldset>
        {error && <p className="form-error" role="alert">{error}</p>}
        <div className="dialog-actions"><button type="button" className="button secondary" disabled={busy} onClick={() => setEditor(undefined)}>{t('Batal')}</button>
          <button type="submit" className="button primary" disabled={busy}>{busy ? t('Menyimpan…') : t('Simpan')}</button></div>
      </form>
    </dialog>}
  </>
}

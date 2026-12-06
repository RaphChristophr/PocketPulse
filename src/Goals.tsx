import { useEffect, useRef, useState, type FormEvent } from 'react'
import { Plus, X } from 'lucide-react'
import type { Change, Commit } from './Editors.tsx'
import { balanceFor, balanceSummary, goalPaydayAmount, parseMoney, rupiah, shortDate, sum, type Account, type Goal, type Ledger, type Pocket } from './domain/finance.ts'
import { t } from './domain/language.ts'
import { BalanceBreakdown, PocketRows } from './FundSources'
import { AmountInput, Empty, Glyph, Select } from './ui.tsx'

type Editor = { kind: 'goal' } | { kind: 'pocket'; accountId: string; pocket?: Pocket }
  | { kind: 'fund'; goal: Goal } | { kind: 'archive'; goal: Goal }

function existingOrLegacyPockets(account: Account, transactions: Ledger['transactions']): Pocket[] {
  return account.pockets ?? (account.isSavings
    ? [{ id: crypto.randomUUID(), name: 'Tabungan', amountIdr: Math.max(balanceFor(account, transactions), 0) }]
    : [])
}

export function Goals({ data, day, save, notify, goalId, addPocketAccount, editPocketId }: {
  data: Ledger; day: string; save: Commit; notify: (message: string) => void; goalId: string | null; addPocketAccount: string | null; editPocketId: string | null;
}) {
  const [editor, setEditor] = useState<Editor>()
  const [error, setError] = useState('')
  const [busy, setBusy] = useState(false)
  const saving = useRef(false)
  const dialog = useRef<HTMLDialogElement>(null)
  const [fundingAccount, setFundingAccount] = useState('')
  const goals = (data.goals ?? []).filter(goal => !goal.archived)
  const archived = (data.goals ?? []).filter(goal => goal.archived)
  const { sources } = balanceSummary(data)
  const account = editor?.kind === 'pocket' ? sources.find(item => item.id === editor.accountId) : undefined
  const editedPocket = editor?.kind === 'pocket' ? editor.pocket : undefined
  const fundSource = sources.find(item => item.id === fundingAccount)

  useEffect(() => {
    const requested = data.accounts.find(item => item.id === addPocketAccount)
    if (!requested) return
    const pocket = requested.pockets?.find(item => item.id === editPocketId)
    if (editPocketId && !pocket) return
    setError('')
    setEditor({ kind: 'pocket', accountId: requested.id, pocket })
  }, [addPocketAccount, editPocketId])
  useEffect(() => {
    if (goalId) document.getElementById(`goal-${goalId}`)?.focus()
  }, [goalId])

  useEffect(() => {
    if (!editor) return
    const previous = document.activeElement
    const modal = dialog.current
    modal?.showModal()
    return () => {
      modal?.close()
      if (previous instanceof HTMLElement && previous.isConnected) previous.focus({ preventScroll: true })
    }
  }, [editor])

  function open(next: Editor) {
    setError('')
    setFundingAccount('')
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
    if (editor.kind === 'fund' || editor.kind === 'archive') {
      const goalId = editor.goal.id
      const id = crypto.randomUUID()
      void commit(current => {
        const goal = current.goals?.find(item => item.id === goalId && !item.archived)
        if (!goal) throw new Error(t('Tujuan sudah tidak aktif.'))
        if (editor.kind === 'archive') {
          const collectedIdr = sum(current.accounts.flatMap(item => (item.pockets ?? [])
            .filter(pocket => pocket.goalId === goalId).map(pocket => pocket.amountIdr)))
          const release = form.get('allocation') === 'release'
          return { ...current,
            goals: current.goals?.map(item => item.id === goalId ? { ...item, archived: { date: day, collectedIdr } } : item),
            accounts: current.accounts.map(item => item.pockets === undefined ? item : {
              ...item, pockets: item.pockets.map(pocket => pocket.goalId === goalId
                ? { id: pocket.id, name: pocket.name, amountIdr: release ? 0 : pocket.amountIdr } : pocket),
            }),
          }
        }
        const source = balanceSummary(current).sources.find(item => item.id === form.get('account'))
        const amount = parseMoney(String(form.get('amount') ?? ''), 1)
        if (!source || source.available < amount) throw new Error(t('Dana Bebas rekening tidak cukup.'))
        const pocketId = form.get('pocket')
        const pockets = source.pockets ?? []
        if (pocketId && !pockets.some(pocket => pocket.id === pocketId && pocket.goalId === goalId)) {
          throw new Error(t('Kantong tujuan tidak ditemukan.'))
        }
        const updated = pocketId ? pockets.map(pocket => pocket.id === pocketId ? { ...pocket, amountIdr: pocket.amountIdr + amount } : pocket)
          : [...pockets, { id, name: goal.name, amountIdr: amount, goalId }]
        return { ...current, accounts: current.accounts.map(item => item.id === source.id ? { ...item, pockets: updated } : item) }
      }, editor.kind === 'fund' ? 'Dana ditambahkan ke tujuan' : 'Tujuan diarsipkan')
      return
    }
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
      const existing = existingOrLegacyPockets(selected, current.transactions)
      if (editor.pocket && !existing.some(item => item.id === id)) throw new Error(t('Kantong sudah dihapus.'))
      const goalId = String(form.get('goal') ?? '')
      if (goalId && !(current.goals ?? []).some(goal => goal.id === goalId && !goal.archived)) throw new Error(t('Tujuan sudah tidak aktif.'))
      const pocket: Pocket = { id, name, amountIdr: parseMoney(String(form.get('amount') ?? ''), 0), ...(goalId ? { goalId } : {}) }
      const pockets = editor.pocket ? existing.map(item => item.id === id ? pocket : item) : [...existing, pocket]
      return { ...current, accounts: current.accounts.map(item => item.id === selected.id ? { ...item, pockets } : item) }
    }, editor.kind === 'goal' ? 'Tujuan tersimpan' : 'Kantong tersimpan')
  }

  function initialize(accountId: string) {
    void commit(current => {
      const selected = current.accounts.find(item => item.id === accountId)
      if (!selected) throw new Error(t('Sumber dana tidak ditemukan.'))
      if (selected.pockets !== undefined) return current
      const pockets = existingOrLegacyPockets(selected, current.transactions)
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
    void commit(current => {
      if (current.salaryPlan?.accountId === accountId && current.salaryPlan.rules.some(rule => rule.pocketId === id)) {
        throw new Error(t('Hapus kantong dari aturan pembagian gaji terlebih dahulu.'))
      }
      if (current.transactions.some(tx => tx.type === 'income' && tx.accountId === accountId
        && tx.salaryAllocations?.some(item => item.pocketId === id))) throw new Error(t('Kantong masih digunakan oleh transaksi.'))
      if (current.transactions.some(tx => tx.type === 'expense' && tx.accountId === accountId && tx.pocketId === id)) {
        throw new Error(t('Kantong masih digunakan oleh transaksi.'))
      }
      return { ...current, accounts: current.accounts.map(item => item.id !== accountId || item.pockets === undefined ? item : {
        ...item, pockets: item.pockets.filter(pocket => pocket.id !== id),
      }) }
    }, 'Kantong dihapus')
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
          const payday = goal.deadline && collected < goal.targetIdr ? goalPaydayAmount(day, goal.deadline, goal.targetIdr - collected) : undefined
          return <article key={goal.id}>
            <div className="panel-heading"><div><h3 id={`goal-${goal.id}`} tabIndex={-1}>{goal.name}</h3>
              <p>{goal.deadline ? `${t('Target tanggal')} ${shortDate(goal.deadline, true)}` : t('Tanpa tenggat')}</p></div>
              <button className="text-button" disabled={busy} onClick={() => removeGoal(goal.id)} aria-label={`${t('Hapus tujuan')} ${goal.name}`}>{t('Hapus')}</button></div>
            <p><strong>{rupiah(collected)}</strong> / {rupiah(goal.targetIdr)} · {percent}%</p>
            <div className="progress" role="progressbar" aria-label={goal.name} aria-valuemin={0} aria-valuemax={100}
              aria-valuenow={Math.min(100, Math.max(0, percent))} aria-valuetext={`${rupiah(collected)} / ${rupiah(goal.targetIdr)}`}>
              <i style={{ width: `${Math.min(100, Math.max(0, percent))}%` }} /></div>
            <p className="muted">{collected >= goal.targetIdr ? t('Target tercapai') : `${t('Sisa target')}: ${rupiah(goal.targetIdr - collected)}`}</p>
            {payday && <p className="muted">{payday.count > 0
              ? t('{amount} per gajian ({count} tersisa)', { amount: rupiah(payday.amount), count: String(payday.count) })
              : t('Masih perlu {amount} sebelum tenggat.', { amount: rupiah(payday.amount) })}</p>}
            {funding.map(({ account: source, pocket }) => <div className="manage-row" key={`${source.id}:${pocket.id}`}>
              <Glyph item={source} /><span><strong>{pocket.name}</strong><small>{source.name}</small></span><strong>{rupiah(pocket.amountIdr)}</strong>
            </div>)}
            {!funding.length && <p className="muted">{t('Pilih tujuan ini saat menambah atau mengedit kantong di bawah.')}</p>}
            <div className="goal-actions">
              <button className="button secondary" disabled={busy} onClick={() => open({ kind: 'fund', goal })}><Plus size={16} aria-hidden="true" />{t('Tambah dana')}</button>
              <button className="button secondary" disabled={busy} onClick={() => open({ kind: 'archive', goal })}>{t('Arsipkan tujuan')}</button>
            </div>
          </article>
        })}
        {archived.length > 0 && <details className="goal-archive">
          <summary>{t('Tujuan diarsipkan')} ({archived.length})</summary>
          {archived.map(goal => goal.archived && <div className="manage-row" key={goal.id}>
            <span><strong>{goal.name}</strong><small>{shortDate(goal.archived.date, true)}</small></span>
            <strong>{rupiah(goal.archived.collectedIdr)} / {rupiah(goal.targetIdr)}</strong>
          </div>)}
        </details>}
      </section>
      <section className="panel" aria-labelledby="pockets-heading">
        <div className="panel-heading"><div><h2 id="pockets-heading">{t('Kantong dana')}</h2><p>{t('Alokasi kantong tidak memindahkan uang antar rekening.')}</p></div></div>
        {!sources.length && <Empty>{t('Tambahkan sumber dana di Pengaturan terlebih dahulu.')}</Empty>}
        {sources.map(source => <article className="fund-pocket-group" key={source.id}>
          <div className="account-row"><Glyph item={source} /><strong>{source.name}</strong><strong>{rupiah(source.balance)}</strong></div>
          <BalanceBreakdown available={source.available} reserved={source.reserved} />
          {source.pockets?.length ? <>
            <PocketRows source={source} goals={goals} busy={busy}
              edit={pocket => open({ kind: 'pocket', accountId: source.id, pocket })} />
            <div className="fund-pocket-action">
              <button className="button secondary" disabled={busy} onClick={() => open({ kind: 'pocket', accountId: source.id })}><Plus size={16} aria-hidden="true" />{t('Tambah kantong')}</button>
            </div>
          </> : <div className="fund-pocket-action">
            <span className="muted">{!source.pockets && source.isSavings
              ? t('Seluruh saldo rekening ini masih disisihkan.') : t('Belum ada kantong dana.')}</span>
            <button className="button secondary" disabled={busy} onClick={() => {
              if (!source.pockets && source.isSavings) initialize(source.id)
              else open({ kind: 'pocket', accountId: source.id })
            }}>{t('Atur kantong')}</button>
          </div>}
        </article>)}
      </section>
    </div>
    {editor && <dialog ref={dialog} className={editor.kind === 'pocket' ? 'dialog fund-pocket-editor' : 'dialog'} aria-labelledby="goal-editor-heading" onCancel={event => { event.preventDefault(); if (!busy) setEditor(undefined) }}>
      <div className="dialog-heading"><h2 id="goal-editor-heading">{editor.kind === 'fund' ? t('Tambah dana') : editor.kind === 'archive' ? t('Arsipkan tujuan') : editor.kind === 'goal' ? t('Tambah tujuan') : editor.kind === 'pocket' && editor.pocket ? t('Edit kantong') : t('Tambah kantong')}</h2>
        <button type="button" className="icon-button" disabled={busy} aria-label={t('Tutup')} onClick={() => setEditor(undefined)}><X size={22} /></button></div>
      <form onSubmit={submit}>
        <fieldset className="fields" disabled={busy}>{editor.kind === 'fund' ? <>
          <p><strong>{editor.goal.name}</strong></p>
          <Select label={t('Sumber dana')} name="account" value={fundingAccount} onChange={event => setFundingAccount(event.target.value)}>
            <option value="">{t('Pilih sumber dana')}</option>
            {sources.filter(source => source.available > 0).map(source => <option key={source.id} value={source.id}>{source.name}</option>)}
          </Select>
          {fundSource ? <>
            <p className="muted">{t('Dana Bebas')} {rupiah(fundSource.available)}</p>
            <Select label={t('Kantong dana')} key={fundSource.id} name="pocket"
              defaultValue={fundSource.pockets?.find(pocket => pocket.goalId === editor.goal.id)?.id ?? ''}>
              <option value="">{t('Buat kantong baru')}</option>
              {fundSource.pockets?.filter(pocket => pocket.goalId === editor.goal.id).map(pocket => <option key={pocket.id} value={pocket.id}>{pocket.name}</option>)}
            </Select>
            <AmountInput name="amount" prefix="Rp" label={t('Nominal')} />
          </> : !sources.some(source => source.available > 0) && <p className="muted">{t('Belum ada rekening dengan Dana Bebas.')}</p>}
        </> : editor.kind === 'archive' ? <>
          <p><strong>{editor.goal.name}</strong></p>
          <p className="muted">{t('Progres saat ini disimpan ke arsip. Pilih penggunaan dana di kantong tujuan.')}</p>
          <Select label={t('Penggunaan dana')} name="allocation" defaultValue="keep">
            <option value="keep">{t('Tetap disisihkan di kantong')}</option>
            <option value="release">{t('Kembalikan ke Dana Bebas')}</option>
          </Select>
        </> : <>
          <label className="field"><span>{t('Nama')}</span><input name="name" required autoFocus defaultValue={editor.kind === 'pocket' ? editor.pocket?.name : ''} /></label>
          <AmountInput name="amount" prefix="Rp" label={editor.kind === 'goal' ? t('Nominal target') : t('Nominal kantong')} initial={editor.kind === 'pocket' ? editor.pocket?.amountIdr : undefined} />
          {editor.kind === 'goal' ? <label className="field"><span>{t('Tanggal target (opsional)')}</span><input name="deadline" type="date" /></label> : <>
            <p className="muted">{account?.name} · {t('Dana Bebas')}: {rupiah(account?.available ?? 0)}</p>
            <Select label={t('Tujuan (opsional)')} name="goal" defaultValue={editor.pocket?.goalId ?? ''}>
              <option value="">{t('Tanpa tujuan')}</option>{goals.map(goal => <option key={goal.id} value={goal.id}>{goal.name}</option>)}
            </Select>
          </>}
        </>}</fieldset>
        {error && <p className="form-error" role="alert">{error}</p>}
        <div className="dialog-actions">
          {editor.kind === 'pocket' && editedPocket && <button type="button" className="button secondary danger-text"
            disabled={busy} onClick={() => removePocket(editor.accountId, editedPocket.id)}>{t('Hapus kantong')}</button>}
          <button type="button" className="button secondary" disabled={busy} onClick={() => setEditor(undefined)}>{t('Batal')}</button>
          <button type="submit" className="button primary" disabled={busy || (editor.kind === 'fund' && !fundSource)}>
            {busy ? t('Menyimpan…') : editor.kind === 'archive' ? t('Arsipkan') : t('Simpan')}</button></div>
      </form>
    </dialog>}
  </>
}

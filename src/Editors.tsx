import { t } from './domain/language.ts'
import { useEffect, useRef, useState, type FormEvent, type ReactNode } from 'react'
import { ArrowDownLeft, ArrowLeftRight, ArrowRight, ArrowUpRight, Check, X } from 'lucide-react'
import { accountTypes, applyPocketExpense, balanceFor, balanceSummary, budgetRows, categoryLabel, colors, icons, moveBudget, parseMoney, periodEnd, rupiah, segments, sum, transactionNames, type Account, type Category, type Ledger, type ManualTithe, type Segment, type Transaction } from './domain/finance.ts'
import { changeSalaryPockets, salaryPreview, validatedSalaryPlan } from './domain/salary.ts'
import { isTitheIncome, titheAllocations, titheAmount, titheCategory, titheEnabled } from './domain/tithe.ts'
import { AmountInput, Glyph, Select, VisualPicker } from './ui.tsx'

export type Change = (current: Ledger) => Ledger
export type Commit = (change: Change) => Promise<Ledger>
type PurchaseDraft = Pick<Extract<Transaction, { type: 'expense' }>, 'type' | 'amountIdr' | 'categoryId' | 'accountId'>
export type Editor = { kind: 'transaction'; item?: Transaction; duplicate?: Transaction; purchaseDraft?: PurchaseDraft; expenseAccountId?: string; titheIncomeId?: string; onDuplicate?: (tx: Transaction) => void } | { kind: 'account'; item?: Account }
  | { kind: 'manual-tithe'; item?: ManualTithe }
  | { kind: 'category'; item?: Category } | { kind: 'budget'; start: string; segment?: Segment; categoryId?: string; limit?: number }
  | { kind: 'budget-transfer'; start: string; segment?: Segment; categoryId: string }

export function replaceById<T extends { id: string }>(list: T[], item: T) {
  return list.some(row => row.id === item.id) ? list.map(row => row.id === item.id ? item : row) : [item, ...list]
}
const read = (form: FormData, key: string) => String(form.get(key) ?? '')

const transactionTypes = [
  { type: 'expense', icon: ArrowUpRight },
  { type: 'income', icon: ArrowDownLeft },
  { type: 'transfer', icon: ArrowLeftRight },
] as const

export function EditorDialog({ editor, data, day, save, onSaved, close }: {
  editor: Editor; data: Ledger; day: string; save: Commit;
  onSaved: (message: string, tx?: Transaction, data?: Ledger) => void; close: () => void;
}) {
  const dialog = useRef<HTMLDialogElement>(null)
  const [error, setError] = useState('')
  const errorSummary = useRef<HTMLParagraphElement>(null)
  const [amountError, setAmountError] = useState('')
  const [busy, setBusy] = useState(false)
  const saving = useRef(false)
  const linkedId = editor.kind === 'transaction'
    ? editor.titheIncomeId ?? (editor.item?.type === 'expense' ? editor.item.titheIncomeId : undefined)
    : undefined
  const linkedAllocation = linkedId ? titheAllocations(data.transactions, data.manualTithes).find(row => row.income.id === linkedId) : undefined
  const initialAmount = editor.kind === 'transaction' ? editor.item?.amountIdr ?? editor.duplicate?.amountIdr ?? editor.purchaseDraft?.amountIdr ?? linkedAllocation?.outstanding
    : editor.kind === 'manual-tithe' ? editor.item?.amountIdr : undefined
  const [amount, setAmount] = useState(initialAmount ?? 0)
  const isTransaction = editor.kind === 'transaction'
  useEffect(() => {
    const previous = document.activeElement
    const modal = dialog.current
    modal?.showModal()
    return () => {
      modal?.close()
      if (previous instanceof HTMLElement && previous.isConnected) previous.focus({ preventScroll: true })
    }
  }, [])
  useEffect(() => {
    if (error) errorSummary.current?.focus({ preventScroll: true })
  }, [error])
  useEffect(() => {
    if (!amountError) return
    const input = dialog.current?.querySelector<HTMLInputElement>('.transaction-amount input[inputmode]')
    input?.focus({ preventScroll: true })
    dialog.current?.querySelector('.transaction-amount .form-error')?.scrollIntoView({ block: 'nearest' })
  }, [amountError])
  useEffect(() => {
    const modal = dialog.current
    const viewport = window.visualViewport
    if (!isTransaction || !modal || !viewport) return
    let height = viewport.height
    const fitViewport = () => {
      const shortened = viewport.height < height
      height = viewport.height
      modal.style.setProperty('--entry-visible-height', `${viewport.height}px`)
      modal.style.setProperty('--entry-visible-top', `${viewport.offsetTop}px`)
      const focused = document.activeElement
      if (shortened && focused instanceof HTMLElement && modal.contains(focused) && focused.matches('input, textarea')) {
        focused.scrollIntoView({ block: 'nearest' })
      }
    }
    fitViewport()
    viewport.addEventListener('resize', fitViewport)
    viewport.addEventListener('scroll', fitViewport)
    return () => {
      viewport.removeEventListener('resize', fitViewport)
      viewport.removeEventListener('scroll', fitViewport)
    }
  }, [isTransaction])
  const title = editor.kind === 'transaction' ? (editor.item ? t("Edit transaksi") : editor.duplicate ? t("Duplikasi transaksi") : t("Catat transaksi"))
    : editor.kind === 'budget-transfer' ? t('Alokasikan sisa')
    : editor.kind === 'account' ? (editor.item ? t("Edit sumber dana") : t("Tambah sumber dana"))
    : editor.kind === 'category' ? (editor.item ? t("Edit kategori") : t("Tambah kategori"))
    : editor.kind === 'manual-tithe' ? (editor.item ? t("Edit alokasi manual") : t("Tambah alokasi manual")) : t("Atur limit budget")
  async function run(action: () => Promise<void>) {
    if (saving.current) return
    saving.current = true
    setError('')
    setBusy(true)
    try { await action() } catch (failure) {
      setError(failure instanceof Error ? failure.message : t("Data gagal disimpan."))
    } finally { saving.current = false; setBusy(false) }
  }
  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const form = new FormData(event.currentTarget)
    if (isTransaction && Number(read(form, 'amount')) === 0) {
      setError('')
      setAmountError(t("Masukkan nominal lebih dari Rp0."))
      event.currentTarget.querySelector<HTMLInputElement>('.transaction-amount input[inputmode]')?.focus({ preventScroll: true })
      return
    }
    if (editor.kind === 'transaction' && editor.item?.type === 'income') {
      const income = editor.item
      const paid = titheAllocations(data.transactions, data.manualTithes).find(row => row.income.id === income.id)?.paid ?? 0
      if (paid && (Number(read(form, 'amount')) !== income.amountIdr || !form.has('tithe') || read(form, 'date') !== income.date)
        && !window.confirm(t("Tithe {amount} sudah dibayar. Perubahan akan menghitung ulang alokasi. Lanjutkan?", { amount: rupiah(paid) }))) return
    }
    if (editor.kind === 'manual-tithe' && editor.item) {
      const allocation = editor.item
      const paid = titheAllocations(data.transactions, data.manualTithes).find(row => row.income.id === allocation.id)?.paid ?? 0
      if (paid && (Number(read(form, 'amount')) !== allocation.amountIdr || read(form, 'date') !== allocation.date)
        && !window.confirm(t("Tithe {amount} sudah dibayar. Perubahan akan menghitung ulang alokasi. Lanjutkan?", { amount: rupiah(paid) }))) return
    }
    void run(async () => {
      const result = await save(current => {
        if (editor.kind === 'budget-transfer') {
          const base = { start: editor.start, from: editor.categoryId, amountIdr: parseMoney(read(form, 'amount'), 1) }
          return moveBudget(current, read(form, 'destination') === 'savings' && !editor.segment
            ? { ...base, savings: { accountId: read(form, 'account'), pocketId: read(form, 'pocket') } }
            : { ...base, ...(editor.segment ? { segment: editor.segment } : {}), to: read(form, 'target') }, day)
        }
        if (editor.kind === 'manual-tithe') {
          if (editor.item && !current.manualTithes?.some(row => row.id === editor.item?.id)) {
            throw new Error(t("Alokasi manual sudah dihapus."))
          }
          if (!editor.item && !titheEnabled(current)) throw new Error(t("Alokasi Tithe baru sedang nonaktif."))
          const allocation = {
            id: editor.item?.id ?? crypto.randomUUID(), date: read(form, 'date'),
            amountIdr: parseMoney(read(form, 'amount'), 1), note: read(form, 'note').trim(),
          }
          if (allocation.date > day) throw new Error(t("Tanggal transaksi maksimal hari ini."))
          return { ...current, manualTithes: replaceById(current.manualTithes ?? [], allocation) }
        }
        if (editor.kind === 'transaction') {
          const type = read(form, 'type') as Transaction['type']
          const id = editor.item?.id ?? crypto.randomUUID()
          const prior = current.transactions.find(item => item.id === id)
          const base = { id, amountIdr: parseMoney(read(form, 'amount'), 1), date: read(form, 'date'), note: read(form, 'note').trim(),
            ...(prior?.statementRowIds ? { statementRowIds: prior.statementRowIds } : {}) }
          if (base.date > day) throw new Error(t("Tanggal transaksi maksimal hari ini."))
          let categoryId = read(form, 'category')
          let categories = current.categories
          const titheIncomeId = read(form, 'titheIncomeId')
          const pocketId = read(form, 'pocket')
          if (editor.item && !prior) throw new Error(t('Transaksi sudah dihapus.'))
          if (type === 'expense' && titheIncomeId) {
            categoryId = titheCategory.id
            if (!categories.some(item => item.id === categoryId)) categories = [...categories, titheCategory]
          } else if (type !== 'transfer' && form.has('newCategory')) {
            const name = read(form, 'newCategory').trim()
            if (!name) throw new Error(t("Isi nama kategori."))
            const existing = categories.find(item => item.type === type && item.name === name && !item.archived && item.id !== titheCategory.id)
            categoryId = existing?.id ?? crypto.randomUUID()
            if (!existing) categories = [...categories, {
              id: categoryId, name, type, iconKey: type === 'income' ? 'briefcase' : 'bag', colorKey: 'jade',
            }]
          }
          if (type !== 'transfer' && categories.find(item => item.id === categoryId)?.archived
            && (prior?.type === 'transfer' || prior?.categoryId !== categoryId)) throw new Error(t("Kategori ini sudah diarsipkan."))
          const allocateTithe = type === 'income' && form.has('tithe')
          if (allocateTithe && !titheEnabled(current) && !(prior && isTitheIncome(prior))) {
            throw new Error(t("Alokasi Tithe baru sedang nonaktif."))
          }
          const accountId = read(form, 'account')
          let salaryAllocations: Extract<Transaction, { type: 'income' }>['salaryAllocations']
          if (type === 'income' && form.has('applySalary')) {
            if (prior?.type === 'income' && prior.accountId === accountId && prior.salaryAllocations?.length) {
              salaryAllocations = prior.salaryAllocations
            } else if (!prior) {
              const plan = validatedSalaryPlan(current.salaryPlan, current)
              if (!plan || plan.accountId !== accountId || plan.categoryId !== categoryId || JSON.stringify(plan) !== read(form, 'salaryPlan')) {
                throw new Error(t('Aturan pembagian gaji berubah. Buka ulang form untuk meninjau alokasi.'))
              }
              const preview = salaryPreview(plan.rules, base.amountIdr)
              if (!preview) throw new Error(t('Alokasi melebihi nominal gaji. Ubah aturan atau lewati pembagian.'))
              salaryAllocations = preview.allocations
            }
          }
          const tx: Transaction = type === 'transfer'
            ? { ...base, type, fromAccountId: read(form, 'from'), toAccountId: read(form, 'to') }
            : type === 'income'
              ? { ...base, type, accountId, categoryId, ...(allocateTithe ? { tithe: true } : {}),
                ...(salaryAllocations?.length ? { salaryAllocations } : {}) }
              : { ...base, type, accountId: read(form, 'account'), categoryId, ...(titheIncomeId ? { titheIncomeId } : {}), ...(pocketId ? { pocketId } : {}) }
          form.set('savedId', tx.id)
          const next = { ...current, categories, accounts: changeSalaryPockets(applyPocketExpense(current, prior, tx), prior, tx), transactions: replaceById(current.transactions, tx) }
          const favorites = current.favorites ?? []
          if (tx.type === 'expense' && !tx.titheIncomeId && read(form, 'favoriteAction')) {
            const others = favorites.filter(item => item.accountId !== tx.accountId || item.categoryId !== tx.categoryId)
            return { ...next, favorites:
              read(form, 'favoriteAction') === 'add' ? [...others, { accountId: tx.accountId, categoryId: tx.categoryId }] : others }
          }
          return next
        }
        if (editor.kind === 'account') {
          const item: Account = {
            ...current.accounts.find(account => account.id === editor.item?.id),
            id: editor.item?.id ?? crypto.randomUUID(), name: read(form, 'name').trim(), type: read(form, 'type') as Account['type'],
            openingBalanceIdr: parseMoney(read(form, 'openingBalance'), Number.MIN_SAFE_INTEGER), openingDate: read(form, 'openingDate'),
            isSavings: form.has('savings'), iconKey: read(form, 'icon') as Account['iconKey'], colorKey: read(form, 'color') as Account['colorKey'],
          }
          return { ...current, accounts: replaceById(current.accounts, item) }
        }
        if (editor.kind === 'category') {
          const existing = current.categories.find(item => item.id === editor.item?.id)
          const item: Category = {
            id: editor.item?.id ?? crypto.randomUUID(), name: read(form, 'name').trim(), type: read(form, 'type') as Category['type'],
            ...(read(form, 'parent') ? { parentId: read(form, 'parent') } : {}),
            ...(existing?.archived ? { archived: true } : {}),
            iconKey: read(form, 'icon') as Category['iconKey'], colorKey: read(form, 'color') as Category['colorKey'],
          }
          return { ...current, categories: replaceById(current.categories, item) }
        }
        const categoryId = read(form, 'category')
        const limitIdr = parseMoney(read(form, 'limit'))
        if (editor.limit === undefined && current.categories.find(item => item.id === categoryId)?.archived) {
          throw new Error(t("Kategori ini sudah diarsipkan."))
        }
        if (editor.segment) {
          const weeklyBudgets = current.weeklyBudgets.filter(row => row.weekStart !== editor.start || row.segment !== editor.segment || row.categoryId !== categoryId)
          return { ...current, weeklyBudgets: [...weeklyBudgets, { weekStart: editor.start, segment: editor.segment, categoryId, limitIdr }] }
        }
        const monthlyBudgets = current.monthlyBudgets.filter(row => row.periodStart !== editor.start || row.categoryId !== categoryId)
        return { ...current, monthlyBudgets: [...monthlyBudgets, { periodStart: editor.start, categoryId, limitIdr }] }
      })
      const tx = editor.kind === 'transaction' ? result.transactions.find(item => item.id === form.get('savedId')) : undefined
      onSaved(editor.kind === 'transaction' ? t("Transaksi tersimpan") : t("Perubahan tersimpan"), tx, result)
    })
  }
  function remove() {
    if (!window.confirm(editor.kind === 'budget' ? t("Hapus limit ini?") : editor.kind === 'account' ? t("Hapus sumber dana ini?")
      : editor.kind === 'manual-tithe' ? t("Hapus alokasi manual ini?") : t("Hapus transaksi ini?"))) return
    void run(async () => {
      await save(current => {
        if (editor.kind === 'manual-tithe') {
          const id = editor.item?.id
          if (!id) return current
          if (current.transactions.some(tx => tx.type === 'expense' && tx.titheIncomeId === id)) {
            throw new Error(t("Hapus pembayaran terkait sebelum menghapus alokasi manual."))
          }
          return { ...current, manualTithes: (current.manualTithes ?? []).filter(row => row.id !== id) }
        }
        if (editor.kind === 'account') {
          const id = editor.item?.id
          if (!id) return current
          if (current.transactions.some(tx => tx.type === 'transfer' ? tx.fromAccountId === id || tx.toAccountId === id : tx.accountId === id)) {
            throw new Error(t("Sumber dana masih digunakan oleh transaksi."))
          }
          return {
            ...current,
            accounts: current.accounts.filter(account => account.id !== id),
            ...(current.salaryPlan?.accountId === id ? { salaryPlan: undefined } : {}),
            ...(current.pinnedAccountIds ? { pinnedAccountIds: current.pinnedAccountIds.filter(accountId => accountId !== id) } : {}),
            ...(current.favorites ? { favorites: current.favorites.filter(favorite => favorite.accountId !== id) } : {}),
          }
        }
        if (editor.kind === 'transaction') {
          const prior = current.transactions.find(row => row.id === editor.item?.id)
          return { ...current, accounts: changeSalaryPockets(applyPocketExpense(current, prior), prior), transactions: current.transactions.filter(row => row.id !== prior?.id) }
        }
        if (editor.kind === 'budget' && editor.segment) return { ...current, weeklyBudgets: current.weeklyBudgets.filter(row =>
          row.weekStart !== editor.start || row.segment !== editor.segment || row.categoryId !== editor.categoryId) }
        if (editor.kind === 'budget') return { ...current, monthlyBudgets: current.monthlyBudgets.filter(row =>
          row.periodStart !== editor.start || row.categoryId !== editor.categoryId) }
        return current
      })
      onSaved(t("Catatan dihapus"))
    })
  }
  function setCategoryArchived(category: Category) {
    const archived = !category.archived
    void run(async () => {
      await save(current => ({
        ...current,
        categories: current.categories.map(item => {
          if (item.id !== category.id) return item
          const updated = { ...item }
          if (archived) updated.archived = true
          else delete updated.archived
          return updated
        }),
      }))
      onSaved(archived ? t("Kategori diarsipkan") : t("Kategori diaktifkan kembali"))
    })
  }
  const canDelete = ((editor.kind === 'transaction' || editor.kind === 'account' || editor.kind === 'manual-tithe') && editor.item) || (editor.kind === 'budget' && editor.limit !== undefined)
  const categoryItem = editor.kind === 'category' ? editor.item : undefined
  return <dialog ref={dialog} className={isTransaction ? "dialog transaction-dialog" : "dialog"} onCancel={event => { event.preventDefault(); if (!busy) close() }} aria-labelledby="editor-heading">
    <div className="dialog-heading"><h2 id="editor-heading">{title}</h2><button type="button" className="icon-button" onClick={close} disabled={busy} aria-label={t("Tutup")}><X size={22} aria-hidden="true" /></button></div>
    <form onSubmit={submit}>
      <div className={isTransaction ? "entry-scroll" : undefined}>
        <fieldset className="fields" disabled={busy}>
          {editor.kind === 'transaction' && <TransactionFields data={data} day={day} tx={editor.item} duplicate={editor.duplicate} purchaseDraft={editor.purchaseDraft} expenseAccountId={editor.expenseAccountId} linkedId={linkedId} linkedAllocation={linkedAllocation}
            amount={amount} initialAmount={initialAmount} setAmount={value => { setAmount(value); setAmountError(''); setError('') }}
            amountError={amountError} save={save} />}
          {editor.kind === 'manual-tithe' && <>
            <AmountInput name="amount" label={t("Nominal")} initial={initialAmount} prefix="Rp" autoFocus onAmount={raw => setAmount(Number(raw))} />
            <Label title={t("Tanggal")}><input required name="date" type="date" max={day} defaultValue={editor.item?.date ?? day} /></Label>
            <Label title={t("Catatan (opsional)")}><input name="note" maxLength={160} defaultValue={editor.item?.note} /></Label>
          </>}
          {editor.kind === 'account' && <AccountFields day={day} account={editor.item} />}
          {editor.kind === 'category' && <CategoryFields data={data} category={editor.item} />}
          {editor.kind === 'budget' && <BudgetFields data={data} editor={editor} />}
          {editor.kind === 'budget-transfer' && <BudgetTransferFields data={data} day={day} editor={editor} />}
        </fieldset>
      </div>
      <div className="editor-footer">
        {error && <p className="form-error" ref={errorSummary} tabIndex={-1} role="alert">{error}</p>}
        <div className="dialog-actions">
          {canDelete && <button className="button danger" type="button" onClick={remove} disabled={busy}>{t("Hapus")}</button>}
          {editor.kind === 'transaction' && editor.item && editor.onDuplicate && !linkedId && <button className="button secondary" type="button"
            disabled={busy} onClick={() => { if (editor.item) editor.onDuplicate?.(editor.item) }}>{t("Duplikasi")}</button>}
          {categoryItem && <button className="button secondary" type="button" onClick={() => setCategoryArchived(categoryItem)}
            disabled={busy}>{categoryItem.archived ? t("Aktifkan kembali") : t("Arsipkan")}</button>}
          <button className="button primary" type="submit" disabled={busy}>{busy ? t("Menyimpan…") : isTransaction && Number.isSafeInteger(amount) && amount > 0 ? t("Simpan {amount}", { amount: rupiah(amount) }) : t("Simpan")}</button>
        </div>
      </div>
    </form>
  </dialog>
}

function Label({ title, children }: { title: string; children: ReactNode }) {
  return <label className="field"><span>{title}</span>{children}</label>
}

function BudgetTransferFields({ data, day, editor }: { data: Ledger; day: string; editor: Extract<Editor, { kind: 'budget-transfer' }> }) {
  const [target, setTarget] = useState('')
  const [amount, setAmount] = useState(0)
  const [accountId, selectAccount] = useState('')
  const [pocketId, selectPocket] = useState('')
  const rows = budgetRows(data, editor.start, editor.segment)
  const source = rows.find(row => row.categoryId === editor.categoryId)
  const sourceName = data.categories.find(item => item.id === editor.categoryId)?.name
  const available = source ? Math.max(0, source.limitIdr - source.spent) : 0
  const targets = data.categories.filter(item => item.type === 'expense' && !item.parentId && !item.archived
    && item.id !== editor.categoryId && item.id !== titheCategory.id)
  const canSave = !editor.segment && periodEnd(editor.start) < day
  const accounts = canSave ? balanceSummary(data).sources.filter(item => item.pockets?.length && item.available > 0) : []
  const [savings, selectSavings] = useState(canSave && !targets.length)
  const account = accounts.find(item => item.id === accountId)
  const pocket = account?.pockets?.find(item => item.id === pocketId)
  const destination = targets.find(item => item.id === target)
  const destinationLimit = rows.find(row => row.categoryId === target)?.limitIdr ?? 0
  const validAmount = Number.isSafeInteger(amount) && amount > 0 && amount <= available
  return <>
    <p>{sourceName} · {t('Sisa {amount}', { amount: rupiah(available) })}</p>
    <input type="hidden" name="destination" value={savings ? 'savings' : 'category'} />
    {canSave && targets.length > 0 && <div className="segmented" role="group" aria-label={t('Tujuan alokasi')}>
      <button type="button" aria-pressed={!savings} onClick={() => selectSavings(false)}>{t('Kategori')}</button>
      <button type="button" aria-pressed={savings} onClick={() => selectSavings(true)}>{t('Tabungan')}</button>
    </div>}
    {savings ? <>
      <Select label={t('Sumber dana')} required name="account" value={accountId} onChange={event => { selectAccount(event.target.value); selectPocket('') }}>
        <option value="">{t('Pilih sumber dana')}</option>
        {accounts.map(item => <option key={item.id} value={item.id}>{item.name} · {rupiah(item.available)}</option>)}
      </Select>
      {!accounts.length && <p className="muted">{t('Butuh rekening dengan kantong dan Dana Bebas. Atur di Goals.')}</p>}
      <Select label={t('Kantong dana')} required name="pocket" value={pocketId} onChange={event => selectPocket(event.target.value)}>
        <option value="">{t('Pilih kantong tujuan.')}</option>
        {account?.pockets?.map(item => <option key={item.id} value={item.id}>{item.name}</option>)}
      </Select>
    </> : <Select label={t('Kategori tujuan')} required name="target" value={target} onChange={event => setTarget(event.target.value)}>
      <option value="">{t('Pilih kategori')}</option>
      {targets.map(item => <option key={item.id} value={item.id}>{item.name}</option>)}
    </Select>}
    <AmountInput name="amount" label={t('Nominal')} prefix="Rp" onAmount={raw => setAmount(Number(raw))}
      error={amount > available ? t('Nominal melebihi sisa jatah kategori asal.')
        : savings && account && amount > account.available ? t('Dana Bebas rekening tidak cukup.') : undefined} />
    {validAmount && !savings && destination && <div className="muted" aria-live="polite">
      <p>{sourceName} · {t('Sisa {amount}', { amount: rupiah(available - amount) })}</p>
      <p>{destination.name} · {t('Jatah aktif')} {rupiah(destinationLimit)} → {rupiah(destinationLimit + amount)}</p>
    </div>}
    {validAmount && savings && account && pocket && account.available >= amount && <div className="muted" aria-live="polite">
      <p>{sourceName} · {t('Sisa {amount}', { amount: rupiah(available - amount) })}</p>
      <p>{account.name} · {t('Dana Bebas')} {rupiah(account.available)} → {rupiah(account.available - amount)}</p>
      <p>{pocket.name} · {rupiah(pocket.amountIdr)} → {rupiah(pocket.amountIdr + amount)}</p>
    </div>}
  </>
}

function TransactionFields({ data, day, tx, duplicate, purchaseDraft, expenseAccountId, linkedId, linkedAllocation, amount, initialAmount, setAmount, amountError, save }: {
  data: Ledger; day: string; tx?: Transaction; duplicate?: Transaction; purchaseDraft?: PurchaseDraft; expenseAccountId?: string; linkedId?: string; linkedAllocation?: ReturnType<typeof titheAllocations>[number];
  amount: number; amountError: string; initialAmount?: number; setAmount: (amount: number) => void; save: Commit;
}) {
  const saveFavoriteAmounts = (values: number[]) => save(current => ({ ...current, favoriteAmounts: values }))
  const initial = tx ?? duplicate ?? purchaseDraft
  const [tithe, setTithe] = useState(tx?.type === 'income' && tx.tithe === true)
  const [type, setType] = useState<Transaction['type']>(initial?.type ?? 'expense')
  const [account, setAccount] = useState(initial?.type !== 'transfer' ? initial?.accountId ?? expenseAccountId ?? '' : '')
  const [applySalary, setApplySalary] = useState(tx?.type === 'income' && Boolean(tx.salaryAllocations?.length))
  const [pocketId, setPocketId] = useState(tx?.type === 'expense' ? tx.pocketId ?? '' : '')
  const [category, setCategory] = useState(initial && initial.type !== 'transfer' && data.categories.some(item => item.id === initial.categoryId && (!item.archived || tx))
    ? initial.categoryId : '')
  const [from, setFrom] = useState(initial?.type === 'transfer' ? initial.fromAccountId : '')
  const [to, setTo] = useState(initial?.type === 'transfer' ? initial.toAccountId : '')
  const [favoriteAction, setFavoriteAction] = useState('')
  const [categoryMode, setCategoryMode] = useState<'quick' | 'all' | 'new'>('quick')
  const [categoryQuery, setCategoryQuery] = useState('')
  const selectedAccount = data.accounts.find(item => item.id === account)
  const pockets = selectedAccount?.pockets ?? []
  const plan = validatedSalaryPlan(data.salaryPlan, data)
  const newSalary = !tx && type === 'income' && plan && plan.accountId === account && plan.categoryId === category && categoryMode !== 'new' ? plan : undefined
  const priorSalary = tx?.type === 'income' ? tx.salaryAllocations : undefined
  const retainSalary = type === 'income' && tx?.type === 'income' && tx.accountId === account && priorSalary?.length
  const preview = newSalary ? salaryPreview(newSalary.rules, amount) : undefined
  const priorExpense = tx?.type === 'expense' && tx.accountId === account ? tx : undefined
  const pocketBalance = (pocket: typeof pockets[number]) => pocket.amountIdr + (priorExpense?.pocketId === pocket.id ? priorExpense.amountIdr : 0)
  const freeFunds = selectedAccount ? balanceFor(selectedAccount, data.transactions) - sum(pockets.map(pocket => pocket.amountIdr))
    + (priorExpense && !priorExpense.pocketId ? priorExpense.amountIdr : 0) : 0
  const originalCategory = tx?.type !== 'transfer' ? tx?.categoryId : undefined
  const matched = data.categories.filter(item => item.type === type && item.id !== titheCategory.id
    && (!item.archived || item.id === originalCategory))
  const activeCategoryIds = new Set(matched.filter(item => !item.archived).map(item => item.id))
  const favorites = (data.favorites ?? []).filter(item => activeCategoryIds.has(item.categoryId))
  const favoriteExists = favorites.some(item => item.accountId === account && item.categoryId === category)
  const isFavorite = favoriteAction ? favoriteAction === 'add' : favoriteExists
  const lastUsed = new Map<string, string>()
  for (const item of data.transactions) {
    if (item.type === 'transfer' || item.type !== type || !activeCategoryIds.has(item.categoryId)) continue
    if (item.date > (lastUsed.get(item.categoryId) ?? '')) lastUsed.set(item.categoryId, item.date)
  }
  const favoriteIds = new Set(favorites.map(item => item.categoryId))
  const suggested = [...matched].sort((left, right) => Number(favoriteIds.has(right.id)) - Number(favoriteIds.has(left.id))
    || (lastUsed.get(right.id) ?? '').localeCompare(lastUsed.get(left.id) ?? '')).slice(0, 6)
  const selectedCategory = matched.find(item => item.id === category)
  const quick = selectedCategory && !suggested.includes(selectedCategory) ? [...suggested.slice(0, 5), selectedCategory] : suggested
  const query = categoryQuery.trim().toLocaleLowerCase()
  const filtered = categoryMode === 'all' ? matched.filter(item => categoryLabel(data.categories, item).toLocaleLowerCase().includes(query)) : quick
  const creating = !matched.length || categoryMode === 'new'
  const chooseCategory = (id: string) => {
    setCategory(id)
    setCategoryMode('quick')
    setCategoryQuery('')
    setFavoriteAction('')
  }
  const favoriteButton = (item: typeof favorites[number]) => <button className="button secondary" type="button" key={JSON.stringify(item)}
    aria-pressed={!creating && item.accountId === account && item.categoryId === category} onClick={() => {
    chooseAccount(item.accountId)
    chooseCategory(item.categoryId)
  }}><span>{data.categories.find(category => category.id === item.categoryId)?.name}</span>
    <small>{data.accounts.find(account => account.id === item.accountId)?.name}</small></button>
  function chooseAccount(value: string) {
    if (value !== account) setPocketId('')
    setAccount(value)
  }
  const accountField = (title: string, inputName: string, value: string, update: (value: string) => void) =>
    <VisualPicker label={title} name={inputName} value={value} placeholder={t("Pilih sumber dana")} options={data.accounts}
      onChange={value => { update(value); setFavoriteAction('') }} />
  return <>
    <div className="transaction-sheet">
      <div className="transaction-entry">
        {linkedId ? <h3>{t("Pembayaran Tithe")}</h3> : <div className="segmented transaction-types" role="group" aria-label={t("Jenis")}>
          {transactionTypes.map(({ type: option, icon: Icon }) => <button type="button" key={option} aria-pressed={option === type}
            onClick={() => { if (type !== option) { setType(option); chooseCategory('') } }}>
            <Icon size={16} aria-hidden="true" /><span>{t(transactionNames[option])}</span>
          </button>)}
        </div>}
        <div className="transaction-amount">
          <AmountInput name="amount" label={t("Nominal")} initial={initialAmount} prefix="Rp" onAmount={raw => setAmount(Number(raw))}
            error={amountError} favorites={data.favoriteAmounts ?? []} onFavoritesChange={saveFavoriteAmounts} />
        </div>
      </div>
      {duplicate && duplicate.type !== 'transfer' && data.categories.some(item => item.id === duplicate.categoryId && item.archived)
        && !category && <p className="muted">{t("Kategori asal diarsipkan. Pilih kategori aktif.")}</p>}
      <input type="hidden" name="type" value={type} />
      {type === 'expense' && !tx && !linkedId && favorites.length > 0 && <div className="favorite-buttons" role="group" aria-label={t("Favorit transaksi")}>
        <span className="favorite-label">{t("Favorit transaksi")}</span>
        {favorites.slice(0, 3).map(favoriteButton)}
        {favorites.length > 3 && <details className="more-favorites">
          <summary>{t("Favorit lainnya")}</summary><div className="favorite-buttons">{favorites.slice(3).map(favoriteButton)}</div>
        </details>}
      </div>}
      {type === 'transfer' ? <div className="transaction-transfer">
        {accountField(t("Dari"), 'from', from, setFrom)}
        <ArrowRight className="transfer-direction" size={18} aria-hidden="true" />
        {accountField(t("Ke"), 'to', to, setTo)}
      </div> : linkedId ? <>
        <input type="hidden" name="titheIncomeId" value={linkedId} />
        <p className="muted">{linkedAllocation?.income.note || t("Alokasi Tithe yang dipilih")}</p>
      </> : <fieldset className="category-choice">
        <legend>{t("Kategori")}</legend>
        {creating ? <>
          <Label key={type} title={t("Nama kategori baru")}>
            <input required name="newCategory" maxLength={60} autoFocus={categoryMode === 'new'} defaultValue={categoryQuery.trim().slice(0, 60)}
              placeholder={type === 'income' ? t("Misalnya Gaji") : t("Misalnya Makan")} />
          </Label>
          {matched.length > 0 && <button type="button" className="text-button" onClick={() => setCategoryMode('quick')}>{t("Pilih kategori yang sudah ada")}</button>}
        </> : <>
          <input type="hidden" name="category" value={category} />
          {categoryMode === 'all' && <Label title={t("Cari kategori")}>
            <input autoFocus type="search" value={categoryQuery} onChange={event => setCategoryQuery(event.target.value)}
              onKeyDown={event => { if (event.key === 'Enter') event.preventDefault() }} />
          </Label>}
          <div className={categoryMode === 'all' ? 'category-grid category-grid-all' : 'category-grid'}>
            {filtered.map(item => <button type="button" key={item.id} aria-pressed={category === item.id}
              onClick={() => chooseCategory(item.id)}>
              <Glyph item={item} size={22} /><span>{categoryLabel(data.categories, item)}</span>
              {item.archived && <small>{t("Diarsipkan")}</small>}
            </button>)}
          </div>
          {categoryMode === 'all' && !filtered.length && <p className="muted">{t("Tidak ada kategori yang cocok.")}</p>}
          <div className="category-actions">
            <button type="button" className="text-button" onClick={() => { setCategoryQuery(''); setCategoryMode(categoryMode === 'all' ? 'quick' : 'all') }}
              aria-expanded={categoryMode === 'all'}>{t(categoryMode === 'all' ? "Tutup daftar kategori" : "Semua kategori")}</button>
            <button type="button" className="text-button" onClick={() => { setFavoriteAction(''); setCategoryMode('new') }}>{t("Tambah kategori")}</button>
          </div>
        </>}
      </fieldset>}
      <div className="form-columns transaction-details">
        {type !== 'transfer' && accountField(t("Sumber dana"), 'account', account, chooseAccount)}
        <Label title={t("Tanggal")}><input required name="date" type="date" min={linkedAllocation?.income.date} max={day} defaultValue={tx?.date ?? day} /></Label>
      </div>
      {type === 'expense' && pockets.length > 0 && <>
        <Select label={t('Bayar dari')} name="pocket" value={pocketId} onChange={event => setPocketId(event.target.value)}>
          <option value="">{t('Dana Bebas')} · {rupiah(freeFunds)}</option>
          {pockets.map(pocket => <option key={pocket.id} value={pocket.id}>{pocket.name} · {rupiah(pocketBalance(pocket))}</option>)}
        </Select>
        {!pocketId && amount > freeFunds && pockets.some(pocket => pocket.amountIdr > 0) && <p className="muted">
          {t('Dana Bebas kurang {amount}. Pilih kantong atau ubah nominal.', { amount: rupiah(amount - freeFunds) })}</p>}
      </>}
      <Label title={t("Catatan (opsional)")}><input name="note" placeholder={t("Contoh: makan siang")} maxLength={160} defaultValue={tx?.note ?? duplicate?.note} /></Label>
      {type === 'expense' && !linkedId && account && activeCategoryIds.has(category) && !creating && <>
        <input type="hidden" name="favoriteAction" value={favoriteAction} />
        <label className="checkbox"><input type="checkbox" checked={isFavorite} onChange={event => {
          setFavoriteAction(event.target.checked === favoriteExists ? '' : event.target.checked ? 'add' : 'remove')
        }} /> {t("Simpan sebagai favorit")}</label>
      </>}
      {type === 'income' && (titheEnabled(data) || (tx && isTitheIncome(tx))) && <label className="checkbox"><input type="checkbox" name="tithe" checked={tithe} onChange={event => setTithe(event.target.checked)} />{t("Sisihkan Tithe (10%)")}{tithe && Number.isSafeInteger(amount) && amount >= 0 ? ` · ${rupiah(titheAmount(amount))}` : ''}</label>}
      {(newSalary || retainSalary) && <div className="salary-preview">
        <label className="checkbox salary-toggle"><input type="checkbox" name="applySalary" checked={applySalary}
          onChange={event => setApplySalary(event.target.checked)} />{t(retainSalary ? 'Pertahankan alokasi gaji' : 'Terapkan pembagian gaji')}</label>
        {newSalary && <input type="hidden" name="salaryPlan" value={JSON.stringify(newSalary)} />}
        {newSalary && amount > 0 && !preview && <p className="form-error" role="alert">{t('Alokasi melebihi nominal gaji. Ubah aturan atau lewati pembagian.')}</p>}
        {(retainSalary ? priorSalary : preview?.allocations)?.length ? <ul aria-label={t('Tujuan pembagian gaji')}>
          {(retainSalary ? priorSalary : preview?.allocations)?.map(item => <li key={item.pocketId}>
            {pockets.find(pocket => pocket.id === item.pocketId)?.name} · <strong>{rupiah(item.amountIdr)}</strong>
          </li>)}
        </ul> : null}
        {newSalary && preview && <p>{t('Sisa gaji ke Dana Bebas')} <strong>{rupiah(preview.remaining)}</strong></p>}
      </div>}
      {priorSalary?.length && !retainSalary ? <p className="muted">{t('Alokasi gaji sebelumnya akan dibatalkan.')}</p> : null}
    </div>
  </>
}

function AppearanceFields({ item, defaultIcon }: { item?: Account | Category; defaultIcon: Account['iconKey'] }) {
  const [selectedIcon, setIcon] = useState(item?.iconKey)
  const icon = selectedIcon ?? defaultIcon
  const [color, setColor] = useState(item?.colorKey ?? 'jade')
  return <>
    <div className="field"><span>{t("Ikon")}</span><div className="icon-picker" role="group" aria-label={t("Ikon")}>
      {Object.entries(icons).map(([key, label]) => <button key={key} type="button" title={t(label)} aria-label={t(label)} aria-pressed={icon === key}
        onClick={() => setIcon(key as Account['iconKey'])}><Glyph item={{ iconKey: key as Account['iconKey'], colorKey: color }} /></button>)}
    </div><input type="hidden" name="icon" value={icon} /></div>
    <div className="field"><span>{t("Warna")}</span><div className="swatches" role="group" aria-label={t("Warna")}>
      {Object.entries(colors).map(([key, label]) => <button type="button" key={key} data-color={key} aria-label={t(label)} title={t(label)} aria-pressed={color === key}
        onClick={() => setColor(key as Account['colorKey'])}>{color === key && <Check size={18} />}</button>)}
    </div><input type="hidden" name="color" value={color} /></div>
    <div className="appearance-preview"><Glyph item={{ iconKey: icon, colorKey: color }} /><span>{t("Pratinjau ikon")}</span></div>
  </>
}
const accountIcons = { bank: 'bank', digital_bank: 'card', cash: 'cash' } as const satisfies Record<Account['type'], Account['iconKey']>

function AccountFields({ account, day }: { account?: Account; day: string }) {
  const [type, setType] = useState<Account['type']>(account?.type ?? 'bank')
  return <>
    <Label title={t("Nama sumber dana")}><input required name="name" maxLength={60} defaultValue={account?.name} /></Label>
    <Select label={t("Jenis")} name="type" value={type} onChange={event => setType(event.target.value as Account['type'])}>
      {Object.entries(accountTypes).map(([key, label]) => <option value={key} key={key}>{t(label)}</option>)}</Select>
    <div className="form-columns">
      <AmountInput name="openingBalance" label={t("Saldo awal (Rp)")} initial={account?.openingBalanceIdr ?? 0} signed />
      <Label title={t("Tanggal saldo awal")}><input required name="openingDate" type="date" max={day} defaultValue={account?.openingDate ?? day} /></Label>
    </div>
    <label className="checkbox"><input type="checkbox" name="savings" defaultChecked={account?.isSavings} aria-describedby="reserved-account-help" /> {t("Khusus tabungan atau dana darurat")}</label>
    <p className="muted" id="reserved-account-help">{t("Saldo akun ini disisihkan dari Saldo tersedia.")}</p>
    <AppearanceFields item={account} defaultIcon={accountIcons[type]} />
  </>
}
function CategoryFields({ category, data }: { category?: Category; data: Ledger }) {
  const [type, setType] = useState(category?.type ?? 'expense')
  const hasChildren = data.categories.some(item => item.parentId === category?.id && item.parentId)
  const hasBudget = [...data.weeklyBudgets, ...data.monthlyBudgets].some(item => item.categoryId === category?.id)
    || data.budgetTransfers?.some(item => item.from === category?.id || item.to === category?.id)
  return <>
    <Label title={t("Nama kategori")}><input required name="name" maxLength={60} defaultValue={category?.name} /></Label>
    <Select label={t("Jenis")} name="type" value={type} onChange={event => setType(event.target.value as Category['type'])}>
      <option value="expense">{t("Pengeluaran")}</option><option value="income">{t("Pemasukan")}</option></Select>
    {type === 'expense' && !hasChildren && !hasBudget && <Select label={t("Kategori induk")} name="parent" defaultValue={category?.parentId ?? ''}>
      <option value="">{t("Kategori utama")}</option>{data.categories.filter(item => item.type === 'expense' && !item.parentId && item.id !== titheCategory.id && item.id !== category?.id
        && (!item.archived || item.id === category?.parentId))
        .map(item => <option key={item.id} value={item.id}>{item.name}</option>)}</Select>}
    <AppearanceFields item={category} defaultIcon={type === 'income' ? 'briefcase' : 'bag'} />
  </>
}
function BudgetFields({ data, editor }: { data: Ledger; editor: Extract<Editor, { kind: 'budget' }> }) {
  const [mode, setMode] = useState<'total' | 'daily'>('total')
  const [amounts, setAmounts] = useState({ total: editor.limit === undefined ? '' : String(editor.limit), daily: '' })
  const weekdays = editor.segment === 'weekdays'
  const activeMode = weekdays ? mode : 'total'
  const raw = amounts[activeMode]
  const total = raw === '' ? '' : activeMode === 'daily' ? String(Number(raw) * 5) : raw
  const configured = editor.segment
    ? data.weeklyBudgets.filter(row => row.weekStart === editor.start && row.segment === editor.segment)
    : data.monthlyBudgets.filter(row => row.periodStart === editor.start)
  const options = data.categories.filter(category => category.type === 'expense' && !category.parentId && category.id !== titheCategory.id
    && (!editor.categoryId ? !category.archived && !configured.some(row => row.categoryId === category.id) : category.id === editor.categoryId))
  return <>
    <p className="muted">{editor.segment ? t(segments[editor.segment]) : t("Periode gajian")}</p>
    <Select label={t("Kategori")} name="category" required defaultValue={editor.categoryId ?? ''}>
      <option value="">{t("Pilih kategori")}</option>{options.map(item => <option key={item.id} value={item.id}>{item.name}</option>)}</Select>
    {weekdays && <div className="segmented" role="group" aria-label={t("Cara mengisi limit")}>
      <button type="button" aria-pressed={mode === 'total'} onClick={() => setMode('total')}>{t("Total Senin–Jumat")}</button>
      <button type="button" aria-pressed={mode === 'daily'} onClick={() => setMode('daily')}>{t("Per hari")}</button>
    </div>}
    <AmountInput key={activeMode} name="budgetAmount" label={t(activeMode === 'daily' ? 'Limit per hari (Rp)' : 'Limit (Rp)')}
      initial={raw === '' ? undefined : Number(raw)} onAmount={value => setAmounts(current => ({ ...current, [activeMode]: value }))} />
    <input type="hidden" name="limit" value={total} />
    {weekdays && <p className="muted budget-limit-preview" aria-live="polite">
      {raw !== '' && Number.isSafeInteger(Number(total)) && Number(total) >= 0
        ? activeMode === 'daily'
          ? t("{daily} × 5 hari = {total} untuk Senin–Jumat", { daily: rupiah(Number(raw)), total: rupiah(Number(total)) })
          : t("Total Senin–Jumat: {total}", { total: rupiah(Number(total)) })
        : t("Limit per hari dikali 5 untuk jatah bersama Senin–Jumat.")}
    </p>}
  </>
}

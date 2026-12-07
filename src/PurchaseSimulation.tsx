import { useEffect, useRef, useState } from 'react'
import { Calculator } from 'lucide-react'
import { categoryLabel, rupiah, shortDate, type Ledger } from './domain/finance'
import { getLocale, t } from './domain/language'
import { fundExistingGoalPocket, purchasePreview } from './domain/purchase'
import { titheCategory } from './domain/tithe'
import { type Commit, type Editor } from './Editors'
import { FeatureDialog } from './FeatureDialog'
import { AmountInput, Select } from './ui'

export function PurchaseSimulation({ data, day, weekly, save, edit, notify }: {
  data: Ledger; day: string; weekly: boolean; save: Commit; edit: (editor: Editor) => void; notify: (message: string) => void;
}) {
  const [isOpen, setOpen] = useState(false)
  return <>
    <button className="button secondary" onClick={() => setOpen(true)}>
      <Calculator size={16} aria-hidden="true" />{t('Kalau jadi beli?')}
    </button>
    {isOpen && <PurchaseDialog data={data} day={day} weekly={weekly} save={save} edit={edit} notify={notify} close={() => setOpen(false)} />}
  </>
}

function PurchaseDialog({ data, day, weekly, save, edit, notify, close }: {
  data: Ledger; day: string; weekly: boolean; save: Commit; edit: (editor: Editor) => void;
  notify: (message: string) => void; close: () => void;
}) {
  const [price, setPrice] = useState('')
  const [categoryId, setCategory] = useState('')
  const [accountId, setAccount] = useState('')
  const [pocketId, setPocket] = useState('')
  const [confirm, setConfirm] = useState(false)
  const [busy, setBusy] = useState(false)
  const inFlight = useRef(false)
  const confirmation = useRef<HTMLParagraphElement>(null)
  const [error, setError] = useState('')
  const activeGoals = (data.goals ?? []).filter(goal => !goal.archived)
  const accounts = data.accounts.filter(account => account.pockets?.some(pocket => activeGoals.some(goal => goal.id === pocket.goalId)))
  const choices = (accounts.find(account => account.id === accountId)?.pockets ?? []).flatMap(pocket => {
    const goal = activeGoals.find(item => item.id === pocket.goalId)
    return goal ? [{ pocket, goal }] : []
  })
  const amount = Number(price)
  const preview = purchasePreview(data, day, weekly, amount, categoryId, accountId, pocketId)
  const canProceed = Boolean(preview && preview.afterAvailable >= 0)
  const progress = new Intl.NumberFormat(getLocale(), { style: 'percent', maximumFractionDigits: 1 })
  useEffect(() => { if (confirm) confirmation.current?.focus() }, [confirm])
  const goalId = choices.find(choice => choice.pocket.id === pocketId)?.goal.id

  async function allocate() {
    if (!canProceed || !goalId || inFlight.current) return
    inFlight.current = true
    setBusy(true)
    setError('')
    try {
      await save(current => fundExistingGoalPocket(current, accountId, pocketId, goalId, amount))
      notify(t('Dana ditambahkan ke tujuan'))
      close()
    } catch (failure) {
      setError(failure instanceof Error ? failure.message : t('Data gagal disimpan.'))
    } finally {
      inFlight.current = false
      setBusy(false)
    }
  }
  return <FeatureDialog title={t('Kalau jadi beli?')} close={close} busy={busy}>
    <div className="feature-dialog-body">
      {!accounts.length ? <>
        <p>{t('Hubungkan kantong rekening ke Goal untuk membandingkan pilihan.')}</p>
        <a className="button secondary" href="#goals" onClick={close}>{t('Buka Goals')}</a>
      </> : <>
        <p className="muted">{t('Simulasi untuk {date}', { date: shortDate(day, true) })}</p>
        <fieldset className="fields" disabled={confirm || busy}>
          <AmountInput name="price" label={t('Harga')} prefix="Rp" onAmount={setPrice} />
          <Select label={t('Kategori')} value={categoryId} onChange={event => setCategory(event.target.value)}>
            <option value="">{t('Pilih kategori')}</option>
            {data.categories.filter(item => item.type === 'expense' && !item.archived && item.id !== titheCategory.id)
              .map(item => <option key={item.id} value={item.id}>{categoryLabel(data.categories, item)}</option>)}
          </Select>
          <Select label={t('Sumber dana')} value={accountId} onChange={event => { setAccount(event.target.value); setPocket('') }}>
            <option value="">{t('Pilih sumber dana')}</option>
            {accounts.map(item => <option key={item.id} value={item.id}>{item.name}</option>)}
          </Select>
          <Select label={t('Goal dan kantong')} value={pocketId} disabled={!choices.length} onChange={event => setPocket(event.target.value)}>
            <option value="">{t('Pilih Goal dan kantong')}</option>
            {choices.map(({ pocket, goal }) => <option key={pocket.id} value={pocket.id}>{goal.name} · {pocket.name}</option>)}
          </Select>
        </fieldset>
        {price && (!Number.isSafeInteger(amount) || amount < 1) && <p className="form-error" role="alert">{t('Masukkan harga Rupiah yang valid.')}</p>}
        {confirm ? <section className="feature-result">
          <p ref={confirmation} tabIndex={-1}>{preview
            ? t('Sisihkan {amount} ke kantong {pocket}?', { amount: rupiah(amount), pocket: preview.pocketName })
            : t('Kantong tujuan tidak ditemukan.')}</p>
          <div className="dialog-actions feature-actions">
            <button className="button secondary" disabled={busy} onClick={() => setConfirm(false)}>{t('Batal')}</button>
            <button className="button primary" disabled={busy || !canProceed} onClick={() => void allocate()}>{t('Konfirmasi alokasi')}</button>
          </div>
        </section> : preview && <div className="purchase-options">
          <section className="feature-result">
            <h3>{t('Beli')}</h3>
            <dl className="feature-metrics">
              <div><dt>{t(weekly ? 'Sisa budget mingguan' : 'Sisa budget bulanan')}</dt><dd>{preview.afterBudget === undefined ? t('Tanpa limit') : rupiah(preview.afterBudget)}</dd></div>
              <div><dt>{t('Dana Bebas')}</dt><dd>{rupiah(preview.afterAvailable)}</dd></div>
              <div><dt>{t('Saldo rekening')}</dt><dd>{rupiah(preview.afterPurchaseBalance)}</dd></div>
            </dl>
          </section>
          <section className="feature-result">
            <h3>{t('Sisihkan ke Goal')}</h3>
            <dl className="feature-metrics">
              <div><dt>{preview.goalName}</dt><dd>{progress.format(preview.goalProgress)} · {rupiah(preview.goalCollected)}</dd></div>
              <div><dt>{t('Dana Bebas')}</dt><dd>{rupiah(preview.afterAvailable)}</dd></div>
              <div><dt>{t('Saldo rekening')}</dt><dd>{rupiah(preview.accountBalance)}</dd></div>
            </dl>
          </section>
        </div>}
        {preview && !canProceed && <p className="form-error" role="alert">{t('Dana Bebas rekening tidak cukup.')}</p>}
        {error && <p className="form-error" role="alert">{error}</p>}
        {!confirm && <div className="dialog-actions feature-actions">
          <button className="button secondary" onClick={close}>{t('Tutup')}</button>
          <button className="button secondary" disabled={!canProceed} onClick={() => {
            close()
            edit({ kind: 'transaction', purchaseDraft: { type: 'expense', amountIdr: amount, categoryId, accountId } })
          }}>{t('Beli')}</button>
          <button className="button primary" disabled={!canProceed} onClick={() => { setError(''); setConfirm(true) }}>{t('Sisihkan ke Goal')}</button>
        </div>}
      </>}
    </div>
  </FeatureDialog>
}

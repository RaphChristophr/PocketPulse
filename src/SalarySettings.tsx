import { useState, type FormEvent } from 'react'
import { Plus, X } from 'lucide-react'
import type { Commit } from './Editors'
import { parseMoney, type Ledger } from './domain/finance.ts'
import type { SalaryPlan, SalaryRule } from './domain/salary.ts'
import { t } from './domain/language.ts'
import { Select } from './ui'

type Rule = { key: number; pocketId: string; mode: SalaryRule['mode']; value: string }
export function SalarySettings({ data, save, notify }: { data: Ledger; save: Commit; notify: (message: string) => void }) {
  const saved = data.salaryPlan
  const [enabled, setEnabled] = useState(saved?.enabled ?? false)
  const [accountId, setAccount] = useState(saved?.accountId ?? '')
  const [categoryId, setCategory] = useState(saved?.categoryId ?? '')
  const [rules, setRules] = useState<Rule[]>(() => (saved?.rules ?? []).map((rule, key) => ({
    ...rule, key, value: String(rule.mode === 'percent' ? rule.value / 100 : rule.value),
  })))
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')
  const account = data.accounts.find(source => source.id === accountId)
  const pockets = account?.pockets ?? []
  const categories = data.categories.filter(category => category.type === 'income' && !category.archived)
  const validRows = rules.length > 0 && rules.every(rule => rule.pocketId && rule.value)

  function patch(key: number, update: Partial<Rule>) {
    setRules(current => current.map(rule => rule.key === key ? { ...rule, ...update } : rule))
  }
  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (busy) return
    setBusy(true)
    setError('')
    try {
      if ((enabled || rules.length) && (!accountId || !categoryId || !validRows)) throw new Error(t('Pilih rekening, kategori gaji, dan minimal satu kantong.'))
      const plan: SalaryPlan | undefined = accountId && categoryId && validRows ? {
        enabled, accountId, categoryId,
        rules: rules.map(rule => {
          if (rule.mode === 'fixed') return { pocketId: rule.pocketId, mode: rule.mode, value: parseMoney(rule.value, 1) }
          const text = rule.value.trim().replace(',', '.')
          if (!/^\d+(?:\.\d{1,2})?$/.test(text) || Number(text) <= 0 || Number(text) > 100) throw new Error(t('Masukkan persentase antara 0,01 dan 100.'))
          return { pocketId: rule.pocketId, mode: rule.mode, value: Math.round(Number(text) * 100) }
        }),
      } : undefined
      await save(current => ({ ...current, salaryPlan: plan }))
      notify(t('Pengaturan pembagian gaji tersimpan.'))
    } catch (failure) {
      setError(failure instanceof Error ? failure.message : t('Data gagal disimpan.'))
    } finally { setBusy(false) }
  }

  return <section className="panel salary-settings">
    <div className="panel-heading"><div><h2>{t('Pembagian gaji')}</h2>
      <p>{t('Sisihkan bagian gaji ke kantong di rekening penerima.')}</p></div></div>
    <form className="fields" onSubmit={submit}>
      <fieldset className="fields" disabled={busy}>
        <label className="checkbox salary-toggle"><input type="checkbox" role="switch" checked={enabled}
          onChange={event => { setEnabled(event.target.checked); setError('') }} />{t('Aktifkan pembagian gaji')}</label>
        <Select label={t('Rekening penerima gaji')} value={accountId} onChange={event => {
          setAccount(event.target.value)
          setRules([])
        }}>
          <option value="">{t('Pilih sumber dana')}</option>
          {data.accounts.map(account => <option key={account.id} value={account.id}>{account.name}</option>)}
        </Select>
        <Select label={t('Kategori gaji')} value={categoryId} onChange={event => setCategory(event.target.value)}>
          <option value="">{t('Pilih kategori')}</option>
          {categories.map(category => <option key={category.id} value={category.id}>{category.name}</option>)}
        </Select>
        {account && !pockets.length && <p className="muted">{t('Buat kantong di Goals untuk rekening ini terlebih dahulu.')}</p>}
        {rules.map((rule, index) => <fieldset key={rule.key} className="fields salary-rule">
          <legend>{t('Tujuan {number}', { number: index + 1 })}</legend>
          <Select label={t('Kantong tujuan')} value={rule.pocketId} onChange={event => patch(rule.key, { pocketId: event.target.value })}>
            <option value="">{t('Pilih kantong tujuan.')}</option>
            {pockets.map(pocket => <option key={pocket.id} value={pocket.id}
              disabled={rules.some(other => other.key !== rule.key && other.pocketId === pocket.id)}>{pocket.name}</option>)}
          </Select>
          <div className="form-columns">
            <Select label={t('Cara pembagian')} value={rule.mode}
              onChange={event => patch(rule.key, { mode: event.target.value === 'fixed' ? 'fixed' : 'percent', value: '' })}>
              <option value="percent">{t('Persentase')}</option><option value="fixed">{t('Nominal tetap')}</option>
            </Select>
            <label className="field"><span>{t(rule.mode === 'percent' ? 'Persentase (%)' : 'Nominal (Rp)')}</span>
              <input inputMode={rule.mode === 'percent' ? 'decimal' : 'numeric'} value={rule.value}
                onChange={event => patch(rule.key, { value: event.target.value })} />
            </label>
          </div>
          <button className="button secondary" type="button" onClick={() => setRules(current => current.filter(item => item.key !== rule.key))}>
            <X size={16} aria-hidden="true" />{t('Hapus tujuan alokasi')}</button>
        </fieldset>)}
        {pockets.length > rules.length && <button className="button secondary" type="button"
          onClick={() => setRules(current => [...current, { key: (current.at(-1)?.key ?? -1) + 1, pocketId: '', mode: 'percent', value: '' }])}>
          <Plus size={16} aria-hidden="true" />{t('Tambah tujuan alokasi')}</button>}
      </fieldset>
      {error && <p className="form-error" role="alert">{error}</p>}
      <button className="button primary" type="submit" disabled={busy}>{t(busy ? 'Menyimpan…' : 'Simpan pembagian gaji')}</button>
    </form>
  </section>
}

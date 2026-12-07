import { t } from './domain/language.ts'
import { useEffect, useRef, useState } from 'react'
import { ChevronLeft } from 'lucide-react'
import { inRange, periodEnd, rupiah, shortDate, sum, type Ledger } from './domain/finance.ts'
import { titheAllocations, titheEnabled } from './domain/tithe.ts'
import { Empty } from './ui'
import type { Editor } from './Editors'

export function Tithe({ data, period, edit, fromSettings, onBack }: {
  data: Ledger; period: string; edit: (editor: Editor) => void; fromSettings: boolean; onBack: () => void;
}) {
  const title = useRef<HTMLHeadingElement>(null)
  useEffect(() => { title.current?.focus({ preventScroll: true }) }, [])
  const [allHistory, setAllHistory] = useState(false)
  const rows = titheAllocations(data.transactions, data.manualTithes)
  const current = rows.filter(row => inRange(row.income.date, period, periodEnd(period)))
  const summary = [
    [t("Dialokasikan periode ini"), sum(current.map(row => row.allocated))],
    [t("Sudah dibayar dari alokasi periode ini"), sum(current.map(row => row.paid))],
    [t("Belum dibayar (semua periode)"), sum(rows.map(row => row.outstanding))],
  ] as const
  const history = (allHistory ? rows : rows.filter(row => row.outstanding > 0 || current.includes(row)))
    .sort((left, right) => right.income.date.localeCompare(left.income.date))
  return <section className="panel" data-no-swipe>
    <button type="button" className="text-button settings-back" onClick={onBack}><ChevronLeft size={18} aria-hidden="true" />{t(fromSettings ? 'Kembali ke Pengaturan' : 'Kembali ke Budget')}</button>
    <div className="panel-heading"><div><h1 ref={title} tabIndex={-1}>{t("Tithe / Persepuluhan")}</h1><p>{t("Alokasi dari pemasukan dan riwayat pembayaran")}</p></div>
      <button className="text-button" aria-pressed={allHistory} onClick={() => setAllHistory(!allHistory)}>{allHistory ? t("Ringkas riwayat") : t("Semua riwayat")}</button></div>
    {titheEnabled(data)
      ? <button className="button secondary" onClick={() => edit({ kind: 'manual-tithe' })}>{t("Tambah alokasi manual")}</button>
      : <p className="muted">{t("Alokasi Tithe baru sedang nonaktif.")} <a href="#pengaturan?bagian=tithe">{t("Pengaturan Tithe")}</a></p>}
    <div className="tithe-summary">{summary.map(([label, value]) => <div key={label}><small>{label}</small><strong>{rupiah(value)}</strong></div>)}</div>
    {history.length ? history.map(row => {
      const source = data.categories.find(category => category.id === row.income.categoryId)
      return <div className="tithe-row" key={row.income.id}>
        <div className="panel-heading"><div><h3>{row.income.note || (row.source === 'manual' ? t("Manual") : source?.name || t("Pemasukan"))}</h3>
          <p>{row.source === 'manual' ? t("Manual") : t("10% pemasukan")} · {shortDate(row.income.date, true)} · {rupiah(row.income.amountIdr)}</p></div>
          {row.outstanding > 0 && <button className="button secondary" onClick={() => edit({ kind: 'transaction', titheIncomeId: row.income.id })}>{t("Catat pembayaran")}</button>}</div>
        <p>{row.outstanding === 0 ? t("Lunas") : row.paid ? t("Dibayar sebagian") : t("Belum dibayar")}</p>
        <p className="muted">{rupiah(row.allocated)} {t("alokasi ·")} {rupiah(row.outstanding)} {t("belum dibayar")}</p>
        {row.source === 'manual' && <button className="text-button" onClick={() => edit({
          kind: 'manual-tithe',
          item: { id: row.income.id, date: row.income.date, amountIdr: row.allocated, note: row.income.note },
        })}>{t("Edit alokasi manual")}</button>}
        {row.payments.map(payment => <button key={payment.id} className="text-button tithe-payment" onClick={() => edit({ kind: 'transaction', item: payment })}>
          {shortDate(payment.date, true)} · {rupiah(payment.amountIdr)}{payment.note ? ` · ${payment.note}` : ''}
        </button>)}
      </div>
    }) : <Empty>{t(titheEnabled(data) ? "Tambahkan alokasi manual atau centang Sisihkan Tithe (10%) saat mencatat pemasukan." : "Belum ada alokasi Tithe.")}</Empty>}
  </section>
}

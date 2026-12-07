import { useEffect, useRef, useState } from 'react'
import { addMonths, rangeLabel, rupiah, type Ledger } from './domain/finance'
import { getLocale, t } from './domain/language'
import { monthlyInsight, paydayQuestion, previousMonth } from './domain/cashflow'
import { AmountInput, Select } from './ui'
import { FeatureDialog } from './FeatureDialog'

function historyLink(start: string, end: string, category: string) {
  return `#riwayat?${new URLSearchParams({ dari: start, sampai: end, kategori: category })}`
}

export function CashflowInsights({ data, day }: { data: Ledger; day: string }) {
  const [view, setView] = useState<'month' | 'question'>()
  const latest = previousMonth(day)
  const question = paydayQuestion(data, day)
  return <>
    <div className="tool-buttons">
      <button className="button secondary" onClick={() => setView('month')}>{t('Lihat insight bulan lalu')}</button>
      {question && <button className="button secondary" onClick={() => setView('question')}>{t('Tebak pengeluaran periode lalu')}</button>}
    </div>
    {view === 'month' && <MonthlyReport key={latest} data={data} latest={latest} close={() => setView(undefined)} />}
    {view === 'question' && question && <SpendingQuestion key={question.start} question={question} close={() => setView(undefined)} />}
  </>
}

function MonthlyReport({ data, latest, close }: { data: Ledger; latest: string; close: () => void }) {
  const [month, setMonth] = useState(latest)
  const format = new Intl.DateTimeFormat(getLocale(), { month: 'long', year: 'numeric', timeZone: 'UTC' })
  const label = (date: string) => format.format(new Date(date))
  const months = [...new Set([latest, ...data.transactions.filter(tx => tx.type !== 'transfer')
    .map(tx => `${tx.date.slice(0, 7)}-01`).filter(date => date < latest)])].sort().reverse()
  const date = months.includes(month) ? month : latest
  const { income, expense, end, hasData, increase } = monthlyInsight(data, date)
  const net = income - expense
  return <FeatureDialog title={t('Insight bulanan')} close={close}>
    <div className="feature-dialog-body">
      <Select label={t('Bulan laporan')} value={date} onChange={event => setMonth(event.target.value)}>
        {months.map(item => <option key={item} value={item}>{label(item)}</option>)}
      </Select>
      <div aria-live="polite">
        {!hasData ? <p>{t('Belum ada transaksi tercatat pada bulan ini.')}</p> : <>
          <dl className="feature-metrics">
            <div><dt>{t('Pemasukan')}</dt><dd>{rupiah(income)}</dd></div>
            <div><dt>{t('Pengeluaran')}</dt><dd>{rupiah(expense)}</dd></div>
            <div><dt>{t('Arus kas bersih')}</dt><dd>{net > 0 ? '+' : ''}{rupiah(net)}</dd></div>
          </dl>
          {increase && <section className="feature-result">
            <h3>{t('Kenaikan pengeluaran terbesar')}</h3>
            <p><strong>{increase.category.name}</strong> · +{rupiah(increase.difference)}</p>
            <dl className="feature-metrics">
              <div><dt>{label(addMonths(date, -1))}</dt><dd>{rupiah(increase.prior)}</dd></div>
              <div><dt>{label(date)}</dt><dd>{rupiah(increase.spent)}</dd></div>
            </dl>
            <a className="button secondary" href={historyLink(date, end, increase.category.id)} onClick={close}>{t('Lihat riwayat')}</a>
          </section>}
        </>}
      </div>
    </div>
  </FeatureDialog>
}

function SpendingQuestion({ question, close }: { question: NonNullable<ReturnType<typeof paydayQuestion>>; close: () => void }) {
  const [amount, setAmount] = useState('')
  const [result, setResult] = useState<{ guess?: number }>()
  const answer = useRef<HTMLElement>(null)
  useEffect(() => { if (result) answer.current?.focus() }, [result])
  const difference = result?.guess === undefined ? undefined : question.spent - result.guess
  return <FeatureDialog title={t('Tebak pengeluaran periode lalu')} close={close}>
    <form className="feature-dialog-body" onSubmit={event => {
      event.preventDefault()
      if (amount && Number.isSafeInteger(Number(amount))) setResult({ guess: Number(amount) })
    }}>
      <p>{t('Berapa pengeluaran untuk {category}?', { category: question.category.name })}</p>
      <p className="muted">{rangeLabel(question.start, question.end)}</p>
      {!result ? <>
        <AmountInput name="guess" label={t('Tebakanmu')} prefix="Rp" onAmount={setAmount} />
        <div className="dialog-actions feature-actions">
          <button className="button secondary" type="button" onClick={() => setResult({})}>{t('Langsung lihat hasil')}</button>
          <button className="button primary" disabled={!amount || !Number.isSafeInteger(Number(amount))}>{t('Cek tebakan')}</button>
        </div>
      </> : <section ref={answer} className="feature-result" tabIndex={-1} aria-label={t("Total tercatat")}>
        <dl className="feature-metrics">
          <div><dt>{t('Total tercatat')}</dt><dd>{rupiah(question.spent)}</dd></div>
          <div><dt>{t('Jumlah transaksi')}</dt><dd>{question.count}</dd></div>
          {result.guess !== undefined && <div><dt>{t('Tebakanmu')}</dt><dd>{rupiah(result.guess)}</dd></div>}
        </dl>
        {difference !== undefined && <p>{difference === 0 ? t('Sama dengan tebakanmu.')
          : t(difference > 0 ? '{amount} lebih tinggi dari tebakanmu.' : '{amount} lebih rendah dari tebakanmu.', { amount: rupiah(Math.abs(difference)) })}</p>}
        <a className="button secondary" href={historyLink(question.start, question.end, question.category.id)} onClick={close}>{t('Lihat riwayat')}</a>
      </section>}
    </form>
  </FeatureDialog>
}

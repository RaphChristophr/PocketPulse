import { useState } from 'react'
import { Activity, ArrowDownLeft, ArrowLeftRight, ArrowUpRight, Bell, ChevronLeft, ChevronRight, History as HistoryIcon, Pencil, Pin, PinOff, Plus, Settings2 } from 'lucide-react'
import type { Commit } from './Editors'
import { getLocale, t } from './domain/language.ts'
import { addDays, addMonths, balanceSummary, budgetRows, categoryLabel, inRange, periodEnd, periodStart, rangeLabel, rupiah, segmentFor, segments, shortDate, sum, transactionNames, weekStart, type Ledger, type Segment, type Transaction } from './domain/finance.ts'
import { spendingCategories, spendingDays } from './domain/spending.ts'
import { Empty, Glyph } from './ui'
import { SpendingChart } from './SpendingChart'

export function TransactionRow({ tx, data, onClick, accountId }: { tx: Transaction; data: Ledger; onClick: () => void; accountId?: string }) {
  const category = tx.type === 'transfer' ? undefined : data.categories.find(item => item.id === tx.categoryId)
  const name = (id: string) => data.accounts.find(account => account.id === id)?.name
  const account = tx.type === 'transfer' ? `${name(tx.fromAccountId)} → ${name(tx.toAccountId)}` : name(tx.accountId)
  const pocket = tx.type === 'expense' && tx.pocketId
    ? data.accounts.find(item => item.id === tx.accountId)?.pockets?.find(item => item.id === tx.pocketId)?.name : undefined
  const incoming = tx.type === 'income' || (tx.type === 'transfer' && tx.toAccountId === accountId)
  const outgoing = tx.type === 'expense' || (tx.type === 'transfer' && tx.fromAccountId === accountId)
  const prefix = incoming ? '+' : outgoing ? '−' : ''
  const label = category ? categoryLabel(data.categories, category)
    : tx.type === 'transfer' && accountId ? t(incoming ? 'Transfer masuk' : 'Transfer keluar') : t(transactionNames[tx.type])
  return <button className="transaction-row" onClick={onClick}>
    {tx.type === 'transfer' ? <span className="glyph" data-color="slate"><ArrowLeftRight size={17} aria-hidden="true" /></span> : <Glyph item={category} />}
    <span className="item-main"><strong>{tx.note || label}</strong><small>{account}{pocket && ` · ${pocket}`}{tx.note && <><br />{label}</>}</small></span>
    <span className="item-end"><strong className={incoming ? 'income-text' : ''}>{prefix}{rupiah(tx.amountIdr)}</strong><small>{shortDate(tx.date)}</small></span>
    <Pencil className="row-edit-icon" size={16} aria-hidden="true" /><span className="sr-only">{t("Edit transaksi")}</span>
  </button>
}

type SpendingProps = {
  data: Ledger; day: string; period: string; setPeriod: (value: string) => void;
  drillDown: (category: string, start: string, end: string) => void;
}
const percent = (spent: number, limit: number) => limit > 0 ? Math.round(spent / limit * 100) : spent > 0 ? 100 : 0
const formatPercent = (value: number) => new Intl.NumberFormat(getLocale(), { style: 'percent' }).format(value / 100)

function PeriodControl({ period, setPeriod }: Pick<SpendingProps, 'period' | 'setPeriod'>) {
  return <div className="date-control spending-period">
    <button type="button" className="icon-button" aria-label={t("Periode sebelumnya")} onClick={() => setPeriod(addMonths(period, -1))}><ChevronLeft size={16} /></button>
    <span>{rangeLabel(period, periodEnd(period))}</span>
    <button type="button" className="icon-button" aria-label={t("Periode berikutnya")} onClick={() => setPeriod(addMonths(period, 1))}><ChevronRight size={16} /></button>
  </div>
}

function CategoryProgress({ value, color }: { value: number; color: string }) {
  return <span className="spending-progress" data-color={color} aria-hidden="true"><i style={{ inlineSize: `${Math.min(100, value)}%` }} /></span>
}

export function Dashboard({ data, day, period, setPeriod, drillDown, openTransaction, initials, reminders, save, notify }: SpendingProps & {
  openTransaction: (tx?: Transaction) => void; initials?: string; reminders: boolean; save?: Commit; notify: (message: string) => void;
}) {
  const [pinBusy, setPinBusy] = useState(false)
  const [pinError, setPinError] = useState('')
  const pinnedIds = data.pinnedAccountIds ?? []
  async function changePin(id: string, name: string, pinned: boolean) {
    if (!save || pinBusy) return
    setPinBusy(true)
    setPinError('')
    try {
      await save(current => {
        const ids = current.pinnedAccountIds ?? []
        const pinnedAccountIds = pinned ? [...new Set([...ids, id])] : ids.filter(value => value !== id)
        return { ...current, pinnedAccountIds }
      })
      notify(t(pinned ? '{account} disematkan di Ringkasan.' : 'Sematan {account} dilepas dari Ringkasan.', { account: name }))
    } catch {
      setPinError(t('Gagal menyimpan sematan akun. Coba lagi.'))
    } finally {
      setPinBusy(false)
    }
  }
  const end = periodEnd(period)
  const transactions = data.transactions.filter(tx => inRange(tx.date, period, end))
  const expenses = transactions.filter(tx => tx.type === 'expense')
  const income = sum(transactions.filter(tx => tx.type === 'income').map(tx => tx.amountIdr))
  const spent = sum(expenses.map(tx => tx.amountIdr))
  const largest = expenses.reduce<Transaction | undefined>((max, tx) => !max || tx.amountIdr > max.amountIdr ? tx : max, undefined)
  const largestCategory = largest?.type === 'expense' ? data.categories.find(category => category.id === largest.categoryId) : undefined
  const points = spendingDays(data.transactions, period, day < end ? day : end).map(point =>
    ({ start: point.date, end: point.date, spent: point.spent }))
  const limits = budgetRows(data, period)
  const limit = sum(limits.map(row => row.limitIdr))
  const limitSpent = sum(limits.map(row => row.spent))
  const daysLeft = day >= period && day <= end ? spendingDays([], addDays(day, 1), end).length : null
  const categories = spendingCategories(data, period, end).flatMap(item => {
    const budget = limits.find(row => row.categoryId === item.category.id)
    return item.spent || budget ? [{ ...item, budget }] : []
  })
  const recent = [...data.transactions].sort((a, b) => b.date.localeCompare(a.date)).slice(0, 4)
  const { sources, total, reserved, available } = balanceSummary(data)
  const pinnedAccounts = pinnedIds.flatMap(id => sources.filter(account => account.id === id))
  const week = weekStart(day)
  const segment = segmentFor(day)
  const todayRows = budgetRows(data, week, segment)
  const todayLimit = sum(todayRows.map(row => row.limitIdr))
  const todayLeft = todayLimit - sum(todayRows.map(row => row.spent))
  const todayPercent = todayLimit ? Math.max(0, Math.round(todayLeft / todayLimit * 100)) : 0
  const weeklyLimits = (Object.keys(segments) as Segment[]).flatMap(key => budgetRows(data, week, key))
  const currentLimits = budgetRows(data, periodStart(day))
  const remaining = (rows: typeof limits, id: string) => {
    const row = rows.find(item => item.categoryId === id)
    return row ? rupiah(row.limitIdr - row.spent) : t("Belum diatur")
  }
  const todayCategories = data.categories.filter(item => [...todayRows, ...currentLimits].some(row => row.categoryId === item.id))
  const todayPreview = [...todayRows].sort((left, right) => (left.limitIdr - left.spent) - (right.limitIdr - right.spent)).slice(0, 3)

  return <div className="spending-home">
    <div className="daily-ledger">
      <section className="spending-hero" aria-labelledby="spending-home-title">
        <div className="hero-toolbar">
          <a className="hero-icon" href="#pengaturan" aria-label={t(data.demo ? "Data contoh" : "Ruang pribadi")}>
            {initials || <Activity size={20} aria-hidden="true" />}{data.demo && <small className="hero-demo" aria-hidden="true">Demo</small>}
          </a>
          <div className="hero-tools">
            <a className="hero-icon" href="#riwayat" aria-label={t("Riwayat")} title={t("Riwayat")}><HistoryIcon size={20} aria-hidden="true" /></a>
            <a className="hero-icon" href={reminders ? '#pengaturan?bagian=pengingat' : '#pengaturan'}
              aria-label={t(reminders ? "Pengingat harian" : "Pengaturan")}>
              {reminders ? <Bell size={20} aria-hidden="true" /> : <Settings2 size={20} aria-hidden="true" />}
            </a>
          </div>
        </div>
        <h1 id="spending-home-title">{t("Saldo tersedia")}</h1>
        <p className="hero-amount">{rupiah(available)}</p>
        <dl className="hero-metrics">
          <div><dt>{t("Total saldo")}</dt><dd>{rupiah(total)}</dd></div>
          <div><dt>{t("Tabungan & dana darurat")}</dt><dd>{rupiah(reserved)}</dd></div>
        </dl>
        <button type="button" className="button desktop-compose" onClick={() => openTransaction()}><Plus size={18} aria-hidden="true" />{t("Catat transaksi")}</button>
      </section>
      <section className="home-today" aria-labelledby="home-today-heading">
        <div className="panel-heading"><div><h2 id="home-today-heading">{t("Sisa jatah hari ini")}</h2><p>{t(segments[segment])}</p></div>
          <a className="text-button" href="#budget">{t("Lihat budget")}</a></div>
        {todayPreview.length ? <>
          <div className="today-summary" data-over={todayLeft < 0}>
            <div className="today-summary-label">
              <strong>{todayLeft < 0 ? t("Lewat {amount}", { amount: rupiah(-todayLeft) }) : rupiah(todayLeft)}</strong>
              {todayLimit > 0 && <span>{t("{percent} tersisa", { percent: formatPercent(todayPercent) })}<br />{t("dari {amount}", { amount: rupiah(todayLimit) })}</span>}
            </div>
            <div className="today-meter" role="meter" aria-label={t("Persentase sisa jatah")}
              aria-valuemin={0} aria-valuemax={100} aria-valuenow={todayPercent}>
              <span aria-hidden="true" style={{ width: `${todayPercent}%` }} />
            </div>
          </div>
          <ul>{todayPreview.map(row => <li key={row.categoryId}>
            <span>{data.categories.find(item => item.id === row.categoryId)?.name}</span>
            <strong className={row.spent > row.limitIdr ? 'danger-text' : undefined}>{rupiah(row.limitIdr - row.spent)}</strong>
          </li>)}</ul>
        </> : <p className="muted">{t("Jatah untuk hari ini belum diatur.")}</p>}
      </section>
    </div>
    <div className="spending-home-body">
      <section className="home-latest">
        <div className="panel-heading"><h2>{t("Transaksi terbaru")}</h2><a className="text-button" href="#riwayat">{t("Riwayat")}</a></div>
        <div className="recent-rows">{recent.length ? recent.map(tx => <TransactionRow key={tx.id} tx={tx} data={data} onClick={() => openTransaction(tx)} />)
          : <Empty>{t("Belum ada transaksi. Tambahkan transaksi pertamamu.")}</Empty>}</div>
      </section>
      <section className="home-cashflow" aria-labelledby="home-cashflow-heading">
        <div className="panel-heading"><h2 id="home-cashflow-heading">{t("Arus kas periode")}</h2><PeriodControl period={period} setPeriod={setPeriod} /></div>
        <div className="home-cashflow-cards">
          <a className="panel home-cashflow-card" data-kind="income" href={`#riwayat?${new URLSearchParams({ jenis: 'income', dari: period, sampai: end })}`}>
            <span className="home-cashflow-icon"><ArrowDownLeft size={20} aria-hidden="true" /></span>
            <span>{t("Pemasukan")}</span><strong>{rupiah(income)}</strong><small>{t("Lihat transaksi")}</small>
          </a>
          <a className="panel home-cashflow-card" data-kind="expense" href={`#riwayat?${new URLSearchParams({ jenis: 'expense', dari: period, sampai: end })}`}>
            <span className="home-cashflow-icon"><ArrowUpRight size={20} aria-hidden="true" /></span>
            <span>{t("Pengeluaran")}</span><strong>{rupiah(spent)}</strong><small>{t("Lihat transaksi")}</small>
          </a>
        </div>
      </section>
      {pinnedAccounts.length > 0 && <section className="home-pinned" style={{ gridColumn: '1 / -1', minWidth: 0 }} aria-labelledby="home-pinned-heading">
        <div className="panel-heading"><h2 id="home-pinned-heading">{t('Akun disematkan')}</h2></div>
        <div className="category-cards" data-no-swipe>{pinnedAccounts.map(account => {
          const accountAvailable = account.available
          return <a href={`#ringkasan?${new URLSearchParams({ akun: account.id })}`} className="panel category-card" key={account.id}>
            <span style={{ display: 'flex', alignItems: 'center', gap: 8 }}><Glyph item={account} />{account.name}</span>
            <strong>{accountAvailable === undefined ? '—' : rupiah(accountAvailable)}</strong>
            <small>{t('Saldo tersedia')}</small>
          </a>
        })}</div>
      </section>}
      <section className="panel home-trend">
        <div className="panel-heading"><h2>{t("Tren pengeluaran")}</h2></div>
        <div className="home-spending">
          <div><span>{t("Pengeluaran periode ini")}</span><strong>{rupiah(spent)}</strong></div>
          <p>{limits.length > 0 ? t("{percent} dari budget {amount}", { percent: formatPercent(percent(limitSpent, limit)), amount: rupiah(limit) }) : t("Budget belum diatur")}
            {daysLeft !== null && <><br />{t("Sisa {count} hari", { count: daysLeft })}</>}</p>
        </div>
        {points.length ? <SpendingChart key={period} points={points} drillDown={drillDown} />
          : <Empty>{t("Belum ada pengeluaran di periode ini.")}</Empty>}
        <div className="balance-totals spending-figures">
          <div><span>{t("Rata-rata harian")}</span><strong>{rupiah(Math.round(spent / Math.max(points.length, 1)))}</strong></div>
          <div><span>{t("Transaksi")}</span><strong>{transactions.length}</strong></div>
          <div><span>{t("Terbesar")}</span><strong>{rupiah(largest?.amountIdr ?? 0)}</strong>
            {largest && <small>{largest.note || largestCategory?.name}</small>}</div>
        </div>
      </section>
      <section className="home-categories">
        <div className="panel-heading"><h2>{t("Kategori")}</h2><a className="text-button" href={`#cashflow?tanggal=${period}`}>{t("Buka Cashflow")}</a></div>
        {categories.length ? <div className="category-cards" data-no-swipe>{categories.map(({ category, spent, budget }) =>
          <button type="button" className="panel category-card" key={category.id} onClick={() => drillDown(category.id, period, end)}>
            <span>{category.name}</span><strong>{rupiah(spent)}</strong>
            {budget && <><CategoryProgress value={percent(spent, budget.limitIdr)} color={category.colorKey} />
              <small><span data-color={category.colorKey}>{formatPercent(percent(spent, budget.limitIdr))}</span> {t("dari {amount}", { amount: rupiah(budget.limitIdr) })}</small></>}
          </button>)}</div> : <Empty>{t("Belum ada pengeluaran di periode ini.")}</Empty>}
      </section>
      <section className="panel home-balances" aria-labelledby="home-balances-heading">
        <div className="panel-heading"><h2 id="home-balances-heading">{t("Sumber dana")}</h2>
          <a className="text-button fund-touch-target" href="#sumber-dana">{t("Lihat semua sumber dana")}</a></div>
        {sources.length ? <div className="account-list">{sources.map(account => {
          const pinned = pinnedIds.includes(account.id)
          const pinLabel = t(pinned ? 'Lepas pin {account}' : 'Sematkan {account}', { account: account.name })
          return <div className="account-row" key={account.id}>
            <a className="home-account-link" href={`#ringkasan?${new URLSearchParams({ akun: account.id })}`}>
              <Glyph item={account} size={16} />
              <div className="home-account-detail">
                <span><strong className="home-account-name">{account.name}<ChevronRight size={14} aria-hidden="true" /></strong>
                  {account.isSavings && <small>{t("Disisihkan")}</small>}</span>
                <strong className="home-account-amount">{rupiah(account.balance)}</strong>
              </div>
            </a>
            <button type="button" className="icon-button account-pin" data-pinned={pinned} disabled={!save} aria-disabled={pinBusy || undefined}
              aria-label={pinLabel} title={pinLabel}
              onClick={() => void changePin(account.id, account.name, !pinned)}>
              {pinned ? <PinOff size={16} aria-hidden="true" /> : <Pin size={16} aria-hidden="true" />}
            </button>
          </div>
        })}</div> : <Empty><a href="#pengaturan?bagian=sumber-dana">{t("Kelola sumber dana")}</a></Empty>}
        {pinError && <p className="danger-text" role="alert">{pinError}</p>}
      </section>
      <section className="panel home-remaining">
        <div className="panel-heading"><h2>{t("Sisa budget")}</h2><a className="text-button" href="#budget">{t("Lihat budget")}</a></div>
        <div className="balance-totals budget-totals">
          {([[t("Minggu ini"), weeklyLimits], [t("Periode gajian"), limits]] as const).map(([label, rows]) =>
            <div key={label}><span>{label}</span><strong>{rows.length
              ? rupiah(sum(rows.map(row => row.limitIdr - row.spent))) : t("Belum diatur")}</strong></div>)}
        </div>
        {todayCategories.length > 0 && <div className="today-budget">
          <div className="today-row"><strong>{t("Rincian jatah")}</strong><span>{t(segments[segment])}</span><span>{t("Periode gajian")}</span></div>
          {todayCategories.map(item => <div className="today-row" key={item.id}><span>{item.name}</span>
            <strong>{remaining(todayRows, item.id)}</strong><strong>{remaining(currentLimits, item.id)}</strong></div>)}
        </div>}
      </section>
      {reminders && <a className="text-button reminder-link" href="#pengaturan?bagian=pengingat"><Bell size={16} aria-hidden="true" />{t("Pengingat harian")}</a>}
    </div>
  </div>
}

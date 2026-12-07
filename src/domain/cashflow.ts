import { addDays, addMonths, categoryContains, inRange, periodEnd, periodStart, weekStart, type Ledger, type Transaction } from './finance.ts'
import { spendingCategories } from './spending.ts'

export const monthStart = (day: string) => `${day.slice(0, 7)}-01`
export const monthEnd = (start: string) => addDays(addMonths(start, 1), -1)

export const cashflowPeriods = {
  gajian: { label: 'Periode gajian', start: periodStart, end: periodEnd, shift: addMonths },
  minggu: { label: 'Minggu ini', start: weekStart, end: (start: string) => addDays(start, 6), shift: (start: string, steps: number) => addDays(start, steps * 7) },
  bulan: { label: 'Bulan kalender', start: monthStart, end: monthEnd, shift: addMonths },
} as const

export type CashflowPeriod = keyof typeof cashflowPeriods

export function cashflowTrend(transactions: Transaction[], anchor: string, period: CashflowPeriod) {
  const weekly = period === 'minggu'
  const points = Array.from({ length: 7 }, (_, index) => ({
    start: weekly ? addDays(anchor, index) : addMonths(anchor, index - 6), income: 0, expense: 0,
  }))
  const byStart = new Map(points.map(point => [point.start, point]))
  for (const tx of transactions) {
    if (tx.type === 'transfer') continue
    const point = byStart.get(weekly ? tx.date : cashflowPeriods[period].start(tx.date))
    if (point) point[tx.type] += tx.amountIdr
  }
  return points
}

export function paydayProgress(day: string) {
  const from = periodStart(addDays(day, -1))
  const payday = addMonths(from, 1)
  const daysBetween = (start: string, end: string) =>
    Math.round((Date.parse(end) - Date.parse(start)) / 86_400_000)
  const daysLeft = daysBetween(day, payday)
  const duration = daysBetween(from, payday)
  return { payday, daysLeft, percent: Math.round((1 - daysLeft / duration) * 100) }
}

export function previousMonth(day: string) {
  return addMonths(monthStart(day), -1)
}

export function monthlyInsight(data: Ledger, start: string) {
  const current = cashflowTrend(data.transactions, start, 'bulan').slice(-2)
  const [previous, report] = current
  const end = monthEnd(start)
  const hasRecords = (from: string, to: string) =>
    data.transactions.some(tx => tx.type !== 'transfer' && inRange(tx.date, from, to))
  const hasData = hasRecords(start, end)
  const hasComparison = hasRecords(previous.start, monthEnd(previous.start))
  const before = new Map(spendingCategories(data, previous.start, monthEnd(previous.start))
    .map(({ category, spent }) => [category.id, spent]))
  const increase = hasData && hasComparison
    ? spendingCategories(data, start, end).map(({ category, spent }) => {
      const prior = before.get(category.id) ?? 0
      return { category, prior, spent, difference: spent - prior }
    }).filter(row => row.difference > 0).sort((a, b) => b.difference - a.difference)[0]
    : undefined
  return { ...report, end, hasData, increase }
}

export function paydayQuestion(data: Ledger, day: string) {
  const start = addMonths(periodStart(day), -1)
  const end = periodEnd(start)
  return spendingCategories(data, start, end).filter(row => row.spent > 0)
    .map(row => ({
      ...row, start, end,
      count: data.transactions.filter(tx => tx.type === 'expense' && inRange(tx.date, start, end)
        && categoryContains(data.categories, row.category.id, tx.categoryId)).length,
    }))
    .sort((left, right) => right.count - left.count)[0]
}

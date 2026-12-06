import type { Category, Ledger, Transaction } from './finance.ts'

export const titheCategory: Category = { id: 'pocketpulse-tithe', name: 'Tithe', type: 'expense', iconKey: 'gift', colorKey: 'violet' }
export const titheEnabled = (ledger: Ledger) => ledger.titheEnabled !== false
export const titheAmount = (income: number) => Math.round(income / 10)
export const isTitheIncome = (tx: Transaction): tx is Extract<Transaction, { type: 'income' }> & { tithe: true } =>
  tx.type === 'income' && tx.tithe === true

export function titheAllocations(transactions: Ledger['transactions'], manualTithes: NonNullable<Ledger['manualTithes']> = []) {
  const payments = new Map<string, Transaction[]>()
  for (const tx of transactions) {
    if (tx.type !== 'expense' || !tx.titheIncomeId) continue
    const linked = payments.get(tx.titheIncomeId) ?? []
    linked.push(tx)
    payments.set(tx.titheIncomeId, linked)
  }
  const allocations = [
    ...transactions.filter(isTitheIncome).map(income => ({ income, source: 'income' as const, allocated: titheAmount(income.amountIdr) })),
    ...manualTithes.map(manual => ({
      // A view model only: manual allocations never enter the transaction ledger.
      income: { ...manual, type: 'income' as const, accountId: '', categoryId: titheCategory.id, tithe: true as const },
      source: 'manual' as const,
      allocated: manual.amountIdr,
    })),
  ]
  return allocations.map(({ income, source, allocated }) => {
    const linked = payments.get(income.id) ?? []
    const paid = linked.reduce((total, tx) => total + tx.amountIdr, 0)
    return { income, source, payments: linked, allocated, paid, outstanding: allocated - paid }
  })
}

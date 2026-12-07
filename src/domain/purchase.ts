import { balanceSummary, budgetRows, periodStart, segmentFor, sum, weekStart, type Ledger } from './finance.ts'
import { t } from './language.ts'

export function purchasePreview(data: Ledger, day: string, weekly: boolean, amount: number, categoryId: string, accountId: string, pocketId: string) {
  const account = balanceSummary(data).sources.find(item => item.id === accountId)
  const pocket = account?.pockets?.find(item => item.id === pocketId)
  const goal = data.goals?.find(item => item.id === pocket?.goalId && !item.archived)
  const category = data.categories.find(item => item.id === categoryId && item.type === 'expense' && !item.archived)
  if (!Number.isSafeInteger(amount) || amount < 1 || !account || !pocket || !goal || !category) return
  const start = weekly ? weekStart(day) : periodStart(day)
  const budget = budgetRows(data, start, weekly ? segmentFor(day) : undefined)
    .find(row => row.categoryId === (category.parentId ?? category.id))
  const collected = sum(data.accounts.flatMap(item => (item.pockets ?? [])
    .filter(item => item.goalId === goal.id).map(item => item.amountIdr)))
  return {
    afterBudget: budget ? budget.limitIdr - budget.spent - amount : undefined,
    afterAvailable: account.available - amount,
    accountBalance: account.balance,
    afterPurchaseBalance: account.balance - amount,
    goalName: goal.name,
    goalProgress: (collected + amount) / goal.targetIdr,
    goalCollected: collected + amount,
    pocketName: pocket.name,
  }
}

export function fundExistingGoalPocket(data: Ledger, accountId: string, pocketId: string, goalId: string, amount: number): Ledger {
  const account = balanceSummary(data).sources.find(item => item.id === accountId)
  if (!account || !Number.isSafeInteger(amount) || amount < 1 || account.available < amount) {
    throw new Error(t('Dana Bebas rekening tidak cukup.'))
  }
  const pocket = account.pockets?.find(item => item.id === pocketId && item.goalId === goalId)
  if (!pocket || !data.goals?.some(item => item.id === goalId && !item.archived)) {
    throw new Error(t('Kantong tujuan tidak ditemukan.'))
  }
  return { ...data, accounts: data.accounts.map(item => item.id !== accountId ? item : {
    ...item, pockets: item.pockets?.map(row => row.id === pocketId ? { ...row, amountIdr: row.amountIdr + amount } : row),
  }) }
}

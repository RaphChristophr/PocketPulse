import { t } from './language.ts'
import type { Ledger, Transaction } from './finance.ts'

export type SalaryRule = { pocketId: string; mode: 'percent' | 'fixed'; value: number }
export type SalaryPlan = { enabled: boolean; accountId: string; categoryId: string; rules: SalaryRule[] }
export type SalaryAllocation = { pocketId: string; amountIdr: number }

export function salaryPreview(rules: SalaryRule[], income: number) {
  if (!Number.isSafeInteger(income) || income < 1) return undefined
  const amounts = rules.map(rule => ({ pocketId: rule.pocketId, exact: rule.mode === 'percent'
    ? BigInt(income) * BigInt(rule.value) / 10_000n
    : BigInt(rule.value) }))
  const total = amounts.reduce((sum, item) => sum + item.exact, 0n)
  if (total > BigInt(income)) return undefined
  return { allocations: amounts.filter(item => item.exact > 0n).map(item => ({ pocketId: item.pocketId, amountIdr: Number(item.exact) })),
    remaining: income - Number(total) }
}

export function validatedSalaryPlan(plan: SalaryPlan | undefined, data: Ledger) {
  if (!plan?.enabled) return undefined
  return data.categories.some(category => category.id === plan.categoryId && category.type === 'income' && !category.archived) ? plan : undefined
}

export function changeSalaryPockets(accounts: Ledger['accounts'], before?: Transaction, after?: Transaction) {
  const prior = before?.type === 'income' && before.salaryAllocations?.length ? before : undefined
  const next = after?.type === 'income' && after.salaryAllocations?.length ? after : undefined
  if (!prior && !next) return accounts
  return accounts.map(account => {
    if (account.id !== prior?.accountId && account.id !== next?.accountId) return account
    return { ...account, pockets: account.pockets?.map(pocket => {
      const removed = account.id === prior?.accountId ? prior.salaryAllocations?.find(item => item.pocketId === pocket.id)?.amountIdr ?? 0 : 0
      const added = account.id === next?.accountId ? next.salaryAllocations?.find(item => item.pocketId === pocket.id)?.amountIdr ?? 0 : 0
      const amountIdr = pocket.amountIdr + (added - removed)
      if (!Number.isSafeInteger(amountIdr) || amountIdr < 0) throw new Error(t('Saldo kantong sudah terpakai. Pulihkan alokasinya sebelum mengoreksi pembagian gaji.'))
      return amountIdr === pocket.amountIdr ? pocket : { ...pocket, amountIdr }
    }) }
  })
}

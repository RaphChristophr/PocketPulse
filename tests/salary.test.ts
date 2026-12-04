import test from 'node:test'
import assert from 'node:assert/strict'
import { balanceSummary, validateLedger, type Transaction } from '../src/domain/finance.ts'
import { demoLedger } from '../src/domain/demo.ts'
import { changeSalaryPockets, salaryPreview, validatedSalaryPlan, type SalaryPlan } from '../src/domain/salary.ts'

const plan: SalaryPlan = { enabled: true, accountId: 'bank', categoryId: 'gaji', rules: [
  { pocketId: 'laptop', mode: 'percent', value: 1250 },
  { pocketId: 'emergency', mode: 'fixed', value: 300_000 },
] }

test('a salary preview combines exact percent and fixed amounts and rejects over-allocation', () => {
  assert.deepEqual(salaryPreview(plan.rules, 5_000_001), {
    allocations: [{ pocketId: 'laptop', amountIdr: 625_000 }, { pocketId: 'emergency', amountIdr: 300_000 }],
    remaining: 4_075_001,
  })
  assert.equal(salaryPreview(plan.rules, 300_000), undefined)
})

test('salary allocations update pockets once and can be reversed safely', () => {
  const demo = demoLedger('2026-12-04')
  const ledger = validateLedger({ ...demo, salaryPlan: plan, accounts: demo.accounts.map(account => account.id === 'bank' ? {
    ...account, pockets: [{ id: 'laptop', name: 'Laptop', amountIdr: 0 }, { id: 'emergency', name: 'Emergency', amountIdr: 0 }],
  } : account) })
  const tx: Transaction = {
    id: 'salary', date: '2026-12-04', type: 'income', accountId: 'bank', categoryId: 'gaji', amountIdr: 5_000_000, note: '',
    salaryAllocations: salaryPreview(plan.rules, 5_000_000)?.allocations,
  }
  const accounts = changeSalaryPockets(ledger.accounts, undefined, tx)
  const updated = validateLedger({ ...ledger, accounts, transactions: [...ledger.transactions, tx] })
  assert.equal(balanceSummary(updated).total - balanceSummary(ledger).total, 5_000_000)
  assert.equal(balanceSummary(updated).available - balanceSummary(ledger).available, 4_075_000)
  assert.deepEqual(changeSalaryPockets(accounts, tx, tx), accounts)
  assert.deepEqual(changeSalaryPockets(accounts, tx), ledger.accounts)
  assert.throws(() => changeSalaryPockets(ledger.accounts, tx), /sudah terpakai/)
  assert.equal(validatedSalaryPlan({ ...plan, enabled: false }, ledger), undefined)
})

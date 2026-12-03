import test from 'node:test'
import assert from 'node:assert/strict'
import { emptyLedger, balanceSummary, validateLedger } from '../src/domain/finance.ts'
import { titheAllocations } from '../src/domain/tithe.ts'

test('kantong mempertahankan total, mengurangi dana bebas dan menjaga backup lama', () => {
  const data = emptyLedger()
  data.accounts = [{ id: 'bca', name: 'BCA', type: 'bank', openingBalanceIdr: 5_000_000, openingDate: '2026-12-01', isSavings: true, iconKey: 'bank', colorKey: 'jade' }]
  assert.equal(balanceSummary(validateLedger(data)).reserved, 5_000_000)
  data.goals = [{ id: 'laptop', name: 'Laptop', targetIdr: 10_000_000 }]
  data.accounts[0].pockets = [{ id: 'p', name: 'Laptop', amountIdr: 2_000_000, goalId: 'laptop' }]
  const summary = balanceSummary(validateLedger(data))
  assert.equal(summary.total, 5_000_000)
  assert.equal(summary.available, 3_000_000)
  assert.equal(summary.reserved, 2_000_000)
  data.accounts[0].pockets[0].amountIdr = 6_000_000
  assert.throws(() => validateLedger(data))
})

test('Tithe manual menerima pembayaran tanpa mencatat pemasukan tambahan', () => {
  const data = emptyLedger()
  data.accounts = [{ id: 'bca', name: 'BCA', type: 'bank', openingBalanceIdr: 500_000, openingDate: '2026-12-01', isSavings: false, iconKey: 'bank', colorKey: 'jade' }]
  data.categories = [{ id: 'pocketpulse-tithe', name: 'Tithe', type: 'expense', iconKey: 'gift', colorKey: 'violet' }]
  data.manualTithes = [{ id: 'manual', date: '2026-12-01', amountIdr: 100_000, note: 'Tambahan' }]
  data.transactions = [{ id: 'payment', type: 'expense', date: '2026-12-03', accountId: 'bca', categoryId: 'pocketpulse-tithe', titheIncomeId: 'manual', amountIdr: 40_000, note: '' }]
  validateLedger(data)
  assert.equal(titheAllocations(data.transactions, data.manualTithes)[0].outstanding, 60_000)
  assert.equal(balanceSummary(data).total, 460_000)
  data.transactions[0].amountIdr = 100_001
  assert.throws(() => validateLedger(data))
})

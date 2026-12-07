import assert from 'node:assert/strict'
import { test } from 'node:test'
import { monthlyInsight, paydayQuestion, previousMonth } from '../src/domain/cashflow.ts'
import { demoLedger } from '../src/domain/demo.ts'
import { balanceFor, periodStart, segmentFor, weekStart, type Transaction } from '../src/domain/finance.ts'
import { fundExistingGoalPocket, purchasePreview } from '../src/domain/purchase.ts'

const expense = (id: string, date: string, amountIdr: number, categoryId = 'ojek'): Transaction =>
  ({ id, date, amountIdr, categoryId, accountId: 'bank', note: '', type: 'expense' })

test('monthly insight uses complete calendar months and rolls up subcategories', () => {
  const data = demoLedger('2024-03-01')
  data.categories.push({ ...data.categories[1], id: 'ride', parentId: 'ojek' })
  data.transactions = [
    expense('jan', '2024-01-31', 450000),
    expense('one', '2024-02-24', 300000, 'ride'),
    expense('two', '2024-02-25', 300000),
    expense('three', '2024-02-29', 3600000, 'belanja'),
    { id: 'salary', date: '2024-02-25', amountIdr: 5000000, categoryId: 'gaji', accountId: 'bank', note: '', type: 'income' },
    { id: 'transfer', date: '2024-02-29', amountIdr: 180000, fromAccountId: 'bank', toAccountId: 'cash', note: '', type: 'transfer' },
  ]
  const report = monthlyInsight(data, previousMonth('2024-03-01'))
  assert.equal(report.end, '2024-02-29')
  assert.equal(report.income - report.expense, 800000)
  assert.equal(report.increase?.category.id, 'belanja')
  data.transactions = data.transactions.filter(tx => tx.id !== 'three')
  assert.equal(monthlyInsight(data, '2024-02-01').increase?.difference, 150000)
  data.transactions = data.transactions.filter(tx => tx.id !== 'jan')
  assert.equal(monthlyInsight(data, '2024-02-01').increase, undefined)
  assert.equal(monthlyInsight(data, '2024-01-01').hasData, false)
  assert.equal(previousMonth('2025-01-01'), '2024-12-01')
})

test('payday question prefers frequency and counts children from the completed 25–24 period', () => {
  const data = demoLedger('2026-12-07')
  data.categories.push({ ...data.categories[1], id: 'ride', parentId: 'ojek' })
  data.transactions = Array.from({ length: 8 }, (_, index) =>
    expense(String(index), index === 0 ? '2026-10-25' : '2026-11-24', index === 0 ? 20000 : 30000, index % 2 ? 'ride' : 'ojek'))
  data.transactions.push(expense('later', '2026-11-25', 990000), expense('other', '2026-11-24', 800000, 'makan'))
  const question = paydayQuestion(data, '2026-12-07')
  assert.equal(question?.category.id, 'ojek')
  assert.equal(question?.count, 8)
  assert.equal(question?.spent, 230000)
  assert.equal(paydayQuestion(data, '2026-10-25'), undefined)
})

test('purchase preview distinguishes purchase and funding and validates available cash', () => {
  const day = '2026-12-07'
  const data = demoLedger(day)
  data.transactions = []
  data.goals = [{ id: 'trip', name: 'Liburan', targetIdr: 1000000 }]
  data.accounts[0] = { ...data.accounts[0], openingBalanceIdr: 1000000, pockets: [{ id: 'pocket', name: 'Liburan', goalId: 'trip', amountIdr: 600000 }] }
  data.monthlyBudgets = [{ periodStart: periodStart(day), categoryId: 'belanja', limitIdr: 200000 }]
  data.weeklyBudgets = [{ weekStart: weekStart(day), segment: segmentFor(day), categoryId: 'belanja', limitIdr: 175000 }]
  const report = purchasePreview(data, day, false, 150000, 'belanja', 'bank', 'pocket')
  assert.equal(report?.afterBudget, 50000)
  assert.equal(report?.afterAvailable, 250000)
  assert.equal(report?.goalProgress, 0.75)
  assert.equal(report?.afterPurchaseBalance, 850000)
  assert.equal(purchasePreview(data, day, true, 150000, 'belanja', 'bank', 'pocket')?.afterBudget, 25000)
  assert.equal(purchasePreview(data, day, false, 150000, 'ojek', 'bank', 'pocket')?.afterBudget, undefined)
  const updated = fundExistingGoalPocket(data, 'bank', 'pocket', 'trip', 150000)
  assert.equal(updated.transactions, data.transactions)
  assert.equal(balanceFor(updated.accounts[0], []), 1000000)
  assert.equal(updated.accounts[0].pockets?.[0].amountIdr, 750000)
  assert.throws(() => fundExistingGoalPocket(updated, 'bank', 'pocket', 'trip', 300000))
})

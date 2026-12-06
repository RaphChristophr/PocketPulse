import test from 'node:test'
import assert from 'node:assert/strict'
import { balanceFor, emptyLedger, validateLedger, type Ledger } from '../src/domain/finance.ts'
import { demoLedger } from '../src/domain/demo.ts'
import { titheAllocations, titheCategory, titheEnabled } from '../src/domain/tithe.ts'

test('preferensi Tithe valid pada ledger baru dan backup lama', () => {
  const fresh = emptyLedger()
  assert.equal(titheEnabled(fresh), false)
  const old = { ...fresh }
  delete old.titheEnabled
  assert.equal(titheEnabled(validateLedger(old)), true)
  assert.equal(titheEnabled(validateLedger(JSON.parse(JSON.stringify(fresh)))), false)
  assert.throws(() => validateLedger({ ...fresh, titheEnabled: 'false' }), /Tithe/)
})

test('saldo dan pembayaran alokasi lama tetap berlaku saat Tithe nonaktif', () => {
  const demo = demoLedger('2026-12-01')
  const before: Ledger = {
    ...demo,
    titheEnabled: false,
    manualTithes: [{ id: 'manual-old', amountIdr: 100_000, date: '2026-12-01', note: 'Alokasi lama' }],
    categories: [...demo.categories, titheCategory],
  }
  const after = validateLedger({
    ...before,
    transactions: [...before.transactions, {
      id: 'paid-old', type: 'expense', amountIdr: 40_000, date: '2026-12-01',
      note: '', categoryId: titheCategory.id, accountId: 'bank', titheIncomeId: 'manual-old',
    }],
  })
  const allocation = titheAllocations(after.transactions, after.manualTithes).find(row => row.income.id === 'manual-old')
  assert.equal(allocation?.outstanding, 60_000)
  const bank = before.accounts.find(account => account.id === 'bank')!
  assert.equal(balanceFor(bank, after.transactions), balanceFor(bank, before.transactions) - 40_000)
})

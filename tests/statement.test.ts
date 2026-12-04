import test from 'node:test'
import assert from 'node:assert/strict'
import { demoLedger } from '../src/domain/demo.ts'
import { validateLedger } from '../src/domain/finance.ts'
import { commitStatement, importTransaction, parseStatement, possibleImportDuplicate, type ImportRow, type ScanWord } from '../src/domain/statement.ts'

const word = (text: string, x: number, y: number, ink?: ScanWord['ink']): ScanWord =>
  ({ text, x, y, height: 0.03, confidence: 95, ink })

test('BNI uses signed Rupiah and date groups across the 24th and 25th', () => {
  const rows = parseStatement([
    word('25 Desember', 0.06, 0.2),
    word('Transfer', 0.20, 0.3), word('+Rp12.345', 0.79, 0.3),
    word('Pembayaran', 0.20, 0.48), word('-Rp6.700', 0.79, 0.48),
    word('24 Desember 2026', 0.06, 0.62),
    word('Total', 0.20, 0.65), word('-Rp19.045', 0.79, 0.65),
    word('Biaya', 0.20, 0.75), word('Rp500', 0.81, 0.75),
  ], 'BNI', '2026')
  assert.deepEqual(rows.map(row => [row.date, row.amount, row.direction, row.uncertain]), [
    ['2026-12-25', '12345', 'income', false],
    ['2026-12-25', '6700', 'expense', false],
    ['2026-12-24', '500', '', true],
  ])
})

test('GoPay skips canceled rows and Coins while retaining a real refund credit', () => {
  const rows = parseStatement([
    word('Kemarin 3 Des 2026', 0.08, 0.18),
    word('Naik ojek', 0.22, 0.28), word('-Rp7.500', 0.78, 0.28),
    word('Pesanan A', 0.22, 0.5), word('-Rp12.000', 0.78, 0.55),
    word('Dibatalin & saldo di-refund', 0.22, 0.59),
    word('Coins dari Rewards', 0.22, 0.78), word('10', 0.90, 0.78),
    word('Refund', 0.22, 0.98), word('+Rp4.000', 0.78, 0.98),
  ], 'GoPay')
  assert.deepEqual(rows.map(row => [row.date, row.amount, row.direction]), [
    ['2026-12-03', '7500', 'expense'], ['2026-12-03', '4000', 'income'],
  ])
})

test('GoPay recognizes a new weekday header with an unclear day and requests confirmation', () => {
  const rows = parseStatement([
    word('1 Desember 2026', 0.08, 0.12),
    word('-Rp7.500', 0.82, 0.18),
    word('Rabu 2 Des 2026', 0.08, 0.32),
    word('-Rp7.500', 0.82, 0.45),
    word('Selasa Des 2026', 0.08, 0.62),
    word('-Rp7.500', 0.82, 0.74),
  ], 'GoPay')
  assert.deepEqual(rows.map(row => [row.date, row.uncertain]), [
    ['', true], ['2026-12-02', false], ['2026-12-01', true],
  ])
})

test('BCA reads split dates and flags nonzero cents and conflicting direction', () => {
  const rows = parseStatement([
    word('03', 0.09, 0.26), word('Des', 0.09, 0.31), word('2026', 0.09, 0.35),
    word('BIAYA ADM', 0.26, 0.29), word('IDR 10,000.00', 0.26, 0.33, 'expense'),
    word('30', 0.09, 0.58), word('Nov', 0.09, 0.63), word('2026', 0.09, 0.67),
    word('BUNGA', 0.26, 0.61), word('IDR 56.61', 0.26, 0.65, 'income'),
    word('29', 0.09, 0.83), word('Nov', 0.09, 0.89), word('2026', 0.09, 0.94),
    word('TRSF E-BANKING CR', 0.26, 0.84), word('IDR 80,000.00', 0.26, 0.89, 'expense'),
  ], 'BCA')
  assert.deepEqual(rows.map(row => [row.date, row.amount, row.observed, row.direction, row.uncertain]), [
    ['2026-12-03', '10000', '10,000.00', 'expense', false],
    ['2026-11-30', '', '56.61', 'income', true],
    ['2026-11-29', '80000', '80,000.00', 'income', true],
  ])
})

test('statement import validates categories, covers both sides of transfers and is idempotent', () => {
  const day = '2026-12-04'
  const ledger = demoLedger(day)
  const base: ImportRow = {
    date: day, amount: '65000', direction: 'expense', type: 'expense', category: 'makan', counterparty: '',
    note: 'Belanja', observed: '', uncertain: false, included: true, allowDuplicate: false, key: 0,
  }
  const expense = importTransaction(base, 'ocr-0', 'digital', ledger, day)!
  assert.equal(importTransaction({ ...base, date: '2026-12-05' }, 'future', 'digital', ledger, day), undefined)
  assert.equal(importTransaction({ ...base, category: 'gaji' }, 'wrong-category', 'digital', ledger, day), undefined)
  assert.equal(possibleImportDuplicate(expense, ledger.transactions, 'digital'), true)
  assert.throws(() => commitStatement(ledger, [{ tx: expense, allowDuplicate: false }], 'digital'), /duplikat/i)
  const saved = validateLedger(commitStatement(ledger, [{ tx: expense, allowDuplicate: true }], 'digital'))
  assert.deepEqual(commitStatement(saved, [{ tx: expense, allowDuplicate: false }], 'digital'), saved)
  const transfer = importTransaction({
    ...base, type: 'transfer', direction: 'income', counterparty: 'bank', amount: '100000',
  }, 'ocr-1', 'cash', ledger, day)!
  assert.equal(transfer.type, 'transfer')
  assert.equal(transfer.type === 'transfer' && transfer.fromAccountId, 'bank')
  assert.equal(possibleImportDuplicate(transfer, ledger.transactions, 'cash'), true)
})

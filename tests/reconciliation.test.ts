import test from 'node:test'
import assert from 'node:assert/strict'
import { demoLedger } from '../src/domain/demo.ts'
import { reconciliationDigest, reconciliationInput } from '../src/domain/reconciliation.ts'
import { validateLedger } from '../src/domain/finance.ts'

test('reconciliation detects changes through the matched day, including transfers', async () => {
  const day = '2026-12-04'
  const ledger = demoLedger(day)
  const source = ledger.accounts[0]
  const original = reconciliationInput(source, ledger.transactions, day)
  assert.equal(reconciliationInput(source, [...ledger.transactions].reverse(), day), original)
  const edited = ledger.transactions.map(tx => tx.id === 'demo-6' ? { ...tx, note: 'Koreksi' } : tx)
  assert.notEqual(reconciliationInput(source, edited, day), original)
  const nextDay = { ...ledger.transactions[0], id: 'later', date: '2026-12-05' }
  assert.equal(reconciliationInput(source, [...ledger.transactions, nextDay], day), original)
  assert.notEqual(reconciliationInput({ ...source, openingBalanceIdr: 0 }, ledger.transactions, day), original)
  const reconciliation = { date: day, balanceIdr: 4560000, digest: await reconciliationDigest(original) }
  const updated = { ...ledger, accounts: [{ ...source, reconciliation }, ...ledger.accounts.slice(1)] }
  assert.deepEqual(validateLedger(JSON.parse(JSON.stringify(updated))), updated)
})

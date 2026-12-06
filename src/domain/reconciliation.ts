import { transactionTouchesAccount, type Account, type Transaction } from './finance.ts'

export function reconciliationInput(account: Account, transactions: Transaction[], day: string) {
  const entries = transactions.filter(tx => tx.date <= day && transactionTouchesAccount(tx, account.id))
    .map(({ statementRowIds: _statementRowIds, ...tx }) => tx)
    .sort((left, right) => left.id < right.id ? -1 : left.id > right.id ? 1 : 0)
  return JSON.stringify([account.openingDate, account.openingBalanceIdr, entries], (_key, value: unknown) =>
    value && typeof value === 'object' && !Array.isArray(value)
      ? Object.fromEntries(Object.keys(value).sort().map(key => [key, (value as Record<string, unknown>)[key]]))
      : value)
}

export async function reconciliationDigest(input: string) {
  const bytes = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(input))
  return Array.from(new Uint8Array(bytes), byte => byte.toString(16).padStart(2, '0')).join('')
}

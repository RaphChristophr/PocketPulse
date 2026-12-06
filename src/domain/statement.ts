import { addDays, validDate, type Ledger, type Transaction } from './finance.ts'
import { t } from './language.ts'
import { titheCategory } from './tithe.ts'

export const statementFormats = ['BNI', 'GoPay', 'BCA'] as const
export type StatementFormat = typeof statementFormats[number]
type Direction = 'income' | 'expense'
export type ScanWord = { text: string; x: number; y: number; height: number; confidence: number; ink?: Direction }
export type StatementRow = { date: string; amount: string; observed: string; direction: Direction | ''; note: string; uncertain: boolean }
export type ImportRow = StatementRow & { key: number; included: boolean; type: Transaction['type'] | ''; category: string; counterparty: string; allowDuplicate: boolean }

const monthNames = [
  'januari jan', 'februari feb', 'maret mar', 'april apr', 'mei', 'juni jun',
  'juli jul', 'agustus agu ags', 'september sep', 'oktober okt', 'november nov', 'desember des',
].flatMap((names, month) => names.split(' ').map(name => [name, String(month + 1).padStart(2, '0')] as const))
const months = new Map(monthNames)
const datePattern = new RegExp('\\b(\\d{1,2})\\s+(' + [...months.keys()].join('|') + ')(?:\\.?\\s+(\\d{4}))?\\b', 'i')
const monthYearPattern = new RegExp('\\b(' + [...months.keys()].join('|') + ')\\.?\\s+(\\d{4})\\b', 'i')
const weekdays = ['minggu', 'senin', 'selasa', 'rabu', 'kamis', 'jumat', 'sabtu']
const goPayHeading = /^(hari\s*ini|kemarin|senin|selasa|rabu|kamis|jumat|sabtu|minggu)\b/i
const utcWeekday = (day: string) => new Date(day + 'T00:00:00Z').getUTCDay()

function readDate(text: string, year: string) {
  const parts = datePattern.exec(text)
  if (!parts) return undefined
  const [, day, month, matchedYear] = parts
  const date = `${matchedYear || year}-${months.get(month.toLowerCase())}-${day.padStart(2, '0')}`
  return validDate(date) ? date : ''
}

function goPayDate(heading: string, year: string, prior: string) {
  const label = goPayHeading.exec(heading)?.[1].toLowerCase()
  if (!label) return undefined
  const weekday = weekdays.indexOf(label)
  const exact = readDate(heading, year)
  if (exact) return { date: exact, uncertain: weekday !== -1 && weekday !== utcWeekday(exact) }
  const givenMonth = monthYearPattern.exec(heading)
  if (!prior || !givenMonth || weekday === -1) return { date: '', uncertain: true }
  const days = (utcWeekday(prior) - weekday + 7) % 7 || 7
  const estimated = addDays(prior, -days)
  const month = months.get(givenMonth[1].toLowerCase())
  return { date: estimated.slice(0, 7) === `${givenMonth[2]}-${month}` ? estimated : '', uncertain: true }
}

type Line = { y: number; words: ScanWord[] }
function linesOf(words: ScanWord[]): Line[] {
  const lines: Line[] = []
  for (const word of [...words].sort((a, b) => a.y - b.y)) {
    const last = lines.at(-1)
    if (last && word.y - last.y <= Math.max(0.014, Math.min(0.026, word.height * 0.55))) last.words.push(word)
    else lines.push({ y: word.y, words: [word] })
  }
  return lines
}
function wordsText(words: ScanWord[]) {
  return [...words].sort((a, b) => a.x - b.x).map(word => word.text).join(' ').trim()
}

function readAmount(text: string, format: StatementFormat) {
  const compact = text.replace(/[\s]/g, '').replace(/[−–—]/g, '-')
  const match = format === 'BCA'
    ? /IDR([^a-z]+)/i.exec(compact)
    : /([+-]?)Rp([^a-z]+)/i.exec(compact)
  if (!match) return undefined
  const amount = (format === 'BCA' ? match[1] : match[2]).replace(/[^0-9.,]$/, '')
  const direction = format === 'BCA' ? '' : match[1] === '+' ? 'income' : match[1] === '-' ? 'expense' : ''
  const valid = format === 'BCA'
    ? /^(?:\d+|\d{1,3}(?:,\d{3})+)(?:\.00)?$/.test(amount)
    : /^(?:\d+|\d{1,3}(?:\.\d{3})+)$/.test(amount)
  return { observed: amount || text, amount: valid ? amount.replace(format === 'BCA' ? /,|\.00$/g : /\./g, '') : '', direction } as const
}

export function parseStatement(words: ScanWord[], format: StatementFormat, year = ''): StatementRow[] {
  const lines = linesOf(words)
  const rows: StatementRow[] = []
  if (format === 'BCA') {
    const dateLines = linesOf(words.filter(word => word.x < 0.225))
    const starts = dateLines.flatMap((line, index) => {
      if (!/^\d{1,2}$/.test(wordsText(line.words))) return []
      const parts = dateLines.slice(index, index + 3).filter(next => next.y - line.y < 0.185)
      const date = readDate(parts.map(part => wordsText(part.words)).join(' '), year)
      return date === undefined ? [] : [{ y: line.y, date }]
    })
    const amounts = linesOf(words.filter(word => word.x >= 0.225)).flatMap(line => {
      const raw = wordsText(line.words)
      const amount = readAmount(raw, format)
      return amount && /\d/.test(amount.observed) && !/saldo|total/i.test(raw) ? [{ line, amount }] : []
    })
    for (const { line, amount } of amounts) {
      const date = [...starts].reverse().find(start => start.y <= line.y + 0.035 && line.y - start.y < 0.34)
      const previous = [...amounts].reverse().find(item => item.line.y < line.y)?.line.y ?? 0
      const begin = date ? Math.max(previous, date.y - 0.09) : Math.max(previous, line.y - 0.23)
      const note = lines.filter(item => item.y > begin && item.y < line.y - 0.017)
        .map(item => wordsText(item.words.filter(word => word.x >= 0.225))).filter(Boolean).join(' ')
      if (/saldo aktif|saldo awal|saldo akhir|informasi rekening/i.test(note)) continue
      const explicit = /\b(?:CR|KREDIT)\b/i.test(note) ? 'income' : /\b(?:DB|DEBIT)\b/i.test(note) ? 'expense' : ''
      const ink = line.words.find(word => word.ink)?.ink ?? ''
      const direction = explicit || ink
      rows.push({ ...amount, date: date?.date ?? '', note, direction, uncertain: !date?.date || !amount.amount || !direction
        || Boolean(explicit && ink && explicit !== ink) || line.words.some(word => word.confidence < 65) })
    }
    return rows
  }

  let date = ''
  let uncertainDate = false
  let lastKnownDate = ''
  const cutoff = format === 'GoPay' ? 0.69 : 0.72
  const pending: Array<{ y: number; row: StatementRow }> = []
  for (const line of lines) {
    const heading = wordsText(line.words.filter(word => word.x < cutoff))
    const amountWords = line.words.filter(word => word.x >= cutoff)
    const amount = readAmount(wordsText(amountWords), format)
    if (!amount) {
      if (!line.words.some(word => word.x <= 0.15)) continue
      if (format === 'GoPay') {
        const next = goPayDate(heading, year, lastKnownDate)
        if (next) {
          date = next.date
          uncertainDate = next.uncertain
          if (date) lastKnownDate = date
        }
      } else {
        const next = readDate(heading, year)
        if (next !== undefined) date = next
      }
      continue
    }
    if (/pengeluaran:|pemasukan:|saldo awal|saldo akhir|total/i.test(heading)) continue
    const ink = amountWords.find(word => word.ink)?.ink ?? ''
    pending.push({ y: line.y, row: { ...amount, date, note: '', direction: amount.direction || ink, uncertain: !date || uncertainDate || !amount.amount || !amount.direction
      || Boolean(ink && amount.direction && ink !== amount.direction)
      || amountWords.some(word => word.confidence < 65) } })
  }

  for (const [index, { y, row }] of pending.entries()) {
    const previous = pending[index - 1]?.y ?? -1
    const next = pending[index + 1]?.y ?? Infinity
    const start = format === 'GoPay' ? Math.max(y - 0.043, (previous + y) / 2) : y - 0.023
    const end = Math.min(y + (format === 'GoPay' ? 0.145 : 0.082), (next + y) / 2)
    const labels = lines.filter(line => line.y >= start && line.y < end)
      .map(line => wordsText(line.words.filter(word => word.x >= 0.18 && word.x < cutoff)))
      .filter(Boolean)
    const note = labels.join(' ')
    if (format === 'GoPay' && /dibatal|saldo di.?refund|transaksi batal|\bcoins\b/i.test(note)) continue
    rows.push({ ...row, note })
  }
  return rows
}

export function importTransaction(row: ImportRow, id: string, accountId: string, data: Ledger, day: string): Transaction | undefined {
  const amountIdr = Number(row.amount)
  const account = data.accounts.find(item => item.id === accountId)
  if (!account || !row.type || !validDate(row.date) || row.date < account.openingDate || row.date > day
    || !/^\d+$/.test(row.amount) || !Number.isSafeInteger(amountIdr) || amountIdr <= 0) return undefined
  const base = { id, date: row.date, amountIdr, note: row.note.trim().slice(0, 160) }
  if (row.type === 'transfer') {
    const other = data.accounts.find(item => item.id === row.counterparty && item.id !== accountId)
    if (!other || row.date < other.openingDate || !row.direction) return undefined
    return row.direction === 'income'
      ? { ...base, type: 'transfer', fromAccountId: other.id, toAccountId: accountId }
      : { ...base, type: 'transfer', fromAccountId: accountId, toAccountId: other.id }
  }
  const category = data.categories.find(item => item.id === row.category && item.type === row.type && !item.archived && item.id !== titheCategory.id)
  return category ? { ...base, type: row.type, categoryId: category.id, accountId } : undefined
}

function statementSide(tx: Transaction, accountId: string) {
  if (tx.type === 'transfer') return tx.toAccountId === accountId ? 'income' : tx.fromAccountId === accountId ? 'expense' : undefined
  return tx.accountId === accountId ? tx.type : undefined
}

export function possibleImportDuplicate(transaction: Transaction, others: Transaction[], accountId: string) {
  const side = statementSide(transaction, accountId)
  return others.some(other => other.id !== transaction.id && other.date === transaction.date
    && other.amountIdr === transaction.amountIdr && statementSide(other, accountId) === side)
}

export function savedStatementIds(transactions: Transaction[]) {
  return new Set(transactions.flatMap(tx => [tx.id, ...(tx.statementRowIds ?? [])]))
}

export function matchedStatementTransfer(row: ImportRow, id: string, accountId: string, data: Ledger, day: string, candidate: Transaction) {
  if (candidate.date !== row.date || candidate.amountIdr !== Number(row.amount) || !row.direction) return
  const accountPrefix = `statement:${accountId}:`
  if ([candidate.id, ...(candidate.statementRowIds ?? [])].some(source => source.startsWith(accountPrefix))) return
  let counterparty: string
  if (candidate.type === 'transfer') {
    if (statementSide(candidate, accountId) !== row.direction) return
    counterparty = row.direction === 'income' ? candidate.fromAccountId : candidate.toAccountId
  } else {
    if (candidate.accountId === accountId || candidate.type === row.direction
      || !candidate.id.startsWith(`statement:${candidate.accountId}:`)) return
    if (candidate.type === 'income' ? candidate.tithe || candidate.salaryAllocations?.length
      : candidate.pocketId !== undefined || candidate.titheIncomeId !== undefined || candidate.categoryId === titheCategory.id) return
    counterparty = candidate.accountId
  }
  if (row.type === 'transfer' && row.counterparty && row.counterparty !== counterparty) return
  const transfer = importTransaction({ ...row, type: 'transfer', counterparty }, id, accountId, data, day)
  if (transfer?.type !== 'transfer') return
  return { ...transfer, id: candidate.id, note: candidate.note,
    statementRowIds: [...(candidate.statementRowIds ?? []), id] }
}

export type StatementMatch = { row: ImportRow; id: string; candidate: Transaction }

export function commitStatement(data: Ledger, rows: Array<{ tx: Transaction; allowDuplicate: boolean }>, accountId: string,
  matching?: { day: string; matches: StatementMatch[] }) {
  const existing = savedStatementIds(data.transactions)
  const replacements = new Map<string, Transaction>()
  const candidates = new Map(data.transactions.map(tx => [tx.id, tx]))
  if (matching) for (const { row, id, candidate } of matching.matches) {
    if (existing.has(id)) continue
    const current = candidates.get(candidate.id)
    const transfer = current && !replacements.has(current.id) && JSON.stringify(current) === JSON.stringify(candidate)
      && matchedStatementTransfer(row, id, accountId, data, matching.day, current)
    if (!transfer) throw new Error(t('Pasangan transfer berubah. Pilih ulang sebelum menyimpan.'))
    replacements.set(transfer.id, transfer)
    existing.add(id)
  }
  const transactions = data.transactions.map(tx => replacements.get(tx.id) ?? tx)
  const pending = rows.filter(({ tx }) => !existing.has(tx.id))
  const updated = [...pending.map(item => item.tx), ...transactions]
  for (const { tx, allowDuplicate } of pending) {
    if (!allowDuplicate && possibleImportDuplicate(tx, updated, accountId)) {
      throw new Error(t('Ada kemungkinan duplikat baru. Periksa dan konfirmasi barisnya.'))
    }
  }
  return { ...data, transactions: updated }
}

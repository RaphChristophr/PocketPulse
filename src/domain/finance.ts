import type { SalaryAllocation, SalaryPlan } from './salary.ts'
import { getLocale, t } from './language.ts'
import { isTitheIncome, titheAllocations, titheAmount, titheCategory } from './tithe.ts'

export const accountTypes = { bank: 'Bank', digital_bank: 'Bank digital', cash: 'Tunai' } as const
export const colors = { jade: 'Hijau', orange: 'Jingga', blue: 'Biru', violet: 'Ungu', rose: 'Merah muda', slate: 'Abu-abu', red: 'Merah', yellow: 'Kuning', teal: 'Toska', brown: 'Cokelat' } as const
export const icons = {
  bank: 'Bank', card: 'Kartu', cash: 'Uang kertas', wallet: 'Dompet', piggy: 'Tabungan',
  meal: 'Makan', bag: 'Belanja', coffee: 'Kopi', house: 'Rumah', briefcase: 'Pekerjaan', zap: 'Tagihan', gift: 'Hadiah',
  bike: 'Transportasi', train: 'Kereta', car: 'Mobil', bus: 'Bus', taxi: 'Taksi',
  plane: 'Pesawat', ship: 'Kapal', fuel: 'Bahan bakar', parking: 'Parkir',
  cart: 'Belanja bahan pokok', health: 'Kesehatan', education: 'Pendidikan', wifi: 'Internet',
  pet: 'Hewan peliharaan', clothing: 'Pakaian', fitness: 'Olahraga', film: 'Film',
} as const
export const segments = { weekdays: 'Senin–Jumat', saturday: 'Sabtu', sunday: 'Minggu' } as const
export const transactionNames = { expense: 'Pengeluaran', income: 'Pemasukan', transfer: 'Transfer' } as const
type Appearance = { iconKey: keyof typeof icons; colorKey: keyof typeof colors }
export type Pocket = { id: string; name: string; amountIdr: number; goalId?: string }
export type Goal = { id: string; name: string; targetIdr: number; deadline?: string; archived?: { date: string; collectedIdr: number } }
export type ManualTithe = { id: string; date: string; amountIdr: number; note: string }
export type Reconciliation = { date: string; balanceIdr: number; digest: string }
export type Account = Appearance & { id: string; name: string; type: keyof typeof accountTypes; openingBalanceIdr: number; openingDate: string; isSavings: boolean; pockets?: Pocket[]; reconciliation?: Reconciliation }
export type Category = Appearance & { id: string; name: string; type: 'income' | 'expense'; parentId?: string; archived?: boolean }
type TransactionBase = { id: string; date: string; amountIdr: number; note: string; statementRowIds?: string[] }
export type Transaction = TransactionBase & (
  { type: 'income'; accountId: string; categoryId: string; tithe?: boolean; salaryAllocations?: SalaryAllocation[] } |
  { type: 'expense'; accountId: string; categoryId: string; titheIncomeId?: string; pocketId?: string } |
  { type: 'transfer'; fromAccountId: string; toAccountId: string }
)
export type Segment = keyof typeof segments
export type MonthlyBudget = { periodStart: string; categoryId: string; limitIdr: number }
export type WeeklyBudget = { weekStart: string; segment: Segment; categoryId: string; limitIdr: number }
export type Favorite = { accountId: string; categoryId: string }
export type BudgetTransfer = { start: string; from: string; amountIdr: number } & (
  { segment?: Segment; to: string; savings?: never } |
  { segment?: never; to?: never; savings: { accountId: string; pocketId: string } }
)
export type Ledger = { schemaVersion: 1; demo: boolean; accounts: Account[]; categories: Category[]; transactions: Transaction[]; monthlyBudgets: MonthlyBudget[]; weeklyBudgets: WeeklyBudget[]; favorites?: Favorite[]; goals?: Goal[]; manualTithes?: ManualTithe[]; pinnedAccountIds?: string[]; favoriteAmounts?: number[]; budgetTransfers?: BudgetTransfer[]; salaryPlan?: SalaryPlan; titheEnabled?: boolean }
export const emptyLedger = (): Ledger => ({
  schemaVersion: 1, demo: false, titheEnabled: false, accounts: [], categories: [], transactions: [], monthlyBudgets: [], weeklyBudgets: [],
})

export const rupiah = (amount: number) =>
  `${amount < 0 ? '-' : ''}Rp${new Intl.NumberFormat(getLocale(), { maximumFractionDigits: 0 }).format(Math.abs(amount))}`
const dateParts = new Intl.DateTimeFormat('en-GB', { timeZone: 'Asia/Jakarta', year: 'numeric', month: '2-digit', day: '2-digit' })
export function today() {
  const parts = Object.fromEntries(dateParts.formatToParts(new Date()).map(({ type, value }) => [type, value]))
  return `${parts.year}-${parts.month}-${parts.day}`
}
const toDate = (day: string) => new Date(`${day}T00:00:00Z`)
const toISO = (day: Date) => day.toISOString().slice(0, 10)
export function addDays(day: string, count: number) {
  const value = toDate(day)
  value.setUTCDate(value.getUTCDate() + count)
  return toISO(value)
}
export function addMonths(day: string, count: number) {
  const value = toDate(day)
  value.setUTCMonth(value.getUTCMonth() + count)
  return toISO(value)
}
export const shortDate = (day: string, year = false) => new Intl.DateTimeFormat(getLocale(), {
  timeZone: 'UTC', day: 'numeric', month: 'short', ...(year ? { year: 'numeric' } : {}),
}).format(toDate(day))
export function rangeLabel(start: string, end: string) {
  return `${shortDate(start, start.slice(0, 4) !== end.slice(0, 4))} – ${shortDate(end, true)}`
}
export function weekStart(day: string) {
  return addDays(day, -((toDate(day).getUTCDay() + 6) % 7))
}
export function segmentFor(day: string): Segment {
  const weekday = toDate(day).getUTCDay()
  if (weekday === 0) return 'sunday'
  return weekday === 6 ? 'saturday' : 'weekdays'
}
export function periodStart(day: string) {
  const current = `${day.slice(0, 7)}-25`
  return day < current ? addMonths(current, -1) : current
}
export const periodEnd = (start: string) => addDays(addMonths(start, 1), -1)
export const inRange = (day: string, start: string, end: string) => day >= start && day <= end
export const sum = (values: number[]) => values.reduce((total, value) => total + value, 0)

export function goalPaydayAmount(day: string, deadline: string, remaining: number) {
  const payday = `${day.slice(0, 7)}-25`
  const first = day <= payday ? payday : addMonths(payday, 1)
  if (deadline < first) return { count: 0, amount: remaining }
  const last = periodStart(deadline)
  const months = (value: string) => Number(value.slice(0, 4)) * 12 + Number(value.slice(5, 7))
  const count = months(last) - months(first) + 1
  return { count, amount: Math.ceil(remaining / count) }
}

export function transactionTouchesAccount(tx: Transaction, accountId: string) {
  return tx.type === 'transfer' ? tx.fromAccountId === accountId || tx.toAccountId === accountId : tx.accountId === accountId
}

export function balanceFor(account: Account, transactions: Transaction[]) {
  return transactions.reduce((balance, tx) => {
    if (tx.type === 'transfer') {
      if (tx.fromAccountId === account.id) return balance - tx.amountIdr
      if (tx.toAccountId === account.id) return balance + tx.amountIdr
      return balance
    }
    if (tx.accountId !== account.id) return balance
    return balance + (tx.type === 'expense' ? -tx.amountIdr : tx.amountIdr)
  }, account.openingBalanceIdr)
}

export function balanceSummary({ accounts, transactions }: Pick<Ledger, 'accounts' | 'transactions'>) {
  const sources = accounts.map(account => {
    const balance = balanceFor(account, transactions)
    const reserved = account.pockets === undefined ? (account.isSavings ? balance : 0) : sum(account.pockets.map(pocket => pocket.amountIdr))
    return { ...account, balance, reserved, available: balance - reserved }
  })
  const reserved = sum(sources.map(account => account.reserved))
  const available = sum(sources.map(account => account.available))
  return { sources, total: available + reserved, reserved, available }
}

export function applyPocketExpense(data: Ledger, before?: Transaction, after?: Transaction): Account[] {
  const prior = before?.type === 'expense' && before.pocketId ? before : undefined
  const next = after?.type === 'expense' && after.pocketId ? after : undefined
  if (!prior && !next) return data.accounts
  if (next && !data.accounts.find(account => account.id === next.accountId)?.pockets?.some(pocket => pocket.id === next.pocketId)) {
    throw new Error(t('Kantong pengeluaran tidak ditemukan.'))
  }
  return data.accounts.map(account => {
    if (account.id !== prior?.accountId && account.id !== next?.accountId) return account
    return { ...account, pockets: account.pockets?.map(pocket => {
      const refund = account.id === prior?.accountId && pocket.id === prior.pocketId ? prior.amountIdr : 0
      const payment = account.id === next?.accountId && pocket.id === next.pocketId ? next.amountIdr : 0
      if (!refund && !payment) return pocket
      const amountIdr = pocket.amountIdr + (refund - payment)
      if (!Number.isSafeInteger(amountIdr) || amountIdr < 0) throw new Error(t('Saldo kantong tidak cukup.'))
      return { ...pocket, amountIdr }
    }) }
  })
}

export const categoryContains = (categories: Category[], parent: string, actual: string) =>
  parent === actual || categories.some(category => category.id === actual && category.parentId === parent)

export const categoryLabel = (categories: Category[], category: Category) => {
  const parent = categories.find(item => item.id === category.parentId)
  return parent ? `${parent.name} / ${category.name}` : category.name
}

export const spentBy = (transactions: Transaction[], categoryId: string, start: string, end: string, segment?: Segment, categories: Category[] = []) =>
  sum(transactions.filter(tx => tx.type === 'expense' && categoryContains(categories, categoryId, tx.categoryId) && inRange(tx.date, start, end)
    && (!segment || segmentFor(tx.date) === segment)).map(tx => tx.amountIdr))

function budgetLimits(data: Ledger, start: string, segment?: Segment) {
  const originals = segment
    ? data.weeklyBudgets.filter(row => row.weekStart === start && row.segment === segment)
    : data.monthlyBudgets.filter(row => row.periodStart === start)
  const rows = new Map(originals.map(row => [row.categoryId, { categoryId: row.categoryId, originalIdr: row.limitIdr, limitIdr: row.limitIdr } as {
    categoryId: string; originalIdr?: number; limitIdr: number
  }]))
  for (const transfer of data.budgetTransfers ?? []) {
    if (transfer.start !== start || transfer.segment !== segment) continue
    const entries = [[transfer.from, -transfer.amountIdr]] as Array<[string, number]>
    if (transfer.to !== undefined) entries.push([transfer.to, transfer.amountIdr])
    for (const [categoryId, amount] of entries) {
      const row = rows.get(categoryId) ?? { categoryId, limitIdr: 0 }
      rows.set(categoryId, { ...row, limitIdr: row.limitIdr + amount })
    }
  }
  return [...rows.values()]
}

export function budgetRows(data: Ledger, start: string, segment?: Segment) {
  const end = segment ? addDays(start, 6) : periodEnd(start)
  return budgetLimits(data, start, segment).map(row => ({
    ...row,
    spent: spentBy(data.transactions, row.categoryId, start, end, segment, data.categories),
  }))
}

export function originalBudgetOverage(row?: { spent: number; originalIdr?: number }) {
  return row?.originalIdr === undefined ? 0 : Math.max(0, row.spent - row.originalIdr)
}

export function moveBudget(data: Ledger, transfer: BudgetTransfer, day: string) {
  const { from, to, start, segment, amountIdr, savings } = transfer
  const rows = budgetRows(data, start, segment)
  const source = rows.find(row => row.categoryId === from)
  if (!source || !Number.isSafeInteger(amountIdr) || amountIdr <= 0 || amountIdr > source.limitIdr - source.spent) {
    throw new Error(t('Nominal melebihi sisa jatah kategori asal.'))
  }
  const budgetTransfers = [...(data.budgetTransfers ?? []), transfer]
  if (savings) {
    if (periodEnd(start) >= day) throw new Error(t('Tabungan tersedia setelah periode gajian berakhir.'))
    const account = balanceSummary(data).sources.find(item => item.id === savings.accountId)
    if (!account?.pockets?.some(pocket => pocket.id === savings.pocketId)) throw new Error(t('Pilih kantong tujuan.'))
    if (account.available < amountIdr) throw new Error(t('Dana Bebas rekening tidak cukup.'))
    return { ...data, budgetTransfers, accounts: data.accounts.map(item => item.id === account.id ? {
      ...item, pockets: item.pockets?.map(pocket => pocket.id === savings.pocketId ? { ...pocket, amountIdr: pocket.amountIdr + amountIdr } : pocket),
    } : item) }
  }
  const target = data.categories.find(item => item.id === to)
  if (from === to || !target || target.type !== 'expense' || target.parentId || target.archived || to === titheCategory.id) {
    throw new Error(t('Pilih kategori tujuan yang aktif.'))
  }
  return { ...data, budgetTransfers }
}

export function monthlyLimitsToCopy(data: Ledger, start: string): MonthlyBudget[] {
  const previous = addMonths(start, -1)
  const configured = new Set(data.monthlyBudgets.filter(row => row.periodStart === start).map(row => row.categoryId))
  const active = new Set(data.categories.filter(category => !category.archived).map(category => category.id))
  return data.monthlyBudgets
    .filter(row => row.periodStart === previous && active.has(row.categoryId) && !configured.has(row.categoryId))
    .map(row => ({ ...row, periodStart: start }))
}

const keyOf = <T extends object>(catalog: T, value: unknown): value is keyof T =>
  typeof value === 'string' && Object.hasOwn(catalog, value)
const isText = (value: unknown): value is string => typeof value === 'string' && value.trim().length > 0
export const validDate = (value: unknown): value is string => {
  if (typeof value !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(value)) return false
  const date = toDate(value)
  return !Number.isNaN(date.valueOf()) && toISO(date) === value
}
export function parseMoney(text: string, minimum = 0) {
  const raw = text.trim()
  if (!/^-?(?:\d+|\d{1,3}(?:\.\d{3})+)$/.test(raw)) throw new Error(t("Masukkan nominal dalam Rupiah utuh."))
  const amount = Number(raw.replaceAll('.', ''))
  if (!Number.isSafeInteger(amount) || amount < minimum) throw new Error(t("Nominal di luar batas yang diperbolehkan."))
  return amount
}
function requireValid(condition: unknown, message: string): asserts condition {
  if (!condition) throw new Error(message)
}
function unique(keys: string[]) { return new Set(keys).size === keys.length }
export function validateLedger(input: unknown): Ledger {
  const data = input as Ledger
  requireValid(data && data.schemaVersion === 1 && typeof data.demo === 'boolean', t("Format backup PocketPulse tidak dikenali."))
  requireValid(data.titheEnabled === undefined || typeof data.titheEnabled === 'boolean', t("Pilihan Tithe tidak valid."))
  for (const list of [data.accounts, data.categories, data.transactions, data.monthlyBudgets, data.weeklyBudgets]) {
    requireValid(Array.isArray(list) && list.every(item => item && typeof item === 'object'), t("Isi catatan tidak lengkap."))
  }
  requireValid(unique(data.accounts.map(item => item.id)) && unique(data.categories.map(item => item.id))
    && unique(data.transactions.map(item => item.id)), t("Terdapat ID catatan ganda."))
  const accounts = new Map(data.accounts.map(item => [item.id, item]))
  const categories = new Map(data.categories.map(item => [item.id, item]))
  for (const list of [data.goals, data.manualTithes]) {
    requireValid(list === undefined || (Array.isArray(list) && list.every(item => item && isText(item.id)) && unique(list.map(item => item.id))), 'Daftar tujuan atau Tithe manual tidak valid.')
  }
  for (const goal of data.goals ?? []) requireValid(isText(goal.name) && Number.isSafeInteger(goal.targetIdr) && goal.targetIdr > 0
    && (goal.deadline === undefined || validDate(goal.deadline))
    && (goal.archived === undefined || (goal.archived && validDate(goal.archived.date)
      && Number.isSafeInteger(goal.archived.collectedIdr) && goal.archived.collectedIdr >= 0)), t('Tujuan tidak valid.'))
  for (const row of data.manualTithes ?? []) requireValid(validDate(row.date) && typeof row.note === 'string' && Number.isSafeInteger(row.amountIdr) && row.amountIdr > 0 && !data.transactions.some(tx => tx.id === row.id), 'Alokasi manual tidak valid.')
  requireValid(data.favoriteAmounts === undefined || (Array.isArray(data.favoriteAmounts) && unique(data.favoriteAmounts.map(String)) && data.favoriteAmounts.every(value => Number.isSafeInteger(value) && value > 0)), 'Nominal favorit tidak valid.')
  requireValid(data.pinnedAccountIds === undefined || (Array.isArray(data.pinnedAccountIds) && unique(data.pinnedAccountIds) && data.pinnedAccountIds.every(id => accounts.has(id))), 'Pin akun tidak valid.')
  for (const account of data.accounts) {
    if (account.pockets !== undefined) {
      requireValid(Array.isArray(account.pockets) && account.pockets.every(pocket => pocket && isText(pocket.id) && isText(pocket.name) && Number.isSafeInteger(pocket.amountIdr) && pocket.amountIdr >= 0 && (pocket.goalId === undefined || data.goals?.some(goal => goal.id === pocket.goalId && !goal.archived))) && unique(account.pockets.map(pocket => pocket.id)), t('Kantong dana tidak valid.'))
      requireValid(sum(account.pockets.map(pocket => pocket.amountIdr)) <= Math.max(0, balanceFor(account, data.transactions)), t('Dana bebas tidak cukup. Pilih kantong atau kurangi alokasinya.'))
    }
    requireValid(isText(account.id) && isText(account.name) && keyOf(accountTypes, account.type)
      && Number.isSafeInteger(account.openingBalanceIdr) && validDate(account.openingDate)
      && typeof account.isSavings === 'boolean' && keyOf(icons, account.iconKey) && keyOf(colors, account.colorKey),
    t("Sumber dana tidak valid."))
    if (account.reconciliation !== undefined) {
      const checkpoint = account.reconciliation
      requireValid(checkpoint && validDate(checkpoint.date) && Number.isSafeInteger(checkpoint.balanceIdr)
        && typeof checkpoint.digest === 'string' && /^[0-9a-f]{64}$/.test(checkpoint.digest), t('Riwayat pencocokan saldo tidak valid.'))
    }
  }
  for (const category of data.categories) {
    requireValid(isText(category.id) && isText(category.name) && (category.type === 'income' || category.type === 'expense')
      && keyOf(icons, category.iconKey) && keyOf(colors, category.colorKey)
      && (category.archived === undefined || typeof category.archived === 'boolean'), t("Kategori tidak valid."))
  }
  for (const category of data.categories) {
    if (category.parentId === undefined) continue
    const parent = categories.get(category.parentId)
    requireValid(category.type === 'expense' && parent?.type === 'expense' && parent.id !== category.id && !parent.parentId,
      t("Pilih kategori induk pengeluaran yang valid."))
  }
  if (data.salaryPlan !== undefined) {
    const plan = data.salaryPlan
    const pockets = accounts.get(plan?.accountId)?.pockets ?? []
    requireValid(plan && typeof plan.enabled === 'boolean' && categories.get(plan.categoryId)?.type === 'income'
      && Array.isArray(plan.rules) && plan.rules.length > 0 && plan.rules.every(rule => rule && pockets.some(pocket => pocket.id === rule.pocketId)
        && (rule.mode === 'percent' || rule.mode === 'fixed') && Number.isSafeInteger(rule.value) && rule.value > 0)
      && unique(plan.rules.map(rule => rule.pocketId)) && sum(plan.rules.filter(rule => rule.mode === 'percent').map(rule => rule.value)) <= 10_000,
    t('Aturan pembagian gaji tidak valid atau total persentase melebihi 100%.'))
  }
  if (data.favorites !== undefined) {
    requireValid(Array.isArray(data.favorites) && data.favorites.every(item => item && accounts.has(item.accountId)
      && categories.get(item.categoryId)?.type === 'expense'), t("Favorit transaksi tidak valid."))
    requireValid(unique(data.favorites.map(item => JSON.stringify([item.accountId, item.categoryId]))), t("Terdapat favorit ganda."))
  }
  const transactions = new Map(data.transactions.map(item => [item.id, item]))
  const statementRowIds = new Set(transactions.keys())
  for (const tx of data.transactions) {
    requireValid(isText(tx.id) && validDate(tx.date) && typeof tx.note === 'string'
      && Number.isSafeInteger(tx.amountIdr) && tx.amountIdr > 0, t("Tanggal atau nominal transaksi tidak valid."))
    if (tx.statementRowIds !== undefined) {
      requireValid(Array.isArray(tx.statementRowIds) && tx.statementRowIds.every(id => isText(id) && id.startsWith('statement:')),
        t('Tautan baris impor tidak valid.'))
      for (const id of tx.statementRowIds) {
        requireValid(!statementRowIds.has(id), t('Tautan baris impor ganda.'))
        statementRowIds.add(id)
      }
    }
    if (tx.type === 'transfer') {
      requireValid(tx.fromAccountId !== tx.toAccountId, t("Akun asal dan tujuan harus berbeda."))
      const from = accounts.get(tx.fromAccountId)
      const to = accounts.get(tx.toAccountId)
      requireValid(from && to && tx.date >= from.openingDate && tx.date >= to.openingDate,
        t("Pilih dua sumber dana dan tanggal setelah atau pada tanggal saldo awal."))
    } else {
      const account = accounts.get(tx.accountId)
      requireValid((tx.type === 'income' || tx.type === 'expense') && categories.get(tx.categoryId)?.type === tx.type,
        t("Pilih kategori yang sesuai jenis transaksi."))
      requireValid(account && tx.date >= account.openingDate, t("Pilih sumber dana dan tanggal setelah atau pada tanggal saldo awal."))
      if (tx.type === 'expense' && tx.pocketId !== undefined) {
        requireValid(account.pockets?.some(pocket => pocket.id === tx.pocketId), t('Kantong pengeluaran tidak ditemukan.'))
      }
      if (tx.type === 'income') {
        if (tx.salaryAllocations !== undefined) {
          const allocations = tx.salaryAllocations
          requireValid(Array.isArray(allocations) && allocations.every(item => item && account.pockets?.some(pocket => pocket.id === item.pocketId)
            && Number.isSafeInteger(item.amountIdr) && item.amountIdr > 0) && unique(allocations.map(item => item.pocketId))
            && sum(allocations.map(item => item.amountIdr)) <= tx.amountIdr, t('Alokasi gaji melebihi pemasukan atau kantong tidak tersedia.'))
        }
        requireValid(tx.tithe === undefined || typeof tx.tithe === 'boolean', t("Pilihan Tithe tidak valid."))
        if (tx.tithe) requireValid(titheAmount(tx.amountIdr) > 0, t("Pemasukan terlalu kecil untuk alokasi Tithe."))
      }
      if (tx.type === 'expense' && (tx.titheIncomeId !== undefined || tx.categoryId === titheCategory.id)) {
        const income = tx.titheIncomeId ? transactions.get(tx.titheIncomeId) : undefined
        const manual = data.manualTithes?.find(row => row.id === tx.titheIncomeId)
        requireValid(((income && isTitheIncome(income) && tx.date >= income.date) || (manual && tx.date >= manual.date)) && tx.categoryId === titheCategory.id,
          t("Pembayaran Tithe harus merujuk alokasi dan tanggal pemasukan yang valid."))
      }
    }
  }
  requireValid(titheAllocations(data.transactions, data.manualTithes).every(row => row.outstanding >= 0), t("Pembayaran Tithe melebihi alokasi."))
  for (const row of data.monthlyBudgets) {
    requireValid(validDate(row.periodStart) && row.periodStart.endsWith('-25'), t("Awal periode harus tanggal 25."))
  }
  for (const row of data.weeklyBudgets) {
    requireValid(validDate(row.weekStart) && weekStart(row.weekStart) === row.weekStart && keyOf(segments, row.segment),
      t("Periode budget mingguan tidak valid."))
  }
  for (const row of [...data.weeklyBudgets, ...data.monthlyBudgets]) {
    requireValid(Number.isSafeInteger(row.limitIdr) && row.limitIdr >= 0
      && categories.get(row.categoryId)?.type === 'expense' && !categories.get(row.categoryId)?.parentId && row.categoryId !== titheCategory.id, t("Limit budget atau kategori tidak valid."))
  }
  requireValid(unique(data.monthlyBudgets.map(row => JSON.stringify([row.periodStart, row.categoryId])))
    && unique(data.weeklyBudgets.map(row => JSON.stringify([row.weekStart, row.segment, row.categoryId]))), t("Terdapat limit ganda."))
  if (data.budgetTransfers !== undefined) {
    const validCategory = (id: string) => id !== titheCategory.id && categories.get(id)?.type === 'expense' && !categories.get(id)?.parentId
    requireValid(Array.isArray(data.budgetTransfers) && data.budgetTransfers.every(row => row && validDate(row.start)
      && (row.segment === undefined ? row.start.endsWith('-25') : keyOf(segments, row.segment) && weekStart(row.start) === row.start)
      && validCategory(row.from) && (row.savings === undefined
        ? row.to !== undefined && row.from !== row.to && validCategory(row.to)
        : row.savings && row.segment === undefined && row.to === undefined && isText(row.savings.accountId) && isText(row.savings.pocketId))
      && Number.isSafeInteger(row.amountIdr) && row.amountIdr > 0), t('Pemindahan jatah tidak valid.'))
    const periods = new Map(data.budgetTransfers.map(row => [JSON.stringify([row.start, row.segment]), row]))
    for (const { start, segment } of periods.values()) {
      const transfers = data.budgetTransfers.filter(row => row.start === start && row.segment === segment)
      requireValid(Number.isSafeInteger(sum(transfers.map(row => row.amountIdr))) &&
        budgetLimits(data, start, segment).every(row => Number.isSafeInteger(row.limitIdr) && row.limitIdr >= 0
          && Number.isSafeInteger((row.originalIdr ?? 0) + sum(transfers.filter(transfer => transfer.to === row.categoryId).map(transfer => transfer.amountIdr)))),
        t('Limit awal terlalu rendah untuk pemindahan jatah yang sudah dibuat.'))
    }
  }
  const absoluteBaseline = sum(data.accounts.map(account => Math.abs(account.openingBalanceIdr)))
  requireValid(Number.isSafeInteger(absoluteBaseline + sum(data.transactions.map(tx => tx.amountIdr))),
    t("Total nominal melebihi batas perhitungan yang aman."))
  return data
}

export function csv(rows: Array<Array<string | number>>) {
  return '\uFEFF' + rows.map(row => row.map(value => {
    if (typeof value === 'number') return String(value)
    const safe = /^[\s]*[=+\-@]|^[\t\r\n]/.test(value) ? "'" + value : value
    return '"' + safe.replaceAll('"', '""') + '"'
  }).join(',')).join('\r\n')
}

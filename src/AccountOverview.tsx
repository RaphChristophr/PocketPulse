import { useEffect, useRef } from 'react'
import { ChevronRight, X } from 'lucide-react'
import { TransactionRow } from './Dashboard'
import { accountTypes, balanceSummary, rupiah, sum, transactionTouchesAccount, type Ledger } from './domain/finance.ts'
import { t } from './domain/language.ts'
import { Empty, Glyph } from './ui'

export function AccountOverview({ data, id, close, openTransaction }: {
  data: Ledger; id: string; close: () => void; openTransaction: (id: string) => void;
}) {
  const dialog = useRef<HTMLDialogElement>(null)
  useEffect(() => {
    const opener = document.activeElement
    const element = dialog.current
    element?.showModal()
    return () => {
      element?.close()
      if (opener instanceof HTMLElement && opener.isConnected) opener.focus()
    }
  }, [])

  const { sources } = balanceSummary(data)
  const account = sources.find(source => source.id === id)
  const pockets = account?.pockets ?? []
  const goalIds = new Set(pockets.map(pocket => pocket.goalId).filter(Boolean))
  const goals = (data.goals ?? []).filter(goal => !goal.archived && goalIds.has(goal.id))
  const history = new URLSearchParams({ akun: id })
  const reconcile = new URLSearchParams({ akun: id, cocokkan: '1' })
  const latest = data.transactions.filter(tx => transactionTouchesAccount(tx, id))
    .sort((left, right) => right.date.localeCompare(left.date)).slice(0, 5)

  return <dialog className="dialog account-overview" ref={dialog} aria-labelledby="account-overview-title"
    onCancel={event => { event.preventDefault(); close() }}>
    <header className="dialog-heading">
      <div className="account-overview-heading">
        {account && <Glyph item={account} />}
        <div><h2 id="account-overview-title">{account?.name ?? t('Sumber dana')}</h2>
          {account && <p className="muted">{t(accountTypes[account.type])}</p>}</div>
      </div>
      <button className="icon-button" type="button" autoFocus onClick={close} aria-label={t('Tutup')}><X size={22} aria-hidden="true" /></button>
    </header>
    {account ? <div className="account-overview-body">
      <section className="panel account-overview-balance" aria-label={t('Saldo total')}>
        <dl>
          <div className="overview-balance-total"><dt>{t('Saldo total')}</dt><dd>{rupiah(account.balance)}</dd></div>
          <div><dt>{t('Dana Bebas')}</dt><dd>{rupiah(account.available)}</dd></div>
          <div><dt>{t('Dana disisihkan')}</dt><dd>{rupiah(account.reserved)}</dd></div>
        </dl>
        <a className="button secondary" href={`#riwayat?${reconcile}`}>{t('Cocokkan saldo')}</a>
      </section>

      <section aria-labelledby="overview-pockets">
        <div className="panel-heading"><h3 id="overview-pockets">{t('Kantong dana')}</h3>
          <a className="button secondary" href={`#goals?${new URLSearchParams({ tambahKantong: id })}`}>{t('Tambah kantong')}</a>
        </div>
        {pockets.length ? <ul className="account-overview-pockets">
          {pockets.map(pocket => <li key={pocket.id}><span>{pocket.name}</span><strong>{rupiah(pocket.amountIdr)}</strong></li>)}
        </ul> : <p className="muted">{!account.pockets && account.isSavings
          ? t('Seluruh saldo rekening ini masih disisihkan.') : t('Belum ada kantong dana.')}</p>}
      </section>

      {goals.length > 0 && <section aria-labelledby="overview-goals">
        <div className="panel-heading"><h3 id="overview-goals">Goals</h3></div>
        {goals.map(goal => {
          const forGoal = (list: typeof pockets) => sum(list.filter(pocket => pocket.goalId === goal.id).map(pocket => pocket.amountIdr))
          return <a className="panel overview-goal" href={`#goals?${new URLSearchParams({ tujuan: goal.id })}`} key={goal.id}>
            <span><strong>{goal.name}</strong><ChevronRight size={17} aria-hidden="true" /></span>
            <dl>
              <div><dt>{t('Kontribusi dari rekening ini')}</dt><dd>{rupiah(forGoal(pockets))}</dd></div>
              <div><dt>{t('Total terkumpul')}</dt><dd>{rupiah(forGoal(sources.flatMap(source => source.pockets ?? [])))}</dd></div>
              <div><dt>{t('Target')}</dt><dd>{rupiah(goal.targetIdr)}</dd></div>
            </dl>
          </a>
        })}
      </section>}

      <section aria-labelledby="overview-transactions">
        <div className="panel-heading"><h3 id="overview-transactions">{t('Transaksi terbaru')}</h3></div>
        {latest.length ? latest.map(tx => <TransactionRow key={tx.id} tx={tx} data={data} accountId={id} onClick={() => openTransaction(tx.id)} />)
          : <Empty>{t('Belum ada transaksi untuk rekening ini.')}</Empty>}
        <a className="button secondary overview-history-link" href={`#riwayat?${history}`}>{t('Lihat semua transaksi')}</a>
      </section>
    </div> : <div className="account-overview-body"><Empty>{t('Sumber dana tidak ditemukan.')}</Empty></div>}
  </dialog>
}

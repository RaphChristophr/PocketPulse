import { ArrowLeft, ChevronRight } from 'lucide-react'
import { accountTypes, balanceSummary, rupiah, sum, type Ledger } from './domain/finance.ts'
import { getLocale, t } from './domain/language.ts'
import { Empty, Glyph } from './ui'
import './fund-balances.css'

type Source = ReturnType<typeof balanceSummary>['sources'][number]

export function BalanceBreakdown({ available, reserved }: Pick<Source, 'available' | 'reserved'>) {
  return <dl className="fund-breakdown">
    <div><dt>{t('Dana Bebas')}</dt><dd>{rupiah(available)}</dd></div>
    <div><dt>{t('Dana disisihkan')}</dt><dd>{rupiah(reserved)}</dd></div>
  </dl>
}

export function FundSources({ data }: { data: Ledger }) {
  const { sources, total, available, reserved } = balanceSummary(data)
  const sorted = sources.sort((left, right) => right.balance - left.balance)
  const positive = sorted.filter(source => source.balance > 0)
  const zero = sorted.filter(source => source.balance === 0)
  const negative = sorted.filter(source => source.balance < 0)
  const positiveTotal = sum(positive.map(source => source.balance))
  const percent = new Intl.NumberFormat(getLocale(), { style: 'percent', maximumFractionDigits: 1 })

  function rows(accounts: Source[]) {
    return <ul className="fund-list">{accounts.map(source => {
      const share = source.balance > 0 ? source.balance / positiveTotal : 0
      return <li key={source.id}>
        <a className="fund-source-row" data-color={source.colorKey}
          href={`#sumber-dana?${new URLSearchParams({ akun: source.id })}`}>
          <Glyph item={source} />
          <span className="fund-source-name"><strong>{source.name}</strong><small>{t(accountTypes[source.type])}</small></span>
          <span className="fund-source-value"><strong>{rupiah(source.balance)}</strong>
            {share > 0 && <small>{share < 0.001 ? `<${percent.format(0.001)}` : percent.format(share)}</small>}
          </span>
          <ChevronRight size={16} aria-hidden="true" />
          {share > 0 && <span className="fund-meter" aria-hidden="true"><i style={{ inlineSize: `${share * 100}%` }} /></span>}
        </a>
      </li>
    })}</ul>
  }

  return <div className="fund-page">
    <div className="fund-page-heading">
      <a href="#ringkasan" className="text-button"><ArrowLeft size={17} aria-hidden="true" />{t('Ringkasan')}</a>
      <h1 id="fund-title" tabIndex={-1}>{t('Sumber dana')}</h1>
    </div>
    <section className="panel fund-total" aria-labelledby="fund-total-heading">
      <h2 id="fund-total-heading">{t('Saldo bersih')}</h2>
      <p>{rupiah(total)}</p>
      <BalanceBreakdown available={available} reserved={reserved} />
    </section>
    {sources.length ? <section className="panel fund-composition" aria-labelledby="fund-composition-heading">
      <h2 id="fund-composition-heading">{t('Komposisi saldo')}</h2>
      {positive.length > 0 && <>
        <p className="muted">{t(negative.length ? '% dari saldo positif' : '% dari total saldo')}</p>
        {rows(positive)}
      </>}
      {zero.length > 0 && <><h3>{t('Saldo nol')}</h3>{rows(zero)}</>}
      {negative.length > 0 && <><h3>{t('Saldo negatif')}</h3>{rows(negative)}</>}
    </section> : <Empty>{t('Belum ada sumber dana. Tambahkan akun dari Pengaturan.')}</Empty>}
  </div>
}

export function PocketRows({ source, goals, edit, busy }: {
  source: Source; goals: NonNullable<Ledger['goals']>; edit?: (pocket: NonNullable<Source['pockets']>[number]) => void; busy?: boolean;
}) {
  return <ul className="fund-list">{source.pockets?.map(pocket => {
    const goal = goals.find(item => item.id === pocket.goalId)
    const label = `${t('Edit kantong')} ${pocket.name}`
    const content = <>
      <span className="fund-source-name"><strong>{pocket.name}</strong>{goal && <small>{goal.name}</small>}</span>
      <strong className="fund-source-value">{rupiah(pocket.amountIdr)}</strong>
      <ChevronRight size={16} aria-hidden="true" />
    </>
    return <li key={pocket.id}>{edit
      ? <button type="button" className="fund-pocket-row" aria-label={label} disabled={busy} onClick={() => edit(pocket)}>{content}</button>
      : <a className="fund-pocket-row" aria-label={label}
          href={`#goals?${new URLSearchParams({ akunKantong: source.id, editKantong: pocket.id })}`}>{content}</a>}</li>
  })}</ul>
}

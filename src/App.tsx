import { t } from './domain/language.ts'
import { useCallback, useEffect, useRef, useState, type TouchEvent } from 'react'
import { Activity, ArrowLeftRight, ChartNoAxesColumn, ChevronRight, CircleCheck, ClipboardList, CloudOff, House, Plus, Settings as SettingsIcon, Target, X } from 'lucide-react'
import { Dashboard } from './Dashboard'
import { AccountOverview } from './AccountOverview'
import { FundSources } from './FundSources'
import { Cashflow } from './Cashflow'
import { Goals } from './Goals'
import { EditorDialog, type Change, type Editor } from './Editors'
import { Budgets, History } from './Pages'
import { Tithe } from './Tithe'
import { Settings } from './Settings'
import { demoLedger } from './domain/demo.ts'
import { budgetRows, emptyLedger, periodEnd, periodStart, rangeLabel, rupiah, segmentFor, segments, today, weekStart, type Ledger, type Segment, type Transaction } from './domain/finance.ts'
import { type CloudAccount } from './storage/cloud.ts'
import { readLedger, updateLedger } from './storage/ledger.ts'
import type { Pwa } from './usePwa'
import { useCloudSync } from './useCloudSync'

const routes = [
  { id: 'ringkasan', name: 'Ringkasan', icon: House },
  { id: 'cashflow', name: 'Cashflow', icon: ChartNoAxesColumn },
  { id: 'budget', name: 'Budget', icon: ClipboardList },
  { id: 'goals', name: 'Goals', icon: Target },
  { id: 'pengaturan', name: 'Pengaturan', icon: SettingsIcon },
  { id: 'riwayat', name: 'Riwayat', icon: ArrowLeftRight },
] as const
const swipeRoutes = routes.filter(item => item.id !== 'riwayat').map(item => item.id)

function getRoute() {
  const [path = '', search = ''] = window.location.hash.slice(1).split('?')
  const screen: typeof routes[number]['id'] | 'sumber-dana' = path === 'insight' ? 'cashflow' : path === 'sumber-dana' ? 'sumber-dana' : routes.find(item => item.id === path)?.id ?? 'ringkasan'
  return { screen, filters: new URLSearchParams(search) }
}

export function App({ account, pwa, demoWorkspace = false, onAuth }: {
  account?: CloudAccount; pwa: Pwa; demoWorkspace?: boolean; onAuth?: (view: 'login' | 'signup') => void;
}) {
  const storageKey = account ? `cloud:${account.id}` : demoWorkspace ? 'demo' : 'primary'
  const content = useRef<HTMLElement>(null)
  const previousLocation = useRef('')
  const guestOpened = Boolean(onAuth)
  const { install, installed, readyOffline, refresh } = pwa
  const [day, setDay] = useState(today)
  const activeDay = useRef(day)
  const [data, setData] = useState<Ledger | null>(null)
  const [storageError, setStorageError] = useState(false)
  const [route, setRoute] = useState(getRoute)
  const titheOpen = route.screen === 'budget' && route.filters.get('bagian') === 'tithe'
  const titheFromSettings = route.filters.get('asal') === 'pengaturan'
  useEffect(() => {
    if (!data || titheOpen || !previousLocation.current.startsWith('#budget?bagian=tithe')) return
    const target = route.screen === 'budget' ? 'budget-tithe-link'
      : route.screen === 'pengaturan' && route.filters.get('bagian') === 'tithe' ? 'settings-tithe-link' : ''
    if (target) document.getElementById(target)?.focus({ preventScroll: true })
  }, [route, Boolean(data), titheOpen])
  const overviewId = route.screen === 'ringkasan' || route.screen === 'sumber-dana' ? route.filters.get('akun') : null
  useEffect(() => {
    if (route.screen === 'sumber-dana' && !overviewId && data) {
      document.getElementById('fund-title')?.focus({ preventScroll: true })
    }
  }, [route.screen, Boolean(data)])
  const [composeRequested, requestCompose] = useState(() => window.location.hash === '#catat')
  const [period, setPeriod] = useState(() => periodStart(day))
  const [week, setWeek] = useState(() => weekStart(day))
  const [mode, setMode] = useState<'weekly' | 'monthly'>('weekly')
  const [editor, setEditor] = useState<Editor | null>(null)
  const [toast, setToast] = useState<{ message: string; details?: string[]; transaction?: Transaction } | null>(null)
  const swipe = useRef<{ x: number; y: number; screen: ReturnType<typeof getRoute>['screen'] }>(null)
  const [online, setOnline] = useState(navigator.onLine)
  const notify = useCallback((message: string) => setToast({ message }), [])

  useEffect(() => {
    if (guestOpened) content.current?.focus()
  }, [guestOpened])

  useEffect(() => {
    readLedger(storageKey).then(stored => setData(stored ?? (account ? emptyLedger() : demoLedger(today())))).catch(() => setStorageError(true))
    function onHash(event: HashChangeEvent) {
      if (window.location.hash === '#catat') requestCompose(true)
      const next = getRoute()
      setRoute(next)
      const previousHash = new URL(event.oldURL).hash || '#ringkasan'
      previousLocation.current = previousHash
      const previousPath = previousHash.split('?')[0]
      if (previousPath !== `#${next.screen}` || (next.screen !== 'ringkasan' && next.screen !== 'sumber-dana')) window.scrollTo(0, 0)
    }
    function syncNetwork() { setOnline(navigator.onLine) }
    function refreshDate() {
      const current = today()
      const previous = activeDay.current
      if (current === previous) return
      activeDay.current = current
      setDay(current)
      setPeriod(value => value === periodStart(previous) ? periodStart(current) : value)
      setWeek(value => value === weekStart(previous) ? weekStart(current) : value)
    }
    window.addEventListener('hashchange', onHash)
    window.addEventListener('online', syncNetwork)
    window.addEventListener('offline', syncNetwork)
    window.addEventListener('focus', refreshDate)
    const timer = window.setInterval(refreshDate, 30_000)
    return () => {
      clearInterval(timer)
      window.removeEventListener('hashchange', onHash)
      window.removeEventListener('online', syncNetwork)
      window.removeEventListener('offline', syncNetwork)
      window.removeEventListener('focus', refreshDate)
    }
  }, [account?.id, storageKey])

  useEffect(() => {
    if (!toast || toast.transaction) return
    const timer = window.setTimeout(() => setToast(null), 5000)
    return () => clearTimeout(timer)
  }, [toast])

  function navigate(path: string) {
    window.location.hash = path
  }
  function setHistoryFilters(filters: URLSearchParams) {
    const query = filters.toString()
    window.history.replaceState(window.history.state, '', query ? `#riwayat?${query}` : '#riwayat')
    setRoute(getRoute())
  }
  function beginSwipe(event: TouchEvent<HTMLElement>) {
    swipe.current = null
    const touch = event.touches[0]
    if (!data || editor || !swipeRoutes.some(screen => screen === route.screen) || event.touches.length !== 1
      || !window.matchMedia('(max-width: 760px)').matches
      || touch.clientX < 24 || touch.clientX > window.innerWidth - 24
      || (event.target instanceof Element && event.target.closest('a, button, input, select, textarea, summary, label, [contenteditable], [data-no-swipe]'))) return
    swipe.current = { x: touch.clientX, y: touch.clientY, screen: route.screen }
  }
  function trackSwipe(event: TouchEvent<HTMLElement>) {
    if (!swipe.current) return
    const touch = event.touches[0]
    if (event.touches.length !== 1 || (Math.abs(touch.clientY - swipe.current.y) > 24
      && Math.abs(touch.clientY - swipe.current.y) > Math.abs(touch.clientX - swipe.current.x))) swipe.current = null
  }
  function finishSwipe(event: TouchEvent<HTMLElement>) {
    const start = swipe.current
    swipe.current = null
    const touch = event.changedTouches[0]
    if (!start || !touch || start.screen !== route.screen || !swipeRoutes.some(screen => screen === start.screen)
      || editor || window.getSelection()?.toString()) return
    const dx = touch.clientX - start.x
    const dy = touch.clientY - start.y
    if (Math.abs(dx) < 72 || Math.abs(dx) < 1.5 * Math.abs(dy)) return
    const target = swipeRoutes[swipeRoutes.findIndex(screen => screen === start.screen) + (dx < 0 ? 1 : -1)]
    if (target) navigate(target)
  }
  function drillDown(category: string, start: string, end: string, segment?: Segment) {
    const params = new URLSearchParams({ dari: start, sampai: end })
    if (category) params.set('kategori', category)
    else params.set('jenis', 'expense')
    if (segment) params.set('bagian', segment)
    navigate(`riwayat?${params}`)
  }
  async function save(change: Change) {
    if (!data) throw new Error(t("Data masih dimuat."))
    const updated = await updateLedger(data, change, storageKey)
    setData(updated)
    return updated
  }
  async function startPersonal() {
    if (!window.confirm(t('Ganti data contoh dengan ruang pencatatan kosong?'))) return
    try {
      await save(latest => latest.demo ? emptyLedger() : latest)
      notify(t('Ruang pribadi siap. Tambahkan sumber dana pertamamu.'))
      content.current?.focus({ preventScroll: true })
    } catch (error) {
      notify(error instanceof Error ? error.message : t('Ruang pribadi gagal dibuat.'))
    }
  }
  const cloudSync = useCloudSync({ ownerId: account?.id, storageKey, data, save, online, paused: Boolean(editor) })
  function openTransaction(tx?: Transaction) {
    setToast(null)
    if (!tx && data && !data.accounts.length) {
      navigate('pengaturan')
      setEditor({ kind: 'account' })
      return
    }
    setEditor({ kind: 'transaction', item: tx })
  }
  useEffect(() => {
    if (!data || !composeRequested || editor) return
    requestCompose(false)
    if (window.location.hash === '#catat') window.history.replaceState(null, '', '#ringkasan')
    if (!data.accounts.length) {
      window.location.hash = 'pengaturan'
      setEditor({ kind: 'account' })
    } else setEditor({ kind: 'transaction' })
  }, [data, composeRequested, editor])

  function onSaved(message: string, tx?: Transaction, updated?: Ledger) {
    setEditor(null)
    if (!tx || tx.type !== 'expense' || !updated) return setToast({ message, transaction: tx })
    const month = periodStart(tx.date)
    const segment = segmentFor(tx.date)
    const budgetCategory = updated.categories.find(item => item.id === tx.categoryId)?.parentId ?? tx.categoryId
    const weekRow = budgetRows(updated, weekStart(tx.date), segment).find(row => row.categoryId === budgetCategory)
    const monthRow = budgetRows(updated, month).find(row => row.categoryId === budgetCategory)
    const remaining = (row: { limitIdr: number; spent: number }) =>
      row.limitIdr >= row.spent ? t("Sisa {amount}", { amount: rupiah(row.limitIdr - row.spent) }) : t("Lewat {amount}", { amount: rupiah(row.spent - row.limitIdr) })
    const details = [
      weekRow ? `${t(segments[segment])}: ${remaining(weekRow)}` : '',
      monthRow ? `${rangeLabel(month, periodEnd(month))}: ${remaining(monthRow)}` : '',
    ].filter(Boolean)
    setToast({ message, details, transaction: tx })
  }
  const startInstall = install ? () => { void install().catch(() => notify(t("Buka menu browser untuk memasang PocketPulse."))) } : undefined
  return <div className="app-shell">
    <aside className="sidebar">
      <a className="brand" href="#ringkasan"><span className="brand-mark"><Activity size={22} strokeWidth={2.35} /></span><span>PocketPulse</span></a>
      <div className="main-nav-shell">
        <nav className="main-nav" aria-label={t("Navigasi utama")}>{routes.map(({ id, name, icon: Symbol }) =>
          <a key={id} className={`nav-${id}`} href={`#${id}`} aria-label={t(name)} aria-current={route.screen === id || (route.screen === 'sumber-dana' && id === 'ringkasan') ? 'page' : undefined}>
            <Symbol size={21} strokeWidth={1.8} aria-hidden="true" /><span>{t(name)}</span>
          </a>)}</nav>
        {data && <button type="button" className="quick-add" aria-label={t("Catat transaksi")} onClick={() => openTransaction()}><Plus size={25} aria-hidden="true" /></button>}
      </div>
      <div className="sidebar-bottom">
        {data?.demo && <button className="workspace-label" onClick={() => navigate('pengaturan')}><span className="avatar">P</span><span><strong>{t("Ruang contoh")}</strong><small>{t("Data demo")}</small></span><ChevronRight size={15} /></button>}
        {!data?.demo && <div className="workspace-label"><span className="avatar">P</span><span><strong>{t("Ruang pribadi")}</strong><small>{account ? t("Profil akun") : t("Perangkat ini")}</small></span></div>}
      </div>
    </aside>
    <div className="workspace" data-screen={data ? route.screen : undefined}>
      <header className="topbar">
        <a className="brand mobile-brand" href="#ringkasan"><span className="brand-mark"><Activity size={19} strokeWidth={2.35} /></span><span>PocketPulse</span></a>
        <span className="desktop-breadcrumb">{t("Keuangan pribadi")} <ChevronRight size={14} /> <strong>{t(route.screen === 'sumber-dana' ? 'Sumber dana' : routes.find(item => item.id === route.screen)?.name ?? '')}</strong></span>
        <div className="header-meta">
          {!online ? <span className="connection"><CloudOff size={16} /> Offline</span> : readyOffline && <span className="connection desktop-status"><CircleCheck size={16} /> {t("Siap offline")}</span>}
          {data?.demo && <button className="demo-chip" onClick={() => navigate('pengaturan')}>{t("Data contoh")}</button>}
        </div>
      </header>
      <main className="content" ref={content} tabIndex={-1} onTouchStart={beginSwipe} onTouchMove={trackSwipe} onTouchEnd={finishSwipe}
        onTouchCancel={() => { swipe.current = null }}>
        {refresh && <div className="update-notice"><span>{t("Versi baru tersedia.")}</span><button className="text-button" onClick={refresh} disabled={Boolean(editor)}>{t("Muat ulang")}</button></div>}
        {!data && <section className="panel loading-panel"><h1>PocketPulse</h1><p>{storageError ? t("Penyimpanan perangkat gagal dibuka.") : t("Memuat catatan keuangan…")}</p>
          {storageError && <button className="button secondary" onClick={() => window.location.reload()}>{t("Coba lagi")}</button>}</section>}
        {data && !account && (route.screen === 'ringkasan' && !overviewId) &&
          <section className="guest-notice" aria-labelledby="guest-title">
            <div>
              <h2 id="guest-title">{t(data.demo ? 'Kamu sedang mencoba demo' : 'Catatan lokal')}</h2>
              <p>{t(data.demo ? 'Demo berisi data contoh. Perubahan demo tersimpan di browser ini.' : 'Catatan ini tersimpan di browser ini. Gunakan backup JSON untuk memindahkannya.')}</p>
              {onAuth && <p>{t('Gunakan akun jika ingin menyinkronkan catatan antarperangkat.')}</p>}
            </div>
            <div className="guest-actions">
              {data.demo && !demoWorkspace &&
                <button className="button primary" onClick={() => void startPersonal()}>{t('Mulai ruang pribadi')}</button>}
              {onAuth && <>
                <button className="button secondary" onClick={() => onAuth('signup')}>{t('Buat akun')}</button>
                <button className="button secondary" onClick={() => onAuth('login')}>{t('Masuk')}</button>
              </>}
              {!demoWorkspace && <a className="button secondary" href="#pengaturan?bagian=backup">{t('Data dan backup')}</a>}
            </div>
          </section>}
        {data && route.screen === 'ringkasan' && <Dashboard data={data} day={day} period={period} setPeriod={setPeriod}
          save={save} notify={notify}
          initials={account?.email.slice(0, 1).toUpperCase()} reminders={Boolean(account)} openTransaction={openTransaction} drillDown={drillDown} />}
        {data && route.screen === 'sumber-dana' && <FundSources data={data} />}
        {data && route.screen === 'cashflow' && <Cashflow data={data} day={day} filters={route.filters}
          setPeriod={(mode, date) => {
            const filters = new URLSearchParams({ periode: mode })
            if (date) filters.set('tanggal', date)
            navigate(`cashflow?${filters}`)
          }} drillDown={drillDown} />}
        {data && route.screen === 'riwayat' && <History data={data} day={day} save={save} notify={notify} filters={route.filters} setFilters={setHistoryFilters}
          edit={item => {
            if (item.kind !== 'transaction' || item.expenseAccountId || !item.item) {
              if (item.kind === 'transaction' && !item.expenseAccountId) openTransaction()
              else { setToast(null); setEditor(item) }
              return
            }
            setToast(null)
            setEditor({ ...item, onDuplicate: tx => setEditor({ kind: 'transaction', duplicate: tx }) })
          }} />}
        {data && titheOpen && <Tithe data={data} period={period} edit={setEditor} fromSettings={titheFromSettings} onBack={() => {
          const target = titheFromSettings ? '#pengaturan?bagian=tithe' : '#budget'
          if (previousLocation.current === target) window.history.back()
          else {
            previousLocation.current = window.location.hash
            window.history.replaceState(window.history.state, '', target)
            setRoute(getRoute())
            window.scrollTo(0, 0)
          }
        }} />}
        {data && route.screen === 'budget' && <div hidden={titheOpen}><Budgets data={data} day={day} week={week} period={period} setWeek={setWeek} setPeriod={setPeriod} mode={mode} setMode={setMode}
          edit={setEditor} save={save} notify={notify} drillDown={drillDown} /></div>}
        {data && route.screen === 'goals' && <Goals data={data} day={day} save={save} notify={notify}
          goalId={route.filters.get('tujuan')} addPocketAccount={route.filters.get('tambahKantong') ?? route.filters.get('akunKantong')} editPocketId={route.filters.get('editKantong')} />}
        {data && route.screen === 'pengaturan' && <Settings data={data} save={save} edit={setEditor} notify={notify} install={startInstall} installed={installed}
          account={account} cloudSync={cloudSync} demoWorkspace={demoWorkspace} startPersonal={startPersonal} onAuth={onAuth} online={online}
          section={route.filters.get('bagian')} closeSection={() => {
            window.history.replaceState(window.history.state, '', '#pengaturan')
            setRoute(getRoute())
            window.scrollTo(0, 0)
          }} />}
      </main>
    </div>
    {overviewId && data && !editor && <AccountOverview key={overviewId} data={data} id={overviewId}
      close={() => {
        const parent = `#${route.screen}`
        if (previousLocation.current === parent) {
          window.history.back()
          return
        }
        window.history.replaceState(window.history.state, '', parent)
        setRoute(getRoute())
      }} openTransaction={id => navigate(`riwayat?${new URLSearchParams({ akun: overviewId, transaksi: id })}`)} />}
    {editor && data && <EditorDialog key={editor.kind === 'transaction' && editor.duplicate ? 'duplicate' : editor.kind}
      editor={editor} data={data} day={day} save={save} onSaved={onSaved} close={() => setEditor(null)} />}
    {toast && <div className="toast" data-transaction={Boolean(toast.transaction)}>
      <div className="toast-body">
        <div role="status">
          <strong>{toast.message}</strong>
          {toast.transaction && <p className="save-status"><CircleCheck size={16} aria-hidden="true" />
            {t(cloudSync.isTransactionSynced(toast.transaction) ? "Sudah tersinkron" : "Tersimpan di perangkat")}</p>}
          {toast.details?.map(detail => <p key={detail}>{detail}</p>)}
        </div>
        {toast.transaction && <a className="text-button" href={`#riwayat?${new URLSearchParams({ transaksi: toast.transaction.id })}`}
          onClick={event => {
            if (window.location.hash === event.currentTarget.hash) document.getElementById('history-title')?.focus({ preventScroll: true })
            setToast(null)
          }}>{t("Lihat di Riwayat")}</a>}
      </div>
      <button className="icon-button" onClick={() => setToast(null)} aria-label={t("Tutup pemberitahuan")}><X size={19} aria-hidden="true" /></button>
    </div>}
  </div>
}

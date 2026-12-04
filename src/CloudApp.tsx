import { getLanguage, subscribeLanguage, t } from './domain/language.ts'
import { useEffect, useRef, useState, useSyncExternalStore, type FormEvent } from 'react'
import { Activity } from 'lucide-react'
import { App } from './App'
import { cloudMisconfigured, supabase, type CloudAccount } from './storage/cloud.ts'
import { readLedger } from './storage/ledger.ts'
import { usePwa } from './usePwa'

type View = 'login' | 'signup' | 'forgot' | 'recover'
const recoveryKey = 'pocketpulse.recovery-owner'
const recoveryRequest = () => new URLSearchParams(window.location.search).get('auth') === 'reset'
function authUrl(recover = false) {
  const url = new URL(window.location.pathname, window.location.origin)
  if (recover) url.searchParams.set('auth', 'reset')
  return url.href
}
function callbackFailed() {
  return [window.location.search, window.location.hash].some(value => new URLSearchParams(value.slice(1)).has('error'))
}

export function CloudApp() {
  const language = useSyncExternalStore(subscribeLanguage, getLanguage)
  useEffect(() => {
    document.documentElement.lang = language
    document.title = `PocketPulse | ${t('Keuangan pribadi')}`
  }, [language])
  const pwa = usePwa()
  const [account, setAccount] = useState<CloudAccount | null | undefined>(supabase ? undefined : null)
  const [view, setView] = useState<View>(() => recoveryRequest() ? 'recover' : 'login')
  const [guest, setGuest] = useState<'demo' | 'local' | null>(null)
  const [hasLocalLedger, setHasLocalLedger] = useState(false)
  const authHeading = useRef<HTMLHeadingElement>(null)
  const focusAuth = useRef(false)
  const [recoveryOwner, setRecoveryOwner] = useState(() => recoveryRequest() ? sessionStorage.getItem(recoveryKey) : null)
  const recoverable = Boolean(account && recoveryOwner === account.id)
  const [email, setEmail] = useState('')
  const [busy, setBusy] = useState(false)
  const pending = useRef(false)
  const [error, setError] = useState(() => callbackFailed() ? 'Tautan masuk gagal atau kedaluwarsa. Coba lagi.' : '')
  const [notice, setNotice] = useState('')
  const [installError, setInstallError] = useState(false)
  useEffect(() => {
    if (!supabase) return
    if (callbackFailed()) window.history.replaceState(window.history.state, '', window.location.pathname)
    const resume = (event: PageTransitionEvent) => {
      if (event.persisted) {
        pending.current = false
        setBusy(false)
      }
    }
    window.addEventListener('pageshow', resume)
    const { data: { subscription } } = supabase.auth.onAuthStateChange((event, session) => {
      const user = session?.user
      setAccount(user ? { id: user.id, email: user.email ?? '' } : null)
      if (user) setGuest(null)
      if (event === 'PASSWORD_RECOVERY' && user) {
        sessionStorage.setItem(recoveryKey, user.id)
        setRecoveryOwner(user.id)
        setView('recover')
      }
      if (event === 'SIGNED_OUT') {
        sessionStorage.removeItem(recoveryKey)
        setRecoveryOwner(null)
      }
    })
    return () => {
      subscription.unsubscribe()
      window.removeEventListener('pageshow', resume)
    }
  }, [])
  useEffect(() => {
    if (!supabase || account !== null || guest) return
    let active = true
    void readLedger().then(ledger => {
      if (active) setHasLocalLedger(Boolean(ledger))
    }).catch(() => { if (active) setHasLocalLedger(false) })
    return () => { active = false }
  }, [account, guest])
  useEffect(() => {
    if (focusAuth.current && authHeading.current) {
      authHeading.current.focus()
      focusAuth.current = false
    }
  }, [guest, view])
  if (!supabase && !cloudMisconfigured) return <App pwa={pwa} />
  if (account && view !== 'recover') return <App key={account.id} account={account} pwa={pwa} />
  if (account === null && guest && view !== 'recover') return <App key={guest} pwa={pwa} demoWorkspace={guest === 'demo'}
    onAuth={next => {
      resetWorkspaceRoute()
      focusAuth.current = true
      switchView(next)
      setGuest(null)
    }} />

  function resetWorkspaceRoute() {
    window.history.replaceState(window.history.state, '', '#ringkasan')
    window.scrollTo(0, 0)
  }
  function openGuest(next: 'demo' | 'local') {
    resetWorkspaceRoute()
    setGuest(next)
  }

  function switchView(next: View) {
    setError('')
    setNotice('')
    setView(next)
  }
  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (!supabase || pending.current) return
    const form = new FormData(event.currentTarget)
    const password = String(form.get('password') ?? '')
    const cleanEmail = email.trim()
    if (view === 'recover' && password !== form.get('confirm')) {
      setError('Kedua kata sandi harus sama.')
      return
    }
    pending.current = true
    setBusy(true)
    setError('')
    setNotice('')
    try {
      if (view === 'signup') {
        const { error: failure } = await supabase.auth.signUp({ email: cleanEmail, password, options: { emailRedirectTo: authUrl() } })
        if (failure) throw failure
        setView('login')
        setNotice('Periksa email untuk memverifikasi akun. Setelah itu, kamu bisa masuk.')
      } else if (view === 'forgot') {
        const { error: failure } = await supabase.auth.resetPasswordForEmail(cleanEmail, { redirectTo: authUrl(true) })
        if (failure) throw failure
        setNotice('Jika email terdaftar, tautan pengaturan ulang akan dikirim.')
      } else if (view === 'recover') {
        if (!recoverable) return
        const { error: failure } = await supabase.auth.updateUser({ password })
        if (failure) throw failure
        sessionStorage.removeItem(recoveryKey)
        setRecoveryOwner(null)
        window.history.replaceState(window.history.state, '', window.location.pathname)
        setView('login')
      } else {
        const { error: failure } = await supabase.auth.signInWithPassword({ email: cleanEmail, password })
        if (failure) throw failure
      }
    } catch {
      setError(view === 'login' ? 'Login gagal. Periksa email, kata sandi, dan koneksi.'
        : view === 'signup' ? 'Pendaftaran gagal. Periksa email dan kata sandi, lalu coba lagi.'
        : view === 'forgot' ? 'Tautan belum dikirim. Coba lagi nanti.' : 'Kata sandi gagal diperbarui. Coba lagi atau minta tautan baru.')
    } finally { pending.current = false; setBusy(false) }
  }
  async function google() {
    if (!supabase || pending.current) return
    pending.current = true
    setBusy(true)
    setError('')
    try {
      const { data, error: failure } = await supabase.auth.signInWithOAuth({
        provider: 'google', options: { redirectTo: authUrl(), skipBrowserRedirect: true },
      })
      if (failure || !data.url) throw failure
      window.location.assign(data.url)
    } catch {
      setError('Google belum bisa digunakan. Coba lagi atau masuk lewat email.')
      setBusy(false)
      pending.current = false
    }
  }

  async function returnToLogin() {
    if (view === 'recover' && recoverable && supabase) {
      setBusy(true)
      const { error: failure } = await supabase.auth.signOut({ scope: 'local' })
      setBusy(false)
      if (failure) { setError('Sesi pemulihan belum bisa ditutup. Coba lagi.'); return }
    }
    if (view === 'recover') window.history.replaceState(window.history.state, '', window.location.pathname)
    switchView('login')
  }

  const title = view === 'signup' ? 'Buat akun' : view === 'forgot' ? 'Lupa kata sandi'
    : view === 'recover' ? 'Atur kata sandi baru' : 'Masuk ke PocketPulse'
  const canSubmit = view !== 'recover' || recoverable
  return <main className="cloud-login">
    <div className="panel">
      <div className="brand"><span className="brand-mark"><Activity size={22} /></span><span>PocketPulse</span></div>
      {cloudMisconfigured ? <><h1>{t("Konfigurasi belum lengkap")}</h1><p>{t("Isi URL Supabase dan publishable key untuk mengaktifkan login.")}</p></>
        : account === undefined ? <p>{t("Memuat sesi…")}</p> : <>
          <h1 ref={authHeading} tabIndex={-1}>{t(title)}</h1>
          {(view === 'login' || view === 'signup') && <p className="muted">{t('Simpan catatanmu ke akun dan sinkronkan saat online.')}</p>}
          {view === 'recover' && !recoverable && <p>{t('Tautan pemulihan tidak berlaku. Minta tautan baru.')}</p>}
          {canSubmit && <form className="fields" onSubmit={submit} key={view}>
            {view !== 'recover' && <label className="field"><span>Email</span><input type="email" autoComplete="username" required
              value={email} onChange={event => setEmail(event.target.value)} /></label>}
            {view !== 'forgot' && <label className="field"><span>{t("Kata sandi")}</span><input type="password" name="password" required
              minLength={view === 'login' ? undefined : 8} autoComplete={view === 'login' ? 'current-password' : 'new-password'} /></label>}
            {view === 'recover' && <label className="field"><span>{t('Ulangi kata sandi')}</span>
              <input type="password" name="confirm" autoComplete="new-password" minLength={8} required /></label>}
            <button className="button primary" disabled={busy} type="submit">
              {t(busy ? 'Sedang memproses…' : view === 'login' ? 'Masuk' : view === 'signup' ? 'Buat akun' : view === 'forgot' ? 'Kirim tautan' : 'Simpan kata sandi')}
            </button>
          </form>}
          {error && <p className="form-error" role="alert">{t(error)}</p>}
          {notice && <p className="auth-notice" role="status">{t(notice)}</p>}
          {(view === 'login' || view === 'signup') && <button className="button secondary cloud-actions" type="button" disabled={busy} onClick={() => void google()}>
            {t('Lanjutkan dengan Google')}</button>}
          <div className="auth-actions">
            {view === 'login' ? <>
              <button className="text-button" disabled={busy} onClick={() => switchView('signup')}>{t('Buat akun')}</button>
              <button className="text-button" disabled={busy} onClick={() => switchView('forgot')}>{t('Lupa kata sandi')}</button>
            </> : <button className="text-button" disabled={busy} onClick={() => void returnToLogin()}>{t('Kembali ke masuk')}</button>}
          </div>
          {(view === 'login' || view === 'signup') && <div className="auth-guest-actions">
            <button className="button secondary" type="button" disabled={busy} onClick={() => openGuest('demo')}>{t('Coba demo')}</button>
            {hasLocalLedger && <button className="text-button" type="button" disabled={busy} onClick={() => openGuest('local')}>{t('Buka catatan lokal')}</button>}
          </div>}
          {view === 'login' && pwa.install && !pwa.installed && <button className="button secondary cloud-actions" onClick={() => {
            void pwa.install?.().catch(() => setInstallError(true))
          }}>{t("Pasang PocketPulse")}</button>}
          {installError && <p className="muted cloud-actions" role="status">{t("Buka menu browser untuk memasang PocketPulse.")}</p>}
        </>}
    </div>
  </main>
}

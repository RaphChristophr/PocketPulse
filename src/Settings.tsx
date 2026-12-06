import { getLanguage, setLanguage, t } from './domain/language.ts'
import { useEffect, useRef, useState } from 'react'
import { Bell, BookOpen, Briefcase, ChevronLeft, ChevronRight, Cloud, Database, Download, FileUp, Gift, Languages, Moon, Plus, Smartphone, Tags, Wallet } from 'lucide-react'
import { accountTypes, categoryLabel, today, transactionNames, validateLedger, type Ledger } from './domain/finance.ts'
import { titheCategory, titheEnabled } from './domain/tithe.ts'
import { CloudProfile, CloudSettings } from './CloudSettings'
import type { Commit, Editor } from './Editors'
import { FeatureGuide } from './FeatureGuide'
import { exportRecords } from './Pages'
import { ReminderSettings } from './ReminderSettings'
import { SalarySettings } from './SalarySettings'
import type { CloudAccount } from './storage/cloud.ts'
import { getTheme, setTheme } from './theme'
import { download, Empty, Glyph, Select } from './ui'
import type { CloudSync } from './useCloudSync'

export function Settings({ data, save, edit, notify, install, installed, account, cloudSync, demoWorkspace, startPersonal, onAuth, section, closeSection, online }: {
  data: Ledger; save: Commit; edit: (editor: Editor) => void; notify: (message: string) => void;
  install: (() => void) | undefined; installed: boolean; account?: CloudAccount; cloudSync: CloudSync; demoWorkspace: boolean;
  startPersonal: () => Promise<void>; onAuth?: (view: 'login' | 'signup') => void;
  section: string | null; closeSection: () => void; online: boolean;
}) {
  const upload = useRef<HTMLInputElement>(null)
  const [restoring, setRestoring] = useState(false)
  const [theme, updateTheme] = useState(getTheme)
  const [newTithePreference, setNewTithePreference] = useState<boolean>()
  const [titheError, setTitheError] = useState('')
  const detail = useRef<HTMLDivElement>(null)
  const previous = useRef<string | null>(null)
  const openedFromIndex = useRef(false)
  const menu = useRef<HTMLElement>(null)
  const profile = account ? account.email || t("Akun tanpa email") : t(data.demo ? "Ruang contoh" : "Ruang pribadi")
  const groups = [
    { title: "Preferensi", items: [
      { id: 'bahasa', label: 'Bahasa', icon: Languages, value: getLanguage() === 'en' ? 'English' : 'Bahasa Indonesia' },
      { id: 'tema', label: 'Tema', icon: Moon, value: t(theme === 'system' ? 'Ikuti perangkat' : theme === 'dark' ? 'Gelap' : 'Terang') },
      ...(account ? [{ id: 'pengingat', label: 'Pengingat harian', icon: Bell }] : []),
      { id: 'panduan', label: 'Panduan fitur', icon: BookOpen },
      { id: 'akses', label: 'Akses dari HP', icon: Smartphone, value: installed ? t("Terpasang") : undefined },
    ] },
    { title: "Keuangan", items: [
      { id: 'gaji', label: 'Pembagian gaji', icon: Briefcase },
      { id: 'sumber-dana', label: 'Sumber dana', icon: Wallet },
      { id: 'kategori', label: 'Kategori', icon: Tags },
      { id: 'tithe', label: 'Tithe', icon: Gift, value: t(titheEnabled(data) ? "Aktif" : "Nonaktif") },
    ] },
    { title: "Data dan sinkronisasi", items: [
      ...(account ? [{ id: 'sinkronisasi', label: 'Sinkronisasi', icon: Cloud,
        value: cloudSync.status === 'working' ? t("Sedang menyinkronkan") : cloudSync.pending ? t("Perubahan belum tersinkron")
          : cloudSync.status === 'success' ? t("Tersinkron") : undefined }] : []),
      { id: 'backup', label: 'Data dan backup', icon: Database },
    ] },
  ]
  const selectedItem = groups.flatMap(group => group.items).find(item => item.id === section)
  const selected = section === 'profil' ? section : selectedItem?.id ?? null

  useEffect(() => {
    if (previous.current === selected) return
    if (selected) detail.current?.focus()
    else if (previous.current) {
      menu.current?.querySelector<HTMLAnchorElement>(`[data-settings-link="${previous.current}"]`)?.focus()
      openedFromIndex.current = false
    }
    previous.current = selected
  }, [selected])

  function back() {
    if (openedFromIndex.current) window.history.back()
    else closeSection()
  }

  async function changeTithe(enabled: boolean) {
    setTitheError('')
    if (newTithePreference !== undefined) return
    setNewTithePreference(enabled)
    try { await save(latest => ({ ...latest, titheEnabled: enabled })) }
    catch (error) { setTitheError(error instanceof Error ? error.message : t("Data gagal disimpan.")) }
    finally { setNewTithePreference(undefined) }
  }

  async function restore(file?: File) {
    if (!file) return
    setRestoring(true)
    try {
      const backup = validateLedger(JSON.parse(await file.text()))
      if (!window.confirm(t("Ganti catatan yang ada dengan isi backup ini?"))) return
      await save(() => backup)
      notify(t("Backup berhasil dipulihkan"))
    } catch (error) { notify(error instanceof Error ? error.message : t("Backup tidak dapat dibaca.")) }
    finally { setRestoring(false) }
  }
  return <>
    <div className="page-title"><h1>{t("Pengaturan")}</h1></div>
    <div className="settings-layout" data-detail={Boolean(selected)}>
      <nav ref={menu} className="settings-menu" aria-label={t("Bagian pengaturan")}>
        <a className="settings-row settings-profile" href="#pengaturan?bagian=profil" data-settings-link="profil"
          aria-current={(selected ?? 'profil') === 'profil' ? 'page' : undefined}
          onClick={() => { openedFromIndex.current = !selected }}>
          <span className="avatar" aria-hidden="true">{account ? account.email.slice(0, 1).toUpperCase() || 'P' : 'P'}</span>
          <span><strong>{profile}</strong><small>{t(account ? "Profil akun" : data.demo ? "Data contoh" : "Tersimpan di perangkat ini")}</small></span>
          <ChevronRight size={16} aria-hidden="true" />
        </a>
        {groups.map(group => <div className="settings-group" key={group.title}>
          <h2>{t(group.title)}</h2>
          {group.items.map(({ id, label, icon: Icon, value }) =>
            <a className="settings-row" key={id} href={`#pengaturan?bagian=${id}`} data-settings-link={id}
              aria-current={selected === id ? 'page' : undefined} onClick={() => { openedFromIndex.current = !selected }}>
              <Icon size={18} aria-hidden="true" /><span>{t(label)}</span>{value && <small>{value}</small>}
              <ChevronRight size={16} aria-hidden="true" />
            </a>)}
        </div>)}
      </nav>
      <div key={selected} className="settings-detail" ref={detail} tabIndex={-1} role="region"
        aria-label={t(selectedItem?.label ?? "Profil akun")}
        data-no-swipe>
        {selected && <button type="button" className="text-button settings-back" onClick={back}><ChevronLeft size={18} aria-hidden="true" />{t("Kembali ke Pengaturan")}</button>}
        {(!selected || selected === 'profil') && <section className="panel data-panel">
          <div className="panel-heading"><div><h2>{t("Profil akun")}</h2><p className="settings-identity">{profile}</p></div></div>
          {account ? <CloudProfile synchronization={cloudSync} online={online} notify={notify} />
            : <>
              <p className="muted">{t(data.demo ? 'Demo berisi data contoh. Perubahan demo tersimpan di browser ini.' : 'Catatan ini tersimpan di browser ini. Gunakan backup JSON untuk memindahkannya.')}</p>
              <div className="tool-buttons">
                {data.demo && !demoWorkspace && <button className="button primary" onClick={() => void startPersonal()}>{t("Mulai ruang pribadi")}</button>}
                {onAuth && <><button className="button secondary" onClick={() => onAuth('login')}>{t("Masuk")}</button>
                  <button className="button secondary" onClick={() => onAuth('signup')}>{t("Buat akun")}</button></>}
                {!data.demo && <a className="button secondary" href="#pengaturan?bagian=backup">{t("Data dan backup")}</a>}
              </div>
            </>}
        </section>}
        {selected === 'panduan' && <FeatureGuide />}
        {selected === 'bahasa' && <section className="panel data-panel">
          <Select label={t('Bahasa')} value={getLanguage()} onChange={event => setLanguage(event.target.value === 'en' ? 'en' : 'id')}>
            <option value="id">Bahasa Indonesia</option><option value="en">English</option>
          </Select>
        </section>}
        {selected === 'tema' && <section className="panel data-panel">
          <Select label={t('Tema')} value={theme} onChange={event => {
            const value = event.target.value
            const next = value === 'light' || value === 'dark' ? value : 'system'
            setTheme(next)
            updateTheme(next)
          }}>
            <option value="system">{t('Ikuti perangkat')}</option>
            <option value="light">{t('Terang')}</option>
            <option value="dark">{t('Gelap')}</option>
          </Select>
        </section>}
        {selected === 'sinkronisasi' && account && <CloudSettings account={account} synchronization={cloudSync} notify={notify} />}
        {selected === 'pengingat' && account && <ReminderSettings ownerId={account.id} />}
        {selected === 'gaji' && <SalarySettings key={JSON.stringify(data.salaryPlan)} data={data} save={save} notify={notify} />}
        {selected === 'tithe' && <section className="panel data-panel">
          <div className="panel-heading"><h2>{t("Tithe / Persepuluhan")}</h2></div>
          <label className="checkbox settings-switch">
            <input type="checkbox" role="switch" checked={newTithePreference ?? titheEnabled(data)}
              aria-disabled={newTithePreference !== undefined} aria-busy={newTithePreference !== undefined}
              aria-describedby="tithe-preference-description" onChange={event => void changeTithe(event.currentTarget.checked)} />
            {t("Aktifkan alokasi Tithe baru")}
          </label>
          <p id="tithe-preference-description" className="muted">{t("Alokasi lama tetap bisa dilihat, dikoreksi, dan dibayar.")}</p>
          {titheError && <p className="form-error" role="alert">{titheError}</p>}
        </section>}
        {selected === 'sumber-dana' && <section className="panel"><div className="panel-heading"><div><h2>{t("Sumber dana")}</h2><p>{t("Bank, bank digital, dan tunai")}</p></div>
          <button className="button secondary" onClick={() => edit({ kind: 'account' })}><Plus size={16} /> {t("Tambah")}</button></div>
          {data.accounts.length ? data.accounts.map(item => <button key={item.id} className="manage-row" onClick={() => edit({ kind: 'account', item })}>
            <Glyph item={item} /><span><strong>{item.name}</strong><small>{t(accountTypes[item.type])}{item.isSavings ? ` · ${t("Disisihkan")}` : ''}</small></span><span className="text-button">Edit</span>
          </button>) : <Empty>{t("Belum ada sumber dana.")}</Empty>}
        </section>}
        {selected === 'kategori' && <section className="panel"><div className="panel-heading"><div><h2>{t("Kategori")}</h2><p>{t("Pengelompokan transaksi")}</p></div>
          <button className="button secondary" onClick={() => edit({ kind: 'category' })}><Plus size={16} /> {t("Tambah")}</button></div>
          {data.categories.length ? data.categories.filter(item => item.id !== titheCategory.id).map(item => <button key={item.id} className="manage-row" onClick={() => edit({ kind: 'category', item })}>
            <Glyph item={item} /><span><strong>{categoryLabel(data.categories, item)}</strong><small>{t(transactionNames[item.type])}{item.archived && ` · ${t("Diarsipkan")}`}</small></span><span className="text-button">Edit</span>
          </button>) : <Empty>{t("Belum ada kategori.")}</Empty>}
        </section>}
        {selected === 'backup' && <section id="backup" className="panel data-panel" tabIndex={-1} aria-labelledby="backup-title"><div className="panel-heading"><div><h2 id="backup-title">{t("Data dan backup")}</h2><p>{t("Data tersimpan di perangkat ini.")}</p></div></div>
          <div className="tool-buttons">
            <button className="button secondary" onClick={() => download('pocketpulse-transaksi.csv', exportRecords(data, 'transactions'), 'text/csv;charset=utf-8')}><Download size={16} /> {t("CSV transaksi")}</button>
            <button className="button secondary" onClick={() => download('pocketpulse-budget-mingguan.csv', exportRecords(data, 'weekly'), 'text/csv;charset=utf-8')}><Download size={16} /> {t("CSV mingguan")}</button>
            <button className="button secondary" onClick={() => download('pocketpulse-budget-bulanan.csv', exportRecords(data, 'monthly'), 'text/csv;charset=utf-8')}><Download size={16} /> {t("CSV bulanan")}</button>
            <button className="button secondary" onClick={() => download(`pocketpulse-backup-${today()}.json`, JSON.stringify(data, null, 2), 'application/json')}><Download size={16} /> {t("Unduh backup")}</button>
            {!demoWorkspace && <><button className="button secondary" disabled={restoring} onClick={() => upload.current?.click()}><FileUp size={16} /> {t("Pulihkan backup")}</button>
            <input ref={upload} type="file" accept=".json,application/json" hidden onChange={event => {
              const file = event.target.files?.[0]
              event.target.value = ''
              void restore(file)
            }} /></>}
          </div>
        </section>}
        {selected === 'akses' && <section className="panel data-panel"><div className="panel-heading"><div><h2>{t("Akses dari HP")}</h2><p>{installed ? t("PocketPulse berjalan sebagai aplikasi terpasang.") : t("Buka langsung dari layar utama.")}</p></div><Smartphone className="panel-icon" size={19} /></div>
          {!installed && (install ? <button className="button secondary" onClick={install}>{t("Pasang PocketPulse")}</button>
            : <p className="muted">{t("Di Chrome Android, pilih Tambahkan ke Layar Utama lalu Pasang aplikasi. Di Safari iPhone, gunakan Bagikan → Tambahkan ke Layar Utama, lalu aktifkan Buka sebagai App Web.")}</p>)}
        </section>}
      </div>
    </div>
  </>
}

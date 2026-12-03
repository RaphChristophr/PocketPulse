import { useState } from 'react'
import { t } from './domain/language.ts'

const palettes = [
  { name: 'Forest Lime', primary: '#1b5942', deep: '#15362a', accent: '#dcf88e', paper: '#f6f8f2', ink: '#1c2922' },
  { name: 'Ocean Sand', primary: '#205773', deep: '#133b50', accent: '#f3db9d', paper: '#f7f6f1', ink: '#20323b' },
  { name: 'Terracotta Cream', primary: '#994d36', deep: '#563326', accent: '#f5d4a3', paper: '#fbf5eb', ink: '#392d28' },
  { name: 'Teal Mint', primary: '#17675e', deep: '#103e3a', accent: '#bdebd1', paper: '#f2f8f5', ink: '#1e3430' },
]

export function PaletteOptions() {
  const [selected, setSelected] = useState(0)
  const palette = palettes[selected]
  return <section className="panel" style={{ gridColumn: '1 / -1' }}>
    <div className="panel-heading"><div><h2>{t('Pilihan palet warna')}</h2><p>{t('Pilih untuk membandingkan pratinjau tampilan.')}</p></div></div>
    <div role="group" aria-label={t('Pilihan palet warna')} style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginBottom: 16 }}>
      {palettes.map((item, index) => <button className="button secondary" type="button" key={item.name} aria-pressed={selected === index}
        onClick={() => setSelected(index)} style={{ borderColor: selected === index ? item.primary : undefined }}>
        <span aria-hidden="true" style={{ display: 'flex', gap: 3 }}>{[item.deep, item.primary, item.accent].map(color =>
          <span key={color} style={{ width: 16, height: 16, borderRadius: 4, background: color }} />)}</span>{item.name}
      </button>)}
    </div>
    <div style={{ background: palette.paper, color: palette.ink, borderRadius: 14, padding: 16, maxWidth: 420 }}>
      <div style={{ background: palette.deep, color: '#ffffff', borderRadius: 12, padding: 20 }}>
        <small>{t('Saldo tersedia')}</small><p style={{ fontSize: 28, fontWeight: 700, margin: '8px 0' }}>Rp2.450.000</p>
        <span style={{ color: palette.accent }}>{palette.name}</span>
      </div>
      <div style={{ display: 'flex', gap: 12, marginTop: 16, alignItems: 'center' }}>
        <span style={{ flex: 1 }}>{t('Sisa jatah hari ini')}<strong style={{ display: 'block' }}>Rp23.000</strong></span>
        <span style={{ padding: '10px 16px', background: palette.primary, color: '#ffffff', borderRadius: 24 }}>{t('Catat transaksi')}</span>
      </div>
      <p style={{ fontSize: 12, marginTop: 16 }}>{palette.primary} · {palette.deep} · {palette.accent} · {palette.paper}</p>
    </div>
  </section>
}

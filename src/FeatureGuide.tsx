import { getLanguage, t } from './domain/language'

type Copy = readonly [indonesian: string, english: string]

type Topic = {
  id: string
  title: Copy
  purpose: Copy
  steps: Copy[]
  destination?: { hash: string; label: string }
}

const topics: Topic[] = [
  {
    id: 'record',
    title: ['Catat transaksi', 'Record a transaction'],
    purpose: ['Catat uang masuk, uang keluar, atau perpindahan antar sumber dana.', 'Record income, spending, or money moved between accounts.'],
    steps: [
      ['Tekan +. Pilih Pengeluaran, Pemasukan, atau Transfer.', 'Press +. Choose Expense, Income, or Transfer.'],
      ['Isi nominal. Pilih kategori dan sumber dana, atau pilih Dari dan Ke untuk transfer.', 'Enter the amount. Choose a category and account, or choose From and To for a transfer.'],
      ['Periksa tanggal lalu tekan Simpan. Buka Riwayat untuk melihat atau mengoreksi catatan.', 'Check the date and press Save. Open History to view or correct the record.'],
    ],
    destination: { hash: 'riwayat', label: 'Riwayat' },
  },
  {
    id: 'balance',
    title: ['Saldo dan sumber dana', 'Balances and accounts'],
    purpose: ['Lihat uang di setiap rekening atau dompet dan bagian yang sudah disisihkan.', 'See how much is in each account or wallet and how much is set aside.'],
    steps: [
      ['Di Pengaturan → Sumber dana, tekan Tambah untuk mencatat rekening atau tunai dan saldo awalnya.', 'In Settings → Accounts, press Add to enter a bank or cash account and its opening balance.'],
      ['Buka Ringkasan untuk melihat saldo. Pilih sumber dana untuk membuka rinciannya.', 'Open Overview to see balances. Select an account to open its details.'],
    ],
    destination: { hash: 'pengaturan?bagian=sumber-dana', label: 'Sumber dana' },
  },
  {
    id: 'budget',
    title: ['Budget', 'Budget'],
    purpose: ['Batasi pengeluaran per kategori dan periksa sisa jatah.', 'Set spending limits by category and see how much is left.'],
    steps: [
      ['Buka Budget dan pilih Mingguan atau Bulanan. Periode bulanan berjalan dari tanggal 25 sampai 24 berikutnya.', 'Open Budget and choose Weekly or Monthly. The monthly period runs from the 25th to the following 24th.'],
      ['Atur limit kategori. Pengeluaran pada kategori itu mengurangi sisa jatah yang berlaku.', 'Set a category limit. Expenses in that category reduce the applicable allowance.'],
    ],
    destination: { hash: 'budget', label: 'Budget' },
  },
  {
    id: 'cashflow',
    title: ['Cashflow', 'Cashflow'],
    purpose: ['Bandingkan pemasukan dan pengeluaran, lalu cek kapan gajian berikutnya.', 'Compare income and spending and see when your next payday is.'],
    steps: [
      ['Buka Cashflow dan pilih periode gajian, minggu ini, atau bulan kalender.', 'Open Cashflow and choose the payday period, this week, or the calendar month.'],
      ['Pilih kategori pengeluaran untuk melihat transaksi yang membentuk totalnya.', 'Select an expense category to see the transactions behind its total.'],
    ],
    destination: { hash: 'cashflow', label: 'Cashflow' },
  },
  {
    id: 'savings',
    title: ['Goals, kantong, dan pembagian gaji', 'Goals, pockets, and salary allocation'],
    purpose: ['Sisihkan uang untuk tujuan tertentu dan siapkan rencana pembagian gaji.', 'Set money aside for a goal and prepare a plan for allocating your salary.'],
    steps: [
      ['Buka Goals. Gunakan Tambah tujuan untuk menentukan target atau Tambah kantong untuk menyisihkan saldo dari satu rekening.', 'Open Goals. Use Add goal to set a target or Add pocket to set aside part of an account balance.'],
      ['Buka Pengaturan → Pembagian gaji untuk mengatur tujuan alokasi. Tinjau pembagian saat mencatat gaji.', 'Open Settings → Salary allocation to set allocation destinations. Review the allocation when recording your salary.'],
    ],
    destination: { hash: 'goals', label: 'Goals' },
  },
  {
    id: 'import',
    title: ['Impor mutasi rekening', 'Import a bank statement'],
    purpose: ['Baca transaksi dari tangkapan layar mutasi dan periksa drafnya sebelum menyimpan.', 'Read transactions from statement screenshots and review the drafts before saving.'],
    steps: [
      ['Buka Riwayat → Impor mutasi. Pilih sumber dana dan format, lalu unggah tangkapan layar dan tekan Pindai gambar.', 'Open History → Import statement. Choose the account and format, upload the screenshot, and press Scan image.'],
      ['Periksa tanggal, nominal, kategori, dan kemungkinan duplikat. Untuk transfer antar rekening sendiri, pilih pasangan yang sesuai jika tersedia.', 'Check dates, amounts, categories, and possible duplicates. For transfers between your accounts, select the matching transaction if available.'],
    ],
    destination: { hash: 'riwayat', label: 'Riwayat' },
  },
  {
    id: 'tithe',
    title: ['Tithe / Persepuluhan', 'Tithe'],
    purpose: ['Sisihkan sebagian pemasukan untuk persepuluhan dan catat pembayarannya.', 'Set aside part of your income for tithing and record its payment.'],
    steps: [
      ['Buka Pengaturan → Tithe untuk mengaktifkan alokasi. Periksa pilihan Tithe saat mencatat pemasukan.', 'Open Settings → Tithe to enable allocations. Review the Tithe option when recording income.'],
      ['Buka Budget → Bulanan, lalu cari bagian Tithe untuk melihat alokasi atau mencatat pembayaran.', 'Open Budget → Monthly, then find Tithe to review allocations or record a payment.'],
    ],
    destination: { hash: 'pengaturan?bagian=tithe', label: 'Tithe' },
  },
  {
    id: 'backup',
    title: ['Backup dan sinkronisasi', 'Backup and sync'],
    purpose: ['Simpan salinan catatan dan periksa status sinkronisasi jika memakai akun cloud.', 'Keep a copy of your records and check sync status if you use a cloud account.'],
    steps: [
      ['Buka Pengaturan → Data dan backup. Gunakan Unduh backup untuk salinan JSON yang bisa dipulihkan atau pilih CSV untuk rekap.', 'Open Settings → Data and backup. Use Download backup for a restorable JSON copy or choose CSV for a report.'],
      ['Pulihkan backup mengganti catatan ruang yang sedang dibuka. Unduh salinan sebelum menggantinya.', 'Restore backup replaces the current workspace’s records. Download a copy before replacing them.'],
      ['Jika memakai akun cloud, buka Pengaturan → Sinkronisasi untuk memeriksa perubahan yang masih tertunda.', 'If you use a cloud account, open Settings → Sync to check for pending changes.'],
    ],
    destination: { hash: 'pengaturan?bagian=backup', label: 'Data dan backup' },
  },
]

export function FeatureGuide() {
  const language = getLanguage()
  const copy = (value: Copy) => value[language === 'en' ? 1 : 0]

  return <section className="panel data-panel" aria-labelledby="feature-guide-title">
    <div className="panel-heading"><h2 id="feature-guide-title">{t('Panduan fitur')}</h2></div>
    <div className="feature-guide">
      {topics.map(topic => <details key={topic.id}>
        <summary>{copy(topic.title)}</summary>
        <div className="feature-guide-steps">
          <p>{copy(topic.purpose)}</p>
          <ol>{topic.steps.map(step => <li key={step[0]}>{copy(step)}</li>)}</ol>
          {topic.destination && <a className="button secondary" href={`#${topic.destination.hash}`}>
            {language === 'en' ? `Open ${t(topic.destination.label)}` : `Buka ${t(topic.destination.label)}`}
          </a>}
        </div>
      </details>)}
    </div>
  </section>
}

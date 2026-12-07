import type { Language } from './amount.ts'

const preferenceKey = 'pocketpulse.language'
function savedLanguage(): Language {
  try { return typeof localStorage !== 'undefined' && localStorage.getItem(preferenceKey) === 'en' ? 'en' : 'id' }
  catch { return 'id' }
}
let language = savedLanguage()
const listeners = new Set<() => void>()

export const getLanguage = () => language
export const getLocale = () => getLanguage() === 'en' ? 'en-GB' : 'id-ID'
export function setLanguage(next: Language) {
  if (next === language) return
  language = next
  try { localStorage.setItem(preferenceKey, next) } catch { /* Continue for this session. */ }
  listeners.forEach(listener => listener())
}
export function subscribeLanguage(listener: () => void) {
  listeners.add(listener)
  return () => { listeners.delete(listener) }
}

const english = new Map(`
Tema|Theme
Ikuti perangkat|Use device setting
Terang|Light
Gelap|Dark
Arus kas periode|Period cash flow
Lihat di Riwayat|View in history
Transaksi yang baru disimpan|Just saved
Lihat semua transaksi|View all transactions
Filter|Filter
Masukkan nominal lebih dari Rp0.|Enter an amount above Rp0.
Simpan {amount}|Save {amount}
Data masih dimuat.|The ledger is still loading.
Arsipkan|Archive
Aktifkan kembali|Restore category
Diarsipkan|Archived
Kategori diarsipkan|Category archived
Kategori diaktifkan kembali|Category restored
Kategori ini sudah diarsipkan.|This category has been archived.
Cari kategori|Search categories
Tidak ada kategori yang cocok.|No matching categories.
Tutup daftar kategori|Close category list
Pilih kategori yang sudah ada|Choose an existing category
Favorit lainnya|More favorites
Cari catatan transaksi|Search transaction notes
Semua jenis|All types
Hapus semua filter|Clear all filters
Pratinjau salin limit|Preview limits to copy
Salin limit periode lalu|Copy limits from the previous period
Salin limit|Copy limits
Limit periode sebelumnya tersalin|Previous period limits copied
Tidak ada limit yang dapat disalin.|There are no limits to copy.
Batal|Cancel
Jatah untuk hari ini belum diatur.|No limits are set for today.
{percent} tersisa|{percent} remaining
Jatah {amount}|{amount} limit
{remaining} dari {limit}|{remaining} of {limit}
Persentase sisa jatah|Remaining budget percentage
Rincian jatah|Limit details
Tersimpan di perangkat|Saved on this device
Sudah tersinkron|Synced to cloud
Buka menu browser untuk memasang PocketPulse.|Open your browser menu to install PocketPulse.
Navigasi utama|Main navigation
Ruang contoh|Demo workspace
Data demo|Demo data
Ruang pribadi|Personal workspace
Perangkat ini|This device
Keuangan pribadi|Personal finance
Siap offline|Ready offline
Data contoh|Sample data
Versi baru tersedia.|A new version is ready.
Muat ulang|Reload
Penyimpanan perangkat gagal dibuka.|Unable to open device storage.
Memuat catatan keuangan…|Loading your ledger…
Coba lagi|Try again
Catat transaksi|Record transaction
Tutup pemberitahuan|Close notification
Login gagal. Periksa email, kata sandi, dan koneksi.|Sign-in failed. Check your email, password, and connection.
Konfigurasi belum lengkap|Configuration incomplete
Isi URL Supabase dan publishable key untuk mengaktifkan login.|Enter the Supabase URL and publishable key to enable sign-in.
Memuat sesi…|Loading session…
Masuk ke PocketPulse|Sign in to PocketPulse
Kata sandi|Password
Sedang masuk…|Signing in…
Masuk|Sign in
Pasang PocketPulse|Install PocketPulse
Tidak ada catatan cloud untuk diunduh.|There is no cloud ledger to download.
Cadangan cloud gagal diunduh.|Unable to download the cloud backup.
Gagal keluar. Coba lagi saat koneksi tersedia.|Unable to sign out. Try again when you are online.
Sinkronisasi Supabase|Supabase sync
Perubahan disimpan di perangkat dahulu dan disinkronkan saat online.|Changes are saved on this device first and synced when online.
Sedang menyinkronkan|Syncing
Perubahan belum tersinkron|Unsynced changes
Tersinkron|Synced
Siap menyinkronkan|Ready to sync
Terakhir berhasil sinkron|Last successful sync
Data perangkat dan cloud sama.|Your device and cloud are up to date.
Versi perangkat dan cloud berbeda. Unduh kedua backup sebelum memilih versi yang ingin dipulihkan.|Device and cloud versions conflict. Download both backups before choosing a version to restore.
Sinkronkan|Sync now
Unduh versi cloud|Download cloud version
Keluar|Sign out
Belum diatur|Not set
Ringkasan|Overview
Saldo, pengeluaran, dan sisa budget kamu.|Your balances, spending, and remaining budgets.
Periode sebelumnya|Previous period
Periode berikutnya|Next period
Periode gajian|Pay period
Total saldo|Total balance
Saldo tersedia|Available balance
Tabungan & dana darurat|Savings & emergency funds
Disisihkan|Set aside
Pemasukan|Income
Pengeluaran|Expenses
Bulan kalender|Calendar month
Arus kas bersih|Net cash flow
Pengeluaran per periode gajian|Expenses by pay period
Pengeluaran per bulan|Monthly expenses
Pengeluaran per kategori|Expenses by category
Gajian hari ini|Payday today
1 hari lagi|1 day left
{days} hari lagi|{days} days left
Jadwal gajian|Scheduled payday
Sumber dana|Funding account
Saldo di setiap akun|Balance by account
Kelola|Manage
Tabungan|Savings
Belum ada sumber dana. Tambahkan akun dari Pengaturan.|No funding accounts yet. Add one from Settings.
Sisa budget|Remaining budget
Jatah yang sudah kamu atur|Your planned limits
Lihat budget|View budget
Minggu ini|This week
Sisa jatah hari ini|Available today
Pengeluaran terbesar|Top expenses
Per kategori di periode ini|By category for this period
Belum ada pengeluaran di periode ini.|No expenses in this period.
Transaksi terbaru|Recent transactions
Riwayat pencatatan terakhir|Your latest entries
Lihat riwayat|View history
Belum ada transaksi. Tambahkan transaksi pertamamu.|No transactions yet. Record your first one.
terpakai dari|spent of
Edit transaksi|Edit transaction
Edit sumber dana|Edit funding account
Tambah sumber dana|Add funding account
Edit kategori|Edit category
Tambah kategori|Add category
Atur limit budget|Set budget limit
Data gagal disimpan.|Unable to save the data.
Tanggal transaksi maksimal hari ini.|Transaction date cannot be in the future.
Transaksi tersimpan|Transaction saved
Perubahan tersimpan|Changes saved
Hapus limit ini?|Delete this limit?
Hapus transaksi ini?|Delete this transaction?
Catatan dihapus|Entry deleted
Hapus|Delete
Tutup|Close
Menyimpan…|Saving…
Simpan|Save
Pilih sumber dana|Choose a funding account
Pembayaran Tithe|Tithe payment
Favorit transaksi|Transaction favorites
Akun asal|From account
Akun tujuan|To account
Nominal|Amount
Alokasi Tithe yang dipilih|Selected tithe allocation
Pilih kategori|Choose a category
Simpan sebagai favorit|Save as a favorite
Sisihkan Tithe (10%)|Set aside tithe (10%)
Catatan (opsional)|Note (optional)
Contoh: makan siang|Example: lunch
Ikon|Icon
Warna|Color
Pratinjau ikon|Icon preview
Kereta|Train
Mobil|Car
Taksi|Taxi
Pesawat|Plane
Kapal|Ship
Bahan bakar|Fuel
Parkir|Parking
Belanja bahan pokok|Groceries
Kesehatan|Health
Pendidikan|Education
Hewan peliharaan|Pets
Pakaian|Clothing
Olahraga|Fitness
Nama sumber dana|Funding account name
Jenis|Type
Saldo awal (Rp)|Opening balance (Rp)
Tanggal saldo awal|Opening balance date
Khusus tabungan atau dana darurat|Savings or emergency fund account
Saldo akun ini disisihkan dari Saldo tersedia.|This account's balance is excluded from available balance.
Nama kategori|Category name
Kategori induk|Parent category
Kategori utama|Top-level category
Riwayat|History
Periksa dan koreksi setiap transaksi.|Review and correct your transactions.
Dari|From
Ke|To
Sampai|To
Semua akun|All accounts
Kategori|Category
Semua kategori|All categories
Hapus filter bagian|Remove day-group filter
Tidak ada transaksi untuk filter ini.|No transactions match these filters.
Minggu ini sudah punya limit.|This week already has limits.
Minggu sebelumnya belum punya limit.|The previous week has no limits.
Limit minggu sebelumnya tersalin|Previous week's limits copied
Limit gagal disalin.|Unable to copy the limits.
Atur jatah dan lihat pemakaian per kategori.|Set limits and see spending by category.
Mingguan|Weekly
Bulanan|Monthly
Salin limit minggu lalu|Copy last week's limits
Jatah per kategori|Limits by category
Atur limit|Set limit
Jatah|Limit
Terpakai|Spent
Sisa|Remaining
Belum ada limit atau pengeluaran di bagian ini.|This section has no limits or expenses yet.
Tambahkan kategori pengeluaran di Pengaturan.|Add an expense category in Settings.
Atur|Set
Tanggal|Date
Nominal IDR|Amount IDR
Tujuan transfer|Transfer destination
Bagian minggu|Day group
Awal minggu|Week start
Akhir minggu|Week end
Jatah IDR|Limit IDR
Terpakai IDR|Spent IDR
Sisa IDR|Remaining IDR
Awal periode|Period start
Akhir periode|Period end
Catatan|Note
Ganti catatan yang ada dengan isi backup ini?|Replace the current ledger with this backup?
Backup berhasil dipulihkan|Backup restored
Backup tidak dapat dibaca.|Unable to read the backup.
Ganti data contoh dengan ruang pencatatan kosong?|Replace the sample data with an empty workspace?
Ruang pribadi siap. Tambahkan sumber dana pertamamu.|Your workspace is ready. Add your first funding account.
Ruang pribadi gagal dibuat.|Unable to create a personal workspace.
Pengaturan|Settings
Kelola tampilan akun, kategori, dan data PocketPulse.|Manage accounts, categories, and PocketPulse data.
Coba alur PocketPulse atau mulai dengan catatan kosong.|Try PocketPulse or start with an empty ledger.
Mulai ruang pribadi|Start a personal workspace
Bank, bank digital, dan tunai|Banks, digital banks, and cash
Tambah|Add
Belum ada sumber dana.|No funding accounts yet.
Pengelompokan transaksi|Transaction categories
Belum ada kategori.|No categories yet.
Nama kategori baru|New category name
Misalnya Gaji|For example, Salary
Misalnya Makan|For example, Food
Isi nama kategori.|Enter a category name.
Data dan backup|Data and backups
Data tersimpan di perangkat ini.|Data is stored on this device.
CSV transaksi|Transaction CSV
CSV mingguan|Weekly CSV
CSV bulanan|Monthly CSV
Unduh backup|Download backup
Pulihkan backup|Restore backup
Pratinjau pemulihan backup|Preview backup restore
Memulihkan backup akan mengganti catatan di ruang ini dengan isi file.|Restoring a backup replaces this workspace’s records with the contents of the file.
Di perangkat ini|On this device
Di file backup|In the backup file
Jumlah transaksi|Transaction count
Jumlah sumber dana|Account count
Tanggal transaksi terakhir|Latest transaction date
Belum ada transaksi|No transactions yet
Unduh backup saat ini|Download current backup
Ganti dengan isi file|Replace with file contents
File ini bukan backup PocketPulse yang valid.|This file is not a valid PocketPulse backup.
Catatan berubah. Buka ulang halaman backup sebelum mencoba lagi.|Records changed. Reload the backup page before trying again.
Buka Tithe|Open Tithe
Buka Cashflow|Open Cashflow
Lihat semua sumber dana|View all accounts
Kelola sumber dana|Manage accounts
Tambahkan sumber dana untuk mengimpor mutasi atau mencocokkan saldo.|Add an account to import statements or reconcile balances.
Kembali ke Budget|Back to Budget
Lihat insight bulan lalu|View last month's insights
Insight bulanan|Monthly insights
Bulan laporan|Report month
Belum ada transaksi tercatat pada bulan ini.|No transactions were recorded this month.
Kenaikan pengeluaran terbesar|Largest increase in spending
Tebak pengeluaran periode lalu|Guess last period's spending
Berapa pengeluaran untuk {category}?|How much did you spend on {category}?
Tebakanmu|Your guess
Langsung lihat hasil|Show the result
Cek tebakan|Check guess
Total tercatat|Recorded total
Sama dengan tebakanmu.|Exactly what you guessed.
{amount} lebih tinggi dari tebakanmu.|{amount} higher than your guess.
{amount} lebih rendah dari tebakanmu.|{amount} lower than your guess.
Kalau jadi beli?|What if I buy it?
Hubungkan kantong rekening ke Goal untuk membandingkan pilihan.|Link an account pocket to a Goal to compare your options.
Buka Goals|Open Goals
Harga|Price
Simulasi untuk {date}|Simulation for {date}
Goal dan kantong|Goal and pocket
Pilih Goal dan kantong|Choose a Goal and pocket
Masukkan harga Rupiah yang valid.|Enter a valid Rupiah price.
Sisihkan {amount} ke kantong {pocket}?|Set aside {amount} in {pocket}?
Konfirmasi alokasi|Confirm allocation
Beli|Buy
Sisa budget mingguan|Remaining weekly budget
Sisa budget bulanan|Remaining monthly budget
Tanpa limit|No limit
Saldo rekening|Account balance
Sisihkan ke Goal|Fund a Goal
Akses dari HP|Mobile access
PocketPulse berjalan sebagai aplikasi terpasang.|PocketPulse is running as an installed app.
Buka langsung dari layar utama.|Open directly from your home screen.
Di Chrome Android, pilih Tambahkan ke Layar Utama lalu Pasang aplikasi. Di Safari iPhone, gunakan Bagikan → Tambahkan ke Layar Utama, lalu aktifkan Buka sebagai App Web.|In Chrome for Android, choose Add to Home screen, then Install app. In Safari for iPhone, choose Share → Add to Home Screen and turn on Open as Web App.
Pengeluaran per hari|Daily expenses
Ketuk batang untuk melihat nominal|Select a bar to see the amount
Grafik pengeluaran per hari|Daily expense chart
Lihat pengeluaran|View expenses
Dialokasikan periode ini|Allocated this period
Sudah dibayar dari alokasi periode ini|Paid from this period's allocations
Belum dibayar (semua periode)|Unpaid across all periods
Tithe / Persepuluhan|Tithe
Alokasi dari pemasukan dan riwayat pembayaran|Income allocations and payment history
Ringkas riwayat|Show recent history
Semua riwayat|All history
Catat pembayaran|Record payment
Lunas|Paid
Dibayar sebagian|Partially paid
Belum dibayar|Unpaid
alokasi ·|allocated ·
belum dibayar|unpaid
Centang Sisihkan Tithe (10%) saat mencatat pemasukan untuk membuat alokasi.|Select Set aside tithe (10%) when recording income to create an allocation.
Tambah tiga nol|Add three zeros
Perangkat sedang offline. Catatan tersimpan di perangkat ini.|This device is offline. Your ledger is saved on this device.
Gunakan catatan pribadi sebelum menyinkronkan data.|Switch to a personal ledger before syncing.
Catatan lokal baru berubah. Jalankan sinkronisasi lagi.|Local records just changed. Try syncing again.
Sinkronisasi gagal.|Sync failed.
Bank digital|Digital bank
Tunai|Cash
Hijau|Green
Jingga|Orange
Biru|Blue
Ungu|Purple
Merah muda|Pink
Abu-abu|Gray
Merah|Red
Kuning|Yellow
Toska|Teal
Cokelat|Brown
Dompet|Wallet
Uang kertas|Banknote
Kartu|Card
Makan|Food
Transportasi|Transport
Belanja|Shopping
Kopi|Coffee
Rumah|Home
Pekerjaan|Work
Tagihan|Bills
Hadiah|Gift
Senin–Jumat|Monday–Friday
Sabtu|Saturday
Minggu|Sunday
Masukkan nominal dalam Rupiah utuh.|Enter an amount in whole Rupiah.
Nominal di luar batas yang diperbolehkan.|The amount is out of range.
Format backup PocketPulse tidak dikenali.|Unknown PocketPulse backup format.
Isi catatan tidak lengkap.|The ledger is incomplete.
Terdapat ID catatan ganda.|The ledger contains duplicate IDs.
Sumber dana tidak valid.|Invalid funding account.
Kategori tidak valid.|Invalid category.
Pilih kategori induk pengeluaran yang valid.|Choose a valid parent expense category.
Favorit transaksi tidak valid.|Invalid transaction favorite.
Terdapat favorit ganda.|The ledger contains duplicate favorites.
Tanggal atau nominal transaksi tidak valid.|Invalid transaction date or amount.
Akun asal dan tujuan harus berbeda.|The source and destination accounts must be different.
Pilih dua sumber dana dan tanggal setelah atau pada tanggal saldo awal.|Choose two accounts and a date on or after their opening balance dates.
Pilih kategori yang sesuai jenis transaksi.|Choose a category that matches the transaction type.
Pilih sumber dana dan tanggal setelah atau pada tanggal saldo awal.|Choose an account and a date on or after its opening balance date.
Pilihan Tithe tidak valid.|Invalid tithe option.
Pemasukan terlalu kecil untuk alokasi Tithe.|The income is too small for a tithe allocation.
Pembayaran Tithe harus merujuk alokasi dan tanggal pemasukan yang valid.|Tithe payments must reference a valid allocation and income date.
Pembayaran Tithe melebihi alokasi.|Tithe payments exceed the allocation.
Awal periode harus tanggal 25.|The pay period must start on the 25th.
Periode budget mingguan tidak valid.|Invalid weekly budget period.
Limit budget atau kategori tidak valid.|Invalid budget limit or category.
Terdapat limit ganda.|The ledger contains duplicate limits.
Total nominal melebihi batas perhitungan yang aman.|Total amounts exceed safe calculation limits.
Koneksi Supabase belum dikonfigurasi.|Supabase is not configured.
Data Supabase gagal dibaca. Coba lagi saat koneksi tersedia.|Unable to read data from Supabase. Try again when online.
Data Supabase gagal disimpan. Perubahan masih ada di perangkat ini.|Unable to save to Supabase. Changes are still on this device.
Versi cloud berubah. Jalankan sinkronisasi lagi.|The cloud version changed. Sync again.
Status sinkronisasi gagal disimpan.|Unable to save sync status.
{count} perubahan transaksi ditarik dari cloud|Downloaded transaction changes: {count}
{count} perubahan transaksi diunggah ke cloud|Uploaded transaction changes: {count}
Sisa {amount}|{amount} left
Lewat {amount}|{amount} over budget
Tithe {amount} sudah dibayar. Perubahan akan menghitung ulang alokasi. Lanjutkan?|{amount} of tithe is already paid. This change will recalculate the allocation. Continue?
Bahasa|Language
Pengingat harian|Daily reminder
Catat pengeluaranmu setiap malam pukul 20.00 WIB.|Record your expenses every evening at 8:00 PM Jakarta time.
Izin notifikasi belum diberikan. Periksa pengaturan browser atau perangkat.|Notification permission is not granted. Check your browser or device settings.
PocketPulse sedang menyiapkan PWA. Muat ulang dan coba lagi.|PocketPulse is setting up the PWA. Reload and try again.
Pengingat gagal dinonaktifkan. Coba lagi saat online.|Unable to disable the reminder. Try again when online.
Langganan notifikasi tidak valid.|Invalid notification subscription.
Langganan notifikasi gagal dibaca.|Unable to read the notification subscription.
Perangkat ini mungkin terhubung ke pengingat akun lain. Nonaktifkan pengingat dari akun tersebut dulu.|This device may already be subscribed under another account. Turn off reminders in that account first.
Pengingat gagal diaktifkan. Coba lagi saat online.|Unable to enable the reminder. Try again when online.
Pengaturan pengingat gagal diperbarui.|Unable to update the reminder settings.
Buka PocketPulse sebagai PWA di perangkat yang mendukung notifikasi.|Open PocketPulse as a PWA on a device that supports notifications.
Memeriksa pengingat…|Checking reminder availability…
Pengingat belum tersedia. Buka kembali PocketPulse saat online.|Reminders are unavailable. Reopen PocketPulse when online.
Nonaktifkan pengingat|Turn off reminders
Aktifkan pengingat|Turn on reminders
Pengeluaran periode ini|Spent this period
{percent} dari budget {amount}|{percent} of {amount} budget
Budget belum diatur|No budget set
Sisa {count} hari|{count} days left
Rata-rata harian|Daily average
Terbesar|Largest expense
Tren pengeluaran|Spending trend
Lihat semua|View all
dari {amount}|of {amount}
3 periode|3 periods
12 periode|12 periods
Tren pengeluaran dan budget|Spending trends and budgets
Periode pengeluaran|Spending period
Dibanding periode sebelumnya|Compared with the previous period
vs sebelumnya|vs previous
Rincian kategori|Category breakdown
Target budget|Budget goals
Grafik pengeluaran|Spending chart
Tes notifikasi perangkat|Test device notification
Notifikasi tes dikirim ke perangkat ini.|Test notification sent to this device.
Tes notifikasi gagal.|Notification test failed.
Sudah catat transaksi hari ini?|Have you logged today's transactions?
Fungsi pengingat belum dideploy ke Supabase. Pengiriman pukul 20.00 WIB menunggu aktivasi backend.|The reminder function has not been deployed to Supabase. Scheduled delivery awaits backend activation.
Layanan pengingat belum siap. Periksa konfigurasi server dan koneksi.|The reminder service is not ready. Check the server configuration and connection.
Cara mengisi limit|Budget input method
Total Senin–Jumat|Monday–Friday total
Per hari|Per day
Limit per hari (Rp)|Daily limit (Rp)
{daily} × 5 hari = {total} untuk Senin–Jumat|{daily} × 5 days = {total} for Monday–Friday
Total Senin–Jumat: {total}|Monday–Friday total: {total}
Limit per hari dikali 5 untuk jatah bersama Senin–Jumat.|The daily limit is multiplied by 5 for the shared Monday–Friday budget.
Akun disematkan|Pinned accounts
Sematkan|Pin
Lepas pin|Unpin
Sematkan {account}|Pin {account}
Lepas pin {account}|Unpin {account}
Sematkan akun untuk menampilkan kartu saldonya di Ringkasan.|Pin an account to show its balance card on Overview.
{account} disematkan di Ringkasan.|{account} pinned to Overview.
Sematan {account} dilepas dari Ringkasan.|{account} unpinned from Overview.
Nominal favorit|Favorite amounts
Hapus nominal favorit|Remove favorite amount
Simpan nominal favorit|Save favorite amount
Tambah alokasi manual|Add manual allocation
Edit alokasi manual|Edit manual allocation
10% pemasukan|10% of income
Tambah tujuan|Add goal
Tujuan tabungan|Savings goals
Kantong dana|Money pockets
Tambah kantong|Add pocket
Edit kantong|Edit pocket
Hapus kantong|Delete pocket
Hapus tujuan|Delete goal
Dana Bebas|Free funds
Tanpa tujuan|No goal
Tanpa tenggat|No deadline
Atur kantong|Set up pockets
Nominal target|Target amount
Nominal kantong|Pocket amount
Tanggal target (opsional)|Target date (optional)
Tujuan (opsional)|Goal (optional)
Target tanggal|Target date
Target tercapai|Goal reached
Sisa target|Remaining target
Hubungkan kantong dana dengan tujuan tabunganmu.|Link money pockets to your savings goals.
Belum ada tujuan. Buat tujuan lalu hubungkan kantong dana.|Create a goal, then link money pockets.
Belum ada kantong dana.|No money pockets yet.
Pilih tujuan ini saat menambah atau mengedit kantong di bawah.|Select this goal when adding or editing a pocket below.
Alokasi kantong tidak memindahkan uang antar rekening.|Pocket allocations track money within each account.
Tambahkan sumber dana di Pengaturan terlebih dahulu.|Add an account in Settings first.
Seluruh saldo rekening ini masih disisihkan. Atur kantong untuk mengubah pembagiannya.|This account is fully reserved. Set up pockets to change its allocation.
Atur kantong untuk mulai menyisihkan sebagian saldo.|Set up pockets to reserve part of the balance.
Tambahkan alokasi manual atau centang Sisihkan Tithe (10%) saat mencatat pemasukan.|Add a manual allocation or select Set aside Tithe (10%) when recording income.
Duplikasi|Duplicate
Duplikasi transaksi|Duplicate transaction
Kategori asal diarsipkan. Pilih kategori aktif.|The original category is archived. Choose an active category.
Transaksi sudah dihapus.|The transaction has been deleted.
Bayar dari|Pay from
Dana Bebas kurang {amount}. Pilih kantong atau ubah nominal.|Free funds are short by {amount}. Select a pocket or change the amount.
Dana bebas tidak cukup. Pilih kantong atau kurangi alokasinya.|Free funds are insufficient. Select a pocket or reduce its allocation.
Kantong pengeluaran tidak ditemukan.|The spending pocket could not be found.
Saldo kantong tidak cukup.|The pocket balance is insufficient.
Kantong masih digunakan oleh transaksi.|Transactions still use this pocket.
Cocokkan saldo rekening|Reconcile account balance
Saldo dari bank atau dompet|Bank or wallet balance
Saldo PocketPulse|PocketPulse balance
Saldo cocok.|Balances match.
Saldo bank atau dompet {amount} {direction} dari PocketPulse.|The bank or wallet balance is {amount} {direction} than PocketPulse.
lebih tinggi|higher
lebih rendah|lower
Lihat transaksi rekening|View account transactions
Tambah dana|Add funds
Arsipkan tujuan|Archive goal
Tujuan diarsipkan|Archived goals
Tujuan sudah tidak aktif.|This goal is no longer active.
Tujuan tidak valid.|Invalid goal.
Kantong dana tidak valid.|Invalid money pocket.
Dana Bebas rekening tidak cukup.|This account has insufficient free funds.
Kantong tujuan tidak ditemukan.|The goal pocket could not be found.
Dana ditambahkan ke tujuan|Funds added to the goal
Buat kantong baru|Create a pocket
Belum ada rekening dengan Dana Bebas.|No account has free funds.
Progres saat ini disimpan ke arsip. Pilih penggunaan dana di kantong tujuan.|The archive keeps your current progress. Choose what to do with the funds in the goal's pockets.
Penggunaan dana|Use of funds
Tetap disisihkan di kantong|Keep funds in their pockets
Kembalikan ke Dana Bebas|Return to free funds
{amount} per gajian ({count} tersisa)|{amount} per payday ({count} remaining)
Masih perlu {amount} sebelum tenggat.|You still need {amount} by the deadline.
Alokasikan sisa|Allocate remaining budget
Kategori tujuan|Destination category
Tujuan alokasi|Allocation destination
Jatah aktif|Active limit
Budget awal|Original budget
Lewat budget awal|Over original budget
Lewat budget awal {amount}|{amount} over original budget
Tidak ada kategori yang lewat budget awal.|No categories are over their original budgets.
Pilih kategori tujuan yang aktif.|Choose an active destination category.
Nominal melebihi sisa jatah kategori asal.|The amount exceeds the source category's remaining budget.
Pemindahan jatah tidak valid.|Invalid budget allocation.
Limit awal terlalu rendah untuk pemindahan jatah yang sudah dibuat.|The original limit is too low for the existing budget allocations.
Tabungan tersedia setelah periode gajian berakhir.|Saving is available after the pay period ends.
Pilih kantong tujuan.|Choose a destination pocket.
Butuh rekening dengan kantong dan Dana Bebas. Atur di Goals.|Set up an account with a money pocket and free funds in Goals.
Impor mutasi|Import statement
Pindai tangkapan layar di perangkat, lalu tinjau transaksi sebelum menyimpan.|Scan a screenshot on your device, then review the transactions before saving.
Format mutasi|Statement format
Tangkapan layar (PNG atau JPG)|Screenshot (PNG or JPG)
Tahun jika gambar tidak menampilkannya (opsional)|Year if missing from the image (optional)
Membaca gambar…|Reading image…
Pindai gambar|Scan image
Gambar gagal dibaca. Coba PNG atau JPG yang lebih jelas saat koneksi tersedia.|Could not read the image. Try a clearer PNG or JPG while online.
Pilih tanggal di antara saldo awal dan hari ini.|Choose a date between the opening date and today.
Tinjau draf|Review draft
Lihat gambar sumber|View source image
Gambar mutasi sumber|Statement source image
Belum ada transaksi yang terbaca. Tambah baris manual atau ulangi dengan gambar yang lebih jelas.|No transactions were found. Add a row manually or try a clearer image.
Kategori beberapa baris|Category for multiple rows
Terapkan ke baris terpilih|Apply to selected rows
Baris {count}|Row {count}
Sudah diimpor dari gambar ini|Already imported from this image
Sertakan baris|Include row
Nominal (Rp)|Amount (Rp)
Terbaca {amount}. Masukkan Rupiah utuh.|Read as {amount}. Enter whole Rupiah.
Pilih jenis|Choose a type
Arah transfer|Transfer direction
Pilih arah|Choose direction
Keluar dari rekening ini|Out of this account
Masuk ke rekening ini|Into this account
Akun lawan transfer|Other account
Hasil pindai kurang jelas. Saya sudah memeriksa baris ini.|The scan was unclear. I have checked this row.
Kemungkinan duplikat. Simpan sebagai transaksi terpisah.|Possible duplicate. Save as a separate transaction.
Tambah baris manual|Add a row manually
{ready} dari {selected} baris terpilih siap disimpan|{ready} of {selected} selected rows ready to save
Simpan transaksi impor|Save imported transactions
{count} transaksi impor tersimpan|{count} imported transactions saved
{inserted} transaksi baru, {linked} baris ditautkan|{inserted} new transactions, {linked} rows linked
Pasangan transfer|Transfer match
Simpan sebagai baris terpisah|Save as a separate row
Pasangan tidak tersedia|Match unavailable
Pasangan transfer berubah. Pilih ulang sebelum menyimpan.|The transfer match changed. Select it again before saving.
Baris akan ditautkan ke transfer yang sudah ada. Saldo tetap sama.|This row will link to an existing transfer. Balances stay the same.
Pengeluaran lama akan menjadi transfer dan dikeluarkan dari Budget serta pengeluaran Cashflow.|The existing expense will become a transfer and be removed from Budget and Cashflow expenses.
Pemasukan lama akan menjadi transfer dan dikeluarkan dari pemasukan Cashflow.|The existing income will become a transfer and be removed from Cashflow income.
Tautan baris impor tidak valid.|Invalid statement row link.
Tautan baris impor ganda.|Duplicate statement row link.
Semua baris terpilih sudah tersimpan.|All selected rows are already saved.
Data akun atau kategori berubah. Tinjau ulang draf.|An account or category changed. Review the draft again.
Ada kemungkinan duplikat baru. Periksa dan konfirmasi barisnya.|Some new possible duplicates were found. Review and confirm their rows.
Sumber dana tidak ditemukan.|Funding account not found.
Transaksi dipilih|Selected transaction
Saldo total|Total balance
Saldo bersih|Net balance
Komposisi saldo|Balance composition
% dari saldo positif|% of positive balances
% dari total saldo|% of total balance
Saldo nol|Zero balances
Saldo negatif|Negative balances
Dana disisihkan|Reserved funds
Cocokkan saldo|Reconcile balance
Seluruh saldo rekening ini masih disisihkan.|This account's full balance is still reserved.
Kontribusi dari rekening ini|From this account
Total terkumpul|Total saved
Target|Target
Belum ada transaksi untuk rekening ini.|No transactions for this account yet.
Transfer masuk|Incoming transfer
Transfer keluar|Outgoing transfer
Saldo aktual|Actual balance
Saldo bank lebih rendah|Bank balance is lower
Saldo bank lebih tinggi|Bank balance is higher
Simpan saldo cocok|Save matched balance
Terakhir cocok|Last matched
Pencocokan perlu diperiksa ulang|Recheck this reconciliation
Lihat sejak pencocokan|View since reconciliation
Saldo atau riwayat berubah. Cocokkan ulang sebelum menyimpan.|The balance or history changed. Reconcile again before saving.
Pencocokan saldo tersimpan.|Reconciliation saved.
Riwayat pencocokan saldo tidak valid.|Invalid reconciliation history.
Catat pengeluaran|Record expense
Catat pengeluaran jika mutasi menunjukkan transaksi yang belum masuk.|Record an expense if your statement shows a missing transaction.
Buat akun|Create account
Coba demo|Try the demo
Lanjut tanpa akun|Continue without an account
Kamu sedang mencoba demo|You're trying the demo
Catatan lokal|Local records
Demo berisi data contoh. Perubahan demo tersimpan di browser ini.|The demo uses sample data. Changes to the demo are saved in this browser.
Catatan ini tersimpan di browser ini. Gunakan backup JSON untuk memindahkannya.|These records are saved in this browser. Use a JSON backup to move them.
Simpan catatanmu ke akun dan sinkronkan saat online.|Save your records to your account and sync when online.
Gunakan akun jika ingin menyinkronkan catatan antarperangkat.|Use an account to sync your records across devices.
Lupa kata sandi|Forgot password
Atur kata sandi baru|Set a new password
Ulangi kata sandi|Repeat password
Kedua kata sandi harus sama.|Both passwords must match.
Sedang memproses…|Processing…
Kirim tautan|Send link
Simpan kata sandi|Save password
Kembali ke masuk|Back to sign in
Lanjutkan dengan Google|Continue with Google
Google belum bisa digunakan. Coba lagi atau masuk lewat email.|Google sign-in is unavailable. Try again or use email.
Periksa email untuk memverifikasi akun. Setelah itu, kamu bisa masuk.|Check your email to verify your account. You can then sign in.
Jika email terdaftar, tautan pengaturan ulang akan dikirim.|If the email is registered, a reset link will be sent.
Pendaftaran gagal. Periksa email dan kata sandi, lalu coba lagi.|Could not sign up. Check your email and password, then try again.
Tautan belum dikirim. Coba lagi nanti.|The link could not be sent. Try again later.
Tautan masuk gagal atau kedaluwarsa. Coba lagi.|The sign-in link failed or expired. Try again.
Tautan pemulihan tidak berlaku. Minta tautan baru.|This recovery link is invalid. Request a new one.
Kata sandi gagal diperbarui. Coba lagi atau minta tautan baru.|Could not update your password. Try again or request a new link.
Sesi pemulihan belum bisa ditutup. Coba lagi.|Could not close the recovery session. Try again.
Pembagian gaji|Salary allocation
Sisihkan bagian gaji ke kantong di rekening penerima.|Set aside part of your salary in pockets in the receiving account.
Aktifkan pembagian gaji|Enable salary allocation
Rekening penerima gaji|Salary account
Kategori gaji|Salary category
Pilih rekening, kategori gaji, dan minimal satu kantong.|Choose an account, salary category, and at least one pocket.
Buat kantong di Goals untuk rekening ini terlebih dahulu.|Create a pocket in Goals for this account first.
Tujuan {number}|Destination {number}
Kantong tujuan|Destination pocket
Cara pembagian|Allocation method
Persentase|Percentage
Persentase (%)|Percentage (%)
Nominal tetap|Fixed amount
Masukkan persentase antara 0,01 dan 100.|Enter a percentage between 0.01 and 100.
Tambah tujuan alokasi|Add destination
Hapus tujuan alokasi|Remove destination
Simpan pembagian gaji|Save salary allocation
Pengaturan pembagian gaji tersimpan.|Salary allocation settings saved.
Aturan pembagian gaji tidak valid atau total persentase melebihi 100%.|Invalid salary rules or the total percentage exceeds 100%.
Alokasi gaji melebihi pemasukan atau kantong tidak tersedia.|The salary allocation exceeds income or a pocket is unavailable.
Aturan pembagian gaji berubah. Buka ulang form untuk meninjau alokasi.|Salary rules changed. Reopen the form to review the allocation.
Alokasi melebihi nominal gaji. Ubah aturan atau lewati pembagian.|The allocation exceeds the salary. Change the rules or skip allocation.
Saldo kantong sudah terpakai. Pulihkan alokasinya sebelum mengoreksi pembagian gaji.|Pocket funds were spent. Restore the allocation before correcting the salary split.
Hapus kantong dari aturan pembagian gaji terlebih dahulu.|Remove the pocket from your salary allocation rules first.
Tujuan pembagian gaji|Salary allocation destinations
Terapkan pembagian gaji|Apply salary allocation
Pertahankan alokasi gaji|Keep salary allocation
Sisa gaji ke Dana Bebas|Salary remaining as free funds
Alokasi gaji sebelumnya akan dibatalkan.|The previous salary allocation will be reversed.
Profil akun|Account profile
Akun tanpa email|Account without email
Aktif|On
Nonaktif|Off
Sinkronisasi|Sync
Preferensi|Preferences
Panduan fitur|Feature guide
Keuangan|Finances
Data dan sinkronisasi|Data and sync
Bagian pengaturan|Settings sections
Terpasang|Installed
Tersimpan di perangkat ini|Stored on this device
Kembali ke Pengaturan|Back to Settings
Aktifkan alokasi Tithe baru|Enable new tithe allocations
Alokasi lama tetap bisa dilihat, dikoreksi, dan dibayar.|You can still view, edit, and pay existing allocations.
Alokasi Tithe baru sedang nonaktif.|New tithe allocations are disabled.
Pengaturan Tithe|Tithe settings
Belum ada alokasi Tithe.|There are no tithe allocations yet.
Alokasi manual sudah dihapus.|The manual allocation has been deleted.
Keluar dari perangkat ini|Sign out on this device
Ada perubahan yang belum tersinkron. Sinkronkan sebelum keluar.|Some changes haven’t synced. Sync them before signing out.
Ada perubahan yang belum tersinkron. Sambungkan perangkat untuk menyinkronkan sebelum keluar.|Some changes haven’t synced. Reconnect the device to sync before signing out.
Buka sinkronisasi|Open sync settings
`.trim().split('\n').map(line => line.split('|') as [string, string]))

export function t(source: string, params?: Record<string, string | number>, selected = getLanguage()) {
  const message = selected === 'en' ? english.get(source) ?? source : source
  return message.replace(/\{(\w+)\}/g, (token, key: string) => String(params?.[key] ?? token))
}

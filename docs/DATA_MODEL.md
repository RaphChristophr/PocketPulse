# Data Model PocketPulse

## Tambahan snapshot 3 Desember 2026

Input limit harian Senin–Jumat dihitung menjadi total lima hari sebelum disimpan sebagai `weeklyBudgets.limitIdr`. Konsumsi budget tetap memakai satu jatah bersama Senin–Jumat. Mode input membantu pengisian form dan tidak menambah field snapshot.

Snapshot versi 1 menerima field opsional `goals`, `manualTithes`, `pinnedAccountIds`, dan `favoriteAmounts`. Akun menerima `pockets` yang berisi ID, nama, nominal, dan goalId opsional. Backup lama tetap valid. Snapshot JSONB Supabase menyimpan field tambahan melalui mekanisme sinkronisasi yang sama.

Jumlah kantong dibatasi saldo rekening positif. Setiap kantong merujuk paling banyak satu tujuan. Dana bebas dihitung dari saldo dikurangi kantong. Saat `pockets` belum tersedia, perhitungan mengikuti `isSavings` lama. Alokasi Tithe manual memiliki ID tersendiri yang bisa dirujuk pembayaran melalui `titheIncomeId`.

### Preferensi Tithe

`titheEnabled` adalah boolean opsional pada snapshot ledger. Preferensi mengikuti penyimpanan offline, backup, dan sinkronisasi. Snapshot lama tanpa field mempertahankan perilaku aktif. Ledger pribadi baru, lokal maupun cloud, mulai dengan nilai `false`. Data contoh baru memakai `true` agar alur Tithe dapat dicoba. Sakelar mengendalikan pembuatan alokasi baru. Perhitungan dan referensi alokasi serta pembayaran yang sudah ada tetap mengikuti data transaksi.

## Representasi dan penyimpanan

- **Uang.** Simpan nominal sebagai bilangan bulat Rupiah. Gunakan `Number.isSafeInteger` untuk validasi input dan hasil penjumlahan. Nominal transaksi harus positif. Limit boleh nol. Saldo awal dan hasil saldo akun boleh negatif. Format `Rp` hanya untuk tampilan.
- **Tanggal.** Simpan tanggal pembukuan sebagai tanggal kalender `YYYY-MM-DD`, tanpa jam. Gunakan Asia/Jakarta untuk menentukan tanggal default hari ini. Perhitungan periode memakai tanggal yang tersimpan agar tetap sama saat perangkat berpindah zona waktu.
- **ID.** Gunakan UUID untuk akun, kategori, dan transaksi. Simpan relasi dengan ID agar nama akun dan kategori bisa diubah sambil mempertahankan riwayat.

### Penyimpanan lokal dan akun cloud

IndexedDB memakai kunci `primary` untuk ruang lokal yang dibuka saat pengguna belum masuk, `demo` untuk demo terpisah yang dipilih dari layar masuk, dan `cloud:<userId>` untuk cache masing-masing akun. Ledger `primary` tetap tersedia pada origin yang sama setelah build terhubung ke Supabase. Sinkronisasi hanya membaca ledger akun aktif. Pengguna dapat memindahkan catatan pribadi lokal melalui cadangan JSON. Rujuk [alur demo di PRD](PRD.md#demo-dan-ajakan-masuk).

## Entitas

```text
Account
  id, name, type: bank | digital_bank | cash
  openingBalanceIdr, openingDate, isSavings, iconKey, colorKey

Category
  id, name, type: income | expense, iconKey, colorKey
  archived?: boolean

Transaction
  id, type, date, amountIdr, note?
  income | expense: accountId, categoryId
  transfer: fromAccountId, toAccountId

MonthlyBudget
  periodStart: YYYY-MM-DD, categoryId, limitIdr
  unique: [periodStart, categoryId]

WeeklyBudget
  weekStart: YYYY-MM-DD, segment, categoryId, limitIdr
  segment: weekdays | saturday | sunday
  unique: [weekStart, segment, categoryId]
```

Frontend menyimpan satu snapshot di store `ledger` IndexedDB, dengan koleksi `accounts`, `categories`, `transactions`, `monthlyBudgets`, dan `weeklyBudgets`. Validasi menerapkan keunikan ID dan kunci gabungan sesuai skema. Setiap perubahan membaca dan menyimpan snapshot dalam satu transaksi IndexedDB. Backup JSON memakai `schemaVersion` dan menyertakan kelima koleksi.

`iconKey` dan `colorKey` merujuk pilihan bawaan yang tersedia offline. Form mengisi pilihan awal sesuai jenis sumber dana atau kategori. Simpan kedua pilihan pada akun atau kategori dan sertakan di backup. Riwayat dan budget membaca tampilannya dari ID yang sudah dirujuk, sehingga perubahan ikon atau warna mengikuti nama dan tampilan terbaru.

Kategori dengan `archived: true` tetap tersimpan dengan ID yang sama. Riwayat dan limit lama tetap merujuk ke kategori tersebut. Pemilih transaksi baru dan penyalinan limit hanya menawarkan kategori aktif. Snapshot lama tanpa `archived` dibaca sebagai kategori aktif.

## Validasi

- Akun dan kategori yang dirujuk harus tersedia. Jenis kategori harus cocok dengan jenis pemasukan atau pengeluaran. Budget hanya menerima kategori pengeluaran. Transfer memerlukan dua akun berbeda.
- Ikon dan warna harus memakai kunci yang tersedia di katalog. Pertahankan kunci yang sudah digunakan saat katalog diperbarui agar data dan backup lama tetap bisa dibuka.
- `openingBalanceIdr` adalah saldo sebelum transaksi pertama pada `openingDate`. Tanggal transaksi minimum adalah `openingDate` setiap akun yang terlibat. Catat saldo awal dan pilih tanggal mulai yang cocok dengan riwayat yang ingin dimasukkan.
- Tanggal harus valid pada kalender. `weekStart` harus hari Senin dan `periodStart` harus tanggal 25. Pembatasan referensi juga berlaku saat pemulihan backup. Tolak penghapusan akun atau kategori dengan transaksi atau budget terkait agar riwayat tetap utuh.
- Untuk pemulihan, validasi versi, kunci unik, nilai, dan semua relasi sebelum mengganti data. Ganti seluruh isi dalam satu transaksi IndexedDB sehingga kegagalan tidak menghasilkan data yang pulih sebagian.

## Perhitungan

- Saldo akun dihitung dari saldo awal ditambah pemasukan dan transfer masuk, lalu dikurangi pengeluaran dan transfer keluar. Satu transfer disimpan sebagai satu record. Perubahan tanggal, tipe, nominal, atau akun diterapkan ke record itu dalam satu operasi.
- Total saldo adalah jumlah saldo seluruh akun. Saldo yang disisihkan untuk tabungan atau dana darurat adalah jumlah saldo akun dengan `isSavings = true`. Saldo tersedia adalah jumlah saldo akun dengan `isSavings = false`. Pilihan periode gajian tidak memfilter perhitungan saldo.
- Periode bulanan berawal dari tanggal 25 pada bulan transaksi jika tanggalnya 25 atau lebih. Jika tanggalnya 1–24, gunakan tanggal 25 bulan sebelumnya. Batas waktu kueri adalah `periodStart <= date < nextPeriodStart`. Untuk tampilan dan CSV, gunakan rentang tanggal 25 sampai tanggal 24 sebagai tanggal terakhir yang termasuk.
- Angka terpakai bulanan adalah jumlah transaksi `expense` dengan kategori dan `periodStart` yang sama. Angka terpakai mingguan mencocokkan kategori, Senin awal minggu, dan bagian hari. `sisa = limitIdr - terpakai` untuk tiap limit.
- Hitung peringkat kategori pengeluaran dari transaksi `expense` pada periode gajian yang dipilih. Limit kosong berarti belum dianggarkan, sementara Rp0 adalah limit yang sah. Peringkat dan total pengeluaran berasal dari transaksi yang sama.
- Cashflow mengelompokkan pemasukan dan pengeluaran menurut periode yang dipilih berdasarkan tanggal transaksi. Defaultnya tanggal 25–24. Pilihan lain memakai Senin–Minggu atau tanggal 1 sampai akhir bulan kalender. Arus kas bersih adalah pemasukan dikurangi pengeluaran, tanpa saldo awal dan transfer. Pengeluaran subkategori masuk satu kali ke kategori induk.
- Progres **To payday** adalah bagian hari kalender yang sudah lewat sejak tanggal 25 sebelumnya menuju tanggal 25 berikutnya, berdasarkan hari di WIB. Pada tanggal gajian, tampilkan 100% dan nol hari lagi.
- Turunkan periode dan bagian minggu dari tanggal transaksi. Hitung saldo dan rekap dari catatan yang tersimpan setiap kali datanya berubah.

### Perbandingan dengan budget awal

- Limit awal tetap di `weeklyBudgets` atau `monthlyBudgets`. Setiap `budgetTransfers` mencatat awal periode, bagian minggu jika ada, kategori asal, nominal, dan tujuan berupa kategori atau referensi rekening dan kantong. Hitung limit aktif dari limit awal ditambah transfer masuk, dikurangi transfer keluar dan tabungan. Gunakan pengeluaran aktual yang sama untuk kedua pembanding. CSV budget memakai jatah aktif.
- Hitung `kelebihanAwal = max(0, terpakai - limitAwal)` dan `sisaAktif = limitAktif - terpakai`. Hanya kategori dengan `kelebihanAwal > 0` masuk filter **Lewat budget awal**. Limit awal kosong tampil sebagai **Belum diatur**. Limit awal Rp0 tetap merupakan pembanding yang sah.
- Untuk data lama tanpa riwayat, gunakan limit tersimpan sebagai titik awal sejak fitur mulai berlaku. Riwayat limit sebelum itu tidak bisa direkonstruksi dari snapshot. Salin rencana awal ke periode berikutnya tanpa membawa penyesuaian dari periode sebelumnya.
- Saat konfirmasi, baca ulang snapshot dan batasi alokasi ke sisa jatah aktif. Alokasi tabungan hanya tersedia untuk periode 25–24 yang sudah ditutup dan juga dibatasi Dana Bebas. Simpan pengurangan jatah dan penambahan kantong dalam satu operasi. Koreksi belanja berikutnya dapat membuat sisa aktif negatif tanpa membatalkan alokasi tabungan. Rujuk [keputusan alokasi setelah penutupan periode](decisions/2026-12-04-alokasi-sisa-budget.md).

### Pengeluaran dari kantong dan arsip tujuan

- Pengeluaran dapat menyimpan `pocketId` yang merujuk kantong pada `accountId`. Simpan pengeluaran dan pengurangan nominal kantong dalam satu operasi. Koreksi mengembalikan debit kantong lama dan menerapkan debit baru. Penghapusan mengembalikan debit lama. Kantong yang masih dirujuk transaksi harus tersedia untuk koreksi.
- `goals[].archived` opsional dan menyimpan tanggal serta nominal terkumpul saat arsip. Pengarsipan melepas hubungan kantong pada operasi yang sama. Untuk tujuan aktif, hitung kebutuhan per gajian dengan membagi sisa target dengan jumlah tanggal 25 sejak hari ini hingga tenggat, lalu bulatkan ke atas. Jika tidak ada tanggal gajian tersisa, tampilkan seluruh sisa target.
- Pencocokan saldo menghitung saldo bank atau dompet yang dimasukkan dikurangi saldo total rekening yang tercatat. Saat pengguna mengonfirmasi kecocokan, simpan `account.reconciliation` dengan tanggal, saldo, dan hash SHA-256 dari saldo awal serta transaksi rekening sampai tanggal itu. Urutan transaksi dan properti dinormalisasi. Hitung ulang hash untuk menandai koreksi, penghapusan, dan transaksi susulan yang bertanggal pada atau sebelum pencocokan. Simpan snapshot hanya bila saldo dan catatan masih cocok saat penyimpanan.

### Impor mutasi

- Foto, hasil OCR mentah, dan draf berada di memori perangkat saat peninjauan. Simpan hanya record transaksi yang disetujui. Nominal tetap Rupiah utuh dan transfer tetap satu record dengan dua akun.
- ID transaksi impor berasal dari akun, format, hash SHA-256 file, dan posisi baris. Saat menyimpan batch, baca snapshot terbaru lalu lewati ID yang sudah ada. Cocokkan kemungkinan duplikat lain berdasarkan akun, tanggal, nominal dan arah, termasuk kedua sisi transfer. Kemungkinan duplikat dapat disimpan dengan konfirmasi.
- Saat pasangan dikonfirmasi, pertahankan ID transaksi lama dan simpan ID baris tambahan di `statementRowIds`. Pencocokan memakai tanggal dan nominal yang sama, dua akun berbeda, serta arah yang saling melengkapi. Jika transaksi lama dikategorikan dari OCR, pengubahan ke transfer menghapus kategori lama. Transaksi dengan alokasi gaji, alokasi atau pembayaran Tithe, atau pengeluaran dari kantong tidak memenuhi syarat untuk pengubahan lewat impor. Pencocokan memeriksa ulang pasangan dalam operasi simpan yang sama. Tautan disertakan dalam backup dan snapshot ledger. Menautkan ke transfer yang sudah ada tidak mengubah pencocokan saldo.
- Seluruh batch melewati validasi akun, kategori, tanggal, dan saldo pada satu transaksi IndexedDB. Model OCR di-cache secara lokal. Rujuk [keputusan pemrosesan OCR](decisions/2026-12-04-ocr-mutasi-lokal.md).

### Aturan pembagian gaji

- `salaryPlan` opsional menyimpan status aktif, rekening penerima, kategori pemasukan, serta aturan per kantong. Persentase disimpan dalam basis point, dengan 100 basis point sama dengan 1%. Pembagian persentase dibulatkan ke bawah ke Rupiah utuh. Nominal tetap menggunakan Rupiah utuh. Jumlah alokasi dibatasi nominal pemasukan.
- Pemasukan yang menerapkan aturan menyimpan `salaryAllocations` dengan ID kantong dan nominal aktual. Simpan pemasukan dan penambahan kantong dalam satu transaksi IndexedDB. Koreksi menggunakan nominal yang sudah disimpan dan penghapusan membaliknya. Saldo kantong yang sudah digunakan perlu dipulihkan sebelum alokasi lama dapat dibatalkan.

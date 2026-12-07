# Changelog PocketPulse

Riwayat pengembangan PocketPulse, dari ide awal sampai fitur di Vercel Preview. Versi di `package.json` saat ini **0.1.0**. Bagian **Unreleased** mencatat perubahan di `dev` yang belum diberi tag rilis. **0.2.0** adalah usulan nomor versi untuk pembaruan fitur ini.

## Unreleased — Dev Preview, calon 0.2.0

### 7 Desember 2026 WIB — Benchmark OCR lokal dan rencana uji periode

- PP-036 membandingkan OCR browser dan Tesseract native lewat Python pada tiga gambar sintetis. Kedua jalur menghasilkan keluaran parser yang identik. Native lebih cepat di Mac uji. Uji tiga tangkapan layar nyata menemukan 28/28 baris. Python lebih cepat pada Mac dan menyisakan tiga arah transaksi yang dideteksi browser. Verifikasi HP dan kesetaraan pembacaan warna masih diperlukan. [Hasil benchmark](docs/TEST_OCR_PYTHON.md)
- PP-042 menyiapkan rencana tes perubahan periode. Implementasi menunggu keputusan tentang limit lama. [Rencana tes](docs/TEST_MONTHLY_PERIOD.md)
- Lulus tujuh tes impor, 43 tes suite penuh, dan build PWA dengan peringatan ukuran chunk. Benchmark berjalan lokal di Chromium dan Python.

### 7 Desember 2026 WIB — Insight Cashflow dan simulasi Budget

- PP-041 menambah laporan bulan kalender di Cashflow, termasuk arsip bulan dengan transaksi dan perubahan kategori terbesar.
- PP-039 membandingkan pembelian dengan pendanaan Goal dari Budget. Pengguna dapat membuka draf atau mengonfirmasi alokasi.
- PP-040 menambah satu pertanyaan opsional untuk kategori dengan transaksi terbanyak pada periode gajian lalu. PP-037 ditunda sambil menunggu keputusan perlakuan refund lintas periode.
- Lulus 8 tes terarah, 43 tes suite penuh, build PWA dengan peringatan ukuran chunk, dan Chromium pada 320 dan 1440 px. Perangkat fisik, akun hosted, dan Preview belum diuji. [Rencana dan hasil tes](docs/TEST_CASHFLOW_DECISIONS.md)

### 7 Desember 2026 WIB — Pratinjau backup dan akses fitur

- PP-038 memvalidasi file dan membandingkan catatan sebelum pemulihan. Pengguna dapat membatalkan atau mengunduh salinan data saat ini dari dialog.
- PP-043 membuka Tithe dari Budget mingguan, Budget bulanan, dan Pengaturan. PP-044 memperjelas arah tautan Ringkasan dan akses pengelolaan rekening dari Riwayat kosong, serta memperbarui Panduan fitur.
- Lulus 18 tes terarah, 40 tes suite penuh, build PWA dengan peringatan ukuran chunk, dan Chromium pada 320 dan 1440 px untuk ruang lokal dan demo. Akun hosted, perangkat fisik, dan Preview belum diuji. PP-044 menunggu dibukanya kembali verifikasi cloud. [Rencana dan hasil tes](docs/TEST_BACKUP_TITHE_NAV.md)

### 6 Desember 2026 WIB — Panduan fitur

- PP-034 menambah panduan referensi di Pengaturan dengan delapan topik, langkah penggunaan, dan tautan ke layar terkait. PP-003 ditunda atas arahan pengguna.
- Lulus 40 tes, build PWA dengan peringatan ukuran chunk, dan Chromium pada 320, 375, dan 1440 px. Uji mencakup keyboard, sentuhan, fokus, bahasa, tema gelap, dan offline. Preview dan perangkat fisik belum diuji. [Rencana dan hasil tes](docs/TEST_PHASE_4_GUIDE.md)

### 6 Desember 2026 WIB — Rekonsiliasi transfer saat impor

- PP-026 menambah pemilihan pasangan transfer di tinjauan OCR. Konfirmasi dapat menautkan baris ke transfer lama atau mengubah sisi lama hasil OCR menjadi transfer. Biaya admin tetap terpisah dan kedua baris dikenali saat impor ulang.
- Lulus delapan tes terarah, 40 tes suite penuh, build PWA dengan peringatan ukuran chunk, dan Chromium pada 320, 375, dan 1440 px. Uji browser mencakup OCR gambar sintetis, keyboard, penyimpanan offline, dan impor ulang. Perangkat fisik dan Preview belum diuji. Tidak ada migrasi database. [Rencana dan hasil tes](docs/TEST_PHASE_3_IMPORT.md)

### 6 Desember 2026 WIB — Posisi bintang nominal

- Kembalikan tombol simpan nominal favorit ke kanan `000`. Build, 38 tes, dan regresi Chromium lulus pada salinan dev bersih. Build worktree gabungan masih terhambat perubahan komposisi saldo yang belum selesai.

### 6 Desember 2026 WIB — Komposisi saldo dan panel kantong dana

- PP-013 menambah halaman Sumber dana dari Ringkasan. Saldo bersih, Dana Bebas, dan dana disisihkan tampil di atas daftar yang bisa membuka overview tiap akun. Batang membandingkan saldo positif, sementara saldo nol dan negatif tetap tampil dengan nominalnya.
- PP-010 merapikan panel Goals dan overview akun dengan rincian saldo dan baris kantong yang membuka editor. Penghapusan dikonfirmasi di editor dan tetap memeriksa referensi transaksi serta aturan gaji. Tabungan lama mempertahankan alokasinya saat mulai diatur.
- Lulus 14 tes terarah, 38 tes suite penuh, build PWA dengan peringatan ukuran chunk, serta Chromium pada 320, 375, dan 1440 px. Uji mencakup transfer pada data uji, fokus keyboard, tema, bahasa, saldo nonpositif, daftar kosong, alokasi lama, CRUD kantong, progres Goal, penolakan penghapusan, penyimpanan setelah muat ulang, dan kontrol Cashflow. Lint statis dan render Hallmark lulus tanpa temuan. Render menghasilkan lima tangkapan layar halaman Sumber dana. Perangkat fisik dan Preview menunggu verifikasi saat push. [Rencana tes](docs/TEST_PHASE_2_BALANCES.md)

### 6 Desember 2026 WIB — Penyempurnaan panel nominal

- Satukan penanda Rupiah, angka, dan pintasan `000` dalam satu bingkai. Perbesar angka dan gunakan garis utuh pada tombol simpan nominal favorit.
- Lulus 38 tes, build PWA, dan regresi Chromium pada 320, 375, serta 1440 px. Preview menunggu push lokal.

### 6 Desember 2026 WIB — Form Catat transaksi

- PP-015 menyatukan pemilih jenis berikon, bidang nominal Rupiah, tombol `000`, dan favorit. Transfer menampilkan Dari → Ke. Area gulir menyesuaikan tinggi viewport yang terlihat untuk menjaga akses ke tombol Simpan.
- Lulus 22 tes terarah, 38 tes suite penuh, build PWA, dan Chromium pada 320, 375, dan 1440 px. Pengeluaran lewat favorit tetap empat tindakan. Skenario pemasukan Tithe, transfer dan koreksi, nominal nol, serta transfer ke akun yang sama lulus. Pesan validasi dan tombol Simpan terlihat pada simulasi viewport setinggi 340 px.
- Build masih melaporkan peringatan ukuran chunk. Keyboard perangkat fisik belum diuji. Preview PP-015 menunggu push.

### 6 Desember 2026 WIB — Pengaturan, profil ruang, dan preferensi Tithe

- PP-032 mengelompokkan Pengaturan menjadi profil, preferensi, keuangan, dan data. Pengguna dapat membuka backup atau pengingat lewat pintasan. Profil akun cloud memberi akses ke sinkronisasi saat perubahan masih tertunda sebelum keluar.
- PP-028 menambahkan sakelar alokasi Tithe baru. Ruang pribadi baru mulai nonaktif, backup lama tanpa preferensi tetap aktif, dan koreksi serta pembayaran alokasi yang sudah ada tetap tersedia.
- Lulus 22 tes terarah, 38 tes suite penuh, build PWA, dan `git diff --check`. Chromium pada 320, 375, 740, dan 1440 px memverifikasi fokus, tema, bahasa, backup offline dan pemulihan, serta pembayaran saat sakelar mati. Supabase simulasi memverifikasi kegagalan dan retry sinkronisasi, pergantian akun, serta penyimpanan preferensi.
- Build masih melaporkan peringatan ukuran chunk. Uji hosted dan perangkat fisik tetap dijeda. Preview menunggu push. Tidak ada migrasi database.

### 6 Desember 2026 WIB — Rencana fase pengembangan

- Catat empat fase untuk sepuluh usulan backlog. Jeda PP-004, PP-021, dan PP-016. PP-004 dan PP-021 tetap menjadi gate Production Core.

### 5 Desember 2026 WIB — Verifikasi Supabase dev

- PP-021 dan PP-004 lulus uji SQL dengan data sementara yang di-rollback. Pembaruan dengan revisi yang sesuai berhasil, revisi lama mengubah nol baris, dan akun kedua tidak bisa membaca atau memperbarui ledger pertama. Auth hosted mengaktifkan email, Google, pendaftaran, dan konfirmasi email. Pengiriman SMTP, reset, login serta penautan Google, pergantian akun, dan sinkronisasi lewat dua perangkat masih menunggu uji PWA.
- PP-016 men-deploy `nightly-reminders` v1, mengaktifkan ekstensi Cron dan pg_net, dan menyimpan URL dev di Vault. GET mengembalikan 503 dengan kunci VAPID publik kosong. POST tanpa kredensial mengembalikan 401. Vault belum memuat secret Cron. Jadwal 20.00 WIB dan pengiriman ke HP menunggu konfigurasi secrets.
- Enam tes terarah, seluruh 35 tes, dan build PWA lulus.

### 5 Desember 2026 WIB — Test plan dan gate akhir fase

- Wajibkan test plan berbasis kriteria penerimaan dan tahap verifikasi di akhir setiap fase implementasi. Catat hasil serta blocker; build saja tidak cukup untuk menandai pekerjaan selesai.

### 5 Desember 2026 WIB — Aturan triage backlog agent

- Tambahkan aturan agar prompt singkat untuk triage menghasilkan ranking item dan alasan berdasarkan gate, dependensi, kesiapan, dampak, serta milestone; agent menunggu pilihan pengguna sebelum mengubah tracker atau mulai implementasi.

### 4 Desember 2026 WIB — Sematan Ringkasan dan sinkronisasi saat kembali

- PP-007 mengembalikan ikon pin di samping saldo sumber dana, dengan target sentuh 44 px, label aksesibel, dan tooltip. Baris sumber dana dan kartu sematan membuka overview akun.
- PP-021 memeriksa sinkronisasi saat aplikasi aktif kembali. Validasi pada Supabase dev dan dua perangkat fisik masih tertunda.
- Verifikasi lokal mencakup 35 tes, build lokal dan cloud, serta alur sematan di Chromium pada lebar 320 dan 1440 px. Dua profil browser dengan Supabase simulasi memverifikasi edit offline, sinkronisasi saat koneksi kembali, tarik perubahan saat aplikasi aktif kembali, penghapusan, dan konflik yang mempertahankan kedua versi.

### 4 Desember 2026 WIB — Pisahkan deskripsi backlog dan tracker PM

- Jadikan `docs/BACKLOG.md` sumber spesifikasi dan riset, serta tambahkan `docs/BACKLOG_TRACKER.md` untuk ID, status, prioritas, milestone, dan tautan deskripsi.
- Tambahkan aturan di `AGENTS.md` agar agent membuat atau memperbarui deskripsi dan tracker bersama, dan menandai pekerjaan selesai setelah verifikasi serta pencatatan changelog.

### 4 Desember 2026 WIB — Pencatatan tanpa akun

- Buka Ringkasan langsung tanpa sesi. **Mulai ruang pribadi** tersedia di Ringkasan untuk menyiapkan catatan lokal. **Buat akun** dan **Masuk** tersedia untuk sinkronisasi.
- Pilih **Lanjut tanpa akun** dari form masuk untuk kembali ke catatan lokal. **Coba demo** tetap membuka data contoh yang terpisah.
- 35 tes dan kedua build lulus. Chromium pada 320 dan 1440 px memverifikasi data lokal setelah muat ulang, navigasi keyboard, demo offline, dan masuk dengan Supabase simulasi. Vercel Preview menunggu push. Perubahan ini memakai skema yang sudah ada.

### 4 Desember 2026 WIB — Ajakan masuk dari demo

- Pilih **Coba demo** dari layar masuk. Kembali ke **Buat akun** atau **Masuk** dari Ringkasan dan Pengaturan demo. Ringkasan mode lokal menjelaskan penyimpanan browser dan membuka **Data dan backup**.
- **Buka catatan lokal** muncul jika ada ledger dari mode lokal pada alamat web yang sama. Demo, catatan lokal, dan catatan akun memakai penyimpanan terpisah.
- 35 tes dan build lokal serta cloud lulus. Chromium pada 320 dan 1440 px memverifikasi alur dengan respons Supabase simulasi, keyboard, dan demo saat offline. Vercel Preview menunggu push. Perubahan ini memakai skema yang sudah ada.

### 4 Desember 2026 WIB — Pendaftaran publik, pembagian gaji, dan konfigurasi pengingat

- Tambah pendaftaran email, masuk lewat Google, permintaan reset kata sandi, dan form pemulihan. Kebijakan pendaftaran publik ditetapkan. Proyek hosted masih membutuhkan SMTP, pengaturan provider Google, dan URL kembali.
- Atur pembagian gaji berdasarkan rekening dan kategori. Pilih persentase atau nominal tetap per kantong dan konfirmasi pratinjau saat mencatat. Sakelar global dan pilihan per transaksi memungkinkan pembagian dilewati.
- Tambah skrip Cron pukul 20.00 WIB berbasis Vault. Endpoint dev masih mengembalikan 404 dan konfigurasi hosted menunggu akses admin.
- 35 tes dan build lulus. Chromium pada 320 dan 1440 px memverifikasi pembagian gaji serta alur auth dengan respons simulasi. Vercel Preview menunggu push.

### 4 Desember 2026 WIB — Overview sumber dana dan pencocokan saldo

- Buka rincian rekening dari daftar sumber dana atau kartu sematan. Lihat saldo, kantong, kontribusi setiap Goal, serta transaksi terbaru dengan arah transfer.
- Buka pencocokan saldo dengan rekening terpilih. Simpan titik cocok, buka Riwayat sejak tanggal itu, atau isi draf pengeluaran saat mutasi menunjukkan transaksi yang belum tercatat. Koreksi riwayat lama menandai pencocokan untuk ditinjau ulang.
- 33 tes dan build lulus. Uji Chromium pada lebar 320 dan 1440 px mencakup navigasi keyboard, tabungan lama, kontribusi lintas rekening, pembuatan kantong, selisih bertanda, serta penyimpanan dan koreksi pencocokan setelah muat ulang. Vercel Preview menunggu push. Snapshot Supabase yang ada mendukung field opsional tanpa migrasi.

### 4 Desember 2026 WIB — Perbaiki label dropdown dan aksi sematan

- Label **Jenis** dan label dropdown lainnya membuka daftar pilihan PocketPulse. Aksi **Sematkan** dan **Lepas pin** menampilkan teks, penjelasan fungsi, dan konfirmasi di Ringkasan.
- 32 tes dan build lulus. Chromium pada lebar 320 dan 1440 px memverifikasi sentuhan, klik, keyboard, validasi form wajib, simpan kategori, serta sematan setelah muat ulang. Vercel Preview menunggu push. Perubahan ini memakai penyimpanan yang sudah ada.

### 4 Desember 2026 WIB — Impor mutasi BNI, GoPay, dan BCA

- Pindai tangkapan layar PNG atau JPG dari Riwayat. OCR berjalan di perangkat. Tinjau tanggal, jenis, dan nominal, pilih kategori per baris atau sekaligus, tandai transfer internal, lalu simpan batch. Deteksi duplikat mencocokkan draf dan Riwayat serta menandai baris dari file yang sama.
- 32 tes dan build lulus. Chromium memeriksa 11 baris BNI, 8 GoPay, dan 9 BCA pada lebar 320 px, termasuk konfirmasi tanggal GoPay dan nominal pecahan BCA. Simpan massal dan impor ulang offline diverifikasi pada 1440 px. Vercel Preview menunggu push. Tidak diperlukan migrasi Supabase.

### 4 Desember 2026 WIB — Alokasi budget, Goals, dan Riwayat

- Pindahkan sisa budget ke kategori lain atau sisihkan sisa periode gajian yang sudah ditutup ke kantong. Filter **Lewat budget awal** tetap membandingkan pengeluaran dengan rencana awal. Salin limit tetap memakai rencana awal.
- Tambah dana dari Goals, lihat kebutuhan per gajian, arsipkan tujuan, dan bayar pengeluaran langsung dari satu kantong. Koreksi atau penghapusan transaksi mengembalikan debit kantong lama.
- Cocokkan saldo rekening serta buat draf duplikasi transaksi dari Riwayat.
- 27 tes dan build lulus. Chromium pada lebar 320 dan 1440 px memverifikasi alur, validasi, navigasi keyboard, dan buka ulang offline. Unduh dan pemulihan backup mempertahankan seluruh snapshot di profil bersih. Snapshot JSONB yang sudah ada menerima field opsional. Vercel Preview dan uji cloud lintas perangkat masih tertunda.

### 4 Desember 2026 WIB — Tambahkan pilihan tema

- Pilih **Ikuti perangkat**, **Terang**, atau **Gelap** di Pengaturan. Tema mengikuti perangkat secara default dan pilihan tersimpan lokal, termasuk saat aplikasi dibuka offline.
- 23 tes dan build lulus. Chromium memverifikasi pemilihan tema lewat keyboard, perubahan tema perangkat, terjemahan, target sentuh, dan buka ulang offline di lebar 320, 375, dan 1440 px. Pengeluaran, koreksi, transfer, dan filter lulus dalam tema gelap di HP dan desktop. Vercel Preview menunggu push. Tema memakai penyimpanan lokal.

### 4 Desember 2026 WIB — Terapkan Rad Spacing pada alur harian

- Rapikan hierarki jarak di Ringkasan, Catat transaksi, dan Riwayat memakai token CSS 4, 8, 12, 16, 24, dan 32 px. Jarak antarbagian Ringkasan menjadi 24 px, antargrup Catat 16 px, dan gutter HP 16 px.
- 23 tes dan build lulus. Chromium dengan data contoh memverifikasi pengeluaran, koreksi, transfer, filter, fokus keyboard, validasi, dan konfirmasi di HP dan desktop. Cek ukuran target dan tombol Simpan juga lulus pada lebar 320 px, lanskap 667 px, dan tablet 768 px. Vercel Preview menunggu push. Perubahan CSS ini memakai backend yang sudah ada.

### 4 Desember 2026 WIB — Perbarui bentuk ikon pada kisi

- Kembalikan susunan kisi dan jarak form kategori serta sumber dana. Ganti bentuk ikon Bank, Dompet, Tabungan, Makan, Belanja, Pekerjaan, Tagihan, dan Mobil dengan bentuk Lucide yang lebih mudah dibedakan. Pilihan yang disimpan tetap memakai kunci yang sama.
- 23 tes dan build lulus. Uji Chromium di HP dan desktop mencakup kisi, pemilihan ikon, dan pemulihan backup lama. Perubahan ini tidak memerlukan aktivasi backend.

### 4 Desember 2026 WIB — Rapikan jarak form tampilan

- Kelompokkan ikon, warna, dan pratinjau di form kategori dan sumber dana. Pakai jarak 4, 8, 12, 16, dan 24 px dari elemen terkecil sampai batas antarbagian. Target warna menjadi 44 × 44 px.
- 23 tes dan build lulus. Jarak, keyboard, dan simpan pilihan diuji dengan Chromium pada lebar 320, 375, dan 1440 px. Perubahan CSS dan struktur form ini tidak memerlukan aktivasi backend.

### 4 Desember 2026 WIB — Rapikan pemilih ikon

- Tampilkan pilihan awal bernama sesuai jenis sumber dana atau kategori. Simpan katalog lengkap di **Ikon lainnya** dan tampilkan nama ikon terpilih di pratinjau.
- 23 tes dan build lulus. Uji Chromium mencakup pilihan, navigasi keyboard, dan simpan lalu buka ulang pada lebar 320, 375, dan 1440 px. Perubahan ini tidak memerlukan aktivasi backend.

### 4 Desember 2026 WIB — Bedakan ikon navigasi dan sumber dana

- Gunakan ikon daftar untuk Budget dan target untuk Goals. Perbarui ikon makan, belanja bahan pokok, dan tagihan.
- Sumber dana baru mendapat ikon awal gedung bank, kartu, atau uang kertas sesuai jenisnya. Pilihan manual dan ikon dalam backup lama tetap dapat dibaca.
- 23 tes dan build lulus. Uji Chromium meliputi navigasi HP dan desktop, pilihan ikon melalui keyboard, simpan dan reload, serta pemulihan backup sebelum penambahan ikon uang kertas. Perubahan ini tidak memerlukan migrasi backend.

### 4 Desember 2026 WIB — Kembalikan header dan navigasi HP

- Kembalikan header saldo hijau dari tepi ke tepi, pintasan Riwayat di atas, dan pil navigasi ikon dengan tombol **+** terpisah. Sisa jatah tetap langsung di bawah saldo.
- 23 tes dan build lulus. Uji Chromium memeriksa pintasan Riwayat, tombol **+**, navigasi, pengeluaran, koreksi, dan transfer, termasuk preview produksi offline. Perubahan tampilan ini tidak memerlukan aktivasi backend.

### 4 Desember 2026 WIB — Redesign alur pencatatan

- Dahulukan saldo tersedia, dana disisihkan, dan nominal sisa jatah. Letakkan transaksi terbaru sebelum rekap periode dan tampilkan Catat serta Riwayat di navigasi bawah HP.
- Pertahankan Simpan dalam jangkauan, tampilkan pesan untuk nominal Rp0 di kolom nominal, dan sediakan tautan dari konfirmasi ke transaksi yang tersimpan. Filter Riwayat dapat dibuka saat dibutuhkan.
- 23 tes dan build lulus. Verifikasi Chromium pada 375 × 667 dan 1440 × 900 mencakup pengeluaran, koreksi, transfer, fokus keyboard, favorit, dan filter. Preview produksi lokal berhasil dibuka ulang dan ditulisi saat offline.
- Preview Vercel dan uji sinkronisasi lintas perangkat menunggu langkah rilis berikutnya. Redesign tidak memerlukan migrasi atau fungsi baru.

### 3 Desember 2026 — Hapus pratinjau palet

- Hapus pratinjau palet dari Pengaturan beserta komponen dan teks terjemahan terkait. Eksplorasi palet ditunda sesuai permintaan pengguna. Verifikasi memakai tes dan build, tanpa kebutuhan aktivasi backend.

### 3 Desember 2026 — Rapikan form dan input budget harian

- Tampilkan kartu Pemasukan dan Pengeluaran di atas Ringkasan dan tautkan ke Riwayat sesuai periode.
- Ganti popup dropdown dengan daftar yang mengikuti tema, pilihan aktif, dan navigasi keyboard. Rapikan nominal favorit menjadi chip dengan aksi bintang kecil.
- Tambahkan input budget per hari untuk Senin–Jumat. Rp23.000 per hari disimpan sebagai total Rp115.000. Limit lama dibuka sebagai total.
- Tambahkan pratinjau Forest Lime, Ocean Sand, Terracotta Cream, dan Teal Mint di Pengaturan.
- Endpoint pengingat Supabase mengembalikan 404 pada pemeriksaan 3 Desember 2026 WIB. Tampilkan alasan layanan belum aktif dan sediakan tes notifikasi lokal. Pengiriman malam masih memerlukan deployment fungsi, secrets, dan Cron.
- 23 tes dan build lulus. Pengujian browser dan penerimaan notifikasi HP masih tertunda karena akses browser serta perangkat belum tersedia.

### 3 Desember 2026 — Goals, kantong dana, dan pintasan harian

- Tambah menu Goals dengan target, tenggat opsional, progres lintas rekening, dan kantong dana bernama. Saldo tersedia memperhitungkan kantong. Akun tabungan lama mempertahankan alokasinya saat konfigurasi kantong.
- Tambah pin rekening di Ringkasan dan simpan/pilih/hapus nominal favorit pada form transaksi.
- Tambah alokasi Tithe manual beserta koreksi dan pembayaran yang terhubung.
- 23 tes dan build lulus. Pengujian browser belum terlaksana karena akses browser otomatis dan izin Computer Use tidak tersedia. Transaksi yang melebihi Dana Bebas meminta penyesuaian kantong di Goals terlebih dahulu.
- Field snapshot opsional kompatibel dengan backup lama. Skema Supabase JSONB mendukung field tambahan. Status Vercel Preview perlu diverifikasi setelah push.

### 2 Desember 2026 — Konteks kerja agent

- Perbarui arsitektur sesuai implementasi PWA dan Supabase. Tambahkan handoff terkini dan format ADR, lalu arahkan agent ke dokumen sesuai tugas. Tautan lokal dan format diff diperiksa. Perubahan dokumentasi ini tidak memerlukan aktivasi backend atau deployment.

### 27 November 2026 — Pemilih Riwayat dan grafik sisa jatah

- Gunakan pemilih berikon untuk kategori, sumber dana, dan jenis transaksi di Riwayat. Pilihan aktif ditandai centang dan daftar panjang bisa digulir.
- Tampilkan satu batang yang menunjukkan persentase dan nominal total sisa jatah untuk bagian hari yang aktif di Ringkasan.
- Ganti sorotan tap bawaan dengan respons tekan tombol dan pertahankan indikator fokus keyboard. Build, 21 tes, serta uji Chromium ukuran HP dan desktop lulus. Perubahan siap dikirim bersama pembaruan berikutnya.

### 27 November 2026 — Alur harian di HP

- Ringkas pemilih transaksi menjadi enam kategori cepat. Tambahkan pencarian dan pembuatan dari form, serta arsip kategori yang mempertahankan riwayat.
- Tampilkan sisa jatah hari ini dan pintasan Riwayat di Ringkasan. Tambahkan pencarian catatan, filter jenis, dan hapus semua filter di Riwayat. Tempatkan pemasukan dan pengeluaran dekat arus kas bersih di Cashflow.
- Tambahkan pratinjau salin limit periode gajian, status simpan lokal dan konfirmasi sinkron setelah transaksi, serta swipe di antara menu HP.
- Build dan 21 tes lulus. Uji Chromium mencakup pencatatan dengan 24 kategori, perlindungan limit yang sudah diisi, swipe, dan konfirmasi status sinkron dengan server tiruan. Bentuk snapshot masih kompatibel dengan backup lama dan tidak memerlukan migrasi Supabase.

### 27 November 2026 — Gabungkan Insight ke Cashflow

- Satukan ringkasan arus kas, grafik pengeluaran, dan rincian kategori di Cashflow. Pakai periode gajian 25–24 sebagai default, dengan pilihan Minggu ini dan Bulan kalender. Tautan Insight lama membuka Cashflow dan pengaturan limit tetap di Budget.
- Build dan 19 tes lulus. Uji browser mencakup tiga periode, filter Riwayat per hari dan kategori, tautan lama, serta navigasi pada layar 320 piksel. Pembaruan siap dikirim bersama perbaikan berikutnya dan tidak memerlukan migrasi Supabase.

### 27 November 2026 — Warna kartu Pengeluaran di Cashflow

- Bedakan kartu Pengeluaran dengan ikon dan nominal merah serta latar merah muda. Build, 18 tes, dan cek warna di browser HP lulus. Siap dikirim bersama pembaruan berikutnya.

### 27 November 2026 — Navigasi HP mengambang

- Jadikan navigasi bawah pil hijau gelap. Sorot ikon menu aktif, tampilkan namanya saat ruang cukup, dan letakkan tombol **+** di samping pil.
- Build dan 18 tes lulus. Uji browser mencakup lima menu di layar 320–430 piksel, navigasi keyboard, simpan transaksi dari tombol **+**, dan tampilan desktop. Perubahan ini tidak memerlukan migrasi Supabase.

### 27 November 2026 — Cashflow berdasarkan bulan kalender

- Tambah menu Cashflow dengan grafik pengeluaran interaktif, total pemasukan dan pengeluaran, arus kas bersih, serta kategori yang menaut ke Riwayat. Rekap memakai tanggal 1 hingga akhir bulan.
- Tambah **To payday** dengan tanggal, sisa hari, dan progres menuju tanggal 25 di WIB.
- Build dan 18 tes lulus. Uji browser lokal mencakup navigasi pada layar 320 piksel, pergantian bulan, dan filter Riwayat. Perubahan siap dikirim bersama perbaikan berikutnya dan tidak memerlukan migrasi Supabase.

### 27 November 2026 — Tambahan ikon kategori dan sumber dana

- Tambahkan 16 ikon, termasuk kereta, mobil, bus, taksi, bahan bakar, parkir, dan kebutuhan harian.
- Build dan 16 tes lulus. Uji browser mobile mencakup penyimpanan ikon kereta dan mobil, label Inggris, serta pencatatan transaksi dengan 24 kategori. Pembaruan ini tidak memerlukan migrasi Supabase.

### 27 November 2026 — Kategori pertama dari form transaksi

- Saat daftar kategori pemasukan atau pengeluaran kosong, isi nama kategori langsung di form. Kategori dan transaksi tersimpan bersamaan.
- Build dan 16 tes lulus. Uji browser mobile mencakup pemasukan pertama dengan Tithe, saldo dan riwayat setelah buka ulang, pemilihan kategori yang sudah dibuat, pengeluaran pertama, dan transfer. Pembaruan ini tidak memerlukan migrasi Supabase.

### 27 November 2026 — Saldo tersedia di Ringkasan

- Jadikan saldo tersedia sebagai angka utama. Akun yang ditandai khusus tabungan atau dana darurat masuk saldo yang disisihkan. Pindahkan pilihan periode ke kartu tren pengeluaran.
- Build dan 16 tes lulus. Cek browser dengan data contoh memastikan penanda akun memperbarui saldo tersedia dan pergantian periode hanya memperbarui rekap. Perubahan siap di workspace untuk deploy Vercel manual dan tidak memerlukan migrasi Supabase.

### 27 November 2026 — Palet hijau pada layout mobile

- Kembalikan palet hijau PocketPulse pada header, grafik, tombol, dan tema PWA. Verifikasi warna di Ringkasan, Insight, dan form transaksi di browser. Build dan 15 tes lulus. Pembaruan tampilan ini tidak memerlukan migrasi Supabase.

### 27 November 2026 — Layout mobile Ringkasan, Insight, dan Catat transaksi

- Ringkasan menonjolkan total pengeluaran dan progres budget. Insight menampilkan grafik dan rincian per kategori untuk minggu ini, satu periode gajian, tiga periode, atau dua belas periode. Form transaksi menampilkan nominal besar dan kisi kategori. Tombol tambah ada di tengah navigasi bawah.
- Verifikasi lokal mencakup build, 15 tes, navigasi dan periode Insight, pencatatan pengeluaran contoh, tautan grafik ke Riwayat, serta akses form pemasukan dan transfer. Perubahan ini bisa dipasang lewat Vercel Preview tanpa migrasi Supabase.

### 27 November 2026 — Form, budget, dan sinkronisasi

- **Form transaksi.** Pemilih kategori dan sumber dana menampilkan ikon berwarna. Pemilih ikon di Pengaturan memakai kisi, dengan pilihan warna tambahan. Nominal memakai pemisah ribuan saat diketik dan tombol `000`. Quick fill favorit mengisi kategori dan sumber dana. [Commit `8872a58`](https://github.com/RaphChristophr/PocketPulse/commit/8872a58)
- **Subkategori.** Pengeluaran seperti KRL dan GoRide bisa dikelompokkan di bawah Transportasi. Nominalnya dihitung ke jatah kategori induk satu kali. [Commit `8872a58`](https://github.com/RaphChristophr/PocketPulse/commit/8872a58)
- **Tithe.** Centang **Sisihkan Tithe (10%)** saat mencatat pemasukan untuk membuat alokasi. Budget menampilkan riwayat, jumlah yang sudah dibayar, dan status belum dibayar, dibayar sebagian, atau lunas. [Commit `37efadf`](https://github.com/RaphChristophr/PocketPulse/commit/37efadf)
- **Ringkasan.** Tambah grafik pengeluaran harian dan tampilan sisa jatah hari ini serta sisa periode gajian. [Commit `37efadf`](https://github.com/RaphChristophr/PocketPulse/commit/37efadf)
- **Auto-sync.** Perubahan tersimpan lokal terlebih dahulu dan disinkronkan saat aplikasi aktif dan online. Pengaturan menampilkan status sinkronisasi dan konflik antarperangkat. [Commit `f205118`](https://github.com/RaphChristophr/PocketPulse/commit/f205118)
- **Bahasa.** Tambah pilihan Bahasa Indonesia dan English di Pengaturan. Format angka dan tanggal mengikuti bahasa pilihan. [Commit `2b82eaf`](https://github.com/RaphChristophr/PocketPulse/commit/2b82eaf)
- **Pengingat pukul 20.00 WIB.** Antarmuka, service worker, kode fungsi pengiriman, dan tabel langganan sudah dibuat. Pada pemeriksaan terakhir, fungsi pengiriman dan jadwal Supabase Cron masih menunggu aktivasi, sehingga notifikasi HP belum aktif. [Commit `2b82eaf`](https://github.com/RaphChristophr/PocketPulse/commit/2b82eaf)
- **Dokumentasi dev.** Tambah checklist GitHub, Supabase, dan Vercel untuk setiap pembaruan. [Commit `c9d6bda`](https://github.com/RaphChristophr/PocketPulse/commit/c9d6bda)
- **Panduan chat baru.** Tambah `AGENTS.md` agar Codex membaca konteks dari repo, mencatat ide di backlog, dan memperbarui changelog setelah tahap dev selesai. [Panduan Codex](AGENTS.md)

### 26 November 2026 — Supabase, Vercel, dan instalasi PWA

- Tambah login Supabase, penyimpanan cloud dengan akses per akun, dan sinkronisasi manual. Siapkan proyek Supabase dev serta Vercel Preview dan verifikasi halaman login Preview. [Commit `f78a501`](https://github.com/RaphChristophr/PocketPulse/commit/f78a501)
- Perbaiki instalasi PWA pada Preview yang diproteksi Vercel. Browser menyertakan kredensial saat mengambil manifest, dan service worker disiapkan sebelum login PocketPulse. [Commit `bbdbe73`](https://github.com/RaphChristophr/PocketPulse/commit/bbdbe73)
- Simpan rencana fitur di backlog dan tetapkan alur commit serta push ke `dev` setelah perubahan siap. [Commit `cf7de25`](https://github.com/RaphChristophr/PocketPulse/commit/cf7de25)

## 0.1.0 — MVP awal, 26 November 2026

- Rancang pengganti Notes untuk mencatat transaksi dari HP. Bandingkan proyek open-source, lalu pilih membangun PocketPulse sendiri agar aturan budget mengikuti pola pribadi. Dokumentasikan PRD, scope MVP, wireframe, model data, dan tahap implementasi beserta testing.
- Buat PWA mobile-first dengan pencatatan pemasukan, pengeluaran, dan transfer antar sumber dana. Sediakan saldo, tabungan, riwayat, pengelolaan kategori, ekspor CSV, dan backup JSON.
- Tetapkan budget mingguan **Senin–Jumat, Sabtu, dan Minggu** serta periode gajian bulanan **tanggal 25–24**. Simpan data di IndexedDB agar pencatatan bisa berjalan offline setelah PWA siap.
- Inisialisasi repositori GitHub dan push MVP dengan versi paket `0.1.0`. [Commit `b654e04`](https://github.com/RaphChristophr/PocketPulse/commit/b654e04)

## Cara mencatat perubahan berikutnya

Tambahkan perubahan yang terlihat pengguna atau memengaruhi operasi ke **Unreleased**. Catat tanggal WIB, ringkasan, tautan commit, dan status jika perlu aktivasi di layanan lain. Saat nomor versi dan tag rilis sudah ditetapkan, pindahkan entri yang masuk rilis ke bagian versi tersebut. Gunakan [Backlog](docs/BACKLOG.md) untuk usulan dan [Checklist dev](docs/DEV_RELEASE_CHECKLIST.md) untuk memverifikasi perubahan setelah push.

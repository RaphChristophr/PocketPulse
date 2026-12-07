# Backlog PocketPulse

Deskripsi, batasan, dan kriteria penerimaan tiap item disimpan di sini. Gunakan [Backlog Tracker](BACKLOG_TRACKER.md) untuk status, prioritas, dan milestone.

## Audit dan permudah akses ke semua fitur

<a id="pp-044"></a>

Petakan jalur masuk semua fitur PocketPulse. Mulai dari tugas yang ingin dilakukan pengguna, lalu catat layar awal, jumlah ketukan, kebutuhan menggulir, kejelasan label, dan hambatan yang ditemukan. Periksa di HP dan desktop, termasuk ruang lokal, demo, dan akun cloud untuk fitur yang relevan.

Mulai dari Budget, Riwayat, Cashflow, Sumber dana, Goals, dan Pengaturan. Uji tugas seperti membuka Tithe, impor mutasi, duplikasi transaksi, cocokkan saldo, mengelola kantong, memulihkan backup, dan menemukan panduan. Gunakan [PP-043](#pp-043) untuk perbaikan akses Tithe yang sudah dicatat.

Kriteria penerimaan. Setiap fitur punya jalur masuk yang tercatat. Untuk hambatan yang terbukti, perbaiki label, posisi, atau pintasannya pada layar yang relevan, lalu ulangi skenario yang sama. Bandingkan jumlah ketukan dan apakah pengguna bisa menemukan aksi tanpa arahan. Perbarui Panduan Fitur sesuai jalur yang dirilis.

## Permudah akses ke menu Tithe

<a id="pp-043"></a>

Tithe saat ini ada di bawah daftar Budget bulanan, sedangkan sakelarnya berada di Pengaturan. Tambahkan pintasan bernama **Tithe** di bagian atas Budget, terlihat sebelum daftar kategori pada tampilan mingguan dan bulanan. Ketuk untuk membuka panel Tithe langsung. Tambahkan **Buka Tithe** di Pengaturan → Keuangan → Tithe dan cantumkan kedua jalur di Panduan fitur.

Uji di HP bahwa pengguna bisa membuka Tithe dari Budget tanpa menggulir daftar. Saat fitur nonaktif, tampilkan riwayat dan akses pembayaran untuk alokasi lama yang masih terbuka sesuai aturan sakelar. Jika belum ada alokasi, jelaskan status nonaktif dan arahkan ke Pengaturan. Uji tombol kembali dan navigasi keyboard. [Aturan sakelar Tithe](#pp-028)

## Pratinjau sebelum memulihkan backup

<a id="pp-038"></a>

Saat pengguna memilih file di **Pengaturan → Data dan backup → Pulihkan backup**, validasi file lalu bandingkan catatan perangkat dan isi file sebelum meminta konfirmasi penggantian. Tampilkan jumlah transaksi, jumlah sumber dana, dan tanggal transaksi terakhir di masing-masing sisi. Beri label tanggal tersebut secara eksplisit agar pengguna bisa membedakannya dari tanggal pembuatan backup. Sediakan **Batal**, **Unduh backup saat ini**, dan **Ganti dengan isi file**.

Contoh uji: perangkat berisi 120 transaksi sampai 6 Desember, file berisi 98 transaksi sampai 1 Desember. Kedua ringkasan terlihat sebelum konfirmasi. Membatalkan, mengunduh salinan, atau memilih file rusak mempertahankan 120 transaksi. Setelah pengguna mengonfirmasi file yang valid, Riwayat memuat 98 transaksi dari file tersebut. Gunakan tanda kosong yang jelas bila file valid berisi nol transaksi.

## Insight keuangan akhir bulan

<a id="pp-041"></a>

Saat bulan kalender berakhir di WIB, sediakan rekap personal berdasarkan transaksi yang tercatat. Mulai tanggal 1, tampilkan satu pintasan **Lihat insight bulan lalu** di Cashflow dan simpan akses ke bulan terdahulu. Hitung saat aplikasi dibuka, termasuk jika pengguna melewatkan pergantian bulan. Untuk versi awal, gunakan laporan di aplikasi.

Tampilkan pemasukan, pengeluaran, dan arus kas bersih sesuai aturan Cashflow. Pilih satu perubahan yang membantu pengguna memahami pengeluarannya, misalnya kategori dengan kenaikan nominal terbesar dibanding bulan kalender sebelumnya. Cantumkan kedua nominal, selisih, dan tautan ke Riwayat dengan periode serta kategori terisi. Jika bulan pembanding kosong, tampilkan ringkasan bulan ini saja. Jika bulan laporan kosong, jelaskan bahwa belum ada transaksi tercatat. Hitung ulang setelah transaksi lama dikoreksi.

Contoh uji: pemasukan Rp5 juta dan pengeluaran Rp4,2 juta menghasilkan arus kas bersih +Rp800.000. Jika Transportasi naik dari Rp450.000 menjadi Rp600.000, tampilkan kenaikan Rp150.000. Uji transfer antar rekening, Februari, pergantian tahun, serta transaksi pada tanggal 24, 25, dan hari terakhir bulan. Jangan bandingkan pengeluaran bulan kalender dengan limit periode gajian 25–24.

## Tebak dulu, baru lihat pengeluaranmu

<a id="pp-040"></a>

Saat satu periode gajian selesai, tawarkan satu pertanyaan opsional di Cashflow tentang kategori yang sering dipakai. Pengguna bisa menebak nominal atau langsung melihat jawabannya. Buka hasil dengan total tercatat, selisih dari tebakan, jumlah transaksi, dan pintasan ke Riwayat dengan kategori serta periode terpilih. Gunakan bahasa netral. Jawaban bersumber dari catatan pengguna dan tebakan hanya berlaku dalam sesi itu.

Contoh uji. Untuk pertanyaan “Berapa yang kamu keluarkan buat ojek selama periode gajian lalu?”, tebakan Rp150.000 dan delapan pengeluaran tercatat berjumlah Rp230.000 menghasilkan keterangan “Rp80.000 lebih tinggi dari perkiraanmu”. Delapan transaksi di Riwayat harus berjumlah sama. Pakai perhitungan kategori Cashflow, termasuk aturan subkategori dan transfer. Lewati tawaran jika periode kosong. Uji tebakan tepat, terlalu tinggi, serta pilihan langsung melihat hasil.

## Kalau jadi beli? Bandingkan belanja dengan mendanai Goal

<a id="pp-039"></a>

Dari Budget, coba satu keputusan sebelum mengeluarkan uang. Masukkan harga, kategori, rekening, dan satu Goal yang punya kantong di rekening itu. Bandingkan **Beli** (sisa budget dan Dana Bebas sesudah belanja) dengan **Sisihkan ke Goal** (kontribusi dan progres baru). Tampilkan alternatif **Tutup** untuk membiarkan uang di rekening. Simulasi memakai angka dari catatan saat ini.

Contoh uji. Harga tiket Rp150.000, sisa budget Hiburan Rp200.000, Dana Bebas Rp400.000, dan Goal Liburan terkumpul Rp600.000 dari target Rp1 juta. Membeli menyisakan budget Rp50.000. Menyisihkan Rp150.000 membuat Goal mencapai 75%. Kedua pilihan menyisakan Dana Bebas Rp250.000, tetapi hanya pembelian mengurangi saldo total. Tampilkan hasil sebagai pratinjau. Setelah pengguna memilih, buka draf pengeluaran atau konfirmasi alokasi ke kantong. Menutup simulasi tidak menulis transaksi. Uji Dana Bebas kurang serta kategori tanpa limit.

## Tautkan refund ke pengeluaran asal

<a id="pp-037"></a>

Usulkan **Catat refund** dari detail pengeluaran di Riwayat. Pengguna memilih nominal, tanggal, dan rekening tempat refund diterima. Riwayat menampilkan pembayaran asli dan refund sebagai dua transaksi yang saling tertaut agar keduanya bisa dicocokkan dengan mutasi. Refund yang diterima menambah saldo rekening penerima dan mengurangi pengeluaran bersih pada kategori asal. [Referensi pencatatan refund dan penggantian biaya di YNAB](https://support.ynab.com/en_us/how-to-add-income-and-other-inflows-H1ZNjfZJi)

Contoh uji. Belanja Rp250.000 dengan refund sebagian Rp100.000 menghasilkan pengeluaran bersih Rp150.000 dan saldo rekening penerima bertambah Rp100.000 pada tanggal pengembalian. Uji refund penuh, beberapa refund sebagian, nominal kumulatif yang melebihi pembayaran asli, dan penghapusan atau koreksi transaksi terkait. Sebelum implementasi, putuskan perlakuan untuk Budget ketika pengembalian diterima pada periode yang berbeda.

## Pilihan bulan kalender atau periode gajian

<a id="pp-042"></a>

Tambahkan **Pengaturan → Periode bulanan** dengan pilihan **Bulan kalender** dan **Periode gajian**. Pada mode gajian, tampilkan pemilih tanggal dan pratinjau rentangnya. Label dan panah periode pada layar terkait mengikuti pengaturan. Gunakan aturan di [PRD](PRD.md#pengaturan-periode-bulanan--rencana) dan [Model data](DATA_MODEL.md#batas-periode-bulanan--rencana).

Uji bahwa bulan kalender menampilkan **1–31 Des 2026**, gajian tanggal 10 menampilkan **10 Nov – 9 Des 2026** untuk tanggal 5 Desember, dan tanggal 25 mempertahankan **25 Nov – 24 Des 2026**. Uji Februari, pergantian tahun, perubahan pengaturan, dan akses ke limit sebelumnya. Tentukan kebijakan perpindahan limit lama sebelum implementasi.

## Evaluasi migrasi OCR ke Python

<a id="pp-036"></a>

Permintaan 6 Desember 2026 (WIB). OCR saat ini berjalan di browser melalui Tesseract.js. Mulai dengan prototipe Python lokal pada sampel anonim BCA, BNI, dan GoPay yang sama. Bandingkan jumlah baris yang terbaca, ketepatan tanggal, nominal, arah debit/kredit, dan waktu proses. Gunakan hasilnya untuk memilih mesin OCR. Bahasa Python saja tidak menjamin peningkatan akurasi.

Usulkan keluaran berupa teks dan posisi kata agar parser mutasi dan alur tinjauan yang sudah ada bisa dipakai. Verifikasi koreksi baris, deteksi impor ulang, dan pencocokan transfer. Simpan transaksi hanya setelah pengguna mengonfirmasi draf.

Sebelum integrasi PWA, putuskan tempat Python berjalan. Layanan Python jarak jauh memerlukan koneksi dan pengiriman gambar mutasi. Untuk opsi itu, tentukan persetujuan pengguna, penanganan gambar dan log, serta opsi pemindaian saat offline. Jika gambar harus tetap di perangkat, validasi opsi Python lokal pada perangkat target sebelum mengganti OCR browser.

## Halaman Pengaturan dan profil akun

<a id="pp-032"></a>

**Rancangan 5 Desember 2026 (WIB).** Tab Pengaturan sudah tersedia. Saat ini email dan aksi Keluar berada di panel sinkronisasi, sedangkan daftar kategori dan sumber dana memanjang di halaman yang sama. Gunakan tab yang ada sebagai halaman utama untuk mengenali ruang yang sedang dibuka dan menemukan satu pengaturan dengan cepat.

### Susunan halaman

1. **Profil akun** menjadi baris pertama. Untuk pengguna yang masuk, tampilkan avatar inisial dan email aktif. Ketuk untuk melihat detail akun dan aksi **Keluar dari perangkat ini**. Versi awal memakai identitas yang tersedia dan profil baca-saja. Jika ada perubahan yang menunggu sinkronisasi, jelaskan kondisinya sebelum keluar dan tawarkan kembali atau sinkronkan saat online.
2. **Preferensi** memuat bahasa, tema, dan pengingat. Tampilkan nilai aktif di kanan, misalnya **Tema · Ikuti perangkat**. Pengingat mengikuti ketersediaan akun dan izin perangkat. Tempatkan opsi pemasangan PWA di **Akses dari HP**.
3. **Keuangan** membuka pengaturan gaji, sumber dana, atau kategori. Ringkas setiap koleksi menjadi satu baris yang membuka daftarnya. Sediakan tempat untuk sakelar Tithe saat fitur tersebut siap. [Usulan Tithe](#pp-028)
4. **Data dan sinkronisasi** memuat status dan waktu sinkronisasi terakhir untuk akun cloud, ekspor CSV, backup JSON, serta pemulihan. Pertahankan pintasan langsung ke backup. Tampilkan konfirmasi pemulihan sebelum data diganti.

### Mode akun dan tata letak

- Pada **ruang pribadi lokal**, tampilkan **Tersimpan di perangkat ini** dan akses backup. Tawarkan masuk saat layanan akun tersedia. Pada **ruang contoh**, tampilkan penanda demo dan aksi mulai ruang pribadi yang sudah tersedia. Setelah berganti akun, profil dan data harus mengikuti pengguna aktif.
- Pada HP, gunakan satu kolom dengan judul Pengaturan, identitas di atas, lalu kelompok baris berlabel dengan pemisah tipis. Baris detail membuka halaman berikutnya dengan tombol kembali. Kembali mengembalikan fokus ke pilihan semula. Pada desktop, gunakan daftar kelompok di kiri dan detail pilihan di kanan. Gunakan ikon dan tipografi PocketPulse serta tampilkan status dengan teks pada tema terang dan gelap.

### Tahap pengerjaan dan kriteria penerimaan

1. **Tinjau rancangan.** Buat rancangan HP dan desktop untuk akun cloud, lokal, dan demo. Periksa tiga tugas dari tab Pengaturan yaitu mengenali akun aktif, mengganti tema, dan menemukan backup.
2. **Susun navigasi dan profil.** Sambungkan detail ke kontrol yang tersedia. Pastikan tombol kembali, akses langsung ke backup dari Ringkasan, dan pembukaan ulang halaman mengarah ke bagian yang tepat.
3. **Validasi alur.** Uji email panjang di HP, navigasi keyboard, bahasa Indonesia/English, mode offline, keluar dengan sinkronisasi tertunda, dan pergantian dua akun di satu perangkat. Periksa bahwa pengguna lokal tetap bisa mencadangkan catatannya. Pengujian login Google hosted mengikuti kesiapan konfigurasi autentikasi di [PP-004](#pp-004).

## Bagi satu pengeluaran ke beberapa kategori

<a id="pp-035"></a>

**Usulan riset 5 Desember 2026 (WIB).** Satu pembayaran di minimarket bisa mencakup beberapa kebutuhan. Saat ini satu pengeluaran PocketPulse memakai satu kategori. Usulkan aksi opsional **Bagi kategori** di form pengeluaran, termasuk saat mengedit transaksi hasil impor. Pengguna memilih kategori dan nominal tiap bagian. Tampilkan sisa yang perlu dibagi dan izinkan simpan saat jumlah bagian sama dengan total pembayaran. Referensi [split transactions di Actual Budget](https://actualbudget.org/docs/transactions/split-transactions/).

Contoh uji: satu debit BCA Rp150.000 dibagi menjadi Makan Rp90.000 dan Rumah tangga Rp60.000. Riwayat menampilkan satu transaksi yang cocok dengan mutasi bank. Saldo dan total pengeluaran Cashflow menghitung Rp150.000 sekali. Setiap kategori memakai bagiannya untuk budget yang berlaku. Saat pembagian dikoreksi menjadi Rp80.000 dan Rp70.000, kedua budget ikut berubah sementara total pembayaran tetap Rp150.000. Validasi kebutuhan dengan beberapa struk campuran sebelum menetapkan prioritas implementasi.

## Panduan fitur PocketPulse

<a id="pp-034"></a>

Buka **Pengaturan → Panduan fitur** untuk melihat fitur PocketPulse, kegunaan masing-masing, dan langkah menjalankannya. Susun topik berdasarkan tugas, dari mencatat transaksi dan memeriksa saldo hingga backup. Gunakan nama kontrol yang benar, contoh singkat, serta tautan ke layar terkait jika tersedia. Jelaskan syarat fitur cloud dan opsi yang hanya muncul pada kondisi tertentu.

Panduan tersedia dalam Bahasa Indonesia dan English, dapat dibuka saat offline, dan mengikuti tema aplikasi. Pengguna dapat menemukan dan membuka topik dengan sentuhan atau keyboard. Panduan bersifat referensi yang bisa dibaca kapan saja. [Rencana tes](TEST_PHASE_4_GUIDE.md)

## Desain halaman Masuk dan Buat akun

<a id="pp-033"></a>

**Rancangan 5 Desember 2026 (WIB).** Referensi pengguna memperlihatkan bidang ilustrasi yang menyambut pengguna lalu mengarahkan mata ke formulir. Untuk PocketPulse, usulkan motif kantong dompet berlapis dengan satu garis jahitan melengkung, memakai hijau tua, mint, dan warna kertas dari tema aplikasi. Tempatkan nama PocketPulse pada lipatan kantong. Judul dan kontrol form memakai tipografi aplikasi. Masuk langsung ke formulir dalam satu layar.

- **Masuk.** Tampilkan judul **Masuk ke PocketPulse**, email, kata sandi dengan kontrol tampilkan/sembunyikan, **Lupa kata sandi?**, lalu tombol utama **Masuk**. Sesudah pemisah **atau**, tampilkan **Lanjutkan dengan Google**. Tutup dengan **Belum punya akun? Buat akun**. Letakkan **Lanjut tanpa akun**, **Coba demo**, dan pemasangan PWA saat tersedia sebagai tindakan sekunder.
- **Buat akun.** Gunakan motif dan posisi tombol yang sama agar perpindahan terasa akrab. Ganti judul dan tombol utama menjadi **Buat akun**, tampilkan syarat minimal delapan karakter di dekat kata sandi, serta tautan **Sudah punya akun? Masuk**. Setelah pendaftaran email, tampilkan petunjuk verifikasi untuk alamat yang diisi. Pemulihan kata sandi memakai tata letak yang sama dengan petunjuk khusus jika tautan kedaluwarsa.
- **Tombol Google.** Pakai aset G multicolor resmi dan label terlokalisasi di kedua halaman. Gunakan varian resmi yang sesuai untuk tema terang dan gelap. Hubungkan tombol ke alur Google yang sudah ada pada [PP-004](#pp-004). [Panduan merek Google](https://developers.google.com/identity/branding-guidelines)
- **HP dan desktop.** Pada HP, buat ilustrasi pendek di atas dan form satu kolom. Saat keyboard terbuka, form dapat digulir sampai tombol utama. Pada desktop, perluas ilustrasi ke sisi kiri dan pertahankan lebar baca form di kanan. Pakai label yang selalu terlihat dan pesan kesalahan di dekat isian atau aksi terkait.
- **Tahapan dan penerimaan.** Tinjau dahulu mockup Masuk dan Buat akun pada HP serta desktop, termasuk versi gelap. Setelah arah disetujui, prototipe alur email, Google, pemulihan, tamu, dan demo. Uji lebar 320 px, autofill, fokus keyboard setelah pindah halaman, bahasa Indonesia dan English, serta kondisi sedang memproses, salah kredensial dan Google dibatalkan. Verifikasi OAuth dan email sungguhan mengikuti kesiapan hosted pada PP-004.

## Perbaikan alur Ringkasan, form, dan budget — 3 Desember 2026

<a id="pp-001"></a>

- Tempatkan kartu Pemasukan dan Pengeluaran di bagian atas Ringkasan dengan periode dan tautan Riwayat.
- Gunakan dropdown dengan opsi terpilih, fokus keyboard, serta tampilan yang mengikuti desain PocketPulse.
- Jadikan simpan nominal favorit aksi bintang kecil di antara chip nominal.
- Input budget per hari mengalikan nominal dengan lima untuk jatah Senin–Jumat. Tampilkan pratinjau total dan pertahankan mode total untuk limit lama.
- Pratinjau palet di Pengaturan dihapus atas permintaan pengguna pada 3 Desember 2026. Eksplorasi palet ditunda.
- Endpoint pengingat Supabase diperiksa 3 Desember 2026 dan mengembalikan 404 karena fungsi belum dideploy. Pengaturan menampilkan penyebab dan menyediakan tes notifikasi perangkat. Pengiriman terjadwal menunggu akses deployment, secrets VAPID, serta jadwal Cron.

## Usulan improvement berikutnya — 3 Desember 2026

<a id="pp-002"></a>

- **Cocokkan saldo rekening.** Buka panel di Riwayat, masukkan saldo dari bank atau dompet, lalu buka transaksi rekening tersebut untuk mencari selisih. Angka pembanding tidak disimpan. Referensi [rekonsiliasi Actual Budget](https://actualbudget.org/docs/accounts/reconciliation/) diakses 3 Desember 2026.
- **Pakai kantong langsung saat belanja.** Form pengeluaran menerima satu kantong sebagai sumber seluruh nominal. Saldo rekening, saldo kantong, dan progres Goals mengikuti nominal yang sama. Koreksi dan penghapusan mengembalikan nominal lama sebelum menghitung pengeluaran baru.
- **Duplikasi transaksi.** Buka transaksi di Riwayat, lalu pilih **Duplikasi** untuk menyalin nominal, jenis, akun, kategori aktif, serta catatan, dengan tanggal hari ini. Pengguna memeriksa draf sebelum menyimpan. Pemilihan kantong dan alokasi Tithe diputuskan lagi untuk transaksi baru. Pembayaran Tithe tetap dicatat dari alokasinya.

## Roadmap Production

- **Production Core:** alur transaksi, saldo, budget, ringkasan, PWA offline, backup, ekspor, autentikasi, dan sinkronisasi yang aman.
- **Release 1.1:** quick fill, input nominal cepat, ikon/warna, grafik, sisa jatah hari ini, salin limit, bahasa English, dan hitung mundur gajian.
- **Release 1.2:** Tithe, subkategori, dan pengingat malam setelah risiko model data serta backend selesai diuji.
- **Tahap lanjutan:** Google Sheets, impor mutasi, transaksi berulang, multi-user, multi-mata uang, dan aplikasi native.
- <a id="pp-003"></a> **Transaksi berulang.** Tampilkan **Tagihan sebelum gajian** berdasarkan tanggal jatuh tempo dan perkiraan nominal. Siapkan draf saat mau mencatat pembayaran atau tautkan transaksi yang sudah masuk dari OCR. Tanggal jatuh tempo saja tidak mengubah saldo, Budget, atau Cashflow. Uji tagihan yang berubah nominal, dibayar lebih awal, dan sudah tercatat. Pertimbangkan setelah alur pencocokan saldo dan impor stabil. Referensi [jadwal transaksi YNAB](https://support.ynab.com/scheduled-transactions-a-guide-BygrAIFA9), ditinjau 4 Desember 2026 (WIB).

### Pendaftaran akun dengan email dan Google

<a id="pp-004"></a>

- **Daftar manual.** Tambahkan **Buat akun** dengan email dan kata sandi. Setelah mendaftar, pandu pengguna memverifikasi email sebelum masuk. Sediakan **Lupa kata sandi** dan penanganan tautan kedaluwarsa. Referensi [Supabase Auth dengan kata sandi](https://supabase.com/docs/guides/auth/passwords).
- **Lanjutkan dengan Google.** Gunakan Supabase Auth. Tombol yang sama melayani pendaftaran pertama dan login berikutnya. Setelah otorisasi, kembalikan pengguna ke PocketPulse. Tangani pembatalan dan kegagalan tanpa kehilangan akses login email. Referensi [Google OAuth di Supabase](https://supabase.com/docs/guides/auth/social-sign-in/auth-google).
- **Data akun.** Pertahankan pemisahan data lokal dan cloud berdasarkan ID pengguna. Uji bahwa akun email lama dengan identitas Google yang sesuai tetap membuka catatan lama saat Supabase menautkannya. Jangan gabungkan catatan atau pindahkan data lokal secara otomatis. Rujuk [alur di PRD](PRD.md#pendaftaran-akun-cloud) dan [penautan identitas Supabase](https://supabase.com/docs/guides/auth/auth-identity-linking).
- **Rencana validasi.** Uji verifikasi email, reset kata sandi, daftar dan masuk Google di PWA iPhone serta Android, ganti akun pada satu perangkat, dan akses data antara dua akun berbeda. Sebelum aktivasi, siapkan pengiriman email dan konfigurasi Google OAuth dengan URL kembali yang sesuai untuk lingkungan uji dan Production.

#### Ajakan masuk untuk pengunjung demo

<a id="pp-005"></a>

- **Buka tanpa akun.** Ringkasan langsung memuat catatan lokal, atau data contoh jika browser belum punya catatan. **Mulai ruang pribadi** memberi pilihan untuk mengganti contoh dengan ruang kosong. **Data dan backup** membuka alat cadangan.
- **Saat login tersedia.** Ringkasan dan Pengaturan menyediakan **Buat akun** dan **Masuk** untuk sinkronisasi. **Lanjut tanpa akun** mengembalikan pengguna ke catatan lokal. **Coba demo** membuka ruang contoh yang terpisah.
- **Saat beralih ke akun.** Demo cloud, catatan lokal, dan catatan per akun disimpan terpisah. Pengguna dapat memindahkan sendiri catatan pribadi lokal melalui cadangan JSON. Rujuk [alur akun di PRD](PRD.md#pendaftaran-akun-cloud).

## Riset improvement fitur

- **Batasan agent riset — 3 Desember 2026 (WIB).** Sesi agent ini khusus untuk riset improvement, menyusun rencana, dan mencatat hasilnya dalam Markdown, terutama backlog ini. Jika permintaan meluas ke implementasi kode, perubahan backend, commit/push, atau deployment, ingatkan pengguna bahwa permintaan tersebut melewati batasan agent ini sebelum melakukan tindakan tersebut. Implementasi diarahkan ke sesi pengembangan; batasan sesi ini hanya berubah jika pengguna secara eksplisit mengubahnya.
- Untuk setiap usulan improvement, catat masalah pengguna yang ingin diselesaikan, bukti atau sumber riset beserta tanggalnya, perilaku produk yang diusulkan, ruang lingkup, dan hasil keputusan. Catat prioritas pekerjaan di [Backlog Tracker](BACKLOG_TRACKER.md).
- Bandingkan usulan dengan PRD, model data, roadmap production, dan fitur yang sudah ada agar tidak membuat duplikasi atau melanggar aturan budget.
- Kategorikan hasil riset sebagai **Perlu riset**, **Diusulkan**, **Diputuskan**, **Ditunda**, atau **Ditolak**. Label ini menjelaskan keputusan riset, bukan status pengerjaan. Jangan mengubah kode hanya karena sebuah usulan masuk backlog; implementasi memerlukan permintaan terpisah.

## Sematkan saldo pilihan di Ringkasan

<a id="pp-006"></a>

Pilih **Sematkan** pada baris sumber dana untuk menampilkan kartu nama dan saldo tersedia di Ringkasan. Urutan kartu mengikuti urutan sematan. Kartu membuka overview rekening terkait. **Lepas pin** menghapus kartu, dan pilihan tersimpan saat aplikasi dibuka ulang.

- <a id="pp-007"></a> **Kembalikan tombol sematan ke tampilan awal.** Gunakan ikon pin kecil di samping nominal saldo pada baris sumber dana di Ringkasan, seperti sebelum perubahan `6f907b4`. Tampilkan ikon sesuai status dengan label aksesibel dan tooltip. Ketukan pada pin hanya mengubah sematan. Ketukan pada baris atau kartu tetap membuka overview akun.

### Overview sumber dana dari Ringkasan

<a id="pp-008"></a>

- Ketuk baris sumber dana atau kartu yang disematkan di Ringkasan untuk membuka overview akun yang dipilih. Tombol pin tetap menjadi aksi tersendiri.
- Tampilkan **Saldo total**, **Dana Bebas**, dan **Dana disisihkan**, lalu daftar kantong beserta nominalnya. Gunakan aturan saldo dari [PRD](PRD.md#goals-dan-kantong-dana--pembaruan-3-desember-2026), termasuk untuk rekening lama yang seluruh saldonya ditandai sebagai tabungan. Jika belum ada kantong, sediakan pintasan **Tambah kantong** dengan akun sudah terpilih.
- Tampilkan Goals yang didanai kantong di akun ini. Bedakan **Kontribusi dari rekening ini** dari **Total terkumpul** lintas rekening, lalu tampilkan target dan tautan ke detail Goal. Jika beberapa kantong dari akun ini mendanai Goal yang sama, gabungkan kontribusinya pada satu baris Goal.
- **Transaksi rekening.** Tampilkan beberapa transaksi terbaru, termasuk transfer masuk dan keluar, serta pintasan **Lihat semua transaksi** dengan filter akun terisi.
- **Cocokkan saldo.** Dari overview BCA, buka alur yang sudah tersedia di Riwayat dengan BCA terpilih. Masukkan saldo aktual dari aplikasi bank dan bandingkan dengan **saldo total** BCA di PocketPulse, termasuk dana di kantong. Tampilkan kedua saldo dan selisih bertanda, dihitung sebagai saldo aktual dikurangi saldo PocketPulse. Jika PocketPulse Rp1.000.000 dan bank Rp990.000, tampilkan **−Rp10.000 · saldo bank lebih rendah**. Sediakan pintasan ke Riwayat akun untuk menelusuri penyebabnya.
- **Tindak lanjut untuk selisih.** Saat saldo bank lebih rendah, **Catat pengeluaran** membuka draf dengan rekening terisi. Pengguna mengisi nominal dan tanggal sesuai mutasi, memilih kategori, lalu mengonfirmasi. Selisih dihitung ulang setelah simpan. Pada contoh di atas, setelah mencatat biaya admin Rp10.000 yang terkonfirmasi, saldo PocketPulse menjadi Rp990.000 dan hasilnya **Saldo cocok**.
- **Rencana validasi.** Pastikan mengetuk BCA selalu membuka BCA dari kedua pintasan. Uji akun tanpa kantong, akun tabungan lama, serta Goal Laptop dengan Rp2 juta dari BCA dan Rp1 juta dari BNI. Overview BCA menampilkan kontribusi Rp2 juta dan total Goal Rp3 juta. Pastikan transfer BCA ke BNI terlihat sebagai uang keluar di BCA dan uang masuk di BNI.
- Uji saldo bank lebih rendah, lebih tinggi, dan cocok. Uji rekening dengan kantong agar pembanding memakai saldo total, lalu uji biaya admin yang sudah tercatat dan selisih yang terdiri dari beberapa transaksi agar pengguna bisa menelusuri tanpa mencatat ganda.
- **Titik terakhir saldo cocok.** Saat saldo cocok dan pengguna menekan **Simpan saldo cocok**, simpan tanggal serta saldo pembanding per rekening. Tampilkan **Terakhir cocok** dan tawarkan Riwayat sejak tanggal itu, termasuk hari yang sama. Perubahan riwayat melalui tanggal tersebut menandai pencocokan perlu diperiksa ulang. Referensi [rekonsiliasi Actual Budget](https://actualbudget.org/docs/accounts/reconciliation/), ditinjau 4 Desember 2026 (WIB).

## Kantong dana dalam satu rekening

<a id="pp-009"></a>

Gunakan istilah **Kantong dana** untuk bagian saldo yang diberi nama oleh pengguna. Di rincian rekening, tampilkan nama dan nominal setiap kantong, sisa Dana Bebas, serta total rekening agar pembagiannya mudah diperiksa.

Saat ini penanda tabungan berlaku untuk seluruh akun. Usulan ini memungkinkan pengguna membuka BCA dan membagi Rp5 juta menjadi Rp2 juta Tabungan, Rp1 juta Dana Darurat, dan Rp2 juta Dana Bebas. Dana Bebas dihitung dari saldo rekening dikurangi seluruh kantong. Memindahkan alokasi antarlabel hanya mengubah pembagian. Pola beberapa kantong dalam satu rekening juga digunakan oleh [Ally](https://www.ally.com/stories/save/what-are-ally-banks-savings-buckets-and-boosters/).

Saat mencatat pengeluaran, gunakan Dana Bebas secara default. Jika kurang, tampilkan selisih dan tawarkan pemilihan kantong. Pembayaran Tithe dapat memakai satu kantong. Transfer tetap mengikuti Dana Bebas. Akun lama bertanda tabungan mempertahankan saldo sebagai dana yang disisihkan saat kantong pertama kali disiapkan.

### Penyegaran panel Kantong dana di Goals

<a id="pp-010"></a>

- Pisahkan tiap rekening dengan jarak atau garis tipis. Pada baris utama, tampilkan ikon, nama rekening, dan saldo total. Di bawahnya, tampilkan Dana Bebas dan Disisihkan sebagai dua nilai berlabel. Untuk saldo positif, pertimbangkan satu batang kecil yang menunjukkan pembagiannya. Tampilkan nominal secara langsung pada semua kondisi.
- Untuk rekening tanpa kantong, ringkas menjadi satu baris **Belum ada kantong** dan aksi **Atur kantong**. Pindahkan penjelasan umum ke bagian atas panel. Jika saldo lama seluruhnya disisihkan, tetap jelaskan kondisi itu sebelum pengguna mengatur pembagiannya.
- Untuk rekening yang sudah punya kantong, tampilkan tiap kantong sebagai baris di bawah rekeningnya, lengkap dengan nominal dan Goal jika terhubung. Jadikan baris sebagai akses ke editor dan tempatkan **Hapus** di dalam editor dengan konfirmasi. Pertahankan **Tambah kantong** di kelompok rekening yang tepat. Gunakan pola yang sama pada [overview sumber dana](#overview-sumber-dana-dari-ringkasan).
- Uji keterbacaan di HP pada tema terang dan gelap, rekening tanpa kantong, tabungan lama, beberapa kantong dalam satu rekening, serta tindakan edit dan hapus dengan sentuhan atau keyboard.

## Menu Goals

<a id="pp-011"></a>

Buka menu **Goals**, buat tujuan dengan nama, nominal target, dan tanggal opsional, lalu hubungkan kantong dana. Setiap kantong hanya boleh mendanai satu tujuan aktif. Satu tujuan boleh memakai beberapa kantong lintas rekening. Tampilkan jumlah terkumpul, sisa target, dan rincian asal dana. Aksi **Tambah dana** memilih rekening dan mengalokasikan sebagian Dana Bebas.

Contoh uji: target Laptop Rp10 juta dengan Rp2 juta dari BCA dan Rp1 juta dari BNI tampil 30% tercapai. Saat Rp500 ribu dilepas dari kantong BCA, progres menjadi 25% dan Dana Bebas BCA naik Rp500 ribu. Saat target tercapai, pengguna bisa mengarsipkan tujuan dan menentukan penggunaan kantongnya.

### Tambahan hasil riset untuk Goals

- **Kebutuhan per gajian.** Untuk tujuan bertenggat, bagi sisa target dengan jumlah tanggal gajian yang masih tersedia sampai tenggat. Contoh Rp3 juta dalam enam kali gajian menghasilkan Rp500 ribu per gajian. Jika tenggat sebelum gajian berikutnya, tampilkan nominal yang masih diperlukan. Adaptasi dari [kalkulator tujuan tabungan Ally](https://www.ally.com/stories/save/savings-goals-calculator/).
- **Pola pembagian gaji.** Pengaturan mengaktifkan atau mematikan satu aturan menurut rekening dan kategori pemasukan gaji. Setiap kantong tujuan bisa memakai persen atau nominal tetap. Pratinjau menunjukkan nominal tiap kantong dan sisa untuk Dana Bebas. Pengguna memilih apakah akan menerapkan pembagian sebelum menyimpan transaksi.

## Menu Cashflow dan hitung mundur gajian

<a id="pp-012"></a>

- Tambahkan menu **Cashflow** dengan grafik batang yang bisa dipilih, arus kas bersih, total pemasukan dan pengeluaran, serta rincian kategori yang membuka Riwayat.
- Tempatkan kartu Pemasukan dan Pengeluaran dekat arus kas bersih, di atas grafik.
- Gunakan merah untuk kartu Pengeluaran agar mudah dibedakan dari Pemasukan.
- Gabungkan tren Insight ke Cashflow. Pakai periode gajian 25–24 sebagai default dan sediakan pilihan Minggu ini serta Bulan kalender. **To payday** menghitung sisa hari ke tanggal 25 berdasarkan hari ini di WIB.

## Halaman Sumber dana dan komposisi saldo

<a id="pp-013"></a>

- Buka halaman **Sumber dana** dari pintasan **Lihat semua** di Ringkasan. Halaman ini menampilkan saldo terkini untuk semua sumber dana, termasuk rekening tabungan, dompet digital, dan tunai. Gunakan saldo total tiap akun, termasuk dana di kantong. Rujuk [aturan saldo di PRD](PRD.md#aturan-saldo-dan-transfer) dan [overview akun](#overview-sumber-dana-dari-ringkasan) untuk rincian tiap akun.
- **Arah desain.** Jadikan total saldo bersih angka utama. Letakkan Dana Bebas dan dana disisihkan sebagai ringkasan pendamping, lalu buat daftar komposisi sebagai bagian utama halaman. Gunakan ikon dan warna akun yang sudah dipilih pengguna. Tampilkan nominal dan label langsung pada baris agar bisa dibaca tanpa membuka legenda. Pastikan tampilan terang dan gelap, nama rekening panjang, dan area sentuh nyaman di HP. Tinjau rancangan halaman sebelum implementasi.
- **Rekomendasi: batang horizontal per akun.** Urutkan saldo dari terbesar, tampilkan nama, nominal, dan persentase di tiap baris, lalu buka overview akun saat baris diketuk. Batang berawal dari skala yang sama sehingga saldo dengan porsi berdekatan lebih mudah dibandingkan. Pie atau donat cocok untuk melihat pembagian secara sekilas saat akun sedikit. Batang bertumpuk hemat ruang, tetapi segmen kecil tetap perlu daftar label. Referensi [studi persepsi grafik Cleveland dan McGill](https://www.tandfonline.com/doi/abs/10.1080/01621459.1984.10478080).
- **Usulan perhitungan.** Persentase akun positif memakai total saldo positif sebagai penyebut. Jika ada saldo negatif, tampilkan nominal negatif di bagian tersendiri dan beri label **% dari saldo positif**. Saldo nol tetap terlihat tanpa batang. Total bersih tetap menjumlahkan semua akun, termasuk yang negatif. Jika tidak ada saldo positif, tampilkan daftar nominal tanpa persentase.
- **Rencana validasi.** Uji navigasi Ringkasan → Sumber dana → overview akun, saldo akun yang hampir sama, nama panjang di HP, saldo nol dan negatif, serta akun yang punya kantong. Uji transfer internal yang mengubah proporsi tanpa mengubah total bersih. Pastikan grafik dan kontrol periode Cashflow tetap berfungsi setelah halaman baru ditambahkan.

## Layout mobile untuk Ringkasan dan Catat transaksi

<a id="pp-014"></a>

- **Ringkasan.** Tampilkan saldo tersedia dan dana disisihkan bersama nominal sisa jatah. Letakkan transaksi terbaru sebelum rekap periode.
- **Catat transaksi.** Tampilkan nominal serta favorit sebelum pemilihan kategori, sumber dana, dan tanggal. Pertahankan Simpan saat form digulir serta tautan ke transaksi yang baru disimpan.
- **Navigasi mobile.** Gunakan pil ikon mengambang untuk Ringkasan, Cashflow, Budget, Goals, dan Pengaturan, dengan tombol **+** terpisah. Sediakan pintasan Riwayat di bagian atas Ringkasan.
- **Riwayat.** Tampilkan pencarian dan baris transaksi langsung. Buka filter rincian saat dibutuhkan dan beri tanda bahwa baris transaksi bisa dikoreksi.
- **Budget.** Tampilkan pratinjau sebelum menyalin limit periode gajian sebelumnya ke kategori aktif yang belum memiliki limit.

### Penyegaran tampilan sheet Catat transaksi

<a id="pp-015"></a>

- Dari tangkapan layar, pemilih jenis sudah jelas, tetapi tinggi tab dan bingkai input membuat area nominal terasa berat. Coba satukan pemilih jenis dan nominal dalam satu panel. Pilihan aktif punya aksen warna, ikon, dan label. Pakai palet PocketPulse dan pastikan semua status tetap jelas pada tema terang dan gelap.
- Jadikan **Rp dan angka** satu bidang input dengan angka rata kiri. Pertahankan **000** di samping input sebagai aksi sekali ketuk. Tempatkan bintang bersama chip favorit tepat di bawah nominal dan beri nama aksesibel **Simpan nominal favorit**. Kelompokkan kategori, sumber dana, dan tanggal setelah area nominal. Untuk transfer, tampilkan **Dari → Ke** dengan nama akun yang mudah dibandingkan.
- Pertahankan **Simpan** dalam jangkauan dan pastikan keyboard HP tidak menutupi input aktif atau pesan validasi. Uji input pengeluaran dengan favorit, pemasukan dengan Tithe aktif, transfer, dan koreksi transaksi pada layar kecil. Bandingkan jumlah ketukan untuk pencatatan rutin dengan alur sekarang.

## Pengingat mencatat transaksi setiap malam

<a id="pp-016"></a>

Kode dan [skrip konfigurasi Cron](../supabase/configure-reminders.sql) tersedia. Proyek Supabase dev masih perlu menerapkan konfigurasi dan menguji pengiriman di HP.

- Sediakan opsi aktif dan nonaktifkan pengingat di Pengaturan. Saat aktif, kirim satu notifikasi setiap malam pukul **20.00 WIB (Asia/Jakarta)**.
- Gunakan teks seperti “Sudah catat transaksi hari ini?” dan buka form **Catat transaksi** ketika notifikasi diketuk.
- Saat diimplementasikan, uji pengiriman saat PWA ditutup, cara aplikasi menangani izin yang ditolak, dan pencegahan notifikasi ganda.

## Pemilih ikon visual

<a id="pp-017"></a>

- Tampilkan semua pilihan ikon dalam kisi di form tambah dan edit **kategori** serta **sumber dana**.
- Tampilkan ikon yang sedang dipilih dengan penanda yang terlihat. Pilihan warna tetap terpisah dan pratinjau langsung mengikuti kedua pilihan. Beri setiap ikon nama aksesibel untuk pembaca layar.
- Sediakan ikon transportasi seperti kereta untuk KRL, mobil, bus, dan taksi, serta ikon kebutuhan sehari-hari seperti bahan pokok, kesehatan, dan pendidikan.
- Bedakan Budget dengan ikon daftar dan Goals dengan ikon target. Gunakan ikon gedung, kartu, atau uang kertas sebagai pilihan awal sumber dana berdasarkan jenisnya. Pertahankan pilihan manual dan kunci ikon lama.
- Saat diimplementasikan, uji pemilihan di HP dan pastikan ikon yang tersimpan tetap terpilih saat form dibuka kembali.

## Pilihan warna tambahan untuk ikon

<a id="pp-018"></a>

- Perluas palet warna ikon untuk **kategori** dan **sumber dana**. Tambahkan pilihan yang mudah dibedakan dari enam warna saat ini, misalnya merah, kuning, toska, dan cokelat. Pilihan akhir mengikuti keterbacaan warna ikon pada latar terang.
- Tampilkan palet sebagai swatch berlabel dengan tanda centang pada warna terpilih. Pratinjau memperlihatkan ikon dengan warna pilihan sebelum disimpan.
- Pertahankan pilihan warna lama. Uji warna tambahan di form, Riwayat, Ringkasan, dan Budget, termasuk setelah aplikasi dibuka ulang, dari backup, dan setelah sinkronisasi ke perangkat lain.

## Grafik pengeluaran di Ringkasan

<a id="pp-019"></a>

- Tambahkan grafik batang pengeluaran per hari agar terlihat kapan belanja paling besar. Sediakan pilihan **Minggu ini (Senin–Minggu)** dan **Periode gajian (25–24)**.
- Tampilkan nominal saat batang dipilih dan sediakan akses ke transaksi pada hari itu. Pertahankan daftar **Pengeluaran terbesar** untuk melihat kategori yang paling banyak terpakai.
- Hitung grafik hanya dari pengeluaran. Saat diimplementasikan, uji bahwa transfer antar sumber dana tidak menambah total, transaksi yang dikoreksi langsung memperbarui grafik, dan transaksi tanggal 24 serta 25 masuk ke periode gajian yang sesuai.

## Pilihan bahasa Indonesia dan English

<a id="pp-020"></a>

- Tambahkan pemilih bahasa di **Pengaturan** dengan pilihan **Bahasa Indonesia** dan **English**. Gunakan Bahasa Indonesia untuk pengguna baru. Terapkan perubahan segera dan ingat pilihan saat PWA dibuka kembali, termasuk saat offline.
- Terjemahkan navigasi, form, status, pesan kesalahan, dan petunjuk pemasangan. Gunakan format tanggal sesuai bahasa pilihan dan pertahankan Rupiah sebagai mata uang.
- Nama sumber dana, kategori, dan catatan transaksi yang ditulis pengguna tampil sesuai isian pengguna. Saat diimplementasikan, uji perpindahan kedua arah dan cocokkan saldo serta budget sebelum dan sesudah berpindah bahasa.

## Status sinkronisasi dan sinkronisasi otomatis

<a id="pp-021"></a>

- Tampilkan status **Belum tersinkron**, **Sedang menyinkronkan**, atau waktu **Terakhir berhasil sinkron**. Jelaskan hasilnya, misalnya “1 transaksi ditarik dari cloud”. Simpan keterangan kegagalan di Pengaturan agar bisa dibaca lagi setelah pemberitahuan hilang.
- Setelah transaksi disimpan, tampilkan status penyimpanan di perangkat dan perbarui setelah versi transaksi tersebut dikonfirmasi di cloud.
- Simpan perubahan ke perangkat terlebih dahulu. Jalankan sinkronisasi otomatis saat aplikasi dibuka kembali, setelah perubahan tersimpan ketika online, dan saat koneksi kembali selama aplikasi terbuka. Pertahankan tombol **Sinkronkan** untuk percobaan manual.
- Jika catatan di dua perangkat sama-sama berubah sejak sinkronisasi terakhir, tampilkan konflik dan hentikan sinkronisasi untuk data itu sampai pengguna menentukannya. Uji perubahan dan penghapusan transaksi, koneksi yang putus lalu kembali, serta konflik lintas perangkat.

## Quick fill transaksi favorit

<a id="pp-022"></a>

- Pengguna bisa menyimpan kombinasi kategori dan sumber dana yang sering dipakai. Tampilkan favorit sebagai tombol quick fill di form **Catat transaksi**. Misalnya, ketuk **Ojek → Bank Digital 1** untuk langsung mengisi kedua kolom itu.
- Nominal tetap diisi pada setiap transaksi. Uji bahwa pintasan membuka form dengan nilai yang benar dan pengguna bisa menggantinya sebelum menyimpan.

- **Nominal favorit.** Untuk nominal yang sering diulang, simpan pilihan seperti Rp15.000 atau Rp25.000. Ketuk pilihan untuk mengisi atau mengganti nominal di form, termasuk setelah memilih quick fill kategori. Pengguna tetap dapat mengedit nominal sebelum menyimpan serta menambah atau menghapus favorit. Dua ketukan Rp15.000 tetap mengisi Rp15.000. Transaksi baru tercatat saat menekan Simpan.

## Sisa jatah yang berlaku hari ini

<a id="pp-023"></a>

- Di Ringkasan, tonjolkan sisa jatah per kategori untuk bagian minggu yang berlaku hari ini serta sisa jatah pada periode gajian 25–24.
- Tampilkan kedua nominal secara terpisah. Contohnya pada Sabtu, tampilkan **Sisa Makan Sabtu** dan **Sisa Makan periode gajian**. Uji perpindahan Jumat ke Sabtu, Minggu ke Senin, dan tanggal 24 ke 25.

## Alokasikan sisa budget ke kategori lain atau tabungan

<a id="pp-024"></a>

Pengguna bisa memanfaatkan sebagian atau seluruh sisa jatah belanja. Rujuk [aturan Budget dan Goals di PRD](PRD.md) serta [perhitungan saldo dan sisa jatah](DATA_MODEL.md).

- Aksi **Alokasikan sisa** di Budget menampilkan jumlah yang bisa dialokasikan dan pratinjau dampaknya sebelum pengguna mengonfirmasi.
- **Pindah ke kategori lain.** Pilih kategori tujuan dalam periode dan bagian hari yang sama. Kurangi jatah asal dan tambah jatah tujuan sebesar nominal yang sama. Contoh, sisa Makan Rp100.000 dipindahkan Rp60.000 ke Transportasi sehingga sisa Makan menjadi Rp40.000 dan jatah Transportasi bertambah Rp60.000. Simpan penyesuaian untuk periode itu saja. Salin limit berikutnya dari rencana awal.
- **Lihat kategori yang lewat budget awal.** Filter **Lewat budget awal** menampilkan nominal selisih walaupun kategori masih punya sisa jatah aktif. Rujuk [perilaku di PRD](PRD.md#perbandingan-dengan-budget-awal) dan [rumus di model data](DATA_MODEL.md#perbandingan-dengan-budget-awal).
- **Sisihkan ke tabungan.** Mulai tanggal 25, alokasikan sisa periode gajian yang baru berakhir atau periode sebelumnya ke kantong yang tersedia, termasuk kantong Goals. Nominal dibatasi sisa jatah dan Dana Bebas. Koreksi setelah alokasi dapat menampilkan kelebihan terhadap jatah aktif. Dana yang sudah disisihkan tetap berada di kantong.

## Impor mutasi rekening dengan OCR dan kategori manual

<a id="pp-025"></a>

- **Pilih rekening dan pindai.** Riwayat menerima satu PNG atau JPG yang diproses di perangkat. Pengguna dapat mengisi tahun jika gambar tidak menampilkannya. Parser membaca tanggal, nominal, arah, dan catatan serta mengabaikan baris rekap. Baris GoPay yang dibatalkan atau berupa Coins dilewati jika dikenali.
- **Periksa dan kategorikan.** Edit draf, periksa baris yang ditandai, beri kategori per transaksi atau sekaligus sesuai jenis, dan pilih akun lawan untuk transfer internal. Nominal pecahan memerlukan input Rupiah utuh. Baris yang terlewat bisa ditambahkan manual.
- **Simpan sekaligus.** Tinjauan menampilkan jumlah baris siap simpan. Konfirmasi kemungkinan duplikat jika transaksinya memang terpisah. Baris dari gambar yang sama tetap dikenali setelah muat ulang.
- **Cakupan berikutnya.** Variasi tampilan lain, PDF, dan foto buram memerlukan sampel tambahan. Gambar uji dengan informasi pribadi disimpan di luar repo.
- <a id="pp-026"></a> **Cocokkan dua sisi transfer saat impor.** Saat mutasi BCA dan GoPay sama-sama diimpor, tawarkan untuk menautkan baris kedua ke transfer yang sudah dicatat atau memasangkan dua baris debit dan kredit menjadi satu transfer. Untuk versi awal, sarankan pasangan pada akun berbeda dengan nominal dan tanggal sama, lalu minta konfirmasi. Jika ada beberapa kandidat, biarkan pengguna memilih. Biaya admin tetap masuk sebagai pengeluaran tersendiri sesuai PRD. Uji urutan impor terbalik, impor ulang, dan dua transfer dengan nominal sama pada hari yang sama. Referensi [transfer Actual Budget](https://master.www.actualbudget.org/docs/transactions/transfers/), ditinjau 4 Desember 2026 (WIB).

## Alokasi dan pembayaran Tithe

<a id="pp-027"></a>

- <a id="pp-028"></a> **Sakelar Tithe di Pengaturan.** Saat nonaktif, sembunyikan pilihan Tithe pada pemasukan tanpa alokasi dan cegah penambahan alokasi manual baru. Riwayat dan penyelesaian alokasi lama tetap bisa diakses. Uji matikan, buka ulang PWA, bayar alokasi lama, dan aktifkan kembali. Rujuk [aturan di PRD](PRD.md#pengaturan-tithe) dan [penyimpanan preferensi](DATA_MODEL.md#preferensi-tithe).

- **Tambah alokasi manual.** Di Budget Tithe, pengguna dapat memasukkan nominal sendiri, tanggal, dan catatan opsional, termasuk ketika tidak ada pemasukan baru. Tampilkan asal **Manual** atau **10% pemasukan** pada riwayat. Keduanya masuk total alokasi dan bisa dipilih saat mencatat pembayaran.
- **Contoh uji.** Gaji Rp5 juta menghasilkan alokasi Rp500.000 saat opsi 10% dicentang. Tambahan manual Rp100.000 membuat total alokasi Rp600.000. Jika alokasi manual dibayar Rp40.000, sisanya Rp60.000 dan total belum dibayar Rp560.000. Saldo rekening berkurang Rp40.000 saat pembayaran dicatat.

- Tambahkan checklist **Sisihkan Tithe (10%)** pada form pemasukan. Saat dicentang, tampilkan pratinjau nominal dan simpan alokasi yang terhubung ke pemasukan tersebut. Contoh, gaji Rp5.000.000 menambah alokasi Tithe Rp500.000 pada periode gajian 25–24 sesuai tanggal pemasukan.
- Tampilkan **Dialokasikan, Sudah dibayar, dan Belum dibayar** di Budget Tithe. Alokasi menandai uang yang disisihkan. Saldo sumber dana berkurang saat pembayaran Tithe benar-benar dicatat sebagai pengeluaran. Transfer antar sumber dana sendiri tetap tercatat sebagai transfer dan alokasinya tetap terbuka.
- Tampilkan riwayat per asal pemasukan dengan tanggal, nama atau catatan, nominal pemasukan, alokasi 10%, pembayaran terkait, dan status **Belum dibayar**, **Dibayar sebagian**, atau **Lunas**. Sisa yang belum dibayar tetap terlihat saat periode berganti.
- Saat mencatat pembayaran, pengguna memilih alokasi yang dilunasi. Kaitkan pembayaran dengan alokasi dan tanggal pembayaran agar Riwayat Tithe bisa ditelusuri. Perubahan pemasukan memperbarui alokasi yang masih belum dibayar. Jika sudah ada pembayaran, tampilkan dampak perubahan sebelum pengguna menyimpan koreksi.
- Uji bahwa pemasukan tanpa checklist tetap tercatat biasa, menyimpan ulang pemasukan tidak menggandakan alokasi, dan pembayaran maupun koreksinya memperbarui status serta saldo sesuai nominal yang benar.

## Dropdown kategori dan sumber dana

<a id="pp-029"></a>

- Rapikan pemilih kategori dan sumber dana di form transaksi. Tampilkan ikon berwarna dan nama pada setiap opsi serta beri penanda pada pilihan yang aktif.
- Klik label dropdown, termasuk **Jenis** pada form kategori, untuk membuka pilihan PocketPulse dengan fokus keyboard pada tombol pilihan.
- Uji pemilihan di HP, termasuk opsi akun asal dan tujuan untuk transfer serta nama kategori yang panjang.
- **Daftar kategori kosong.** Pengguna bisa membuat kategori pemasukan atau pengeluaran pertama dari form transaksi. Kategori dibuat saat transaksi berhasil disimpan.

## Input nominal dengan pemisah ribuan dan tombol 000

<a id="pp-030"></a>

- Format nominal secara otomatis saat diketik, dengan pemisah setiap tiga digit. Contoh `25000` tampil sebagai `25.000` dalam Bahasa Indonesia dan `25,000` jika English aktif. Simpan nilai sebagai 25000 Rupiah.
- Sediakan tombol **000** untuk menambahkan tiga nol dengan sekali ketuk. Contoh ketik `25` lalu tekan **000** untuk memasukkan Rp25.000.
- Uji pengetikan, hapus digit, edit di tengah nominal, dan tempel angka yang sudah berformat. Pastikan nilai yang disimpan tetap sesuai dengan tampilan.

## Subkategori pengeluaran

<a id="pp-031"></a>

- Izinkan kategori induk seperti **Transportasi** punya subkategori, misalnya **GoRide, GoCar, GrabBike, KRL, dan MRT**. Pengguna bisa memilih subkategori saat mencatat transaksi dan melihat rinciannya di Riwayat.
- Usulan awalnya menggunakan satu jatah untuk kategori induk. Pengeluaran setiap subkategori mengurangi jatah Transportasi yang relevan pada periode mingguan dan bulanan. Di ringkasan, jumlahkan pengeluaran ke kategori induk satu kali, lalu sediakan rincian per subkategori.

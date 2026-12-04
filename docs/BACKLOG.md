# Backlog PocketPulse

## Perbaikan alur Ringkasan, form, dan budget — 3 Desember 2026

**Status** — Diimplementasikan dan sudah masuk commit sebelumnya di `dev`. Pengingat terjadwal masih menunggu aktivasi backend.

- Tempatkan kartu Pemasukan dan Pengeluaran di bagian atas Ringkasan dengan periode dan tautan Riwayat.
- Gunakan dropdown dengan opsi terpilih, fokus keyboard, serta tampilan yang mengikuti desain PocketPulse.
- Jadikan simpan nominal favorit aksi bintang kecil di antara chip nominal.
- Input budget per hari mengalikan nominal dengan lima untuk jatah Senin–Jumat. Tampilkan pratinjau total dan pertahankan mode total untuk limit lama.
- Pratinjau palet di Pengaturan dihapus atas permintaan pengguna pada 3 Desember 2026. Eksplorasi palet ditunda.
- Endpoint pengingat Supabase diperiksa 3 Desember 2026 dan mengembalikan 404 karena fungsi belum dideploy. Pengaturan menampilkan penyebab dan menyediakan tes notifikasi perangkat. Pengiriman terjadwal menunggu akses deployment, secrets VAPID, serta jadwal Cron.

## Usulan improvement berikutnya — 3 Desember 2026

**Status** — Ketiganya diimplementasikan lokal pada 4 Desember 2026 WIB.

- **Cocokkan saldo rekening.** Buka panel di Riwayat, masukkan saldo dari bank atau dompet, lalu buka transaksi rekening tersebut untuk mencari selisih. Angka pembanding tidak disimpan. Referensi [rekonsiliasi Actual Budget](https://actualbudget.org/docs/accounts/reconciliation/) diakses 3 Desember 2026.
- **Pakai kantong langsung saat belanja.** Form pengeluaran menerima satu kantong sebagai sumber seluruh nominal. Saldo rekening, saldo kantong, dan progres Goals mengikuti nominal yang sama. Koreksi dan penghapusan mengembalikan nominal lama sebelum menghitung pengeluaran baru.
- **Duplikasi transaksi.** Buka transaksi di Riwayat, lalu pilih **Duplikasi** untuk menyalin nominal, jenis, akun, kategori aktif, serta catatan, dengan tanggal hari ini. Pengguna memeriksa draf sebelum menyimpan. Pemilihan kantong dan alokasi Tithe diputuskan lagi untuk transaksi baru. Pembayaran Tithe tetap dicatat dari alokasinya.

## Roadmap Production

**Status** — Diputuskan 2 Desember 2026. Pembagian lengkap dan gate rilis ada di [Roadmap Production](PRODUCTION_ROADMAP.md).

- **Production Core:** alur transaksi, saldo, budget, ringkasan, PWA offline, backup, ekspor, autentikasi, dan sinkronisasi yang aman.
- **Release 1.1:** quick fill, input nominal cepat, ikon/warna, grafik, sisa jatah hari ini, salin limit, bahasa English, dan hitung mundur gajian.
- **Release 1.2:** Tithe, subkategori, dan pengingat malam setelah risiko model data serta backend selesai diuji.
- **Tahap lanjutan:** Google Sheets, impor mutasi, transaksi berulang, multi-user, multi-mata uang, dan aplikasi native.

### Pendaftaran akun dengan email dan Google

**Status** — Pendaftaran publik dipilih pengguna. Form daftar, masuk dengan Google, dan pemulihan kata sandi tersedia lokal. Aktivasi hosted memerlukan konfigurasi email, Google OAuth, dan URL kembali di Supabase.

- **Daftar manual.** Tambahkan **Buat akun** dengan email dan kata sandi. Setelah mendaftar, pandu pengguna memverifikasi email sebelum masuk. Sediakan **Lupa kata sandi** dan penanganan tautan kedaluwarsa. Referensi [Supabase Auth dengan kata sandi](https://supabase.com/docs/guides/auth/passwords).
- **Lanjutkan dengan Google.** Gunakan Supabase Auth. Tombol yang sama melayani pendaftaran pertama dan login berikutnya. Setelah otorisasi, kembalikan pengguna ke PocketPulse. Tangani pembatalan dan kegagalan tanpa kehilangan akses login email. Referensi [Google OAuth di Supabase](https://supabase.com/docs/guides/auth/social-sign-in/auth-google).
- **Data akun.** Pertahankan pemisahan data lokal dan cloud berdasarkan ID pengguna. Uji bahwa akun email lama dengan identitas Google yang sesuai tetap membuka catatan lama saat Supabase menautkannya. Jangan gabungkan catatan atau pindahkan data lokal secara otomatis. Rujuk [alur di PRD](PRD.md#pendaftaran-akun-cloud) dan [penautan identitas Supabase](https://supabase.com/docs/guides/auth/auth-identity-linking).
- **Rencana validasi.** Uji verifikasi email, reset kata sandi, daftar dan masuk Google di PWA iPhone serta Android, ganti akun pada satu perangkat, dan akses data antara dua akun berbeda. Sebelum aktivasi, siapkan pengiriman email dan konfigurasi Google OAuth dengan URL kembali yang sesuai untuk lingkungan uji dan Production.

#### Ajakan masuk untuk pengunjung demo

**Status** — Alur tanpa akun diimplementasikan lokal pada 4 Desember 2026 (WIB). Aktivasi pendaftaran dan uji akun langsung mengikuti konfigurasi Supabase hosted.

- **Buka tanpa akun.** Ringkasan langsung memuat catatan lokal, atau data contoh jika browser belum punya catatan. **Mulai ruang pribadi** memberi pilihan untuk mengganti contoh dengan ruang kosong. **Data dan backup** membuka alat cadangan.
- **Saat login tersedia.** Ringkasan dan Pengaturan menyediakan **Buat akun** dan **Masuk** untuk sinkronisasi. **Lanjut tanpa akun** mengembalikan pengguna ke catatan lokal. **Coba demo** membuka ruang contoh yang terpisah.
- **Saat beralih ke akun.** Demo cloud, catatan lokal, dan catatan per akun disimpan terpisah. Pengguna dapat memindahkan sendiri catatan pribadi lokal melalui cadangan JSON. Rujuk [alur akun di PRD](PRD.md#pendaftaran-akun-cloud).

## Riset improvement fitur

**Status** — Aktif. Item ini menjadi wadah hasil riset sebelum fitur dipilih untuk diimplementasikan.

- Untuk setiap usulan improvement, catat masalah pengguna yang ingin diselesaikan, bukti atau sumber riset beserta tanggalnya, perilaku produk yang diusulkan, ruang lingkup, prioritas, dan status keputusan.
- Bandingkan usulan dengan PRD, model data, roadmap production, dan fitur yang sudah ada agar tidak membuat duplikasi atau melanggar aturan budget.
- Tandai hasil sebagai **Perlu riset**, **Diusulkan**, **Diputuskan**, **Ditunda**, atau **Ditolak**. Jangan mengubah kode hanya karena sebuah usulan masuk backlog; implementasi memerlukan permintaan terpisah.

## Sematkan saldo pilihan di Ringkasan

**Status** — Diimplementasikan di dev, 3 Desember 2026. Pada 4 Desember, aksi **Sematkan** dan **Lepas pin** mendapat label serta konfirmasi langsung di Ringkasan.

Pilih **Sematkan** pada baris sumber dana untuk menampilkan kartu nama dan saldo tersedia di Ringkasan. Urutan kartu mengikuti urutan sematan. Kartu membuka overview rekening terkait. **Lepas pin** menghapus kartu, dan pilihan tersimpan saat aplikasi dibuka ulang.

### Overview sumber dana dari Ringkasan

**Status** — Diimplementasikan lokal pada 4 Desember 2026 WIB, termasuk draf pengeluaran dan penyimpanan titik terakhir saldo cocok.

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

**Status** — Diimplementasikan di dev, 3 Desember 2026. Breakdown dan pengelolaan kantong tersedia di Goals.

Gunakan istilah **Kantong dana** untuk bagian saldo yang diberi nama oleh pengguna. Di rincian rekening, tampilkan nama dan nominal setiap kantong, sisa Dana Bebas, serta total rekening agar pembagiannya mudah diperiksa.

Saat ini penanda tabungan berlaku untuk seluruh akun. Usulan ini memungkinkan pengguna membuka BCA dan membagi Rp5 juta menjadi Rp2 juta Tabungan, Rp1 juta Dana Darurat, dan Rp2 juta Dana Bebas. Dana Bebas dihitung dari saldo rekening dikurangi seluruh kantong. Memindahkan alokasi antarlabel hanya mengubah pembagian. Pola beberapa kantong dalam satu rekening juga digunakan oleh [Ally](https://www.ally.com/stories/save/what-are-ally-banks-savings-buckets-and-boosters/).

Saat mencatat pengeluaran, gunakan Dana Bebas secara default. Jika kurang, tampilkan selisih dan tawarkan pemilihan kantong. Pembayaran Tithe dapat memakai satu kantong. Transfer tetap mengikuti Dana Bebas. Akun lama bertanda tabungan mempertahankan saldo sebagai dana yang disisihkan saat kantong pertama kali disiapkan.

## Menu Goals

**Status** — Tujuan dan progres tersedia sejak 3 Desember 2026. Tambah dana, arsip tujuan, dan kebutuhan per gajian diimplementasikan lokal pada 4 Desember 2026 WIB.

Buka menu **Goals**, buat tujuan dengan nama, nominal target, dan tanggal opsional, lalu hubungkan kantong dana. Setiap kantong hanya boleh mendanai satu tujuan aktif. Satu tujuan boleh memakai beberapa kantong lintas rekening. Tampilkan jumlah terkumpul, sisa target, dan rincian asal dana. Aksi **Tambah dana** memilih rekening dan mengalokasikan sebagian Dana Bebas.

Contoh uji: target Laptop Rp10 juta dengan Rp2 juta dari BCA dan Rp1 juta dari BNI tampil 30% tercapai. Saat Rp500 ribu dilepas dari kantong BCA, progres menjadi 25% dan Dana Bebas BCA naik Rp500 ribu. Saat target tercapai, pengguna bisa mengarsipkan tujuan dan menentukan penggunaan kantongnya.

### Tambahan hasil riset untuk Goals

**Status** — Kebutuhan per gajian dan pembagian gaji tersedia lokal.

- **Kebutuhan per gajian.** Untuk tujuan bertenggat, bagi sisa target dengan jumlah tanggal gajian yang masih tersedia sampai tenggat. Contoh Rp3 juta dalam enam kali gajian menghasilkan Rp500 ribu per gajian. Jika tenggat sebelum gajian berikutnya, tampilkan nominal yang masih diperlukan. Adaptasi dari [kalkulator tujuan tabungan Ally](https://www.ally.com/stories/save/savings-goals-calculator/).
- **Pola pembagian gaji.** Pengaturan mengaktifkan atau mematikan satu aturan menurut rekening dan kategori pemasukan gaji. Setiap kantong tujuan bisa memakai persen atau nominal tetap. Pratinjau menunjukkan nominal tiap kantong dan sisa untuk Dana Bebas. Pengguna memilih apakah akan menerapkan pembagian sebelum menyimpan transaksi.

## Menu Cashflow dan hitung mundur gajian

**Status** — Cashflow dan Insight sudah digabung. Perubahan ini masuk dalam batch pembaruan alur harian.

- Tambahkan menu **Cashflow** dengan grafik batang yang bisa dipilih, arus kas bersih, total pemasukan dan pengeluaran, serta rincian kategori yang membuka Riwayat.
- Tempatkan kartu Pemasukan dan Pengeluaran dekat arus kas bersih, di atas grafik.
- Gunakan merah untuk kartu Pengeluaran agar mudah dibedakan dari Pemasukan.
- Gabungkan tren Insight ke Cashflow. Pakai periode gajian 25–24 sebagai default dan sediakan pilihan Minggu ini serta Bulan kalender. **To payday** menghitung sisa hari ke tanggal 25 berdasarkan hari ini di WIB.

## Layout mobile untuk Ringkasan dan Catat transaksi

**Status** — Redesign dan penyesuaian Rad Spacing diverifikasi lokal pada 4 Desember 2026 WIB. Alur pengeluaran, koreksi, dan transfer lulus di Chromium dengan data contoh. Rujuk [alur utama di PRD](PRD.md#alur-utama).

- **Ringkasan.** Tampilkan saldo tersedia dan dana disisihkan bersama nominal sisa jatah. Letakkan transaksi terbaru sebelum rekap periode.
- **Catat transaksi.** Tampilkan nominal serta favorit sebelum pemilihan kategori, sumber dana, dan tanggal. Pertahankan Simpan saat form digulir serta tautan ke transaksi yang baru disimpan.
- **Navigasi mobile.** Gunakan pil ikon mengambang untuk Ringkasan, Cashflow, Budget, Goals, dan Pengaturan, dengan tombol **+** terpisah. Sediakan pintasan Riwayat di bagian atas Ringkasan.
- **Riwayat.** Tampilkan pencarian dan baris transaksi langsung. Buka filter rincian saat dibutuhkan dan beri tanda bahwa baris transaksi bisa dikoreksi.
- **Budget.** Tampilkan pratinjau sebelum menyalin limit periode gajian sebelumnya ke kategori aktif yang belum memiliki limit.

## Pengingat mencatat transaksi setiap malam

**Status** — Kode dan [skrip konfigurasi Cron](../supabase/configure-reminders.sql) tersedia. Proyek Supabase dev masih perlu menerapkan konfigurasi dan menguji pengiriman di HP.

- Sediakan opsi aktif dan nonaktifkan pengingat di Pengaturan. Saat aktif, kirim satu notifikasi setiap malam pukul **20.00 WIB (Asia/Jakarta)**.
- Gunakan teks seperti “Sudah catat transaksi hari ini?” dan buka form **Catat transaksi** ketika notifikasi diketuk.
- Saat diimplementasikan, uji pengiriman saat PWA ditutup, cara aplikasi menangani izin yang ditolak, dan pencegahan notifikasi ganda.

## Pemilih ikon visual

**Status** — Diimplementasikan di branch `dev`.

- Tampilkan semua pilihan ikon dalam kisi di form tambah dan edit **kategori** serta **sumber dana**.
- Tampilkan ikon yang sedang dipilih dengan penanda yang terlihat. Pilihan warna tetap terpisah dan pratinjau langsung mengikuti kedua pilihan. Beri setiap ikon nama aksesibel untuk pembaca layar.
- Sediakan ikon transportasi seperti kereta untuk KRL, mobil, bus, dan taksi, serta ikon kebutuhan sehari-hari seperti bahan pokok, kesehatan, dan pendidikan.
- Bedakan Budget dengan ikon daftar dan Goals dengan ikon target. Gunakan ikon gedung, kartu, atau uang kertas sebagai pilihan awal sumber dana berdasarkan jenisnya. Pertahankan pilihan manual dan kunci ikon lama.
- Saat diimplementasikan, uji pemilihan di HP dan pastikan ikon yang tersimpan tetap terpilih saat form dibuka kembali.

## Pilihan warna tambahan untuk ikon

**Status** — Diimplementasikan di branch `dev`.

- Perluas palet warna ikon untuk **kategori** dan **sumber dana**. Tambahkan pilihan yang mudah dibedakan dari enam warna saat ini, misalnya merah, kuning, toska, dan cokelat. Pilihan akhir mengikuti keterbacaan warna ikon pada latar terang.
- Tampilkan palet sebagai swatch berlabel dengan tanda centang pada warna terpilih. Pratinjau memperlihatkan ikon dengan warna pilihan sebelum disimpan.
- Pertahankan pilihan warna lama. Uji warna tambahan di form, Riwayat, Ringkasan, dan Budget, termasuk setelah aplikasi dibuka ulang, dari backup, dan setelah sinkronisasi ke perangkat lain.

## Grafik pengeluaran di Ringkasan

**Status** — Diimplementasikan di branch `dev`.

- Tambahkan grafik batang pengeluaran per hari agar terlihat kapan belanja paling besar. Sediakan pilihan **Minggu ini (Senin–Minggu)** dan **Periode gajian (25–24)**.
- Tampilkan nominal saat batang dipilih dan sediakan akses ke transaksi pada hari itu. Pertahankan daftar **Pengeluaran terbesar** untuk melihat kategori yang paling banyak terpakai.
- Hitung grafik hanya dari pengeluaran. Saat diimplementasikan, uji bahwa transfer antar sumber dana tidak menambah total, transaksi yang dikoreksi langsung memperbarui grafik, dan transaksi tanggal 24 serta 25 masuk ke periode gajian yang sesuai.

## Pilihan bahasa Indonesia dan English

**Status** — Diimplementasikan di branch `dev`.

- Tambahkan pemilih bahasa di **Pengaturan** dengan pilihan **Bahasa Indonesia** dan **English**. Gunakan Bahasa Indonesia untuk pengguna baru. Terapkan perubahan segera dan ingat pilihan saat PWA dibuka kembali, termasuk saat offline.
- Terjemahkan navigasi, form, status, pesan kesalahan, dan petunjuk pemasangan. Gunakan format tanggal sesuai bahasa pilihan dan pertahankan Rupiah sebagai mata uang.
- Nama sumber dana, kategori, dan catatan transaksi yang ditulis pengguna tampil sesuai isian pengguna. Saat diimplementasikan, uji perpindahan kedua arah dan cocokkan saldo serta budget sebelum dan sesudah berpindah bahasa.

## Status sinkronisasi dan sinkronisasi otomatis

**Status** — Diimplementasikan di branch `dev`. Sinkronisasi otomatis aktif saat aplikasi terbuka dan online.

- Tampilkan status **Belum tersinkron**, **Sedang menyinkronkan**, atau waktu **Terakhir berhasil sinkron**. Jelaskan hasilnya, misalnya “1 transaksi ditarik dari cloud”. Simpan keterangan kegagalan di Pengaturan agar bisa dibaca lagi setelah pemberitahuan hilang.
- Setelah transaksi disimpan, tampilkan status penyimpanan di perangkat dan perbarui setelah versi transaksi tersebut dikonfirmasi di cloud.
- Simpan perubahan ke perangkat terlebih dahulu. Jalankan sinkronisasi otomatis saat aplikasi dibuka kembali, setelah perubahan tersimpan ketika online, dan saat koneksi kembali selama aplikasi terbuka. Pertahankan tombol **Sinkronkan** untuk percobaan manual.
- Jika catatan di dua perangkat sama-sama berubah sejak sinkronisasi terakhir, tampilkan konflik dan hentikan sinkronisasi untuk data itu sampai pengguna menentukannya. Uji perubahan dan penghapusan transaksi, koneksi yang putus lalu kembali, serta konflik lintas perangkat.

## Quick fill transaksi favorit

**Status** — Diimplementasikan di branch `dev`.

- Pengguna bisa menyimpan kombinasi kategori dan sumber dana yang sering dipakai. Tampilkan favorit sebagai tombol quick fill di form **Catat transaksi**. Misalnya, ketuk **Ojek → Bank Digital 1** untuk langsung mengisi kedua kolom itu.
- Nominal tetap diisi pada setiap transaksi. Uji bahwa pintasan membuka form dengan nilai yang benar dan pengguna bisa menggantinya sebelum menyimpan.

- **Nominal favorit — Diimplementasikan di `dev`.** Untuk nominal yang sering diulang, simpan pilihan seperti Rp15.000 atau Rp25.000. Ketuk pilihan untuk mengisi atau mengganti nominal di form, termasuk setelah memilih quick fill kategori. Pengguna tetap dapat mengedit nominal sebelum menyimpan serta menambah atau menghapus favorit. Dua ketukan Rp15.000 tetap mengisi Rp15.000. Transaksi baru tercatat saat menekan Simpan.

## Sisa jatah yang berlaku hari ini

**Status** — Diimplementasikan di branch `dev`.

- Di Ringkasan, tonjolkan sisa jatah per kategori untuk bagian minggu yang berlaku hari ini serta sisa jatah pada periode gajian 25–24.
- Tampilkan kedua nominal secara terpisah. Contohnya pada Sabtu, tampilkan **Sisa Makan Sabtu** dan **Sisa Makan periode gajian**. Uji perpindahan Jumat ke Sabtu, Minggu ke Senin, dan tanggal 24 ke 25.

## Alokasikan sisa budget ke kategori lain atau tabungan

**Status** — Realokasi kategori, filter **Lewat budget awal**, dan alokasi ke tabungan diimplementasikan lokal pada 4 Desember 2026 WIB.

Pengguna bisa memanfaatkan sebagian atau seluruh sisa jatah belanja. Rujuk [aturan Budget dan Goals di PRD](PRD.md) serta [perhitungan saldo dan sisa jatah](DATA_MODEL.md).

- Aksi **Alokasikan sisa** di Budget menampilkan jumlah yang bisa dialokasikan dan pratinjau dampaknya sebelum pengguna mengonfirmasi.
- **Pindah ke kategori lain.** Pilih kategori tujuan dalam periode dan bagian hari yang sama. Kurangi jatah asal dan tambah jatah tujuan sebesar nominal yang sama. Contoh, sisa Makan Rp100.000 dipindahkan Rp60.000 ke Transportasi sehingga sisa Makan menjadi Rp40.000 dan jatah Transportasi bertambah Rp60.000. Simpan penyesuaian untuk periode itu saja. Salin limit berikutnya dari rencana awal.
- **Lihat kategori yang lewat budget awal.** Filter **Lewat budget awal** menampilkan nominal selisih walaupun kategori masih punya sisa jatah aktif. Rujuk [perilaku di PRD](PRD.md#perbandingan-dengan-budget-awal) dan [rumus di model data](DATA_MODEL.md#perbandingan-dengan-budget-awal).
- **Sisihkan ke tabungan.** Mulai tanggal 25, alokasikan sisa periode gajian yang baru berakhir atau periode sebelumnya ke kantong yang tersedia, termasuk kantong Goals. Nominal dibatasi sisa jatah dan Dana Bebas. Koreksi setelah alokasi dapat menampilkan kelebihan terhadap jatah aktif. Dana yang sudah disisihkan tetap berada di kantong.

## Impor mutasi rekening dengan OCR dan kategori manual

**Status** — Diimplementasikan lokal pada 4 Desember 2026 WIB untuk format tangkapan layar BNI, GoPay, dan BCA yang dicontohkan pengguna. Rujuk [alur impor di PRD](PRD.md#impor-mutasi-dari-tangkapan-layar).

- **Pilih rekening dan pindai.** Riwayat menerima satu PNG atau JPG yang diproses di perangkat. Pengguna dapat mengisi tahun jika gambar tidak menampilkannya. Parser membaca tanggal, nominal, arah, dan catatan serta mengabaikan baris rekap. Baris GoPay yang dibatalkan atau berupa Coins dilewati jika dikenali.
- **Periksa dan kategorikan.** Edit draf, periksa baris yang ditandai, beri kategori per transaksi atau sekaligus sesuai jenis, dan pilih akun lawan untuk transfer internal. Nominal pecahan memerlukan input Rupiah utuh. Baris yang terlewat bisa ditambahkan manual.
- **Simpan sekaligus.** Tinjauan menampilkan jumlah baris siap simpan. Konfirmasi kemungkinan duplikat jika transaksinya memang terpisah. Baris dari gambar yang sama tetap dikenali setelah muat ulang.
- **Cakupan berikutnya.** Variasi tampilan lain, PDF, dan foto buram memerlukan sampel tambahan. Gambar uji dengan informasi pribadi disimpan di luar repo.

## Alokasi dan pembayaran Tithe

**Status** — Alokasi 10%, tambahan manual, koreksi alokasi manual, dan pembayaran tersedia di dev pada 3 Desember 2026.

- **Tambah alokasi manual.** Di Budget Tithe, pengguna dapat memasukkan nominal sendiri, tanggal, dan catatan opsional, termasuk ketika tidak ada pemasukan baru. Tampilkan asal **Manual** atau **10% pemasukan** pada riwayat. Keduanya masuk total alokasi dan bisa dipilih saat mencatat pembayaran.
- **Contoh uji.** Gaji Rp5 juta menghasilkan alokasi Rp500.000 saat opsi 10% dicentang. Tambahan manual Rp100.000 membuat total alokasi Rp600.000. Jika alokasi manual dibayar Rp40.000, sisanya Rp60.000 dan total belum dibayar Rp560.000. Saldo rekening berkurang Rp40.000 saat pembayaran dicatat.

- Tambahkan checklist **Sisihkan Tithe (10%)** pada form pemasukan. Saat dicentang, tampilkan pratinjau nominal dan simpan alokasi yang terhubung ke pemasukan tersebut. Contoh, gaji Rp5.000.000 menambah alokasi Tithe Rp500.000 pada periode gajian 25–24 sesuai tanggal pemasukan.
- Tampilkan **Dialokasikan, Sudah dibayar, dan Belum dibayar** di Budget Tithe. Alokasi menandai uang yang disisihkan. Saldo sumber dana berkurang saat pembayaran Tithe benar-benar dicatat sebagai pengeluaran. Transfer antar sumber dana sendiri tetap tercatat sebagai transfer dan alokasinya tetap terbuka.
- Tampilkan riwayat per asal pemasukan dengan tanggal, nama atau catatan, nominal pemasukan, alokasi 10%, pembayaran terkait, dan status **Belum dibayar**, **Dibayar sebagian**, atau **Lunas**. Sisa yang belum dibayar tetap terlihat saat periode berganti.
- Saat mencatat pembayaran, pengguna memilih alokasi yang dilunasi. Kaitkan pembayaran dengan alokasi dan tanggal pembayaran agar Riwayat Tithe bisa ditelusuri. Perubahan pemasukan memperbarui alokasi yang masih belum dibayar. Jika sudah ada pembayaran, tampilkan dampak perubahan sebelum pengguna menyimpan koreksi.
- Uji bahwa pemasukan tanpa checklist tetap tercatat biasa, menyimpan ulang pemasukan tidak menggandakan alokasi, dan pembayaran maupun koreksinya memperbarui status serta saldo sesuai nominal yang benar.

## Dropdown kategori dan sumber dana

**Status** — Diimplementasikan di branch `dev`.

- Rapikan pemilih kategori dan sumber dana di form transaksi. Tampilkan ikon berwarna dan nama pada setiap opsi serta beri penanda pada pilihan yang aktif.
- Klik label dropdown, termasuk **Jenis** pada form kategori, untuk membuka pilihan PocketPulse dengan fokus keyboard pada tombol pilihan.
- Uji pemilihan di HP, termasuk opsi akun asal dan tujuan untuk transfer serta nama kategori yang panjang.
- **Daftar kategori kosong.** Pengguna bisa membuat kategori pemasukan atau pengeluaran pertama dari form transaksi. Kategori dibuat saat transaksi berhasil disimpan.

## Input nominal dengan pemisah ribuan dan tombol 000

**Status** — Diimplementasikan di branch `dev`.

- Format nominal secara otomatis saat diketik, dengan pemisah setiap tiga digit. Contoh `25000` tampil sebagai `25.000` dalam Bahasa Indonesia dan `25,000` jika English aktif. Simpan nilai sebagai 25000 Rupiah.
- Sediakan tombol **000** untuk menambahkan tiga nol dengan sekali ketuk. Contoh ketik `25` lalu tekan **000** untuk memasukkan Rp25.000.
- Uji pengetikan, hapus digit, edit di tengah nominal, dan tempel angka yang sudah berformat. Pastikan nilai yang disimpan tetap sesuai dengan tampilan.

## Subkategori pengeluaran

**Status** — Diimplementasikan di branch `dev`.

- Izinkan kategori induk seperti **Transportasi** punya subkategori, misalnya **GoRide, GoCar, GrabBike, KRL, dan MRT**. Pengguna bisa memilih subkategori saat mencatat transaksi dan melihat rinciannya di Riwayat.
- Usulan awalnya menggunakan satu jatah untuk kategori induk. Pengeluaran setiap subkategori mengurangi jatah Transportasi yang relevan pada periode mingguan dan bulanan. Di ringkasan, jumlahkan pengeluaran ke kategori induk satu kali, lalu sediakan rincian per subkategori.

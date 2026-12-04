# Roadmap Production PocketPulse

Dokumen ini membagi fitur PocketPulse berdasarkan kesiapan dan risiko rilis. Target awal Production adalah aplikasi yang aman dipakai setiap hari oleh satu pengguna, bukan aplikasi publik dengan seluruh fitur lanjutan.

## Release 1 — Production Core

Fitur yang wajib tersedia sebelum PocketPulse menjadi sumber catatan keuangan harian:

- Login Supabase dan isolasi data per akun.
- PWA yang bisa dipasang di Android dan iPhone.
- Pencatatan, koreksi, dan penghapusan pemasukan, pengeluaran, serta transfer.
- Akun dengan saldo awal, kategori aktif, dan arsip kategori.
- Perhitungan saldo tersedia, total saldo, dan dana yang disisihkan.
- Budget mingguan Weekdays, Sabtu, dan Minggu.
- Budget periode gajian tanggal 25–24.
- Ringkasan, Cashflow, dan Riwayat dengan filter.
- Penyimpanan offline melalui IndexedDB.
- Sinkronisasi otomatis setelah perangkat kembali online.
- Status penyimpanan lokal dan konfirmasi sinkronisasi.
- Penanganan konflik tanpa menimpa perubahan secara diam-diam.
- Backup JSON, pemulihan, dan ekspor CSV.
- Bahasa Indonesia sebagai bahasa default.

## Release 1.1 — Kenyamanan penggunaan harian

Fitur yang mempercepat pencatatan dan membaca kondisi keuangan setelah alur inti stabil:

- Quick fill kategori dan sumber dana.
- Format nominal otomatis dan tombol `000`.
- Enam kategori cepat, pencarian kategori, dan pembuatan kategori dari form.
- Pemilih ikon visual dan palet warna tambahan.
- Swipe antarhalaman mobile.
- Grafik pengeluaran harian dan sisa jatah hari ini.
- Salin limit periode sebelumnya.
- Bahasa English.
- Hitung mundur gajian.

## Release 1.2 — Fitur domain khusus

Fitur bernilai tetapi memiliki risiko tambahan pada model data, koreksi transaksi, budget, dan sinkronisasi:

- Alokasi dan pembayaran Tithe.
- Riwayat status Tithe.
- Subkategori seperti GoRide, GoCar, KRL, dan MRT.
- Rincian kategori induk dan subkategori.
- Pengingat transaksi pukul 20.00 WIB.

Pengingat baru dianggap siap setelah Edge Function, secret VAPID, secret Cron, jadwal `13:00 UTC`, izin notifikasi, dan pengujian saat PWA tertutup selesai.

## Setelah penggunaan stabil

- Sinkronisasi satu arah Google Sheets.
- Impor mutasi bank atau e-wallet.
- Transaksi berulang.
- Pencadangan sebagian saldo dalam rekening campuran.
- Banyak pengguna.
- Multi-mata uang.
- Aplikasi native.

## Gate sebelum Production

- Build dan test otomatis lulus.
- PWA dapat dibuka dan mencatat saat offline setelah instalasi.
- Data bertahan setelah tutup-buka aplikasi.
- Backup dapat dipulihkan ke profil bersih.
- Saldo, transfer, budget, koreksi, serta batas tanggal 24/25 cocok dengan hitungan manual.
- Sinkronisasi dua perangkat tidak menimpa perubahan tanpa keputusan pengguna.
- Supabase Production dan Vercel Production memakai konfigurasi terpisah dari dev.
- Ada backup sebelum migrasi database serta prosedur rollback frontend dan pemulihan database.

## Keputusan per 2 Desember 2026

Production pertama difokuskan pada Core, keamanan data, backup, dan sinkronisasi. Tithe, subkategori, pengingat, dan Google Sheets dirilis bertahap setelah penggunaan harian terbukti stabil.

# Fase 1 Pengaturan dan preferensi

Fase ini mencakup [PP-032](../../BACKLOG.md#pp-032) dan [PP-028](../../BACKLOG.md#pp-028). Pengguna perlu bisa mengenali ruang aktif, menemukan backup, dan mengatur apakah PocketPulse menawarkan alokasi Tithe baru.

## Rancangan

Gunakan tab Pengaturan dengan navigasi berbasis bagian. Daftar panjang yang terbuka sekaligus memudahkan pencarian lewat browser, tetapi membuat profil dan backup sulit ditemukan di HP. Kelompok baris dengan halaman detail memberi tiap tindakan alamat langsung dan dapat memakai kembali editor serta panel yang sudah ada.

- Letakkan profil di baris pertama. Akun cloud menampilkan avatar inisial dan email. Ruang lokal menampilkan status penyimpanan perangkat. Ruang demo menampilkan penanda data contoh serta tindakan yang sesuai dengan mode demo yang aktif.
- Kelompok **Preferensi** membuka Bahasa, Tema, Pengingat, dan Akses dari HP. **Keuangan** membuka Pembagian gaji, Sumber dana, Kategori, dan Tithe. **Data dan sinkronisasi** membuka backup, ekspor, pemulihan, dan status sinkronisasi cloud. Pertahankan alamat langsung untuk backup dan pengingat.
- Pada HP, tampilkan daftar dan detail bergantian dengan tombol Kembali. Kembalikan fokus ke baris asal saat kembali. Pada desktop, gunakan daftar di kiri dan detail di kanan. Gunakan token warna, tipografi, ikon, dan terjemahan PocketPulse. Beri setiap baris target sentuh minimal 44 px dan izinkan email panjang membungkus.
- Pindahkan keluar akun ke detail profil. Saat ada perubahan tertunda, tampilkan alasan dan sediakan jalan kembali atau sinkronisasi saat online. Setelah sinkronisasi, pengguna meninjau kembali tindakan keluar. Tampilkan error bila sinkronisasi atau keluar gagal.
- Simpan sakelar Tithe sebagai `titheEnabled` pada ledger sesuai [model data](../../DATA_MODEL.md#preferensi-tithe). Ledger baru mulai nonaktif. Snapshot lama tanpa field tetap aktif. Saat nonaktif, hilangkan opsi alokasi dari pemasukan baru dan cegah penambahan alokasi manual, dengan tetap mendukung koreksi dan pembayaran alokasi yang sudah ada. Terapkan aturan saat simpan agar formulir yang sudah terbuka tidak melewati preferensi terakhir.

## Rencana tes

- **Profil dan navigasi.** Siapkan ledger lokal, demo, dan dua akun cloud uji di lingkungan simulasi. Pada 320 px dan 1440 px, buka Pengaturan, kenali ruang aktif, ubah tema, dan buka backup. Uji email panjang, bahasa Indonesia dan English, tema terang dan gelap, klik serta keyboard, termasuk fokus saat membuka detail dan kembali. Buka tautan langsung backup dari Ringkasan dan pengingat dari pintasan yang tersedia, lalu muat ulang.
- **Backup dan pemulihan.** Di mode lokal, ekspor JSON dan CSV, lalu pulihkan JSON pada profil bersih. Batalkan konfirmasi dan coba file rusak untuk memastikan data awal tetap utuh. Ulangi akses backup saat offline.
- **Akun dan sinkronisasi.** Di lingkungan simulasi, buat perubahan offline dan buka tindakan keluar. Pastikan perubahan tertunda terlihat dan pengguna bisa kembali. Sambungkan kembali, sinkronkan, lalu keluar. Uji kegagalan sinkronisasi dan pertukaran dua akun dengan penanda transaksi berbeda. Verifikasi hosted tetap mengikuti PP-004 dan PP-021 yang sedang dijeda.
- **Default dan penyimpanan Tithe.** Uji ledger baru, snapshot lama tanpa field, dan snapshot dengan nilai boolean. Tolak tipe field lain saat memvalidasi backup. Ubah sakelar lalu buka ulang aplikasi offline, ekspor dan pulihkan snapshot, serta periksa sinkronisasi preferensi dengan ledger uji.
- **Regresi alokasi.** Dengan Tithe aktif, catat pemasukan Rp5.000.000 dan alokasi manual Rp100.000. Matikan Tithe, pastikan kedua jalan pembuatan alokasi tertutup, lalu koreksi alokasi lama dan bayar Rp40.000 dari alokasi manual. Periksa sisa Rp60.000 dan saldo akun turun Rp40.000 akibat pembayaran. Aktifkan lagi dan ulangi pembuatan alokasi baru.
- **Perintah.** Jalankan `node --test tests/finance.test.ts tests/goals.test.ts tests/sync.test.ts tests/language.test.ts`, `npm test`, dan `npm run build`. Jalankan skenario browser melalui `npm run dev` dan catat hasil atau blocker di handoff serta changelog.

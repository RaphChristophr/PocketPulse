# Rencana tes PP-034 — Panduan fitur

[Spesifikasi](BACKLOG.md#pp-034)

- Buka Pengaturan → Panduan fitur, lalu baca kegunaan dan langkah pencatatan, saldo, Budget, Goals, impor, dan backup. Periksa tautan menuju halaman asal.
- Uji topik pada 320, 375, dan 1440 px. Gunakan Tab dan Enter, uji tombol kembali, fokus, tema gelap, serta pergantian bahasa.
- Muat ulang panduan saat offline setelah aplikasi tersimpan di cache. Periksa bahwa panduan bisa dibuka tanpa akun dan bahwa membaca topik tidak mengubah ledger.
- Jalankan `npm test` dan `npm run build`.

## Hasil 6 Desember 2026 WIB

- Lulus 40 tes otomatis dan build PWA. Build masih menampilkan peringatan ukuran chunk.
- Chromium pada 320, 375, dan 1440 px memverifikasi delapan topik, sentuhan atau keyboard, target 44 px, tautan ke Budget, fokus kembali ke menu, English, tema gelap, dan muat ulang offline.
- Perangkat fisik dan Vercel Preview belum diuji. Panduan tidak menulis data atau memerlukan migrasi.

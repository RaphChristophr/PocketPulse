# Handoff PocketPulse

Keadaan per 4 Desember 2026 (WIB), branch `dev`.

- **Fitur terakhir.** Riwayat dapat memindai tangkapan layar BNI, GoPay, dan BCA di perangkat. Draf mendukung koreksi, kategori massal, transfer internal, dan pemeriksaan duplikat sebelum menyimpan.
- **Fokus sekarang.** Persiapan Production Core berfokus pada pengujian sinkronisasi dua perangkat. Pola pembagian gaji menunggu validasi penggunaan Goals. OCR siap diuji pada variasi tampilan dan perangkat fisik.
- **Tes aplikasi terakhir.** Pada 4 Desember, 32 tes serta build lulus. Chromium memeriksa tanggal, jenis, dan nominal 11 baris BNI, 8 GoPay, dan 9 BCA pada lebar 320 px. Alur simpan massal dan impor ulang offline lulus pada 1440 px. Unduh dan pemulihan backup di profil bersih lulus pada tahap sebelumnya. Pengujian perangkat fisik dan cloud lintas perangkat masih tertunda.
- **Backend tertunda.** GET fungsi nightly-reminders pada 3 Desember 2026 mengembalikan HTTP 404 Requested function was not found. Deploy fungsi, konfigurasi secrets, dan periksa Cron sebelum menguji penerimaan di HP. CLI Supabase dan koneksi pengelolaan proyek belum tersedia pada sesi ini. Rujuk [panduan deploy](MANUAL_DEPLOY.md).
- **Deployment.** Vercel Preview menunggu push sesuai checklist. OCR memakai aset yang dilayani oleh frontend dan snapshot JSONB Supabase yang sudah ada.

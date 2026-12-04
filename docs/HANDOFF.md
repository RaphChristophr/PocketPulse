# Handoff PocketPulse

Keadaan per 4 Desember 2026 (WIB), branch `dev`.

- **Fitur terakhir.** Budget mendukung realokasi kategori, tabungan setelah periode gajian ditutup, dan filter Lewat budget awal. Goals mendukung Tambah dana, arsip, serta kebutuhan per gajian. Pengeluaran bisa memakai kantong. Riwayat mendukung pencocokan saldo dan duplikasi transaksi.
- **Fokus sekarang.** Persiapan Production Core berfokus pada pengujian sinkronisasi dua perangkat. OCR menunggu contoh mutasi anonim. Pola pembagian gaji menunggu validasi penggunaan Goals.
- **Tes aplikasi terakhir.** Pada 4 Desember, 27 tes serta build lulus. Chromium dengan data contoh memverifikasi duplikasi, pencocokan saldo, pendanaan dan arsip Goals, pengeluaran kantong dan koreksi, realokasi dan tabungan, fokus keyboard, validasi, dan buka ulang offline pada lebar 320 dan 1440 px. Unduh dan pemulihan backup berhasil di profil Chromium yang bersih. Pengujian perangkat fisik dan cloud lintas perangkat masih tertunda.
- **Backend tertunda.** GET fungsi nightly-reminders pada 3 Desember 2026 mengembalikan HTTP 404 Requested function was not found. Deploy fungsi, konfigurasi secrets, dan periksa Cron sebelum menguji penerimaan di HP. CLI Supabase dan koneksi pengelolaan proyek belum tersedia pada sesi ini. Rujuk [panduan deploy](MANUAL_DEPLOY.md).
- **Deployment.** Vercel Preview menunggu push sesuai checklist. Field tambahan memakai snapshot JSONB yang sudah ada tanpa migrasi Supabase.

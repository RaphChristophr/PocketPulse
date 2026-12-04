# Handoff PocketPulse

Keadaan per 4 Desember 2026 (WIB), branch `dev`.

- **Fitur terakhir.** Ringkasan membuka overview rekening dengan saldo, kantong, Goals, dan transaksi terbaru. Riwayat memakai rekening terpilih untuk pencocokan saldo dan menyimpan titik terakhir cocok. Koreksi riwayat menandai perlunya pemeriksaan ulang.
- **Fokus sekarang.** Pilihan pendaftaran publik atau undangan belum diputuskan. Persiapan Production Core berfokus pada pengujian sinkronisasi dua perangkat. Pola pembagian gaji menunggu validasi penggunaan Goals.
- **Tes aplikasi terakhir.** Pada 4 Desember, 33 tes serta build lulus. Chromium pada 320 dan 1440 px memverifikasi overview rekening, tabungan lama, kontribusi Goals, arah transfer, tambah kantong, dan pencocokan setelah muat ulang serta koreksi. Pengujian perangkat fisik dan cloud lintas perangkat masih tertunda.
- **Backend tertunda.** GET fungsi nightly-reminders pada 3 Desember 2026 mengembalikan HTTP 404 Requested function was not found. Deploy fungsi, konfigurasi secrets, dan periksa Cron sebelum menguji penerimaan di HP. CLI Supabase dan koneksi pengelolaan proyek belum tersedia pada sesi ini. Rujuk [panduan deploy](MANUAL_DEPLOY.md).
- **Deployment.** Vercel Preview menunggu push sesuai checklist. OCR memakai aset yang dilayani oleh frontend dan snapshot JSONB Supabase yang sudah ada.

# Handoff PocketPulse

Keadaan per 4 Desember 2026 (WIB), branch `dev`.

- **Fitur terakhir.** Pengaturan menyediakan tema Ikuti perangkat, Terang, dan Gelap. Pilihan tersimpan lokal. Ringkasan, Catat transaksi, dan Riwayat memakai skala Rad Spacing. Form kategori dan sumber dana memakai kisi ikon Lucide.
- **Fokus sekarang.** Persiapan Production Core berfokus pada keamanan data, pemulihan backup, dan sinkronisasi antarperangkat. Roadmap Production sedang disusun di worktree. Riset usulan fitur masih berjalan di backlog.
- **Tes aplikasi terakhir.** Pada 4 Desember, 23 tes dan build lulus. Chromium dengan data contoh memverifikasi pilihan tema lewat keyboard, perubahan tema perangkat, terjemahan, dan buka ulang offline di lebar 320, 375, dan 1440 px. Alur Catat dan Riwayat dalam tema gelap lulus di HP dan desktop. Pengujian perangkat fisik dan cloud lintas perangkat masih tertunda.
- **Backend tertunda.** GET fungsi nightly-reminders pada 3 Desember 2026 mengembalikan HTTP 404 Requested function was not found. Deploy fungsi, konfigurasi secrets, dan periksa Cron sebelum menguji penerimaan di HP. CLI Supabase dan koneksi pengelolaan proyek belum tersedia pada sesi ini. Rujuk [panduan deploy](MANUAL_DEPLOY.md).
- **Deployment.** Redesign diverifikasi lokal. Vercel Preview menunggu push sesuai checklist. Perubahan UI memakai skema Supabase yang sudah ada.

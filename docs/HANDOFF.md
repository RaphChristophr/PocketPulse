# Handoff PocketPulse

Keadaan per 4 Desember 2026 (WIB), branch `dev`.

- **Fitur terakhir.** Ringkasan, Catat transaksi, dan Riwayat memakai skala Rad Spacing di CSS. Ringkasan tetap memakai header hijau dan pil navigasi mengambang di HP. Form kategori dan sumber dana memakai kisi ikon Lucide.
- **Fokus sekarang.** Persiapan Production Core berfokus pada keamanan data, pemulihan backup, dan sinkronisasi antarperangkat. Roadmap Production sedang disusun di worktree. Riset usulan fitur masih berjalan di backlog.
- **Tes aplikasi terakhir.** Pada 4 Desember, 23 tes dan build lulus setelah penyesuaian spacing. Chromium dengan data contoh memverifikasi pengeluaran, koreksi, transfer, favorit, filter, fokus keyboard, validasi, dan konfirmasi pada 375 × 667 dan 1440 × 900. Target navigasi dan posisi Simpan juga diperiksa pada 320 × 568, 667 × 375, dan 768 × 1024. Pada uji sebelumnya, preview build lokal berhasil dimuat ulang dari service worker saat offline dan mempertahankan transaksi. Pengujian perangkat fisik dan cloud lintas perangkat masih tertunda.
- **Backend tertunda.** GET fungsi nightly-reminders pada 3 Desember 2026 mengembalikan HTTP 404 Requested function was not found. Deploy fungsi, konfigurasi secrets, dan periksa Cron sebelum menguji penerimaan di HP. CLI Supabase dan koneksi pengelolaan proyek belum tersedia pada sesi ini. Rujuk [panduan deploy](MANUAL_DEPLOY.md).
- **Deployment.** Redesign diverifikasi lokal. Vercel Preview menunggu push sesuai checklist. Perubahan UI memakai skema Supabase yang sudah ada.

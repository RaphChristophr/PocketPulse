# Handoff PocketPulse

Keadaan per 4 Desember 2026 (WIB), branch `dev`.

- **Fitur terakhir.** Redesign Ringkasan, Catat transaksi, dan Riwayat. Header hijau Ringkasan dan pil navigasi mengambang kembali memakai tampilan sebelumnya di HP. Jatah langsung mengikuti saldo, Simpan tetap terlihat selama pengisian, dan konfirmasi membuka transaksi yang disimpan di Riwayat.
- **Fokus sekarang.** Persiapan Production Core berfokus pada keamanan data, pemulihan backup, dan sinkronisasi antarperangkat. Roadmap Production sedang disusun di worktree. Riset usulan fitur masih berjalan di backlog.
- **Tes aplikasi terakhir.** Pada 4 Desember, 23 tes dan build lulus. Di Chromium dengan data contoh, pengeluaran, koreksi, transfer, favorit, filter, dan fokus keyboard diuji pada HP 375 × 667 serta desktop 1440 × 900. Preview build lokal berhasil dimuat ulang dari service worker saat offline dan mempertahankan transaksi setelah reload. Pengujian perangkat fisik dan cloud lintas perangkat masih tertunda.
- **Backend tertunda.** GET fungsi nightly-reminders pada 3 Desember 2026 mengembalikan HTTP 404 Requested function was not found. Deploy fungsi, konfigurasi secrets, dan periksa Cron sebelum menguji penerimaan di HP. CLI Supabase dan koneksi pengelolaan proyek belum tersedia pada sesi ini. Rujuk [panduan deploy](MANUAL_DEPLOY.md).
- **Deployment.** Redesign diverifikasi lokal. Vercel Preview menunggu push sesuai checklist. Perubahan UI memakai skema Supabase yang sudah ada.

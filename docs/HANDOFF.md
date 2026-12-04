# Handoff PocketPulse

Keadaan per 4 Desember 2026 (WIB), branch `dev`.

- **Fitur terakhir.** Budget dan Goals memakai ikon daftar dan target. Form kategori dan sumber dana menampilkan beberapa pilihan ikon bernama sesuai jenis. Katalog lengkap tersedia melalui **Ikon lainnya**. Jarak form kategori dan sumber dana membedakan antarbagian dari isi tiap kelompok. Redesign Ringkasan, Catat transaksi, dan Riwayat memakai header hijau dan pil navigasi mengambang di HP.
- **Fokus sekarang.** Persiapan Production Core berfokus pada keamanan data, pemulihan backup, dan sinkronisasi antarperangkat. Roadmap Production sedang disusun di worktree. Riset usulan fitur masih berjalan di backlog.
- **Tes aplikasi terakhir.** Pada 4 Desember, 23 tes dan build lulus. Di Chromium dengan data contoh, pengeluaran, koreksi, transfer, favorit, filter, dan fokus keyboard diuji pada HP 375 × 667 serta desktop 1440 × 900. Preview build lokal berhasil dimuat ulang dari service worker saat offline dan mempertahankan transaksi setelah reload. Ikon navigasi, fokus keyboard, simpan pilihan ikon, dan pemulihan backup lama diuji dengan data contoh. Jarak form dan alur pemilihan ikon diuji ulang pada lebar 320, 375, dan 1440 px. Pengujian perangkat fisik dan cloud lintas perangkat masih tertunda.
- **Backend tertunda.** GET fungsi nightly-reminders pada 3 Desember 2026 mengembalikan HTTP 404 Requested function was not found. Deploy fungsi, konfigurasi secrets, dan periksa Cron sebelum menguji penerimaan di HP. CLI Supabase dan koneksi pengelolaan proyek belum tersedia pada sesi ini. Rujuk [panduan deploy](MANUAL_DEPLOY.md).
- **Deployment.** Redesign diverifikasi lokal. Vercel Preview menunggu push sesuai checklist. Perubahan UI memakai skema Supabase yang sudah ada.

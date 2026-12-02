# Handoff PocketPulse

Keadaan per 2 Desember 2026 (WIB), branch `dev`.

- **Fitur terakhir.** Commit aplikasi `8f2f860` menambahkan pemilih berikon di Riwayat dan grafik sisa jatah di Ringkasan. Cashflow sudah mencakup Insight.
- **Fokus sekarang.** Persiapan Production Core berfokus pada keamanan data, pemulihan backup, dan sinkronisasi antarperangkat. Roadmap Production sedang disusun di worktree. Riset usulan fitur masih berjalan di backlog.
- **Tes aplikasi terakhir yang tercatat.** Pada 27 November, build dan 21 tes lulus. Pemilih Riwayat dan grafik diperiksa di Chromium ukuran HP dan desktop. Uji konfirmasi sinkron sebelumnya memakai server tiruan. Uji dua perangkat dengan Supabase tetap menjadi bagian dari verifikasi rilis.
- **Backend tertunda.** Kode pengingat dan tabel langganan tersedia. Pada pemeriksaan terakhir, fungsi pengiriman dan jadwal Cron belum aktif. Periksa secrets, aktivasi fungsi dan jadwal, lalu uji penerimaan di HP sesuai [panduan deploy](MANUAL_DEPLOY.md).
- **Deployment.** Batch UI terakhir tidak memerlukan migrasi. Status Ready di Vercel Preview untuk `8f2f860` belum terkonfirmasi dalam catatan repo. Verifikasi Preview dan gate Production sebelum rilis.

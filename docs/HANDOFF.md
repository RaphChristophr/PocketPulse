# Handoff PocketPulse

Keadaan per 3 Desember 2026 (WIB), branch `dev`.

- **Fitur terakhir.** Commit `641f4f8` menambahkan Goals, kantong, pin saldo, nominal favorit, dan Tithe manual. Vercel melaporkan sukses. Pembaruan berikutnya merapikan dropdown, Ringkasan, nominal favorit, input budget weekdays per hari, pratinjau palet, dan status pengingat.
- **Fokus sekarang.** Persiapan Production Core berfokus pada keamanan data, pemulihan backup, dan sinkronisasi antarperangkat. Roadmap Production sedang disusun di worktree. Riset usulan fitur masih berjalan di backlog.
- **Tes aplikasi terakhir yang tercatat.** Pada 3 Desember, build dan 23 tes lulus. Tes service worker mencakup klik notifikasi tes dan pengingat. Pengujian dropdown serta tampilan HP belum tersedia karena browser otomatis dan izin Computer Use belum tersedia.
- **Backend tertunda.** GET fungsi nightly-reminders pada 3 Desember 2026 mengembalikan HTTP 404 Requested function was not found. Deploy fungsi, konfigurasi secrets, dan periksa Cron sebelum menguji penerimaan di HP. CLI Supabase dan koneksi pengelolaan proyek belum tersedia pada sesi ini. Rujuk [panduan deploy](MANUAL_DEPLOY.md).
- **Deployment.** Vercel melaporkan sukses untuk `641f4f8`. Pembaruan UI berikutnya memakai skema yang sama dan perlu pemeriksaan Preview setelah push. Verifikasi gate Production sebelum rilis.

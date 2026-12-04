# Handoff PocketPulse

Keadaan per 5 Desember 2026 (WIB), branch `dev`.

- **Fitur terakhir.** Ikon pin kembali ke samping saldo pada baris sumber dana. Baris dan kartu sematan membuka overview akun. Sinkronisasi memeriksa perubahan cloud saat aplikasi aktif kembali. Pengunjung tetap dapat memulai ruang pribadi dari Ringkasan tanpa akun.
- **Fokus sekarang.** Aktivasi email dan Google di Supabase hosted, pengingat terjadwal, serta pengujian sinkronisasi dua perangkat.
- **Tes aplikasi terakhir.** Pada 5 Desember, 35 tes, build lokal, dan build dengan konfigurasi cloud dummy lulus. Pada 4 Desember, Chromium pada 320 dan 1440 px memverifikasi sematan, penyimpanan setelah muat ulang, navigasi ke overview, dan fokus keyboard. Dua profil browser dengan Supabase simulasi memverifikasi edit offline, sinkronisasi saat kembali online dan aktif, penghapusan, serta konflik. PP-021 masih menunggu pengujian Supabase dev pada dua perangkat.
- **Backend tertunda.** Pada 5 Desember, MCP `pocketpulse-dev` mengonfirmasi tabel ledger dan pengingat sudah ada dengan RLS aktif. Riwayat migrasi dan daftar Edge Function kosong. `pg_cron` dan `pg_net` tersedia tetapi belum aktif. Codex CLI noninteraktif membatalkan query SQL dan deploy fungsi karena keduanya meminta persetujuan interaktif. PP-016 masih memerlukan deploy, pemeriksaan secrets dan Vault, aktivasi Cron, serta uji penerimaan di HP. PP-004 menunggu verifikasi SMTP, Google OAuth, pendaftaran, reset, dan pemisahan data antar akun. Rujuk [panduan deploy](MANUAL_DEPLOY.md).
- **Deployment.** `origin/dev` berada di `68b0935`. Sematan dan pemeriksaan sinkronisasi saat aplikasi kembali aktif menunggu push ke `origin/dev` dan verifikasi Vercel Preview.

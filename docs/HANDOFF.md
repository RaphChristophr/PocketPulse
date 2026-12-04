# Handoff PocketPulse

Keadaan per 4 Desember 2026 (WIB), branch `dev`.

- **Fitur terakhir.** Ikon pin kembali ke samping saldo pada baris sumber dana. Baris dan kartu sematan membuka overview akun. Sinkronisasi memeriksa perubahan cloud saat aplikasi aktif kembali. Pengunjung tetap dapat memulai ruang pribadi dari Ringkasan tanpa akun.
- **Fokus sekarang.** Aktivasi email dan Google di Supabase hosted, pengingat terjadwal, serta pengujian sinkronisasi dua perangkat.
- **Tes aplikasi terakhir.** Pada 4 Desember, 35 tes dan build lokal serta cloud lulus. Chromium pada 320 dan 1440 px memverifikasi sematan, penyimpanan setelah muat ulang, navigasi ke overview, dan fokus keyboard. Dua profil browser dengan Supabase simulasi memverifikasi edit offline, sinkronisasi saat kembali online dan aktif, penghapusan, serta konflik tanpa menimpa salah satu versi. Pengujian Supabase dev pada dua perangkat, OAuth, SMTP, dan notifikasi pada perangkat fisik masih tertunda.
- **Backend tertunda.** GET fungsi nightly-reminders pada 4 Desember 2026 masih mengembalikan HTTP 404. Skrip Cron sudah siap. Aktivasi menunggu akses admin Supabase dev untuk deploy fungsi dan mengisi secrets. Pendaftaran hosted membutuhkan SMTP dan Google OAuth. Rujuk [panduan deploy](MANUAL_DEPLOY.md).
- **Deployment.** `origin/dev` berada di `68b0935`. Sematan dan pemeriksaan sinkronisasi saat aplikasi kembali aktif menunggu push ke `origin/dev` dan verifikasi Vercel Preview.

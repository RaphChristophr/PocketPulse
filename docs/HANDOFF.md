# Handoff PocketPulse

Keadaan per 4 Desember 2026 (WIB), branch `dev`.

- **Fitur terakhir.** Pengunjung langsung membuka Ringkasan dan dapat memilih **Mulai ruang pribadi** tanpa akun. **Buat akun** dan **Masuk** tersedia untuk sinkronisasi jika Supabase dikonfigurasi. Form masuk menyediakan **Lanjut tanpa akun** dan **Coba demo**.
- **Fokus sekarang.** Aktivasi email dan Google di Supabase hosted, pengingat terjadwal, serta pengujian sinkronisasi dua perangkat.
- **Tes aplikasi terakhir.** Pada 4 Desember, 35 tes dan build lokal serta cloud lulus. Chromium pada 320 dan 1440 px memverifikasi kunjungan tanpa akun, penyimpanan sumber dana setelah muat ulang, pintasan cadangan, pendaftaran dan masuk opsional, pemisahan ledger, serta akses demo saat offline. Pengujian auth memakai respons Supabase simulasi. Pengujian OAuth, SMTP, dan notifikasi pada perangkat fisik masih tertunda.
- **Backend tertunda.** GET fungsi nightly-reminders pada 4 Desember 2026 masih mengembalikan HTTP 404. Skrip Cron sudah siap. Aktivasi menunggu akses admin Supabase dev untuk deploy fungsi dan mengisi secrets. Pendaftaran hosted membutuhkan SMTP dan Google OAuth. Rujuk [panduan deploy](MANUAL_DEPLOY.md).
- **Deployment.** Vercel berhasil memproses `de67f43` untuk ajakan masuk dari demo. Pembaruan yang membuka ruang lokal langsung masih menunggu push. OCR memakai aset yang dilayani oleh frontend dan snapshot JSONB Supabase yang sudah ada.

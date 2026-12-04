# Handoff PocketPulse

Keadaan per 4 Desember 2026 (WIB), branch `dev`.

- **Fitur terakhir.** Layar masuk menyediakan **Coba demo** dan pintasan ke catatan lokal jika ada. Ringkasan dan Pengaturan demo menyediakan **Buat akun** dan **Masuk**. Pengaturan pembagian gaji menyimpan pilihan aktif, aturan persentase atau nominal tetap, dan tujuan kantong. Form pemasukan memberi pratinjau dan konfirmasi per transaksi.
- **Fokus sekarang.** Aktivasi email dan Google di Supabase hosted, pengingat terjadwal, serta pengujian sinkronisasi dua perangkat.
- **Tes aplikasi terakhir.** Pada 4 Desember, 35 tes dan build lokal serta cloud lulus. Chromium pada 320 dan 1440 px memverifikasi demo, pintasan cadangan, daftar dan masuk, pemisahan ledger, navigasi keyboard, dan akses demo saat offline. Pengujian auth memakai respons Supabase simulasi. Pengujian OAuth, SMTP, dan notifikasi pada perangkat fisik masih tertunda.
- **Backend tertunda.** GET fungsi nightly-reminders pada 4 Desember 2026 masih mengembalikan HTTP 404. Skrip Cron sudah siap. Aktivasi menunggu akses admin Supabase dev untuk deploy fungsi dan mengisi secrets. Pendaftaran hosted membutuhkan SMTP dan Google OAuth. Rujuk [panduan deploy](MANUAL_DEPLOY.md).
- **Deployment.** Vercel Preview menunggu push sesuai checklist. OCR memakai aset yang dilayani oleh frontend dan snapshot JSONB Supabase yang sudah ada.

# Panduan Codex untuk PocketPulse

## Saat memulai chat baru

- Cek branch dan status worktree. Selalu baca [handoff terkini](docs/HANDOFF.md) dan [indeks dokumentasi](docs/README.md), lalu buka hanya dokumen yang relevan dengan tugas.
- Jika pengguna menyampaikan ide atau meminta catat dulu, tambahkan atau perbarui item di `docs/BACKLOG.md` dengan perilaku yang diinginkan dan statusnya. Lanjutkan ke kode jika pengguna meminta implementasi.
- Jika pengguna menetapkan atau mengoreksi aturan produk, rawat aturan di [PRD](docs/PRD.md) dan definisi perhitungannya di [Model data](docs/DATA_MODEL.md). Rujuk sumber tersebut dari dokumen lain. Contohnya, perubahan aturan budget perlu tercermin di PRD dan contoh testing terkait. Perbarui item backlog yang sudah ada agar tidak ada catatan ganda.

## Saat pengembangan berlanjut

- Timpa bagian handoff yang berubah saat fitur, fokus, isu, hasil tes, atau status deployment berkembang. Simpan riwayat di changelog.
- Untuk keputusan besar berikutnya yang alasannya belum terdokumentasi, tulis ADR singkat di [docs/decisions/](docs/decisions/) mengikuti format di sana. Rujuk keputusan yang sudah dijelaskan di arsitektur.
- Setelah satu tahap dev selesai, perbarui status item terkait di backlog jika ada dan catat perubahan di bagian **Unreleased** pada `CHANGELOG.md`. Cantumkan tanggal WIB, ringkasan, hasil verifikasi yang relevan, dan aktivasi backend atau deployment yang masih tertunda. Gunakan nomor versi atau tag setelah rilisnya ditetapkan.
- Ikuti [checklist setelah perubahan dev](docs/DEV_RELEASE_CHECKLIST.md). Jalankan pengecekan yang relevan, commit perubahan siap pakai secara lokal, lalu laporkan hash commit. Kumpulkan beberapa perbaikan dan push ke `origin/dev` saat pengguna meminta. Gunakan `main` atau deploy Production hanya saat diminta secara eksplisit.

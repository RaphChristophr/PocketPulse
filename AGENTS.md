# Panduan Codex untuk PocketPulse

## Saat memulai chat baru

- Cek branch dan status worktree. Selalu baca [handoff terkini](docs/HANDOFF.md) dan [indeks dokumentasi](docs/README.md), lalu buka hanya dokumen yang relevan dengan tugas.
- Jika pengguna menyampaikan ide atau meminta catat dulu, beri ID stabil dan catat deskripsi, perilaku yang diinginkan, batasan, serta kriteria penerimaan di `docs/BACKLOG.md`; tambahkan atau perbarui item terkait di `docs/BACKLOG_TRACKER.md`. Jangan mulai implementasi kecuali pengguna meminta.
- Jika pengguna menetapkan atau mengoreksi aturan produk, rawat aturan di [PRD](docs/PRD.md) dan definisi perhitungannya di [Model data](docs/DATA_MODEL.md). Rujuk sumber tersebut dari dokumen lain. Contohnya, perubahan aturan budget perlu tercermin di PRD dan contoh testing terkait. Perbarui item backlog yang sudah ada agar tidak ada catatan ganda.

## Saat diminta menentukan langkah berikutnya

- Untuk prompt singkat seperti **“triage backlog”**, **“lanjut backlog”**, atau **“apa yang dikerjakan berikutnya?”**, baca handoff, roadmap, tracker, dan hanya deskripsi backlog yang relevan.
- Rekomendasikan urutan item yang belum selesai berdasarkan: (1) gate rilis, keamanan/data, dan dependensi; (2) kesiapan serta blocker akses/keputusan; (3) dampak pengguna dan kecocokan dengan milestone aktif; (4) effort sebagai pemecah seri saja. Usulkan fase/milestone dan jelaskan alasan serta dependensi tiap item.
- Kembalikan ranking singkat; jangan mengubah status, prioritas, milestone, atau kode saat triage. Jangan otomatis mengubah `Proposed` menjadi `Ready`. Tunggu pengguna memilih atau menyetujui item sebelum implementasi.
- Jika fokus fase belum jelas, nyatakan fase yang disimpulkan dari handoff dan roadmap. Jika P0 terhalang akses atau keputusan, tampilkan blocker tersebut dengan jelas dan jangan diam-diam melompati gate rilis.

## Saat menambah atau mengubah UI

- Sebelum mengedit kode untuk fitur yang membutuhkan layar, form, atau alur UI baru, baca dan gunakan skill `frontend-design` dan `ui-ux-pro-max`.
- Cek dulu layar terkait serta komponen, token, dan terjemahan yang sudah dipakai PocketPulse. Ringkas rancangan dan letak fitur sebelum mulai implementasi.
- Gunakan `design-critique` jika fitur mengubah alur yang sudah ada. Gunakan Hallmark untuk halaman baru atau saat pengguna secara eksplisit meminta redesign dengan Hallmark.
- Setelah implementasi, uji alur utama di viewport HP dan desktop. Periksa navigasi keyboard, target sentuh, serta pesan error atau konfirmasi yang relevan.

## Rencana tes dan gate akhir fase

- Sebelum implementasi fase, tulis test plan dari kriteria penerimaan: skenario, data/setup, hasil yang diharapkan, serta perintah tes otomatis atau langkah tes manual. Sertakan kondisi normal, batas/error, dan regresi yang relevan.
- Setiap fase implementasi wajib berakhir dengan tahap verifikasi. Jalankan tes terarah, `npm test`, `npm run build`, dan tes manual/browser yang relevan; build saja bukan bukti fitur sudah terverifikasi. Untuk perubahan UI, cek HP dan desktop; untuk perubahan offline/sinkronisasi/backend, uji alur terkait dengan data uji.
- Catat hasil lulus, gagal, dan belum dijalankan beserta alasannya di changelog dan handoff. Jangan tandai item `Done` sebelum kriteria penerimaan dan tes wajib lulus. Jika terhalang lingkungan atau akses, jelaskan blocker dan pertahankan status yang belum selesai.
- Untuk fase dokumentasi saja, gunakan pemeriksaan tautan yang relevan dan `git diff --check`.

## Saat pengembangan berlanjut

- Timpa bagian handoff yang berubah saat fitur, fokus, isu, hasil tes, atau status deployment berkembang. Simpan riwayat di changelog.
- Gunakan `docs/BACKLOG_TRACKER.md` sebagai satu-satunya sumber status, prioritas, dan milestone backlog. Gunakan `docs/BACKLOG.md` untuk spesifikasi dan riset; jangan menduplikasi metadata PM di sana. Perbarui status tracker saat pekerjaan dimulai atau terhambat. Tandai `Done` hanya setelah verifikasi relevan lulus dan perubahan dicatat di changelog.
- Untuk keputusan besar berikutnya yang alasannya belum terdokumentasi, tulis ADR singkat di [docs/decisions/](docs/decisions/) mengikuti format di sana. Rujuk keputusan yang sudah dijelaskan di arsitektur.
- Setelah satu tahap dev selesai, perbarui status item terkait di `docs/BACKLOG_TRACKER.md` dan catat perubahan di bagian **Unreleased** pada `CHANGELOG.md`. Cantumkan tanggal WIB, ringkasan, hasil verifikasi yang relevan, dan aktivasi backend atau deployment yang masih tertunda. Gunakan nomor versi atau tag setelah rilisnya ditetapkan.
- Ikuti [checklist setelah perubahan dev](docs/DEV_RELEASE_CHECKLIST.md). Jalankan pengecekan yang relevan, commit perubahan siap pakai secara lokal, lalu laporkan hash commit. Kumpulkan beberapa perbaikan dan push ke `origin/dev` saat pengguna meminta. Gunakan `main` atau deploy Production hanya saat diminta secara eksplisit.

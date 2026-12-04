# Arsitektur dan keputusan build PocketPulse

## Keputusan awal

**Build PocketPulse sendiri.** Fitur yang paling menentukan adalah pencatatan dari HP dengan satu kategori pengeluaran yang bisa mengurangi limit periode gajian tanggal 25–24 sekaligus salah satu dari tiga limit mingguan. Kita bisa menulis model itu langsung dan membuat ringkasan mengikuti kebiasaan pemilik aplikasi.

Actual Budget tetap jadi referensi paling dekat untuk transaksi, transfer, dan budget bulanan dalam mode Tracking Budget. Template mingguan yang terdokumentasi menggunakan pengulangan atau rata-rata mingguan untuk menghitung alokasi bulanan. Untuk mengikuti pola PocketPulse, penggunaan Actual kemungkinan memerlukan logika periode, penyimpanan limit mingguan, antarmuka budget, dan perubahan ringkasan. Berdasarkan dokumentasi, manfaat memakai fondasi tersebut belum cukup untuk menjadikan fork sebagai pilihan awal. Perbandingan ini belum mencakup prototipe fork atau pengujian alur lengkap di HP. [Repo Actual Budget](https://github.com/actualbudget/actual), [Tracking Budget](https://actualbudget.org/docs/getting-started/tracking-budget/), [Budget Templates](https://actualbudget.org/docs/experimental/goal-templates/)

## PWA dan penyimpanan lokal

Frontend React dan TypeScript dibangun dengan Vite dan disajikan lewat HTTPS di Vercel Preview. `src/CloudApp.tsx` menyiapkan PWA sebelum login. Manifest mendukung instalasi dari browser HP. Service worker menyimpan aset agar aplikasi bisa dibuka kembali saat offline setelah pemuatan awal. Jika ada versi baru, pengguna dapat menyelesaikan form sebelum memuat ulang.

Layar di `src/` menggunakan perhitungan bersama di `src/domain/`. Saat pengguna menyimpan perubahan, `src/storage/ledger.ts` memperbarui ledger di IndexedDB dalam satu transaksi. Data lokal terikat pada profil browser dan origin. Pada mode cloud, setiap akun memiliki kunci penyimpanan sendiri. Backup JSON dapat dipulihkan ke profil lain. Struktur ledger dan aturan hitung ada di [Model data](DATA_MODEL.md).

## Autentikasi dan sinkronisasi Supabase

CloudApp membuka ruang lokal jika belum ada sesi atau konfigurasi Supabase belum lengkap. Dengan `VITE_SUPABASE_URL` dan `VITE_SUPABASE_PUBLISHABLE_KEY` yang valid, pengguna dapat memilih masuk dan membuka ruang akun dengan sinkronisasi. Rujuk [alur tanpa akun di PRD](PRD.md#demo-dan-ajakan-masuk).

Saat aplikasi aktif dan online, `src/useCloudSync.ts` membandingkan ledger lokal dan snapshot server dengan salinan dari sinkronisasi terakhir. Jika satu sisi berubah, aplikasi mengunggah atau menarik snapshot. Jika perubahan kedua sisi bertentangan, Pengaturan menampilkan konflik untuk diselesaikan pengguna.

`src/storage/cloud.ts` menyimpan satu snapshot per pengguna di tabel `pocketpulse_ledgers`. Saat memperbarui snapshot, klien menyertakan revisi yang terakhir dibaca agar penulisan bersamaan terdeteksi. Migrasi di `supabase/migrations/` menetapkan skema dan kebijakan Row Level Security untuk membatasi akses ke data pemilik.

## Pengingat dan ekspor

Pengingat memakai langganan Web Push perangkat, service worker untuk menerima notifikasi, serta Edge Function `nightly-reminders` yang dipanggil Supabase Cron. Untuk status aktivasi lihat [Handoff](HANDOFF.md). Aplikasi menyediakan ekspor CSV untuk riwayat transaksi dan rekap budget. Integrasi langsung ke Google Sheets masih berupa rencana ekspor satu arah.

# Deploy manual PocketPulse ke Supabase dan Vercel

Panduan ini memakai branch `dev`, proyek Supabase dev `pyhhusupwlynslfgessy`, dan Vercel **Preview**. Jalankan perintah dari folder utama repo PocketPulse.

- [Supabase dev](https://supabase.com/dashboard/project/pyhhusupwlynslfgessy)
- [Vercel Deployments](https://vercel.com/raphchristophr/pocketpulse/deployments)
- [PocketPulse Preview untuk branch dev](https://pocketpulse-git-dev-raphchristophr.vercel.app/)

## Langkah cepat untuk deploy frontend

Pakai langkah ini untuk perubahan seperti **Saldo tersedia**, layout, atau warna. Setelah kamu push ke GitHub, Vercel membuat **Preview** secara otomatis. Untuk perubahan seperti ini, Supabase bisa dilewati.

### Langkah 1 — Buka Terminal dan masuk ke folder PocketPulse

Buka aplikasi **Terminal** di Mac. Salin perintah ini, lalu tekan Enter.

```sh
cd /Users/user/Raph-Files/workspaces/personal-project/PocketPulse
git status -sb
```

Baris pertama hasil `git status -sb` seharusnya mulai dengan `## dev`. Baris yang berisi nama file menunjukkan perubahan lokal yang masih perlu diperiksa sebelum membuat commit.

### Langkah 2 — Simpan perubahan sebagai commit dan push

Kalau semua file yang muncul di langkah 1 memang ingin kamu kirim, jalankan perintah ini satu per satu. Ganti isi pesan commit sesuai perubahanmu. Di contoh ini, nama commitnya **Tampilkan saldo tersedia di Ringkasan**.

```sh
git add -A
git commit -m "Tampilkan saldo tersedia di Ringkasan"
git push origin dev
```

- `git add -A` menyiapkan semua perubahan di repo, termasuk file baru dan file yang dihapus. Kalau hanya mau mengirim beberapa file, gunakan `git add` diikuti nama file yang kamu pilih.
- `git commit` menyimpan perubahan yang sudah disiapkan. Kalau Terminal menampilkan `nothing to commit, working tree clean`, lewati pembuatan commit dan jalankan `git push origin dev`.
- `git push origin dev` mengirim commit ke GitHub. Kalau hasilnya `Everything up-to-date`, GitHub sudah punya commit dari branch lokalmu. Lanjut langsung ke Vercel.

### Langkah 3 — Tunggu Preview siap di Vercel

1. Jalankan `git log -1 --oneline` dan lihat kode pendek di awal baris. Itu ID commit yang perlu kamu cari di Vercel.
2. Buka **Deployments** dan cari deployment branch `dev` yang mencantumkan commit itu. Tunggu sampai statusnya **Ready** dan cek bahwa lingkungannya **Preview**. [Vercel Deployments](https://vercel.com/raphchristophr/pocketpulse/deployments)
3. Buka PocketPulse Preview dan cek perubahanmu. Untuk contoh ini, angka utama di Ringkasan seharusnya berlabel **Saldo tersedia**. Kalau PWA menampilkan **Versi baru tersedia**, tekan **Muat ulang** setelah menyimpan form yang sedang terbuka. [PocketPulse Preview](https://pocketpulse-git-dev-raphchristophr.vercel.app/)

Kalau deployment untuk commit itu sudah **Ready**, perubahan sudah tayang. Gunakan **Redeploy** saat ingin membangun ulang commit yang sama, misalnya setelah mengubah variabel lingkungan di Vercel.

## 1. Tentukan apa yang perlu deploy

- **Tampilan atau frontend saja**, seperti layout dan palet hijau. Lanjut langsung ke Vercel.
- **Database**, seperti tabel baru, perubahan kolom, atau kebijakan RLS. Terapkan migrasi Supabase dulu, kemudian deploy frontend jika frontend ikut berubah.
- **Edge Function atau pengingat harian.** Terapkan migrasi terkait, deploy fungsi yang berubah, lalu cek secrets dan jadwal Cron. Kalau perubahan hanya di backend, deploy Supabase saja cukup.

## 2. Supabase dev

### Kalau ada migrasi database

Pasang Supabase CLI versi 3 atau lebih baru agar perintah di bawah memakai opsi `--remote`. Login, tautkan repo ke proyek dev, dan periksa riwayat migrasi. [Panduan Supabase CLI](https://supabase.com/docs/guides/local-development/cli/getting-started)

```sh
supabase --version
supabase login
supabase link --project-ref pyhhusupwlynslfgessy
supabase migration list --remote
```

Dua migrasi awal PocketPulse pernah dijalankan lewat SQL Editor. Kalau nomor versi muncul di kolom lokal saja, buka proyek dev dan cocokkan **tabel, kolom, constraint, hak akses, dan kebijakan RLS** dengan file SQL terkait.

- `20261126000100` membuat tabel `public.pocketpulse_ledgers` untuk sinkronisasi. [File migrasi ledger](../supabase/migrations/20261126000100_create_ledgers.sql)
- `20261127000100` membuat tabel `public.pocketpulse_reminders` untuk langganan notifikasi. [File migrasi pengingat](../supabase/migrations/20261127000100_add_reminder_subscriptions.sql)

Kalau semua perubahan dari satu file sudah ada dan versinya belum tercatat remote, jalankan baris `repair` untuk versi itu saja. Perintah ini mencatat riwayat migrasi tanpa menjalankan SQL dari file tersebut. Kalau tabel dan perubahan SQL memang belum ada, biarkan migrasi diterapkan lewat `db push`. Jika skema hanya cocok sebagian, selesaikan perbedaannya sebelum melanjutkan. [Panduan migrasi Supabase](https://supabase.com/docs/guides/deployment/database-migrations), [Referensi migration repair](https://supabase.com/docs/reference/cli/supabase-migration-repair)

```sh
supabase migration repair 20261126000100 --status applied --remote
supabase migration repair 20261127000100 --status applied --remote
```

Jalankan dry run. Lanjutkan ke `db push` hanya jika daftar migrasinya sesuai dengan yang ingin kamu terapkan. Buat backup dulu kalau migrasi menyentuh data yang sudah ada. Setelah push, pastikan nomor versi baru terlihat di kolom remote dan cek tabel serta kebijakannya di Dashboard. [Perintah lokal dan remote Supabase](https://supabase.com/docs/guides/local-development/local-and-hosted-projects)

```sh
supabase db push --dry-run --remote
supabase db push --remote
supabase migration list --remote
```

### Kalau mau mengaktifkan pendaftaran email dan Google

- Di Authentication, izinkan pengguna baru mendaftar, aktifkan pendaftaran email, dan minta konfirmasi email. Atur SMTP untuk mengirim verifikasi dan tautan reset ke pengguna publik.
- Tambahkan URL aplikasi yang digunakan pengguna ke daftar redirect. Sertakan URL halaman utama serta versi dengan `?auth=reset`. Gunakan URL dev dan Production masing-masing di proyek yang sesuai.
- Di Google Cloud, gunakan URL callback Supabase sebagai redirect OAuth. Masukkan Client ID dan Client Secret di provider Google pada Dashboard Supabase. Uji pendaftaran baru, verifikasi, lupa kata sandi, dan akses data setelah berganti akun. [Konfigurasi Google](https://supabase.com/docs/guides/auth/social-login/auth-google), [Redirect URL](https://supabase.com/docs/guides/auth/redirect-urls), [SMTP](https://supabase.com/docs/guides/auth/auth-smtp)
- Pengaturan `[auth]` dan `[auth.email]` di repo dipakai untuk Supabase lokal. Terapkan konfigurasi hosted pada proyek yang akan menerima pendaftaran.

### Kalau mau mengaktifkan atau memperbarui pengingat pukul 20.00 WIB

1. Pastikan tabel `pocketpulse_reminders` sudah ada setelah langkah migrasi di atas.
2. Di **Edge Functions → Secrets**, pastikan `VAPID_PUBLIC_KEY`, `VAPID_PRIVATE_KEY`, dan `POCKETPULSE_CRON_SECRET` tersedia. Kalau belum punya pasangan VAPID, buat dengan `npx web-push generate-vapid-keys` dan simpan hasilnya di tempat aman. Pakai pasangan yang sama saat redeploy supaya langganan perangkat tetap bisa digunakan. Kalau secret Cron belum ada, buat nilai acak dengan `openssl rand -hex 32`. [Pengaturan secrets Edge Functions](https://supabase.com/docs/guides/functions/secrets), [CLI web-push](https://github.com/web-push-libs/web-push#command-line)
3. Deploy fungsi dari repo. Konfigurasi `verify_jwt = false` sudah disetel khusus untuk fungsi ini. Kode fungsi menyediakan kunci VAPID publik lewat GET dan memeriksa secret Cron untuk POST. [Konfigurasi repo](../supabase/config.toml), [Panduan deploy Edge Functions](https://supabase.com/docs/guides/functions/deploy)

```sh
supabase functions deploy nightly-reminders --project-ref pyhhusupwlynslfgessy
curl -fsS https://pyhhusupwlynslfgessy.supabase.co/functions/v1/nightly-reminders
```

GET seharusnya mengembalikan JSON dengan `publicKey` yang terisi. Langkah itu memeriksa bahwa perangkat bisa mengambil kunci untuk berlangganan.

4. Aktifkan integrasi **Cron** dan ekstensi `pg_net`. Di **Vault**, simpan URL Supabase proyek sebagai `pocketpulse_project_url` dan nilai secret yang sama dengan `POCKETPULSE_CRON_SECRET` sebagai `pocketpulse_cron_secret`. Periksa apakah sudah ada job pengingat dengan nama lain sebelum menjalankan [skrip konfigurasi](../supabase/configure-reminders.sql) di SQL Editor. Skrip memasang atau memperbarui job `pocketpulse-nightly-reminders` pada `0 13 * * *`, setara pukul 20.00 WIB pada scheduler UTC. [Panduan Supabase Cron](https://supabase.com/docs/guides/cron/quickstart)

5. Di PWA pada perangkat uji, buka **Pengaturan → Pengingat harian**, beri izin, dan aktifkan pengingat. Setelah jadwal berjalan, cek riwayat Cron, respons di log **Edge Functions**, dan notifikasi yang diterima perangkat. Status sukses Cron menunjukkan permintaan sudah masuk antrean. Respons fungsi dan notifikasi di perangkat yang memastikan pengiriman berhasil.

## 3. Vercel Preview

Di proyek PocketPulse, periksa **Settings → Environment Variables**. Untuk lingkungan **Preview** branch `dev`, isi `VITE_SUPABASE_URL` dari Supabase dev dan `VITE_SUPABASE_PUBLISHABLE_KEY` dari menu **API Keys** di proyek yang sama. Variabel dengan awalan `VITE_` ikut masuk ke build browser. Simpan kunci layanan Supabase, kunci VAPID privat, dan secret Cron di backend. Preset proyek ini **Vite**, Build Command `npm run build`, dan Output Directory `dist`. [Environment Variables di Vercel](https://vercel.com/docs/environment-variables), [Vite di Vercel](https://vercel.com/docs/frameworks/frontend/vite)

### Kalau deploy otomatis tidak muncul

Pastikan commit sudah ada di GitHub sesuai [langkah cepat di atas](#langkah-cepat-untuk-deploy-frontend). Jika perlu memulai build sendiri, pilih **Deployments → Create Deployment**, lalu masukkan branch `dev` atau SHA spesifik yang sudah ada di GitHub. Pilih konfigurasi branch `dev` jika Vercel meminta pilihan branch. [Deploy dari referensi Git di Vercel](https://vercel.com/docs/git#creating-a-deployment-from-a-git-reference)

### Kalau mau deploy ulang commit yang sama

Di **Deployments**, temukan deployment dari branch `dev` dengan commit yang ingin dibangun ulang. Buka menu **⋯ → Redeploy**, lalu cek target **Preview** sebelum konfirmasi. Ini juga cara menerapkan perubahan variabel Preview ke build baru. [Mengelola deployment Vercel](https://vercel.com/docs/deployments/managing-deployments)

### Cek hasil

- Di Vercel, cocokkan SHA commit dan pastikan status **Ready** dengan lingkungan **Preview**.
- Buka URL Preview branch `dev` di HP, lalu masuk dengan akun uji Supabase dev. Kalau PWA menampilkan **Versi baru tersedia**, selesaikan form yang sedang terbuka lalu tekan **Muat ulang**.
- Kalau deploy ikut mengubah sinkronisasi, simpan transaksi dummy, lalu cek bahwa transaksi yang sama bisa ditarik dari profil browser kedua dengan akun uji yang sama.
- Untuk rilis **Production**, siapkan konfigurasi Supabase dan variabel **Production** secara terpisah, lalu rilis melalui branch produksi proyek sesuai alur repo. Langkah di atas untuk `dev` dan **Preview**.

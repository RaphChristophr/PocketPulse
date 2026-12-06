# Checklist verifikasi PP-021, PP-004, dan PP-016

Panduan ini dipakai untuk menyelesaikan pengujian di Supabase dev dan Vercel Preview. Jangan gunakan akun, data, atau secret Production. Tandai kotak setelah langkah selesai. Catat tanggal dan hasilnya di bagian catatan.

## Siapkan satu kali

- [ ] Buka [Supabase dev](https://supabase.com/dashboard/project/pyhhusupwlynslfgessy) dan pastikan nama/ref proyeknya `pyhhusupwlynslfgessy`.
- [ ] Buka [Vercel Deployments](https://vercel.com/raphchristophr/pocketpulse/deployments). Pastikan Preview branch `dev` berstatus **Ready** dan memakai konfigurasi Supabase dev.
- [ ] Siapkan dua HP/perangkat dengan browser yang mendukung PWA. Untuk sinkronisasi, gunakan akun uji yang sama di kedua perangkat. Siapkan akun uji kedua untuk tes pemisahan data.
- [ ] Siapkan alamat email yang bisa menerima pesan dan akses ke akun Google uji.
- [ ] Buat catatan dummy yang mudah dikenali, misalnya transaksi `PP-021 UJI 5000`. Jangan masukkan transaksi pribadi.

**Catat:** tanggal ____ / Preview commit ____ / perangkat 1 ____ / perangkat 2 ____.

## PP-021 — Sinkronisasi dan akses antar perangkat

### A. Sinkronisasi normal

1. [ ] Di perangkat 1, buka URL Preview `dev`, daftar atau masuk ke akun uji, lalu pastikan status menunjukkan akun sudah terhubung.
2. [ ] Tambahkan transaksi dummy `PP-021 UJI 5000`, lalu tunggu sampai status sinkronisasi berhasil.
3. [ ] Di perangkat 2, buka URL Preview yang sama dan masuk ke akun yang sama.
4. [ ] Pastikan transaksi dummy muncul satu kali, dengan tanggal, nominal, kategori, dan sumber dana yang sama.
5. [ ] Ubah catatan transaksi pada perangkat 2. Kembali ke perangkat 1 atau muat ulang, lalu pastikan perubahan muncul tanpa duplikasi.

**Lulus jika:** kedua perangkat melihat data yang sama, perubahan tersinkron, dan tidak ada duplikasi.

### B. Offline, lalu tersambung kembali

1. [ ] Pada perangkat 1, matikan Wi-Fi dan data seluler.
2. [ ] Tambah transaksi dummy `PP-021 OFFLINE 7000`. Pastikan transaksi tetap terlihat di perangkat.
3. [ ] Nyalakan koneksi internet kembali dan biarkan aplikasi terbuka.
4. [ ] Tunggu indikator sinkronisasi berhasil. Buka perangkat 2 dan pastikan transaksi offline muncul satu kali.

**Lulus jika:** perubahan lokal tidak hilang dan terkirim setelah koneksi pulih.

### C. Penghapusan

1. [ ] Hapus transaksi dummy melalui perangkat 1 saat online.
2. [ ] Pastikan transaksi hilang dari perangkat 1.
3. [ ] Muat ulang perangkat 2 dan pastikan transaksi yang dihapus juga hilang.

**Lulus jika:** penghapusan menyebar dan transaksi tidak muncul kembali setelah muat ulang.

### D. Konflik perubahan serentak

1. [ ] Pastikan kedua perangkat sudah sinkron dan buka transaksi dummy yang sama.
2. [ ] Putuskan internet di kedua perangkat.
3. [ ] Ubah transaksi yang sama di perangkat 1 dengan catatan `versi perangkat satu`.
4. [ ] Ubah transaksi yang sama di perangkat 2 dengan catatan `versi perangkat dua`.
5. [ ] Sambungkan kembali perangkat 1 dan tunggu sinkronisasi selesai. Lalu sambungkan perangkat 2.
6. [ ] Periksa pemberitahuan konflik. Ikuti pilihan aplikasi, lalu pastikan tidak ada perubahan diam-diam yang menimpa versi lain.
7. [ ] Buka atau ekspor data untuk memastikan hasil yang dipilih tetap ada. Hapus data uji setelah selesai.

**Lulus jika:** konflik diberitahukan dan aplikasi mempertahankan data sesuai perilaku konflik yang dirancang.

### E. Isolasi akun

1. [ ] Pastikan akun uji pertama mempunyai transaksi dummy yang unik.
2. [ ] Keluar dari akun pertama di salah satu perangkat, masuk sebagai akun uji kedua.
3. [ ] Pastikan transaksi akun pertama tidak tampil di akun kedua.
4. [ ] Buat transaksi dummy di akun kedua, lalu masuk kembali sebagai akun pertama.
5. [ ] Pastikan transaksi akun kedua tidak tampil di akun pertama.

**Lulus jika:** masing-masing akun hanya melihat datanya sendiri. Hapus data uji sesudah pemeriksaan.

**Hasil PP-021:** Lulus / Gagal. Tanggal ____ Perangkat ____ Catatan ____.

## PP-004 — Email, reset kata sandi, Google, dan pergantian akun

Gunakan alamat email uji yang dapat diakses. Jangan memakai kata sandi utama atau membagikan kata sandi/kode verifikasi di catatan.

### A. Pendaftaran dan konfirmasi email

1. [ ] Di Preview `dev`, pilih **Buat akun** dan daftar dengan email uji baru serta kata sandi uji.
2. [ ] Periksa inbox dan folder spam untuk pesan konfirmasi Supabase.
3. [ ] Buka tautan konfirmasi pada browser yang sama dengan Preview.
4. [ ] Pastikan aplikasi mengonfirmasi akun dan pengguna dapat masuk.

**Lulus jika:** email diterima, tautan kembali ke Preview yang benar, dan akun terkonfirmasi.

### B. Reset kata sandi

1. [ ] Keluar dari akun.
2. [ ] Pilih **Lupa kata sandi** dan masukkan email uji.
3. [ ] Buka pesan reset terbaru dan ikuti tautannya di browser Preview.
4. [ ] Atur kata sandi uji yang baru, lalu masuk kembali.

**Lulus jika:** tautan tidak kedaluwarsa, kembali ke aplikasi, dan kata sandi baru berfungsi.

### C. Masuk dengan Google dan pergantian akun

1. [ ] Pilih **Lanjutkan dengan Google** dan pilih akun Google uji.
2. [ ] Selesaikan persetujuan. Pastikan kembali ke Preview dan status akun terlihat benar.
3. [ ] Buat transaksi dummy khusus akun Google.
4. [ ] Keluar, lalu masuk ke akun email uji. Pastikan transaksi khusus Google tidak terlihat.
5. [ ] Keluar, masuk lagi ke akun Google, dan pastikan transaksi Google masih ada.
6. [ ] Jika alur produk mendukung penautan identitas, masuk dengan email yang sama dan Google yang sama. Pastikan identitas tertaut ke akun yang dimaksud dan data tidak tergabung dari akun berbeda tanpa tindakan pengguna.

**Lulus jika:** login Google kembali ke aplikasi, pergantian akun tidak mencampur data, dan identitas yang sesuai tertaut dengan aman.

### D. Pemeriksaan akses dua akun

1. [ ] Gunakan dua akun uji berbeda. Tambahkan penanda transaksi yang berbeda di setiap akun.
2. [ ] Berganti akun dan pastikan setiap akun hanya menampilkan penandanya sendiri.
3. [ ] Jika ada akses akun yang salah, hentikan pengujian, jangan gunakan data penting, dan catat pesan yang terlihat tanpa menyertakan token atau tautan rahasia.

**Hasil PP-004:** Lulus / Gagal. Tanggal ____ Email uji (boleh disamarkan) ____ Catatan ____.

## PP-016 — Pengingat harian pukul 20.00 WIB

Lakukan konfigurasi di proyek Supabase **dev** saja. Secret disimpan melalui Dashboard Supabase dan Vault. Jangan masukkan nilainya ke dokumen, terminal yang direkam, atau chat.

### A. Siapkan secret

1. [ ] Di komputer pengembangan, buat pasangan VAPID dengan `npx web-push generate-vapid-keys`. Simpan output di pengelola kata sandi. Kunci publik dipakai perangkat, kunci privat hanya untuk backend.
2. [ ] Buat secret Cron acak dengan `openssl rand -hex 32`. Simpan sebagai secret backend.
3. [ ] Di Supabase dev, buka **Edge Functions → Secrets**. Isi atau perbarui `VAPID_PUBLIC_KEY`, `VAPID_PRIVATE_KEY`, dan `POCKETPULSE_CRON_SECRET`.
4. [ ] Buka **Integrations → Vault**. Buat secret bernama `pocketpulse_cron_secret` dengan nilai yang sama persis seperti `POCKETPULSE_CRON_SECRET`.
5. [ ] Pastikan secret `pocketpulse_project_url` bernilai URL proyek dev `https://pyhhusupwlynslfgessy.supabase.co`. Jangan membuat duplikat jika sudah ada.

### B. Periksa fungsi dan jadwal

1. [ ] Di browser, buka `https://pyhhusupwlynslfgessy.supabase.co/functions/v1/nightly-reminders`.
2. [ ] Pastikan respons sukses dan JSON memuat `publicKey` yang terisi. Jangan tempel nilai kunci privat di catatan.
3. [ ] Di SQL Editor, periksa apakah job sudah ada sebelum membuatnya:

```sql
select jobid, jobname, schedule, active
from cron.job
where jobname = 'pocketpulse-nightly-reminders'
   or command ilike '%nightly-reminders%';
```

4. [ ] Jika belum ada job pengingat, buka file `supabase/configure-reminders.sql` di repo dan jalankan isinya di SQL Editor Supabase dev. Skrip menjadwalkan `0 13 * * *`, yaitu pukul 20.00 WIB.
5. [ ] Jalankan kueri pemeriksaan lagi. Pastikan ada satu job aktif dengan nama `pocketpulse-nightly-reminders` dan jadwal `0 13 * * *`.

### C. Aktifkan perangkat dan uji notifikasi

1. [ ] Di Preview `dev` pada HP, masuk ke akun uji.
2. [ ] Buka **Pengaturan → Pengingat harian**, izinkan notifikasi browser, lalu aktifkan pengingat.
3. [ ] Pastikan pengingat terdaftar dan sakelarnya tetap aktif setelah halaman dimuat ulang.
4. [ ] Setelah jadwal 20.00 WIB berjalan, buka **Cron → Runs** dan periksa eksekusinya.
5. [ ] Buka **Edge Functions → nightly-reminders → Logs**. Pastikan pemanggilan sukses dan jumlah pengiriman masuk akal.
6. [ ] Pastikan notifikasi tiba di HP dan saat diketuk membuka form **Catat transaksi**.
7. [ ] Bila jadwal berikutnya terlalu lama untuk ditunggu, catat bahwa pengujian jadwal real-time masih menunggu. Jangan menyimpulkan penerimaan notifikasi hanya dari status Cron.

**Lulus jika:** fungsi mengembalikan kunci publik, Cron memanggil endpoint, log menunjukkan pengiriman, dan HP menerima notifikasi yang membuka form transaksi.

**Hasil PP-016:** Lulus / Gagal. Tanggal ____ HP ____ Cron run ____ Catatan ____.

## Setelah pengujian

- [ ] Hapus transaksi dummy dari akun uji atau beri label jelas agar tidak tertukar dengan catatan nyata.
- [ ] Catat hasil lulus, gagal, atau belum diuji pada bagian di atas. Jangan menaruh password, token, URL konfirmasi penuh, atau secret.
- [ ] Berikan hasil checklist ini kepada Codex. Hanya item dengan seluruh kriteria penerimaan terpenuhi yang dapat diubah menjadi `Done` di `docs/BACKLOG_TRACKER.md`.

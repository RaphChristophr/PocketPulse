# Rencana tes pratinjau backup dan akses fitur

- PP-038. Di ruang pribadi lokal, pilih file valid yang jumlah transaksi, sumber dana, dan tanggal terakhirnya berbeda dari perangkat. Bandingkan kedua ringkasan. Uji file kosong dan rusak, unduh salinan, batal lewat tombol dan Esc, lalu konfirmasi file valid. Periksa Riwayat setelah muat ulang. Sebelum konfirmasi, data perangkat tetap utuh. Uji juga dalam kondisi offline.
- PP-043. Buka Budget mingguan dan bulanan. Gunakan pintasan Tithe sebelum daftar kategori, lalu kembali ke mode semula. Ulangi dari Pengaturan → Keuangan → Tithe. Uji fokus keyboard, target sentuh, browser Back, bahasa, alokasi nonaktif dengan data lama yang dapat dibayar, dan keadaan kosong nonaktif.
- PP-044. Telusuri tugas utama dari Budget, Riwayat, Cashflow, Sumber dana, Goals, dan Pengaturan dalam ruang lokal dan demo. Catat layar awal, jumlah ketukan, gulir, label dan hambatan. Ulangi jalur yang diperbaiki dan perbarui Panduan fitur. Verifikasi akun hosted mengikuti dibukanya kembali fase cloud.
- Jalankan tes terarah validasi ledger dan Tithe, `npm test`, `npm run build`, dan Chromium pada lebar HP dan desktop.

## Peta navigasi PP-044

Jumlah ketukan dihitung dari layar awal yang disebutkan. Menu baris dan editor dihitung sebagai satu ketukan tiap kali dibuka. Gulir bergantung pada jumlah data dan tinggi layar.

- **Ringkasan.** Catat transaksi lewat `+` (1, tanpa gulir). Buka Riwayat lewat ikon riwayat (1, tanpa gulir di HP) atau navigasi desktop. Budget tersedia di navigasi (1). Tautan kategori kini bernama **Buka Cashflow** (1) dan tautan saldo bernama **Lihat semua sumber dana** (1). Kedua bagian perlu gulir di HP.
- **Budget.** Pilih jenis periode atau geser tanggal lewat kontrol periode (1). Buka Tithe dari awal Budget (1, tanpa gulir); sebelumnya dari mode mingguan perlu memilih Bulanan lalu menggulir kategori. Edit limit dari baris kategori dan realokasi dari panel sisa budget saat tersedia. Keduanya bisa perlu gulir.
- **Riwayat.** Buka Filter (1) dan pilih isian sumber dana, kategori, jenis, atau tanggal. Dari daftar, pilih transaksi (1) lalu Duplikasi (1). Buka Impor mutasi atau Cocokkan saldo rekening (masing-masing 1 jika sudah ada rekening). Saat belum ada rekening, alasan dan pintasan **Kelola sumber dana** kini terlihat (1 ke Pengaturan).
- **Cashflow.** Ganti rentang (1), buka riwayat terfilter dari kategori (1), atau pilih Lihat riwayat (1). Daftar kategori dan tautan riwayat bisa perlu gulir. Gunakan navigasi untuk kembali ke Ringkasan atau Budget.
- **Sumber dana.** Pilih rekening (1), lalu Cocokkan saldo, Lihat semua transaksi, atau Tambah kantong (masing-masing 1 dari overview bila tersedia). Pada Ringkasan, sematkan rekening lewat ikon pin di baris rekening (1). Daftar rekening di Ringkasan perlu gulir di HP.
- **Goals.** Tambah tujuan dari judul (1) atau buka Atur kantong atau Tambah kantong pada rekening di panel Kantong dana (1, gulir). Panduan kini menyebut kedua label karena rekening dengan kantong lama dan rekening baru menampilkan aksi berbeda. Pembagian gaji tetap tersedia di Pengaturan → Keuangan → Pembagian gaji (2 dari navigasi).
- **Pengaturan.** Setelah masuk Pengaturan, satu ketukan membuka Profil, Bahasa, Tema, Panduan fitur, Akses dari HP, Pembagian gaji, Sumber dana, Kategori, Tithe, atau Data dan backup. Opsi keuangan dan backup bisa perlu gulir di HP. Dari Tithe, **Buka Tithe** menuju panel (1). Dari Data dan backup, ekspor CSV atau unduh JSON (1), atau pilih Pulihkan backup (1 sebelum pemilih file). Demo menyediakan ekspor dan menyembunyikan pemulihan. Dari profil lokal, Masuk atau Buat akun tersedia bila fitur cloud dikonfigurasi.
- **Akun hosted.** Pengingat harian dan Sinkronisasi masing-masing berjarak satu ketukan dari Pengaturan. Pengingat juga punya pintasan dari Ringkasan jika tersedia. Jalur ini dipetakan dari kode. Pengujian hosted menunggu jeda cloud dicabut.

## Hasil 7 Desember 2026 WIB

- Lulus 18 tes terarah, 40 tes suite penuh, dan build PWA. Vite mengeluarkan peringatan ukuran chunk.
- Lulus Chromium pada 320 dan 1440 px dengan data sintetis. Uji mencakup file rusak dan kosong, ringkasan perangkat, unduh salinan, batal dan Esc, konfirmasi offline saat aplikasi terbuka, serta pemuatan ulang setelah koneksi kembali. Uji Tithe mencakup keyboard, sentuhan, pengembalian fokus, mode dan filter Budget yang dipertahankan, serta akses editor pembayaran lama ketika alokasi baru nonaktif. Uji navigasi memeriksa jalur lokal dan demo, termasuk keadaan tanpa rekening.
- Akun hosted, perangkat fisik, dan Vercel Preview belum diuji. Verifikasi akun hosted mengikuti jadwal pembukaan kembali fase cloud. Preview menunggu push.

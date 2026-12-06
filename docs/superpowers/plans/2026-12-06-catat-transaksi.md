# Rencana PP-015 · Form Catat transaksi

Rancangan mengikuti [PP-015](../../BACKLOG.md#pp-015). Gunakan satu panel dengan tombol jenis berikon, bidang Rupiah utuh, dan baris favorit tetap di bawah nominal. Susun pilihan transfer dalam urutan Dari lalu Ke. Pertahankan area gulir dan letakkan aksi simpan di bawahnya, mengikuti tinggi viewport yang masih terlihat saat keyboard terbuka.

## Rencana tes

- Buat pengeluaran dari data contoh dengan nominal favorit dan favorit kategori/akun. Pastikan dalam jumlah tindakan yang sama seperti sebelumnya, tanpa membuka panel tambahan. Uji isi nominal manual, tambah tiga nol, simpan favorit, dan buka kembali.
- Dengan Tithe aktif, catat pemasukan dan periksa pratinjau 10% beserta transaksi yang tersimpan. Buat transfer dari akun berbeda dan pastikan saldo mengikuti arah. Edit nominal transaksi yang sudah ada dan pastikan riwayat menampilkan angka baru.
- Dengan nominal nol atau transfer ke akun yang sama, pastikan pesan terlihat, fokus keyboard terarah, dan draf tetap tersedia untuk dikoreksi.
- Uji Chromium pada 320 dan 375 px serta desktop 1440 px, dengan tema terang dan gelap. Simulasikan viewport pendek untuk memeriksa tombol Simpan, pesan validasi, dan area gulir. Periksa tombol dengan keyboard dan kembalinya fokus setelah dialog ditutup.
- Jalankan `node --test tests/entry.test.ts tests/finance.test.ts tests/budget-insights.test.ts tests/salary.test.ts tests/tithe-preference.test.ts`, `npm test`, dan `npm run build`.

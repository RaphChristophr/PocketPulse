# Rencana tes Fase 3 — Rekonsiliasi impor

## PP-026

Gunakan profil uji dengan akun BCA dan GoPay, saldo awal yang diketahui, dan mutasi uji tanpa informasi pribadi. Bandingkan Riwayat, saldo kedua akun, Budget, dan Cashflow sebelum dan sesudah simpan.

- **Transfer yang sudah tercatat.** Simpan transfer Rp150.000 dari BCA ke GoPay. Impor debit BCA atau kredit GoPay dan konfirmasi kandidat. Riwayat tetap berisi satu transfer dengan ID yang sama. Saldo, Budget, dan Cashflow tetap sama.
- **Rekonsiliasi dua baris.** Impor debit BCA dan kredit GoPay dengan tanggal serta nominal yang sama. Konfirmasi pasangan. Riwayat berisi satu transfer. Saldo BCA berkurang Rp150.000 dan GoPay bertambah Rp150.000. Total saldo dan Budget tetap sama. Ulangi dengan urutan impor terbalik.
- **Beberapa kandidat.** Siapkan dua transfer Rp150.000 dengan arah dan tanggal yang sama. Pilihan pengguna menentukan transaksi yang ditautkan. Setelah satu kandidat dipakai, baris berikutnya dapat ditautkan ke kandidat lain.
- **Baris terpisah.** Tambahkan biaya admin Rp2.500 dan baris pembanding dengan rekening, arah, tanggal, atau nominal berbeda. Biaya tercatat sebagai pengeluaran tersendiri. Baris pembanding tidak disarankan sebagai pasangan.
- **Pembatalan dan perubahan saat simpan.** Batalkan pilihan, lalu ulangi dengan kandidat yang diubah atau dihapus sebelum simpan. Tidak ada perubahan parsial. Jika kandidat berubah, pengguna diminta meninjau ulang.
- **Impor ulang dan penyimpanan.** Muat ulang aplikasi, lalu impor ulang kedua gambar. Baris yang pernah disimpan atau ditautkan dikenali dan saldo tetap sama. Ulangi penyimpanan dari aplikasi yang sudah terbuka dalam mode offline, lalu buka kembali.
- **Regresi OCR.** Konfirmasi bahwa BNI, GoPay, dan BCA masih bisa memindai dan menyimpan pengeluaran, pemasukan, dan transfer biasa. Kemungkinan transaksi duplikat yang memang terpisah tetap bisa dikonfirmasi.

Jalankan `node --test tests/statement.test.ts tests/reconciliation.test.ts`, `npm test`, dan `npm run build`. Uji tinjauan impor di browser pada 320, 375, dan 1440 px, termasuk fokus keyboard, pemilihan kandidat, pesan kesalahan, dan konfirmasi penyimpanan.

## Hasil PP-026 pada 6 Desember 2026 WIB

- Lulus delapan tes terarah dan 40 tes suite penuh. Kasus otomatis mencakup kedua urutan impor, calon ganda, calon berubah atau hilang, biaya admin, saldo dan Budget, checkpoint saldo, dan penyimpanan ulang setelah pemulihan backup. Tes parser mencakup BNI, GoPay, dan BCA.
- Build PWA lulus dengan peringatan ukuran chunk yang sudah ada.
- Chromium pada 320, 375, dan 1440 px lulus dengan gambar uji BNI sintetis yang dipindai melalui OCR di perangkat. Uji memilih kandidat lewat keyboard, mengubah pengeluaran lama, menautkan transfer yang sudah ada, menyimpan offline pada 375 px, memuat ulang, mengimpor ulang gambar, dan memulihkan fokus. Pemindaian awal menunggu jaringan seperti alur OCR sebelumnya.
- Uji browser dengan tangkapan layar bank asli, perangkat fisik, dan Vercel Preview belum dijalankan. Pengujian Supabase hosted tetap mengikuti jeda cloud yang tercatat di tracker.

## Pekerjaan lanjutan

- [PP-035](BACKLOG.md#pp-035) memerlukan validasi dengan beberapa struk campuran sebelum menetapkan rancangan model data dan budget.
- [PP-003](BACKLOG.md#pp-003) mengikuti stabilitas penggunaan harian, pencocokan saldo, dan impor.

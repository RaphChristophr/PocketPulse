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

## Rencana tes PP-003

Pengguna mengonfirmasi kesiapan pencatatan harian, pencocokan saldo, dan impor, lalu menunda PP-003 karena belum dibutuhkan. Implementasi dan tes belum dijalankan. Skenario di bawah menyimpan usulan tagihan bulanan untuk peninjauan berikutnya.

- **Jadwal dan batas gajian.** Atur tanggal WIB ke 20 Desember. Buat tagihan
  tanggal 20, 24, dan 25. Tagihan tanggal 20 dan 24 muncul di daftar sebelum
  gajian. Tagihan tanggal 25 masuk periode berikutnya. Ulangi pada hari gajian
  dan saat berganti tahun. Untuk tanggal 31, cek Februari biasa dan kabisat.
- **Draf, batal, dan nominal aktual.** Buat tagihan Rp150.000. Buka draf
  pembayaran dan batalkan. Saldo, Budget, dan Cashflow tetap sama. Buka lagi,
  ubah nominal ke Rp175.000, lalu simpan. Riwayat, saldo, Budget, dan Cashflow
  mencatat satu pengeluaran Rp175.000. Buka ulang dan pastikan tagihan bulan
  tersebut sudah dibayar serta bulan berikutnya tetap tersedia.
- **Bayar lebih awal dan tautkan hasil OCR.** Untuk tagihan tanggal 24,
  tautkan pengeluaran OCR tanggal 18. Gunakan nominal aktual transaksi.
  Jumlah transaksi dan semua total tetap sama. Coba tautkan pembayaran
  yang sudah dipakai untuk tagihan lain dan pastikan pilihan ditolak.
- **Koreksi dan penghapusan pembayaran.** Koreksi nominal transaksi yang
  tertaut dan cek jumlah aktual. Hapus transaksi dan cek bahwa tagihan
  muncul lagi sebagai belum dibayar. Pastikan pengeluaran yang masih ada
  tetap utuh saat jadwal diedit atau dinonaktifkan.
- **Validasi dan kompatibilitas.** Uji nama kosong, hari di luar 1–31, dan
  nominal nol. Pulihkan backup lama tanpa jadwal, lalu ekspor dan pulihkan
  backup baru dengan jadwal dan pembayaran tertaut.
- **Offline dan sinkronisasi.** Buat jadwal dan tautkan pembayaran secara
  offline, muat ulang, lalu sambungkan kembali dengan dua profil uji.
  Periksa jadwal, transaksi, dan tautan setelah sinkronisasi, termasuk
  ketika dua perangkat mencoba mencatat pembayaran untuk jadwal yang sama.
- **Browser dan regresi.** Uji Cashflow dan form di Chromium pada 320,
  375, dan 1440 px dengan keyboard dan kontrol sentuh. Periksa fokus,
  pembacaan status, teks error, tema, serta terjemahan. Jalankan
  `node --test tests/recurring.test.ts`, `npm test`, dan `npm run build`.

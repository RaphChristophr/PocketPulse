# Rencana tes Cashflow dan simulasi Budget

- PP-041. Buat data pengeluaran dengan subkategori, pemasukan, dan transfer pada batas Februari, 24/25, akhir bulan, dan pergantian tahun. Atur tanggal pengujian pada awal bulan WIB. Buka insight terbaru dan bulan yang lebih lama. Cocokkan total, perubahan kategori terbesar, dan tautan Riwayat. Uji pembanding kosong, bulan laporan kosong, dan koreksi transaksi lama.
- PP-039. Siapkan budget Hiburan Rp200.000, Dana Bebas Rp400.000, dan Goal terkumpul Rp600.000 dari target Rp1 juta. Simulasikan Rp150.000 dan cek sisa jatah Rp50.000, Dana Bebas Rp250.000, dan progres 75%. Uji harga kosong atau terlalu besar, kategori tanpa limit, batal, draf terisi, dan konfirmasi alokasi. Periksa total saldo, saldo kantong, dan jumlah transaksi setelah reload. Uji saat offline dengan data lokal.
- PP-040. Siapkan beberapa kategori, subkategori, delapan transaksi dengan jumlah Rp230.000 pada periode gajian lalu, dan transaksi di batas tanggal. Uji tebakan Rp150.000, Rp230.000, nilai lebih tinggi, dan lihat langsung. Cocokkan total, jumlah, dan tautan Riwayat. Uji periode kosong. Tebakan keluar saat panel ditutup.
- Jalankan tes terarah, `npm test`, `npm run build` dan Chromium pada HP dan desktop. Cek keyboard, sentuhan, label bilingual, pesan error, dan fokus.

## Hasil 7 Desember 2026 WIB

- Lulus 8 tes terarah, 43 tes suite penuh, build PWA, dan `git diff --check`. Build mengeluarkan peringatan ukuran chunk.
- Chromium pada 320 dan 1440 px lulus dengan data sintetis. Waktu browser disetel ke awal Desember WIB. Uji mencakup navigasi keyboard dan sentuhan, laporan terbaru dan terdahulu, perubahan data setelah koreksi, laporan kosong, tautan Riwayat, tebakan lebih rendah, tepat, lebih tinggi, dan lihat langsung. Tawaran disembunyikan pada periode kosong.
- Simulasi lulus untuk limit yang berlaku, rekening dengan Dana Bebas kurang, kategori tanpa limit, pembatalan, draf terisi, serta simpan alokasi dalam kondisi offline dan muat ulang setelah online. Nominal kantong bertambah sementara saldo rekening dan jumlah transaksi tetap. Bahasa English dan tema gelap diperiksa di Cashflow.
- Perangkat fisik, akun hosted, dan Vercel Preview belum diuji. Preview menunggu push.

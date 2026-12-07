# Rencana tes PP-042 — Periode bulanan

Rencana awal. Skenario perubahan limit lama menunggu keputusan produk.

- **Bawaan dan kompatibilitas.** Buka backup lama tanpa preferensi pada 5 Desember 2026 WIB. Ringkasan, Budget, dan Cashflow default memakai 25 November–24 Desember. Cocokkan limit dan pemakaian dengan sebelum perubahan. Uji data kosong serta batas harga nol dan limit nol yang sah.
- **Bulan kalender.** Pilih Bulan kalender pada tanggal yang sama. Rentang menjadi 1–31 Desember pada Ringkasan, Budget, dan Cashflow default. Panah sebelumnya menuju 1–30 November. Mingguan dan laporan akhir bulan tetap memakai rentangnya sendiri.
- **Tanggal gajian.** Pilih tanggal 10 dan cek 10 November–9 Desember, lalu tanggal 25 dan cek 25 November–24 Desember. Setel tanggal 31 pada tahun kabisat dan nonkabisat. Awal periode jatuh pada hari terakhir bulan pendek dan kembali ke tanggal 31 saat tersedia. Uji pergantian tahun, tanggal invalid, dan tanggal 1.
- **Limit tersimpan.** Buat limit dan realokasi pada periode 25–24, lalu ubah jadwal. Verifikasi akses ke nominal, pemakaian, dan realokasi periode asli. Uji periode baru yang kebetulan mempunyai tanggal mulai sama namun akhir berbeda. Tambahkan skenario penyalinan setelah kebijakan produk dikonfirmasi.
- **Layar dan tautan.** Pada Ringkasan, Budget, Cashflow, Tithe, dan simulasi Budget, cocokkan label, total, dan tanggal pada tautan Riwayat dengan data di sekitar kedua batas rentang. Hitung mundur mengikuti jadwal gajian. Periksa ekspor bulanan dan rentang tebak pengeluaran periode lalu.
- **Simpan dan muat ulang.** Uji HP dan desktop, keyboard, bahasa, akses offline, backup sebelum dan sesudah perubahan, serta sinkronisasi preferensi dengan dua profil browser dan layanan simulasi.
- **Gate.** Jalankan tes domain periode, budget, dan sinkronisasi, `npm test`, `npm run build`, serta Chromium pada viewport HP dan desktop. Catat hasil dan blocker di handoff.

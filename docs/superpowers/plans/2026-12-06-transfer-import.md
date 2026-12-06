# Implementasi PP-026

**Tujuan** Menyatukan dua sisi transfer yang dikonfirmasi dalam satu transaksi.

**Rancangan** Tambahkan pilihan pasangan di tiap baris tinjauan impor. Kandidat mencakup transfer dengan arah yang sesuai dan baris OCR lama dari akun lain dengan arah berlawanan. Tampilkan dampak pada Budget dan Cashflow sebelum menyimpan konversi.

**Penyimpanan** Pertahankan ID transaksi lama. Simpan ID baris yang ditautkan pada transaksi tersebut agar impor ulang dan backup tetap mengenalinya. Validasi ulang pasangan dari snapshot terbaru saat menyimpan batch. Pertahankan alur duplikat biasa untuk baris yang tidak ditautkan.

1. Tambahkan pencarian pasangan, idempotensi dan validasi batch di domain impor. Uji arah terbalik, beberapa pasangan, percobaan ulang, dan perubahan transaksi saat simpan.
2. Tambahkan pemilih pada tinjauan impor dengan komponen Select dan bahasa Indonesia/English. Pertahankan ID tautan saat transaksi diedit.
3. Jalankan skenario dalam [rencana tes](../../TEST_PHASE_3_IMPORT.md), catat hasil, dan buat commit lokal jika verifikasi lulus.

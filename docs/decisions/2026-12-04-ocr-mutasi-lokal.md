# Pemindaian mutasi di perangkat

## Konteks

Tangkapan layar bank dan dompet dapat memuat nomor rekening, kontak, saldo, dan informasi transaksi pribadi.

## Pilihan

Gunakan layanan OCR eksternal atau jalankan model OCR di browser. Memuat aset model saat aplikasi dipasang akan menambah ukuran awal PWA. Memuatnya saat pengguna mulai memindai memerlukan koneksi pada penggunaan pertama.

## Keputusan

Gunakan Tesseract.js di browser dengan aset model Indonesia dan worker dari origin PocketPulse. Muat model saat fitur dipakai, lalu cache aset model untuk pemindaian offline. Parser mengikuti posisi teks pada tiga format yang dicontohkan pengguna.

## Konsekuensi

Gambar tidak masuk permintaan jaringan atau snapshot. Transaksi yang dipilih tetap mengikuti sinkronisasi PocketPulse. Hasil OCR perlu ditinjau. Gambar dengan varian tata letak berbeda mungkin memerlukan koreksi atau penambahan baris.

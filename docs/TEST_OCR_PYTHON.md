# PP-036 — Benchmark awal OCR Python lokal

## Metode

Pada 7 Desember 2026 WIB, Chromium menjalankan pemindai PocketPulse (Tesseract.js 7). Python 3.9 menjalankan tesserocr 2.12.0 (Tesseract native 5.5.3) di Mac x86_64 dengan macOS 15.8.3. Keduanya memakai model Indonesia bawaan PocketPulse dan segmentasi teks tersebar. Kedua jalur menerima gambar sintetis yang sama dengan skala dua kali. Native mengirim teks, posisi, dan kepercayaan kata ke parser yang sama. Adapter percobaan belum menyertakan petunjuk warna untuk arah transaksi.

Tiga gambar mencakup tujuh baris transaksi. Gambar BCA memakai tanggal tiga baris dan penanda DB/CR eksplisit. BNI memakai tanda nominal dan dua tanggal. GoPay menyertakan debit, refund, pesanan batal, dan Coins. Waktu di bawah adalah median tiga pemindaian dalam milidetik. Pengukuran browser mencakup inisialisasi worker, decode, dan parser. Pengukuran Python mencakup inisialisasi mesin, decode, dan ekstraksi kotak kata. Latensi perangkat HP dan pengukuran waktu yang setara di setiap tahap belum tersedia.

## Hasil

- **BCA.** Kedua pemindai menghasilkan 2/2 baris, semuanya benar pada tanggal, nominal, dan arah. Median browser 2.137 ms, native 546 ms.
- **BNI.** Kedua pemindai menghasilkan 3/3 baris dan semuanya benar pada tanggal serta nominal. Arah benar pada 2/3 baris karena tanda plus satu pemasukan hilang. Median browser 1.815 ms, native 579 ms.
- **GoPay.** Kedua pemindai menghasilkan 2/2 baris transaksi yang benar dan melewatkan pembatalan serta Coins. Kedua nominal benar. Dua tanggal kosong dan arah refund kosong. Median browser 2.125 ms, native 584 ms.
- **Regresi.** Tujuh tes parser dan impor yang ada lulus, termasuk validasi baris, deteksi impor ulang, dan pencocokan transfer. Seluruh 43 tes dan build PWA lulus. Build masih melaporkan peringatan ukuran chunk. Adapter Python diuji sampai keluaran parser. Uji peninjauan dan penyimpanan melalui UI untuk adapter Python belum berlaku karena prototipe belum terhubung ke aplikasi.

## Kesimpulan sementara

Pertahankan OCR browser. Native Tesseract dengan Python bisa memakai parser lama dan lebih cepat pada Mac uji, dengan hasil yang identik pada gambar sintetis. Validasi berikutnya memerlukan tangkapan layar anonim dari BCA, BNI, dan GoPay, termasuk varian gelap, warna debit/kredit, dan tata letak berbeda. Ukur kembali pada perangkat target sebelum memilih mesin atau cara integrasi. Apple Vision juga dicoba sebagai pembanding awal, tetapi menghasilkan lebih sedikit baris pada gambar sintetis dan memerlukan runtime Apple.

[Tesseract.js](https://github.com/naptha/tesseract.js) · [tesserocr](https://github.com/sirfz/tesserocr) · [Apple Vision](https://developer.apple.com/documentation/vision/vnrecognizetextrequest) · [ADR OCR lokal](decisions/2026-12-04-ocr-mutasi-lokal.md)

## Ulangi benchmark

Jalankan dari root repo setelah dependensi PocketPulse terpasang. Chrome lokal diperlukan. Gunakan Python yang menyediakan wheel tesserocr untuk sistem operasi dan arsitektur yang dipakai. Contoh untuk Mac uji:

```sh
/usr/bin/python3 -m venv /tmp/pocketpulse-ocr-python
/tmp/pocketpulse-ocr-python/bin/pip install 'tesserocr==2.12.0'
npm install --prefix /tmp/pocketpulse-ocr-node puppeteer-core
OCR_BENCH_DEPS=/tmp/pocketpulse-ocr-node \
  OCR_BENCH_PYTHON=/tmp/pocketpulse-ocr-python/bin/python \
  node scripts/ocr-benchmark/compare.mjs
```

Set `OCR_BENCH_CHROME` jika Chrome tidak ada di jalur default macOS. Skrip menjalankan Vite di localhost:5182 dan hanya memakai gambar yang dibuat saat benchmark.

## Uji tiga tangkapan layar BNI, GoPay, dan BCA

Gambar pengguna diproses lokal dan tidak disimpan di repo. Hasil di bawah dicocokkan secara manual dengan baris transaksi pada lampiran. Browser memakai pemrosesan warna aplikasi. Prototipe Python memakai penskalaan dan kontras yang sama, tetapi belum meneruskan petunjuk warna nominal ke parser.

- **BNI.** Kedua jalur menemukan 11/11 baris dengan tanggal dan nominal yang benar. Browser mengenali arah 11/11, Python 10/11. Satu pemasukan perlu pemeriksaan arah di Python. Median browser 8.622 ms, Python 1.653 ms.
- **GoPay mode gelap.** Kedua jalur tepat pada tanggal, nominal, dan arah untuk 8/8 transaksi aktif, serta melewati dua pembatalan dan satu baris Coins. Dua baris yang benar tetap ditandai perlu ditinjau. Median browser 8.963 ms, Python 1.757 ms.
- **BCA.** Kedua jalur menemukan 9/9 baris dengan tanggal dan nominal terbaca yang benar. Browser mengenali arah 9/9, Python 7/9. Baris biaya dan bunga yang mengandalkan warna memerlukan pemeriksaan arah di Python. Bunga berpecahan ditandai untuk ditinjau oleh kedua jalur sesuai aturan Rupiah utuh. Median browser 10.436 ms, Python 2.059 ms.

Python sekitar lima kali lebih cepat pada ketiga gambar di Mac uji, sementara browser menetapkan arah pada tiga baris yang tidak dipastikan Python. Pertahankan OCR browser. Sebelum mempertimbangkan penggantian, uji kesetaraan pembacaan warna dan ukur jalur kandidat pada perangkat target. Keputusan integrasi PWA dan pengujian HP masih terbuka.

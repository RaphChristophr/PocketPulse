# PRD PocketPulse

## Masalah dan pengguna

Pengguna awal adalah pemilik PocketPulse sendiri. Saat ini ia mencatat di Notes, lalu harus menjumlahkan pengeluaran dan menghitung sisa budget secara manual. Uang tersebar di dua rekening bank, dua rekening bank digital, dan tunai. Aplikasi harus menjawab tiga pertanyaan saat dibuka.

1. Berapa saldo yang bisa dipakai, total saldo, serta bagian yang disisihkan untuk tabungan dan dana darurat?
2. Berapa sisa jatah tiap kategori minggu ini dan bulan ini?
3. Kategori apa yang paling banyak menghabiskan uang bulan ini?

## Alur utama

1. Tambah lima akun dengan nama sendiri dan saldo awal. Tandai akun yang khusus untuk tabungan atau dana darurat.
2. Atur kategori seperti Makan, Ojek, dan Internet. Isi limit bulanan dan limit mingguan yang relevan.
3. Catat dari HP. Pengeluaran dan pemasukan memakai nominal, akun, kategori, dan tanggal. Tanggal default hari ini dan catatan opsional. Transfer memakai nominal, akun asal, akun tujuan, dan tanggal.
4. Buka Ringkasan untuk melihat saldo, sisa budget, dan pengeluaran terbesar. Dari tampilan Budget atau ringkasan kategori, buka daftar transaksi yang sesuai periode dan kategori. Setelah menyimpan pengeluaran, tampilkan sisa limit mingguan dan bulanan yang terkait.

Jika belum ada kategori yang bisa dipilih untuk jenis transaksi, isi nama kategori pertama langsung di form **Catat transaksi**. PocketPulse menyimpan kategori dan transaksi bersamaan.
5. Koreksi transaksi jika salah. Saldo, budget, dan ringkasan mengikuti hasil koreksi.

Form menampilkan hingga enam kategori yang dipilih, difavoritkan, atau terakhir dipakai. Buka **Semua kategori** untuk mencari nama atau tambahkan kategori dari form. Arsipkan kategori di Pengaturan untuk menyembunyikannya dari pencatatan baru sambil mempertahankan riwayat dan limit lama. Kategori dapat diaktifkan kembali.

Di HP, buka Riwayat dari ikon di bagian atas Ringkasan atau dari daftar transaksi terbaru. Cari teks catatan atau buka Filter untuk memilih jenis, tanggal, kategori, dan sumber dana. Ketuk baris transaksi untuk mengoreksi. Navigasi bawah berbentuk pil berisi ikon Ringkasan, Cashflow, Budget, Goals, dan Pengaturan. Tombol **+** di samping pil membuka form Catat transaksi. Geser layar untuk berpindah di antara Ringkasan, Cashflow, Budget, Goals, dan Pengaturan. Grafik, daftar yang bisa digulir ke samping, dan kontrol form memakai interaksi masing-masing.

Ringkasan menempatkan saldo tersedia, dana disisihkan, dan total saldo bersama nominal sisa jatah untuk bagian hari yang berlaku. Satu batang menunjukkan persentase dari seluruh limit bagian itu, termasuk kategori di luar tiga rincian yang tampil. Form mengurutkan jenis, nominal, kategori, sumber dana, dan tanggal. Tombol Simpan tetap terlihat saat form digulir. Setelah simpan, konfirmasi menampilkan **Tersimpan di perangkat** atau **Sudah tersinkron** setelah versi transaksi dikonfirmasi di cloud, serta **Lihat di Riwayat** untuk membuka transaksi yang baru disimpan.

## Ikon dan warna

Saat membuat atau mengedit kategori atau sumber dana, pengguna bisa memilih ikon dan warna secara terpisah dari pilihan bawaan. Form menyediakan pilihan awal dan pratinjau sebelum disimpan. Tampilkan ikon berwarna bersama nama pada pemilih transaksi, Riwayat, Budget, dan Ringkasan sesuai konteks. Misalnya, Makan memakai ikon alat makan berwarna oranye dan Tunai memakai ikon dompet berwarna hijau.

## Cashflow

Cashflow menggabungkan ringkasan arus kas dan tren pengeluaran. Rekap dibuka pada periode gajian 25–24 agar selaras dengan Budget. Pilih **Minggu ini** (Senin–Minggu) untuk grafik harian, atau **Bulan kalender** untuk rekap tanggal 1 hingga akhir bulan. Pilihan periode berlaku pada pemasukan, pengeluaran, arus kas bersih, dan rincian kategori. Ketuk kategori untuk membuka transaksi pada periode tersebut. Pengaturan limit tetap tersedia di menu Budget.

**To payday** menampilkan progres, sisa hari, dan tanggal gajian berdasarkan hari ini di WIB. Jadwalnya tanggal 25 setiap bulan. Pada tanggal 25 tampilkan **Gajian hari ini**.

## Tema tampilan

Di **Pengaturan**, pengguna bisa memilih **Ikuti perangkat**, **Terang**, atau **Gelap**. Default mengikuti tema perangkat dan langsung menyesuaikan saat perangkat mengganti tema. Pilihan tersimpan di perangkat dan tetap berlaku saat PocketPulse dibuka offline.

## Akses dari HP

PocketPulse bisa dipasang di layar utama HP sebagai PWA. Setelah aplikasi dibuka online dan siap dipakai offline, pengguna bisa membuka ulang aplikasi, mencatat atau mengoreksi transaksi, melihat saldo dan budget, serta mengubah limit tanpa koneksi. Perubahan tersimpan lokal dan langsung tercermin di ringkasan.

## Aturan budget

Form limit Senin–Jumat menyediakan pilihan **Total Senin–Jumat** dan **Per hari**. Mode per hari mengalikan nominal dengan lima dan menampilkan hasil sebelum disimpan. Contoh Makan Rp23.000 per hari menghasilkan jatah bersama Rp115.000 untuk Senin–Jumat. Saat membuka limit lama, form memakai mode total. Sabtu, Minggu, dan bulanan memakai total sesuai periode masing-masing.

- **Mingguan.** Satu minggu berjalan Senin–Minggu. Weekdays adalah satu jatah bersama Senin–Jumat. Sabtu dan Minggu masing-masing punya jatah sendiri. Set limit per kategori di setiap bagian. Sediakan tindakan untuk menyalin limit minggu lalu ke minggu yang belum punya budget.
- **Bulanan.** Set satu limit per kategori per periode gajian. Periode mulai tanggal 25 dan berakhir tanggal 24 bulan berikutnya, keduanya termasuk dalam periode. Tanggal 25 bulan berikutnya membuka periode baru. Misalnya, gaji yang masuk 25 November tercatat di periode 25 November–24 Desember. Tampilkan rentang tanggal yang sama pada budget dan ringkasan pengeluaran bulanan. Tampilkan pratinjau sebelum menyalin limit periode sebelumnya ke kategori aktif yang belum memiliki limit.
- **Satu transaksi bisa memakai dua limit.** Pengeluaran Ojek Rp20.000 pada Selasa mengurangi sisa Ojek Weekdays di minggu tersebut dan Ojek di periode gajian tersebut. Ringkasan pengeluaran mencatat Rp20.000 satu kali. Tampilkan sisa kedua limit berdampingan dan hitung nominal kelebihan masing-masing.
- **Kategori dan periode fleksibel.** Internet bisa punya budget bulanan saja. Kategori tanpa limit tetap muncul di laporan pengeluaran dan diberi status “Belum diatur” bila ditampilkan di Budget. Limit Rp0 berarti target pengeluaran nol. Setiap periode punya limit sendiri. Menyalin limit hanya menyalin rencana nominal.
- **Minggu lintas periode gajian.** Senin–Minggu tetap satu minggu yang sama. Misalnya, Selasa 24 dan Rabu 25 November 2026 memakai jatah Weekdays yang sama dan masuk ke dua budget bulanan berbeda. Sebaliknya, 30 November dan 1 Desember sama-sama masuk periode 25 November–24 Desember.

### Perbandingan dengan budget awal

Di Budget, tampilkan jatah awal, jatah aktif setelah penyesuaian, dan pengeluaran aktual per kategori pada periode yang dipilih. Filter **Lewat budget awal** menampilkan kategori yang pengeluarannya melampaui rencana awal. Contoh, Transportasi punya jatah awal Rp100.000 lalu mendapat tambahan Rp50.000. Jika terpakai Rp120.000, tampilkan **Lewat budget awal Rp20.000** dan **Sisa jatah aktif Rp30.000**. Rujuk [definisi perhitungan](DATA_MODEL.md#perbandingan-dengan-budget-awal).

Aksi **Alokasikan sisa** memindahkan jatah aktif ke kategori pengeluaran lain dalam periode dan bagian minggu yang sama. Setelah periode gajian berakhir, sisa bulanan juga bisa disisihkan dari Dana Bebas rekening pilihan ke satu kantong. Alokasi tabungan mengurangi sisa jatah sumber dan menambah saldo kantong. Koreksi pengeluaran setelah alokasi memperbarui sisa jatah, termasuk jika hasilnya lewat jatah aktif. Saldo kantong yang telah disisihkan tetap sesuai alokasi.

## Aturan saldo dan transfer

- Saldo setiap akun berawal dari saldo pembuka dan mengikuti transaksi yang tercatat. Angka utama di Ringkasan adalah jumlah saldo akun yang bisa dipakai. Akun yang ditandai khusus tabungan atau dana darurat tampil sebagai dana yang disisihkan dan tetap masuk total saldo. Pilihan periode hanya mengubah rekap pengeluaran dan budget.
- Tarik tunai Rp300.000 dari rekening sendiri dicatat sebagai satu transfer. Rekening turun Rp300.000 dan tunai naik Rp300.000. Total saldo, pemakaian budget, dan pengeluaran tetap sama.
- Jika ada biaya admin, catat sebagai pengeluaran dari akun yang dipotong. Transfer dari akun harian ke akun yang disisihkan mengurangi saldo tersedia dan menambah saldo yang disisihkan dengan nominal yang sama.

## Goals dan kantong dana — pembaruan 3 Desember 2026

Pengguna dapat membuat Goals dengan nominal target dan tanggal opsional. Kantong dana per rekening menyimpan nama, nominal, dan tujuan opsional. Progres tujuan menjumlahkan kantong yang terhubung lintas rekening. Dana bebas rekening adalah saldo dikurangi jumlah kantong. Rekening lama tanpa konfigurasi kantong tetap mengikuti penanda tabungan seluruh rekening.

Pengeluaran dan pembayaran Tithe memakai Dana Bebas secara default. Pengguna bisa memilih satu kantong untuk membayar seluruh nominal. Saldo rekening dan kantong berkurang bersama. Koreksi dan penghapusan mengembalikan saldo kantong sesuai pengeluaran lama. Transfer yang melebihi Dana Bebas memerlukan pengurangan alokasi kantong lebih dulu. Aksi **Sematkan** pada sumber dana menambah kartu saldo tersedia di Ringkasan. **Lepas pin** menghapus kartunya.

**Tambah dana** pada kartu tujuan memindahkan Dana Bebas ke kantong tujuan baru atau yang sudah terhubung pada rekening pilihan. Tujuan bertenggat menampilkan nominal yang perlu disisihkan setiap tanggal 25 yang tersisa. **Arsipkan tujuan** menyimpan nominal terkumpul saat diarsipkan dan melepas hubungan kantong. Pengguna dapat mempertahankan alokasi kantong atau mengembalikannya ke Dana Bebas.

Di Riwayat, **Cocokkan saldo rekening** menampilkan selisih saldo yang dimasukkan dari bank atau dompet dengan saldo total rekening di PocketPulse. Tombol **Lihat transaksi rekening** membuka riwayat akun tersebut. **Duplikasi** membuka draf baru dari transaksi lama dengan tanggal hari ini di WIB dan meminta pengguna memeriksa isian sebelum menyimpan. Nominal favorit bisa dipilih dan diedit saat mencatat.

Budget Tithe menerima tambahan alokasi manual dengan tanggal dan catatan. Pembayaran merujuk alokasi manual atau 10% pemasukan. Alokasi menjaga saldo rekening, sementara pembayaran menguranginya sesuai pengeluaran yang dicatat.

## Overview sumber dana

Ketuk baris sumber dana atau kartu sematan untuk membuka rincian rekening. Panel menampilkan saldo total, Dana Bebas, dana disisihkan, kantong, kontribusi rekening ke tiap Goal, total terkumpul lintas rekening, dan lima transaksi terbaru. Transfer memakai tanda masuk atau keluar berdasarkan rekening yang dibuka.

**Cocokkan saldo** membuka Riwayat dengan rekening terpilih dan membandingkan saldo aktual dengan saldo total PocketPulse. Jika saldo bank lebih rendah, pengguna bisa membuka draf pengeluaran dengan rekening terisi dan memeriksa mutasi sebelum mencatat. Saat saldo cocok, pengguna dapat menyimpan tanggal dan saldo pembanding. Riwayat sejak pencocokan dimulai pada tanggal tersebut. Perubahan catatan sampai tanggal pencocokan menandainya untuk diperiksa ulang.

### Pengaturan Tithe

Di **Pengaturan → Keuangan → Tithe**, pengguna dapat mengaktifkan atau menonaktifkan alokasi Tithe baru. Saat nonaktif, pilihan **Sisihkan Tithe (10%)** disembunyikan pada pemasukan yang belum memiliki alokasi dan pembuatan alokasi manual baru dihentikan. Riwayat, koreksi, dan pembayaran alokasi yang sudah ada tetap tersedia. Mengaktifkan kembali Tithe menampilkan opsi alokasi untuk transaksi berikutnya. [Penyimpanan preferensi](DATA_MODEL.md#preferensi-tithe)

## Impor mutasi dari tangkapan layar

Di **Riwayat → Impor mutasi**, pilih sumber dana, format BNI, GoPay, atau BCA, lalu pilih tangkapan layar PNG atau JPG. Pemindaian berjalan di perangkat. Model OCR diunduh dari PocketPulse saat pertama diperlukan dan dapat digunakan kembali dari cache PWA.

Tinjau jumlah dan tanggal transaksi terhadap gambar. Koreksi hasil yang tidak pasti dan isi Rupiah utuh jika mutasi menampilkan pecahan. Pilih kategori per baris atau terapkan satu kategori ke beberapa baris dengan jenis yang sama. Tandai top-up atau perpindahan antar akun sendiri sebagai transfer dan pilih akun pasangannya. Baris yang dibatalkan, berupa Coins, atau merupakan rekap dapat dilewati.

Simpan baris terpilih setelah lengkap. Draf belum memengaruhi saldo, Budget, atau Cashflow. Baris yang telah diimpor dari gambar yang sama ditandai. Kemungkinan duplikat dari gambar lain atau catatan manual memerlukan konfirmasi per baris.

Jika tanggal, nominal, dan arah cocok, pengguna dapat menautkan baris ke transfer yang sudah dicatat atau memasangkannya dengan sisi lawan yang sudah diimpor ke rekening lain. Jika ada beberapa pasangan, pengguna memilih transaksi yang sesuai sebelum menyimpan. Pengubahan pengeluaran atau pemasukan lama menjadi transfer mengeluarkannya dari perhitungan Budget dan Cashflow yang relevan. Biaya admin dicatat terpisah. Kedua baris tetap dikenali saat gambar diimpor ulang.

## Pembagian gaji

Di **Pengaturan → Pembagian gaji**, tentukan rekening penerima, kategori pemasukan, dan tujuan berupa kantong di rekening tersebut. Setiap kantong menerima persentase dari nominal gaji sebelum Tithe atau nominal Rupiah tetap. Pengguna dapat mematikan aturan dan mempertahankan pengaturannya.

Untuk pemasukan baru yang cocok, form menampilkan nominal per tujuan dan sisa gaji setelah pembagian. Pilih **Terapkan pembagian gaji** untuk menggunakan pratinjau pada transaksi tersebut. Alokasi memindahkan dana dari Dana Bebas ke kantong tanpa mencatat transfer rekening. Koreksi pemasukan mempertahankan nominal alokasi lama selama masih mencukupi atau membatalkannya jika pengguna melepas pilihan. Penghapusan pemasukan membalikkan alokasi.

## Pendaftaran akun cloud

Pengguna baru dapat memilih **Buat akun** dengan email dan kata sandi, lalu memverifikasi email sebelum masuk, atau memilih **Lanjutkan dengan Google** untuk daftar dan masuk. Pengguna lama tetap bisa masuk dengan email dan kata sandi serta memulihkan akses lewat **Lupa kata sandi**. Jika Supabase menautkan dua metode masuk ke identitas pengguna yang sama, keduanya membuka catatan yang sama.

Pendaftaran dibuka untuk publik. Setiap akun cloud memiliki catatan keuangan sendiri. Pendaftaran tidak memindahkan catatan dari mode lokal secara otomatis. Rujuk [keputusan pendaftaran publik](decisions/2026-12-04-pendaftaran-publik.md).

### Profil ruang dan keluar akun

Baris pertama Pengaturan menunjukkan email akun aktif atau identitas ruang lokal dan demo. **Profil akun** membuka aksi **Keluar dari perangkat ini**. Jika perubahan masih tertunda, profil menyediakan akses ke sinkronisasi. Pengguna dapat kembali ke Pengaturan atau menyelesaikan sinkronisasi saat online sebelum keluar. Backup JSON dan ekspor CSV tersedia di **Data dan backup**.

### Demo dan ajakan masuk

Pengunjung tanpa sesi langsung membuka ruang lokal. Ringkasan menampilkan catatan yang sudah ada atau data contoh pada kunjungan pertama. **Mulai ruang pribadi** menyiapkan catatan kosong setelah pengguna mengonfirmasi. Pengguna bisa mencatat, membuka riwayat, dan membuat cadangan di browser tanpa akun.

Ketika Supabase tersedia, **Buat akun** dan **Masuk** menjadi pilihan untuk sinkronisasi antarperangkat. Dari form masuk, **Lanjut tanpa akun** membuka kembali catatan lokal dan **Coba demo** membuka ruang contoh terpisah. Catatan pribadi lokal dapat dipindahkan ke akun secara manual melalui cadangan JSON.

## Asumsi rilis pertama

Satu pengguna, Rupiah tanpa pecahan, dan tanggal lokal Indonesia dengan default Asia/Jakarta. Jatah mingguan diatur tersendiri dari jatah bulanan. Versi awal memakai penanda tabungan seluruh rekening. Pembaruan Goals menambahkan pembagian sebagian saldo melalui kantong.

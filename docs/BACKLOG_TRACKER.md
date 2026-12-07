# Backlog Tracker PocketPulse

Tracker ini adalah sumber status PM. Deskripsi, batasan, riset, dan kriteria penerimaan berada di [Backlog](BACKLOG.md); changelog mencatat riwayat perubahan yang sudah dikirim.

## Status dan prioritas

- **Status:** `Proposed` = usulan; `Ready` = diputuskan dan siap dikerjakan; `In Progress` = sedang dikerjakan; `Blocked` = terhambat dependensi; `Done` = verifikasi selesai; `Deferred` = sengaja ditunda; `Rejected` = tidak dilanjutkan.
- **Prioritas:** `P0` = penghalang rilis/risiko kritis; `P1` = penting berikutnya setelah P0; `P2` = prioritas normal; `P3` = nanti.
- **Milestone:** gunakan tahap pada [Roadmap Production](PRODUCTION_ROADMAP.md) atau `Unscheduled`. `—` berarti tidak relevan atau belum perlu prioritas (umumnya pekerjaan yang sudah selesai).
- Pekerjaan yang belum selesai ditampilkan lebih dulu menurut prioritas; item `Done` ada di bagian terpisah. Tinjau status dan prioritas saat fokus proyek berubah.

## Belum selesai

| ID     | Pekerjaan                                           | Status   | Prioritas | Milestone                 | Deskripsi                      |
| ------ | --------------------------------------------------- | -------- | --------- | ------------------------- | ------------------------------ |
| PP-021 | Sinkronisasi otomatis dan validasi lintas perangkat | Blocked  | P0        | Production Core           | [Deskripsi](BACKLOG.md#pp-021) |
| PP-004 | Pendaftaran akun email dan Google                   | Blocked  | P0        | Production Core           | [Deskripsi](BACKLOG.md#pp-004) |
| PP-016 | Pengingat mencatat transaksi setiap malam           | Blocked  | P1        | Release 1.2               | [Deskripsi](BACKLOG.md#pp-016) |
| PP-044 | Audit dan permudah akses ke semua fitur              | Blocked     | P2        | Unscheduled               | [Deskripsi](BACKLOG.md#pp-044) |
| PP-033 | Desain halaman Masuk dan Buat akun                  | Proposed | P2        | Unscheduled               | [Deskripsi](BACKLOG.md#pp-033) |
| PP-035 | Bagi satu pengeluaran ke beberapa kategori          | Proposed | P2        | Unscheduled               | [Deskripsi](BACKLOG.md#pp-035) |
| PP-037 | Tautkan refund ke pengeluaran asal                  | Deferred | P2        | Unscheduled               | [Deskripsi](BACKLOG.md#pp-037) |
| PP-036 | Evaluasi migrasi OCR ke Python                       | Blocked  | P2        | Unscheduled               | [Deskripsi](BACKLOG.md#pp-036) |
| PP-042 | Pilihan bulan kalender atau periode gajian           | Blocked  | P2        | Unscheduled               | [Deskripsi](BACKLOG.md#pp-042) |
| PP-003 | Transaksi berulang dan tagihan sebelum gajian       | Deferred | P3        | Setelah penggunaan stabil | [Deskripsi](BACKLOG.md#pp-003) |

## Rencana fase pengembangan — 6 Desember 2026 WIB

Urutan ini dipakai untuk pengembangan di `dev`. Fase 1 selesai diverifikasi pada 6 Desember 2026 WIB. Mulai fase berikutnya setelah dipilih. Siapkan test plan sebelum mulai dan verifikasi tiap fase sesuai [checklist dev](DEV_RELEASE_CHECKLIST.md).

1. **Pengaturan dan preferensi.** [PP-032](BACKLOG.md#pp-032) menyusun navigasi Pengaturan, profil, dan akses backup. Lanjutkan [PP-028](BACKLOG.md#pp-028) di halaman itu sambil memastikan alokasi Tithe lama tetap bisa diselesaikan saat sakelar mati.
2. **Pencatatan dan komposisi saldo.** [PP-015](BACKLOG.md#pp-015) merapikan form Catat transaksi. [PP-013](BACKLOG.md#pp-013) menetapkan pola tampilan saldo per sumber dana, lalu [PP-010](BACKLOG.md#pp-010) memakai pola yang sama untuk panel kantong di Goals.
3. **Rekonsiliasi impor dan transaksi lanjutan.** Mulai [PP-026](BACKLOG.md#pp-026) setelah impor stabil. Untuk [PP-035](BACKLOG.md#pp-035), validasi kebutuhan dengan struk campuran sebelum memutuskan perubahan model data dan budget. [PP-003](BACKLOG.md#pp-003) ditunda atas arahan pengguna karena belum dibutuhkan.
4. **Masuk dan panduan penggunaan.** Kerjakan [PP-033](BACKLOG.md#pp-033) setelah alur hosted PP-004 terverifikasi. [PP-034](BACKLOG.md#pp-034) menyediakan referensi fitur dari Pengaturan. Fase ini dapat dijadwalkan terpisah dari fase transaksi lanjutan.

PP-004, PP-021, dan PP-016 dijeda atas arahan pengguna. Lanjutkan dari [checklist verifikasi cloud](VERIFIKASI_PP-021_PP-004_PP-016.md) saat jeda dicabut. PP-004 dan PP-021 tetap gate Production Core.

## Selesai

| ID | Pekerjaan | Status | Prioritas | Milestone | Deskripsi |
| --- | --- | --- | --- | --- | --- |
| PP-001 | Ringkasan, form, dan budget harian | Done | — | — | [Deskripsi](BACKLOG.md#pp-001) |
| PP-002 | Perbaikan saldo, kantong belanja, dan duplikasi transaksi | Done | — | — | [Deskripsi](BACKLOG.md#pp-002) |
| PP-005 | Ajakan masuk untuk pengunjung demo | Done | — | — | [Deskripsi](BACKLOG.md#pp-005) |
| PP-006 | Sematkan saldo pilihan di Ringkasan | Done | — | — | [Deskripsi](BACKLOG.md#pp-006) |
| PP-007 | Kembalikan tombol sematan ke tampilan awal | Done | P1 | Unscheduled | [Deskripsi](BACKLOG.md#pp-007) |
| PP-008 | Overview sumber dana dari Ringkasan | Done | — | — | [Deskripsi](BACKLOG.md#pp-008) |
| PP-009 | Kantong dana dalam satu rekening | Done | — | — | [Deskripsi](BACKLOG.md#pp-009) |
| PP-011 | Menu Goals dan pembagian gaji | Done | — | — | [Deskripsi](BACKLOG.md#pp-011) |
| PP-012 | Menu Cashflow dan hitung mundur gajian | Done | — | — | [Deskripsi](BACKLOG.md#pp-012) |
| PP-014 | Layout mobile Ringkasan dan Catat transaksi | Done | — | — | [Deskripsi](BACKLOG.md#pp-014) |
| PP-017 | Pemilih ikon visual | Done | — | — | [Deskripsi](BACKLOG.md#pp-017) |
| PP-018 | Pilihan warna tambahan untuk ikon | Done | — | — | [Deskripsi](BACKLOG.md#pp-018) |
| PP-019 | Grafik pengeluaran di Ringkasan | Done | — | — | [Deskripsi](BACKLOG.md#pp-019) |
| PP-020 | Pilihan bahasa Indonesia dan English | Done | — | — | [Deskripsi](BACKLOG.md#pp-020) |
| PP-022 | Quick fill transaksi favorit | Done | — | — | [Deskripsi](BACKLOG.md#pp-022) |
| PP-023 | Sisa jatah yang berlaku hari ini | Done | — | — | [Deskripsi](BACKLOG.md#pp-023) |
| PP-024 | Alokasikan sisa budget ke kategori atau tabungan | Done | — | — | [Deskripsi](BACKLOG.md#pp-024) |
| PP-025 | Impor mutasi rekening dengan OCR | Done | — | — | [Deskripsi](BACKLOG.md#pp-025) |
| PP-027 | Alokasi dan pembayaran Tithe | Done | — | — | [Deskripsi](BACKLOG.md#pp-027) |
| PP-029 | Dropdown kategori dan sumber dana | Done | — | — | [Deskripsi](BACKLOG.md#pp-029) |
| PP-030 | Input nominal dengan pemisah ribuan dan tombol 000 | Done | — | — | [Deskripsi](BACKLOG.md#pp-030) |
| PP-031 | Subkategori pengeluaran | Done | — | — | [Deskripsi](BACKLOG.md#pp-031) |
| PP-028 | Sakelar Tithe di Pengaturan                         | Done        | P2        | Release 1.2               | [Deskripsi](BACKLOG.md#pp-028) |
| PP-032 | Halaman Pengaturan dan profil akun                  | Done        | P2        | Unscheduled               | [Deskripsi](BACKLOG.md#pp-032) |
| PP-015 | Penyegaran tampilan sheet Catat transaksi           | Done        | P2        | Unscheduled               | [Deskripsi](BACKLOG.md#pp-015) |
| PP-013 | Halaman Sumber dana dan komposisi saldo             | Done        | P2        | Unscheduled               | [Deskripsi](BACKLOG.md#pp-013) |
| PP-010 | Penyegaran panel Kantong dana di Goals              | Done        | P2        | Unscheduled               | [Deskripsi](BACKLOG.md#pp-010) |
| PP-026 | Cocokkan dua sisi transfer saat impor               | Done        | P2        | Setelah impor stabil      | [Deskripsi](BACKLOG.md#pp-026) |
| PP-034 | Panduan fitur PocketPulse                            | Done        | P2        | Unscheduled               | [Deskripsi](BACKLOG.md#pp-034) |
| PP-038 | Pratinjau sebelum memulihkan backup | Done | P2 | Production Core | [Deskripsi](BACKLOG.md#pp-038) |
| PP-043 | Permudah akses ke menu Tithe | Done | P1 | Release 1.2 | [Deskripsi](BACKLOG.md#pp-043) |
| PP-041 | Insight keuangan akhir bulan | Done | P2 | Unscheduled | [Deskripsi](BACKLOG.md#pp-041) |
| PP-039 | Kalau jadi beli? Simulasi belanja atau mendanai Goal | Done | P2 | Unscheduled | [Deskripsi](BACKLOG.md#pp-039) |
| PP-040 | Tebak pengeluaran periode gajian lalu | Done | P2 | Unscheduled | [Deskripsi](BACKLOG.md#pp-040) |

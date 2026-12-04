# Pendaftaran publik PocketPulse

## Konteks

PocketPulse menyediakan satu ledger pribadi per akun Supabase. Pengguna memutuskan bahwa akun baru dapat dibuat sendiri tanpa undangan.

## Pilihan

Pendaftaran bisa menggunakan undangan, dibuka untuk publik melalui Supabase Auth, atau dibuka dengan sistem akun sendiri.

## Keputusan

Gunakan Supabase Auth untuk pendaftaran publik dengan email terverifikasi serta Google. Pertahankan kebijakan isolasi yang sudah ada. ID pengguna Supabase tetap menjadi kunci penyimpanan lokal dan cloud.

## Konsekuensi

Proyek hosted memerlukan SMTP, provider Google, dan daftar URL kembali. Akun baru mulai dengan ledger sendiri. Perangkat uji harus membuktikan bahwa email terverifikasi dapat masuk dan pergantian akun menjaga pemisahan ledger.

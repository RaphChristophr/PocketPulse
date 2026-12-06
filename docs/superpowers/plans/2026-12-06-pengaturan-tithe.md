# Pengaturan dan preferensi Implementation Plan

> **For agentic workers:** Use inline execution with verification after each task.

**Goal:** Integrasikan profil ruang dan preferensi Tithe ke Pengaturan.

**Architecture:** Gunakan parameter hash `bagian` untuk navigasi detail. Simpan preferensi di snapshot ledger dan terapkan pembatasan alokasi pada saat simpan.

**Tech Stack:** React, TypeScript, IndexedDB, Vite.

**Spec:** [Rancangan dan skenario tes](../specs/2026-12-06-pengaturan-tithe-design.md).

- [x] Tambahkan `titheEnabled?: boolean` dan default `false` untuk ledger pribadi baru. Validasi field, pertahankan kompatibilitas snapshot lama, dan periksa preferensi terbaru di editor saat menyimpan.
- [x] Sambungkan navigasi Pengaturan ke parameter hash `bagian`. Pindahkan keluar akun ke profil dan sediakan sinkronisasi saat ada perubahan tertunda. Pertahankan tautan backup dan pengingat.
- [x] Jalankan tes terarah, suite penuh, build, dan skenario browser dari rancangan. Catat hasil di changelog dan handoff.

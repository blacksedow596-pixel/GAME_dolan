# DOLAN — Digital Olah Logika Ajar Nusantara

Aplikasi web mobile edukasi untuk siswa SMA kelas 10–12 (*Belajar • Bermain • Berprestasi*).

## Menjalankan Proyek Secara Lokal

1. Pastikan berada di folder proyek:
   ```bash
   cd web-project
   ```
2. Install dependensi (jika baru pertama kali clone):
   ```bash
   npm install
   ```
3. Jalankan server pengembangan:
   ```bash
   npm run dev
   ```
   Setelah muncul alamat `http://localhost:5173/` (dan alamat Network untuk tes di HP Android), tekan **Ctrl + Klik** pada link tersebut di terminal.

4. Build produksi:
   ```bash
   npm run build
   ```

## Bagian yang Sudah Diimplementasikan (Orang 1)

- **Splash Screen** ([SplashScreen.js](src/components/SplashScreen.js)): Logo buku terbuka & topi wisuda, identitas DOLAN, slogan, ilustrasi gedung sekolah, dan progress bar otomatis menuju Beranda.
- **Beranda Mobile** ([HomePage.js](src/pages/HomePage.js)):
  - Header logo DOLAN & tombol notifikasi interaktif ([NotificationSheet.js](src/components/NotificationSheet.js)).
  - Kartu identitas siswa (*Raka Pratama — Kelas X IPA 2*).
  - Kartu *Sesi Game Berlangsung* (*Speed Clash • Matematika - Bab 3 • Room: 482 913*) dengan tombol **Gabung Sekarang**.
  - Ringkasan Aktivitas (*Total Soal: 940*, *Peringkat: #2*, *Akurasi: 78%*).
  - Menu Utama (*Latihan Mandiri* & *Sesi Game*).
  - Navigasi bawah sticky ([BottomNav.js](src/components/BottomNav.js)): *Beranda*, *Laporan*, *Pengaturan*, *Profil*.
- **Placeholder Navigasi** ([PlaceholderPage.js](src/components/PlaceholderPage.js)): Titik sambung sementara untuk halaman yang dikerjakan Anggota 2, 3, dan 4.

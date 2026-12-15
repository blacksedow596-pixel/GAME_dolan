# DOLAN — Digital Olah Logika Ajar Nusantara

Aplikasi web mobile edukasi untuk siswa SMA kelas 10–12 (*Belajar • Bermain • Berprestasi*).

## Cara Install & Menjalankan (`npm install` & Expo)

> **Prasyarat:** Pastikan **Node.js** sudah terpasang dan **Backend API DOLAN** sudah berjalan terpisah di port `3000` (`http://localhost:3000/api/health`).

### 1. Clone & Install Dependensi (Frontend Web + Expo)
Karena proyek ini menjalankan **Vite (web)** dan **Expo (mobile WebView)** sekaligus, install dependensi di folder root **dan** di folder `mobile/`:

```bash
npm install
npm install --prefix mobile
```

### 2. Atur File Environment (`.env.local` & `mobile/.env`)
- **Di root proyek** — salin `.env.example` menjadi `.env.local`:
  - Jika hanya tes di browser komputer ini:
    ```dotenv
    VITE_API_URL=http://localhost:3000
    VITE_STUDENT_CLASS_CODE=KLS-7Q2
    VITE_STUDENT_NIS=20261040
    ```
  - Jika tes di **HP fisik via Expo Go**, ganti `localhost` dengan **IP LAN komputer** (cek pakai `ipconfig` di Windows atau `ifconfig` di Mac/Linux), tanpa akhiran `/api`:
    ```dotenv
    VITE_API_URL=http://192.168.1.10:3000
    VITE_STUDENT_CLASS_CODE=KLS-7Q2
    VITE_STUDENT_NIS=20261040
    ```

- **Di folder `mobile/`** — salin `mobile/.env.example` menjadi `mobile/.env` dan arahkan ke port frontend `2000`:
  - **HP fisik (Wi-Fi sama dengan komputer):**
    ```dotenv
    EXPO_PUBLIC_WEB_APP_URL=http://192.168.1.10:2000
    ```
  - **Android Emulator:** `EXPO_PUBLIC_WEB_APP_URL=http://10.0.2.2:2000`
  - **iOS Simulator:** `EXPO_PUBLIC_WEB_APP_URL=http://localhost:2000`

### 3. Jalankan Proyek (Vite + Expo)
```bash
npm run dev
```
Perintah ini menjalankan:
- **Vite** di `http://localhost:2000/` (untuk preview di browser komputer)
- **Expo** di terminal yang sama (scan QR Code dengan aplikasi **Expo Go** di HP Android/iOS)

**Catatan agar berjalan normal:**
- Pastikan backend API sudah berjalan di port `3000` dan port `2000` tidak sedang dipakai aplikasi lain (`strictPort: true`).
- Jangan gunakan `localhost` di `mobile/.env` maupun `VITE_API_URL` jika membuka aplikasi dari HP fisik, karena `localhost` di HP mengarah ke HP itu sendiri, bukan ke komputer.
- Jika baru mengubah isi `.env` / `.env.local`, restart `npm run dev` (atau tekan `r` di terminal Expo) agar konfigurasi baru terbaca.
- Untuk menjalankan **web saja**: `npx vite` | **Expo saja**: `npm --prefix mobile run start` | **Build produksi web**: `npm run build`.

---

## Alur Latihan Mobile

- Tab **Latihan** menampilkan daftar latihan yang dapat difilter berdasarkan mata pelajaran.
- Setiap latihan membuka kuis dengan soal dan pembahasan sesuai materi yang dipilih.
- Setelah soal terakhir, ringkasan menampilkan nilai, waktu, performa per level, dan jawaban benar/salah; siswa dapat mengulang soal yang salah atau membuka pembahasannya.
- Peringkat latihan menampilkan leaderboard sesuai materi. Tab **Peringkat** dan ringkasan di Beranda memakai total poin siswa; poin bertambah saat satu latihan selesai.
- Tab **Profil** menampilkan identitas, peringkat, poin, ringkasan aktivitas, dan menu akun siswa.
- **Arena** tetap menjadi mode terpisah: siswa masuk dengan kode room/nama atau memindai QR, lalu bermain di sesi Arena.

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
   Perintah ini menjalankan frontend Vite di port `2000` dan Expo sekaligus. Backend API harus sudah berjalan terpisah di port `3000`. Setelah muncul alamat `http://localhost:2000/` (dan alamat Network untuk tes di HP Android), tekan **Ctrl + Klik** pada link tersebut di terminal.

4. Build produksi:
   ```bash
   npm run build
   ```

tugas dandy – Splash Screen dan Beranda

Tugas:
- Membuat tampilan pembuka aplikasi (Splash Screen).
- Membuat halaman Beranda Mobile.
- Membuat identitas pengguna (nama dan kelas).
- Membuat informasi sesi game yang sedang berlangsung.
- Membuat menu latihan mandiri dan navigasi bawah.
  
  
tugas irgi – Halaman Masuk Arena
  
  Tugas:
- Membuat halaman masuk arena permainan.
- Membuat kolom kode room.
- Membuat kolom nama panggilan.
- Membuat fitur pindai QR Code.
- Membuat tombol Masuk Arena.
  
  
tugas fatkhah – Halaman Permainan / Kuis
  
  Tugas:
- Membuat tampilan soal permainan.
- Membuat informasi nomor soal dan jumlah poin.
- Membuat indikator waktu atau progress bar.
- Membuat empat pilihan jawaban (A, B, C, D).
- Membuat sistem pemilihan jawaban.
- Membuat sistem perhitungan kecepatan menjawab.


tugas angger– Halaman Hasil Permainan
  
  Tugas:
- Membuat tampilan hasil jawaban benar atau salah.
- Membuat informasi poin yang diperoleh.
- Membuat informasi peringkat pemain.
- Membuat tampilan pembahasan jawaban.
- Membuat tombol kembali ke soal atau arena.

Ringkasan pembagian keseluruhan
Berikut pembagian tugas anggota dari tampilan Dashboard Web dan Mobile:
Anggota	Dashboard Web (Guru)	Tampilan Mobile
dandy	Dashboard, Laporan, Pengaturan	Splash Screen dan Beranda
irgi	Bank Soal	Masuk Arena
fatkah	Sesi Game	Permainan / Kuis
angger Kelas dan Siswa	Hasil Permainan

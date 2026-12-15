# DOLAN Expo

Aplikasi Expo terpisah yang menampilkan frontend DOLAN yang sudah ada melalui
WebView. Dengan demikian, layar, alur latihan/Arena, penyimpanan sesi, dan
integrasi API tetap menggunakan implementasi web saat ini. Backend perlu
dijalankan terpisah di port `3000`.

## Menjalankan di perangkat

1. Pastikan backend API aktif di port `3000`. Saat clone pertama, pasang
   dependensi frontend dan Expo:

   ```bash
   npm install
   npm install --prefix mobile
   ```

2. Salin `.env.example` menjadi `.env` di folder `mobile`, lalu isi alamat IP
   LAN komputer yang menjalankan frontend di port `2000`. Jangan gunakan
   `localhost` untuk ponsel fisik karena alamat itu menunjuk ke ponsel sendiri.
   Pastikan perangkat dan komputer berada di jaringan yang sama.

3. Pastikan `.env.local` di root proyek mengatur `VITE_API_URL` ke alamat backend
   yang dapat dijangkau perangkat (origin saja, tanpa akhiran `/api`). Contoh:

   ```dotenv
   VITE_API_URL=http://192.168.1.10:3000
   ```

4. Dari root frontend, jalankan Vite dan Expo bersamaan:

   ```bash
   npm run dev
   ```

   Scan QR Expo dengan Expo Go. Backend tetap berjalan di terminal terpisah.
   Tekan `r` di terminal Expo untuk memuat ulang setelah mengubah konfigurasi
   `.env`.

Untuk Android Emulator, alamat host komputer biasanya `10.0.2.2` (contoh:
`http://10.0.2.2:2000` dan `http://10.0.2.2:3000`). Untuk iOS Simulator,
`localhost` dapat digunakan. Gunakan HTTPS untuk server yang dipakai di luar
pengembangan lokal.

## Pemisahan frontend dan API

- `EXPO_PUBLIC_WEB_APP_URL` menunjuk ke server frontend Vite.
- Port frontend Vite adalah `2000` dan tidak akan bergeser otomatis jika port
  tersebut sedang dipakai.
- `VITE_API_URL` tetap menunjuk ke origin backend; path `/api` tetap ditambahkan
  oleh layanan API web.
- Expo menjalankan frontend web yang sama; endpoint API tetap menggunakan
  mekanisme Vite yang sudah ada.
- Endpoint autentikasi dan fitur tetap berada pada jalur `/api/mobile/...`.
- Arena bergabung melalui kode room sesi guru. Sesi yang belum dimulai tidak
  dapat dimainkan; mulai sesi di smartboard lalu kirim ulang kode room.

Jalankan `npm run` dari folder `mobile` untuk melihat perintah Expo yang tersedia.

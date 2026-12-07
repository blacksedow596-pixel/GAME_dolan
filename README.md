# DOLAN — Digital Olah Logika Ajar Nusantara

Aplikasi web mobile edukasi untuk siswa SMA kelas 10–12 (*Belajar • Bermain • Berprestasi*).

<<<<<<< HEAD
## Alur Latihan Mobile

- Tab **Latihan** menampilkan daftar latihan yang dapat difilter berdasarkan mata pelajaran.
- Setiap latihan membuka kuis dengan soal dan pembahasan sesuai materi yang dipilih.
- Setelah soal terakhir, ringkasan menampilkan nilai, waktu, performa per level, dan jawaban benar/salah; siswa dapat mengulang soal yang salah atau membuka pembahasannya.
- Peringkat latihan menampilkan leaderboard sesuai materi. Tab **Peringkat** dan ringkasan di Beranda memakai total poin siswa; poin bertambah saat satu latihan selesai.
- Tab **Profil** menampilkan identitas, peringkat, poin, ringkasan aktivitas, dan menu akun siswa.
- **Arena** tetap menjadi mode terpisah: siswa masuk dengan kode room/nama atau memindai QR, lalu bermain di sesi Arena.

=======
>>>>>>> 97e9fbd38f14ba0babbf5e10a57cb6973fe46c80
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

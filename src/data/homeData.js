/**
 * Data statis & konfigurasi awal untuk tampilan Splash Screen dan Beranda (Orang 1).
 * Bagian ini nantinya dapat dihubungkan ke API / state management oleh anggota tim lain.
 */

export const APP_INFO = {
  name: 'DOLAN',
  fullName: 'Digital Olah Logika Ajar Nusantara',
  shortSubtitle: 'Digital Olah Logika',
  slogan: 'Belajar • Bermain • Berprestasi',
  loadingText: 'Memuat aplikasi...',
};

export const STUDENT_PROFILE = {
  name: 'Raka Pratama',
  className: 'Kelas X IPA 2',
  school: 'SMA Nusantara',
};

export const ACTIVE_GAME_SESSION = {
  status: 'Sesi Game Berlangsung',
  title: 'Speed Clash',
  subject: 'Matematika',
  chapter: 'Bab 3',
  roomCode: '482 913',
  ctaLabel: 'Gabung Sekarang',
  targetRoute: 'arena',
};

export const ACTIVITY_STATS = [
  {
    id: 'total-soal',
    value: '940',
<<<<<<< HEAD
    label: 'Total Poin',
=======
    label: 'Total Soal',
>>>>>>> 97e9fbd38f14ba0babbf5e10a57cb6973fe46c80
    variant: 'sky',
    icon: 'checkCircle',
  },
  {
    id: 'peringkat',
    value: '#2',
    label: 'Peringkat',
    variant: 'mint',
    icon: 'trophy',
  },
  {
    id: 'akurasi',
    value: '78%',
    label: 'Akurasi',
    variant: 'orange',
    icon: 'star',
  },
];

export const MAIN_MENUS = [
  {
    id: 'latihan-mandiri',
    title: 'Latihan Mandiri',
    variant: 'lavender',
    icon: 'bookOpen',
    targetRoute: 'latihan',
  },
  {
    id: 'sesi-game',
    title: 'Sesi Game',
    variant: 'mint',
    icon: 'gamepad',
    targetRoute: 'arena',
  },
];

export const BOTTOM_NAV_ITEMS = [
  { id: 'beranda', label: 'Beranda', icon: 'home' },
<<<<<<< HEAD
  { id: 'latihan', label: 'Latihan', icon: 'book' },
  { id: 'peringkat', label: 'Peringkat', icon: 'trophyOutline' },
=======
  { id: 'laporan', label: 'Laporan', icon: 'chart' },
  { id: 'pengaturan', label: 'Pengaturan', icon: 'settings' },
>>>>>>> 97e9fbd38f14ba0babbf5e10a57cb6973fe46c80
  { id: 'profil', label: 'Profil', icon: 'user' },
];

export const INITIAL_NOTIFICATIONS = [
  {
    id: 'notif-1',
    title: 'Room Speed Clash Dibuka!',
    message: 'Matematika Bab 3 bersama teman sekelas sudah dimulai. Kode Room: 482 913.',
    time: 'Baru saja',
    unread: true,
    tone: 'blue',
  },
  {
    id: 'notif-2',
    title: 'Peringkat Kelas Naik ke #2',
    message: 'Akurasimu mencapai 78% minggu ini. Pertahankan semangat belajarmu!',
    time: '2 jam lalu',
    unread: true,
    tone: 'mint',
  },
  {
    id: 'notif-3',
    title: 'Latihan Mandiri Baru Tersedia',
    message: 'Paket soal Logika & Persamaan Kuadrat siap dikerjakan kapan saja.',
    time: 'Kemarin',
    unread: false,
    tone: 'orange',
  },
];

export const PLACEHOLDER_ROUTES = {
  arena: {
    title: 'Masuk Arena',
    owner: 'Anggota 2',
    badge: 'Halaman Anggota 2',
    description:
      'Halaman ini disiapkan sebagai titik masuk arena permainan (Room 482 913 — Speed Clash: Matematika - Bab 3) yang dikerjakan oleh Anggota 2.',
    tone: 'sky',
  },
  latihan: {
    title: 'Latihan Mandiri',
    owner: 'Anggota 3',
    badge: 'Halaman Anggota 3',
    description:
      'Halaman pemilihan materi dan bank soal Latihan Mandiri sedang dikembangkan oleh anggota tim terkait.',
    tone: 'lavender',
  },
  laporan: {
    title: 'Laporan Belajar',
    owner: 'Anggota 4',
    badge: 'Halaman Anggota 4',
    description:
      'Halaman statistik perkembangan belajar, riwayat kuis, dan rincian akurasi siswa sedang disiapkan oleh anggota tim terkait.',
    tone: 'mint',
  },
  pengaturan: {
    title: 'Pengaturan Aplikasi',
    owner: 'Anggota 4',
    badge: 'Halaman Anggota 4',
    description:
      'Halaman preferensi suara, notifikasi, tema, dan bantuan akun sedang disiapkan oleh anggota tim terkait.',
    tone: 'orange',
  },
  profil: {
    title: 'Profil Siswa',
    owner: 'Anggota 4',
    badge: 'Halaman Anggota 4',
    description:
      'Halaman detail identitas Raka Pratama (Kelas X IPA 2), lencana prestasi, dan riwayat aktivitas sedang disiapkan oleh anggota tim terkait.',
    tone: 'sky',
  },
};

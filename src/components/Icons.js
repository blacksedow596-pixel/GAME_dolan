/**
 * Kumpulan ilustrasi SVG & ikon modern konsisten untuk DOLAN.
 */

export function DolanLogoSvg({ className = '' } = {}) {
  return `
    <svg class="${className}" viewBox="0 0 160 132" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <defs>
        <linearGradient id="capTopGrad" x1="30" y1="16" x2="128" y2="56" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stop-color="#36598A" />
          <stop offset="100%" stop-color="#203B60" />
        </linearGradient>
        <linearGradient id="pageLeftGrad" x1="20" y1="68" x2="80" y2="112" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stop-color="#FFFFFF" />
          <stop offset="100%" stop-color="#DCE9FA" />
        </linearGradient>
        <linearGradient id="pageRightGrad" x1="80" y1="68" x2="140" y2="112" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stop-color="#EEF5FD" />
          <stop offset="100%" stop-color="#C8DDF7" />
        </linearGradient>
        <linearGradient id="tasselGrad" x1="112" y1="40" x2="120" y2="96" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stop-color="#F7C242" />
          <stop offset="100%" stop-color="#E58E26" />
        </linearGradient>
      </defs>

      <!-- Bayangan halus buku -->
      <ellipse cx="80" cy="119" rx="56" ry="7" fill="#203B60" fill-opacity="0.1" />

      <!-- Sampul belakang buku -->
      <path d="M16 74C16 71.5 18 69.5 20.5 69.5H75.5L80 73L84.5 69.5H139.5C142 69.5 144 71.5 144 74V112C144 114.5 142 116.5 139.5 116.5H84C81.8 116.5 80 118 80 118C80 118 78.2 116.5 76 116.5H20.5C18 116.5 16 114.5 16 112V74Z" fill="#203B60" />

      <!-- Halaman buku kiri -->
      <path d="M22 66C44 63 64 66 80 75V113C63 105 43 103 22 106V66Z" fill="url(#pageLeftGrad)" />
      <!-- Halaman buku kanan -->
      <path d="M138 66C116 63 96 66 80 75V113C97 105 117 103 138 106V66Z" fill="url(#pageRightGrad)" />

      <!-- Garis lipatan & teks dekoratif halaman -->
      <path d="M80 75V113" stroke="#8BB9E8" stroke-width="2" stroke-linecap="round" />
      <path d="M33 77C47 75.5 59 77 70 81" stroke="#8BB9E8" stroke-width="2.4" stroke-linecap="round" opacity="0.65" />
      <path d="M33 87C47 85.5 59 87 70 91" stroke="#8BB9E8" stroke-width="2.4" stroke-linecap="round" opacity="0.5" />
      <path d="M33 96C45 95 57 96 67 99.5" stroke="#8BB9E8" stroke-width="2.4" stroke-linecap="round" opacity="0.35" />

      <path d="M127 77C113 75.5 101 77 90 81" stroke="#8BB9E8" stroke-width="2.4" stroke-linecap="round" opacity="0.65" />
      <path d="M127 87C113 85.5 101 87 90 91" stroke="#8BB9E8" stroke-width="2.4" stroke-linecap="round" opacity="0.5" />
      <path d="M127 96C115 95 103 96 93 99.5" stroke="#8BB9E8" stroke-width="2.4" stroke-linecap="round" opacity="0.35" />

      <!-- Topi wisuda: bagian kepala -->
      <path d="M51 39V57C51 62 64 67 80 67C96 67 109 62 109 57V39H51Z" fill="#1A3152" />
      <ellipse cx="80" cy="57" rx="29" ry="7.5" fill="#203B60" />

      <!-- Topi wisuda: papan atas -->
      <path d="M80 12L134 34L80 56L26 34L80 12Z" fill="url(#capTopGrad)" stroke="#162A47" stroke-width="1.5" stroke-linejoin="round" />
      <path d="M80 12L134 34L80 56L26 34L80 12Z" fill="#FFFFFF" fill-opacity="0.08" />
      <circle cx="80" cy="34" r="4" fill="#F7C242" />

      <!-- Rumbai topi wisuda -->
      <path d="M80 34L112 43V69" stroke="#F7C242" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" />
      <circle cx="112" cy="71" r="4.2" fill="#E58E26" />
      <path d="M107.5 73H116.5L119 92C119 93.8 117.5 95 115.7 95H108.3C106.5 95 105 93.8 105 92L107.5 73Z" fill="url(#tasselGrad)" />
    </svg>
  `;
}

export function SchoolBuildingSvg() {
  return `
    <svg class="splash-school-svg" viewBox="0 0 430 190" fill="none" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
      <defs>
        <linearGradient id="hillBack" x1="0" y1="60" x2="430" y2="190" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stop-color="#DCE9FA" />
          <stop offset="100%" stop-color="#C3DAF7" />
        </linearGradient>
        <linearGradient id="hillMid" x1="0" y1="95" x2="430" y2="190" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stop-color="#8BB9E8" stop-opacity="0.55" />
          <stop offset="100%" stop-color="#699FD8" stop-opacity="0.7" />
        </linearGradient>
        <linearGradient id="hillFront" x1="0" y1="138" x2="430" y2="190" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stop-color="#2D5284" />
          <stop offset="100%" stop-color="#203B60" />
        </linearGradient>
      </defs>

      <!-- Bukit belakang -->
      <path d="M-20 112C50 58 135 66 205 102C280 62 365 56 450 98V190H-20V112Z" fill="url(#hillBack)" />
      <!-- Bukit tengah -->
      <path d="M-20 142C75 106 165 128 245 118C325 108 380 90 450 120V190H-20V142Z" fill="url(#hillMid)" />

      <!-- Pohon kiri -->
      <g opacity="0.88">
        <rect x="44" y="132" width="4" height="22" rx="2" fill="#2D5284" />
        <ellipse cx="46" cy="118" rx="14" ry="20" fill="#6D9CD0" />
        <rect x="74" y="139" width="3.5" height="18" rx="1.75" fill="#2D5284" />
        <ellipse cx="75.7" cy="128" rx="10" ry="15" fill="#8BB9E8" />
      </g>

      <!-- Pohon kanan -->
      <g opacity="0.88">
        <rect x="348" y="137" width="3.5" height="19" rx="1.75" fill="#2D5284" />
        <ellipse cx="349.7" cy="125" rx="11" ry="16" fill="#8BB9E8" />
        <rect x="380" y="128" width="4" height="24" rx="2" fill="#2D5284" />
        <ellipse cx="382" cy="113" rx="14" ry="21" fill="#6D9CD0" />
      </g>

      <!-- Gedung sekolah -->
      <g>
        <!-- Sayap kiri & kanan -->
        <rect x="116" y="102" width="198" height="54" rx="3" fill="#EEF4FC" />
        <rect x="112" y="96" width="206" height="8" rx="3" fill="#9EC1EA" />

        <!-- Jendela kiri -->
        <rect x="128" y="112" width="11" height="14" rx="2" fill="#8BB9E8" />
        <rect x="145" y="112" width="11" height="14" rx="2" fill="#8BB9E8" />
        <rect x="128" y="132" width="11" height="14" rx="2" fill="#8BB9E8" />
        <rect x="145" y="132" width="11" height="14" rx="2" fill="#8BB9E8" />

        <!-- Jendela kanan -->
        <rect x="274" y="112" width="11" height="14" rx="2" fill="#8BB9E8" />
        <rect x="291" y="112" width="11" height="14" rx="2" fill="#8BB9E8" />
        <rect x="274" y="132" width="11" height="14" rx="2" fill="#8BB9E8" />
        <rect x="291" y="132" width="11" height="14" rx="2" fill="#8BB9E8" />

        <!-- Bagian tengah sekolah -->
        <rect x="172" y="84" width="86" height="72" rx="3" fill="#FFFFFF" />
        <path d="M166 86L215 62L264 86H166Z" fill="#8BB9E8" />
        <path d="M174 86L215 67L256 86H174Z" fill="#DCE9FA" />

        <!-- Tiang & bendera -->
        <line x1="215" y1="42" x2="215" y2="63" stroke="#2D5284" stroke-width="2.2" stroke-linecap="round" />
        <path d="M216 43H233L229 48L233 53H216V43Z" fill="#6D9CD0" />

        <!-- Jam sekolah -->
        <circle cx="215" cy="96" r="8.5" fill="#DCE9FA" stroke="#8BB9E8" stroke-width="1.5" />
        <path d="M215 91.5V96L218 98" stroke="#203B60" stroke-width="1.5" stroke-linecap="round" />

        <!-- Jendela tengah -->
        <rect x="184" y="96" width="12" height="16" rx="2" fill="#8BB9E8" />
        <rect x="234" y="96" width="12" height="16" rx="2" fill="#8BB9E8" />
        <rect x="184" y="120" width="12" height="18" rx="2" fill="#8BB9E8" />
        <rect x="234" y="120" width="12" height="18" rx="2" fill="#8BB9E8" />

        <!-- Pintu lengkung utama -->
        <path d="M203 156V130C203 123.4 208.4 118 215 118C221.6 118 227 123.4 227 130V156H203Z" fill="#7CA8DB" />
        <line x1="215" y1="118" x2="215" y2="156" stroke="#EEF4FC" stroke-width="1.4" />
      </g>

      <!-- Bukit / foreground navy + jalur kuning lembut -->
      <path d="M-10 144C88 144 148 168 232 162C310 156 365 138 440 152V192H-10V144Z" fill="url(#hillFront)" />
      <path d="M-10 154C68 158 118 176 172 192H145C100 177 56 164 -10 160V154Z" fill="#F7C242" opacity="0.92" />
    </svg>
  `;
}

export function StudentAvatarSvg() {
  return `
    <svg viewBox="0 0 80 80" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <circle cx="40" cy="40" r="40" fill="#CFE2FA" />
      <circle cx="40" cy="40" r="37" fill="#DCE9FA" />
      <!-- Bahu & seragam putih SMA -->
      <path d="M14 75C16.5 60.5 27.5 54 40 54C52.5 54 63.5 60.5 66 75" fill="#FFFFFF" />
      <!-- Kerah & dasi navy -->
      <path d="M31 54L40 64L49 54" fill="#E6EEF9" />
      <path d="M38 58H42L43.5 75H36.5L38 58Z" fill="#203B60" />
      <path d="M33 53L40 62L47 53" stroke="#203B60" stroke-width="2" stroke-linejoin="round" fill="none" />
      <!-- Leher -->
      <rect x="35" y="45" width="10" height="11" rx="4" fill="#F3C6A5" />
      <!-- Telinga -->
      <circle cx="24.5" cy="36" r="4" fill="#EDB792" />
      <circle cx="55.5" cy="36" r="4" fill="#EDB792" />
      <!-- Wajah -->
      <rect x="25" y="20" width="30" height="30" rx="14" fill="#F7CEB0" />
      <!-- Rambut -->
      <path d="M24 34C23 22 30 14 41 14C51 14 57 21 56 34C54 27 49 24 41 24C34 24 29 27 24 34Z" fill="#1F2E46" />
      <path d="M27 23C32 17 44 16 51 22" stroke="#2D4263" stroke-width="2" stroke-linecap="round" />
      <!-- Mata & alis -->
      <circle cx="34" cy="35" r="2" fill="#1F2E46" />
      <circle cx="46" cy="35" r="2" fill="#1F2E46" />
      <path d="M31 30.5C32.5 29.5 35 29.5 36.5 30.5" stroke="#1F2E46" stroke-width="1.6" stroke-linecap="round" />
      <path d="M43.5 30.5C45 29.5 47.5 29.5 49 30.5" stroke="#1F2E46" stroke-width="1.6" stroke-linecap="round" />
      <!-- Senyum ramah -->
      <path d="M36 42C38.2 44 41.8 44 44 42" stroke="#C57B57" stroke-width="2" stroke-linecap="round" />
      <!-- Pipi halus -->
      <circle cx="30" cy="39" r="2.2" fill="#F29E8E" fill-opacity="0.35" />
      <circle cx="50" cy="39" r="2.2" fill="#F29E8E" fill-opacity="0.35" />
    </svg>
  `;
}

export function GamepadHeroSvg() {
  return `
    <svg class="hero-gamepad-svg" viewBox="0 0 116 96" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <!-- Garis kilau orange/kuning di kanan atas -->
      <path d="M76 16L79 7" stroke="#F7C242" stroke-width="3" stroke-linecap="round" />
      <path d="M88 21L97 14" stroke="#F7C242" stroke-width="3" stroke-linecap="round" />
      <path d="M95 31L105 29" stroke="#F59E0B" stroke-width="3" stroke-linecap="round" />

      <g transform="rotate(-11 58 54)">
        <!-- Bayangan -->
        <ellipse cx="58" cy="79" rx="34" ry="7" fill="#162A47" fill-opacity="0.28" />
        <!-- Pegangan kiri & kanan -->
        <path d="M22 43C15 44 10 54 11 66C12 73 18 77 24 75C29 73 33 65 36 62H80C83 65 87 73 92 75C98 77 104 73 105 66C106 54 101 44 94 43C86 35 74 34 58 34C42 34 30 35 22 43Z" fill="#EEF4FD" />
        <path d="M23 44C17 45 13 54 14 65C15 70 19 73 23 71C28 69 32 61 36 59H80C84 61 88 69 93 71C97 73 101 70 102 65C103 54 99 45 93 44" fill="#FFFFFF" />
        <!-- D-Pad biru navy -->
        <rect x="27" y="45" width="7" height="17" rx="2.2" fill="#3B5B92" />
        <rect x="22" y="50" width="17" height="7" rx="2.2" fill="#3B5B92" />
        <!-- Tombol tengah kecil -->
        <rect x="52" y="51" width="5" height="3" rx="1.5" fill="#9FB6D9" />
        <rect x="60" y="51" width="5" height="3" rx="1.5" fill="#9FB6D9" />
        <!-- 4 Tombol aksi warna pastel cerah -->
        <circle cx="82" cy="45" r="3.4" fill="#F59E0B" />
        <circle cx="89" cy="52" r="3.4" fill="#EF4444" />
        <circle cx="82" cy="59" r="3.4" fill="#10B981" />
        <circle cx="75" cy="52" r="3.4" fill="#3B82F6" />
      </g>
    </svg>
  `;
}

export function getUiIcon(name, className = 'ui-icon') {
  const icons = {
    bell: `
      <svg class="${className}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
        <path d="M18 8a6 6 0 0 0-12 0c0 7-3 9-3 9h18s-3-2-3-9"/>
        <path d="M13.73 21a2 2 0 0 1-3.46 0"/>
      </svg>
    `,
    chevronRight: `
      <svg class="${className}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
        <path d="m9 18 6-6-6-6"/>
      </svg>
    `,
    arrowLeft: `
      <svg class="${className}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
        <path d="m15 18-6-6 6-6"/>
      </svg>
    `,
    users: `
      <svg class="${className}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
        <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/>
        <circle cx="9" cy="7" r="4"/>
        <path d="M22 21v-2a4 4 0 0 0-3-3.87"/>
        <path d="M16 3.13a4 4 0 0 1 0 7.75"/>
      </svg>
    `,
    checkCircle: `
      <svg class="${className}" viewBox="0 0 24 24" fill="none">
        <circle cx="12" cy="12" r="10" fill="#5E99E6"/>
        <path d="M8.5 12.2L10.8 14.5L15.8 9.5" stroke="#FFFFFF" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round"/>
      </svg>
    `,
    trophy: `
      <svg class="${className}" viewBox="0 0 24 24" fill="none">
        <path d="M7 4H17V10C17 12.76 14.76 15 12 15C9.24 15 7 12.76 7 10V4Z" fill="#F5A623"/>
        <path d="M7 6H4.5C3.67 6 3 6.67 3 7.5V8.5C3 10.43 4.57 12 6.5 12H7" stroke="#E58E26" stroke-width="1.8" stroke-linecap="round"/>
        <path d="M17 6H19.5C20.33 6 21 6.67 21 7.5V8.5C21 10.43 19.43 12 17.5 12H17" stroke="#E58E26" stroke-width="1.8" stroke-linecap="round"/>
        <rect x="10.5" y="15" width="3" height="3.5" fill="#E58E26"/>
        <rect x="7.5" y="18.5" width="9" height="2.5" rx="1.25" fill="#D97706"/>
      </svg>
    `,
<<<<<<< HEAD
    trophyOutline: `
      <svg class="${className}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
        <path d="M8 4h8v5a4 4 0 0 1-8 0V4Z"/>
        <path d="M8 6H5a1 1 0 0 0-1 1v1a4 4 0 0 0 4 4m8-6h3a1 1 0 0 1 1 1v1a4 4 0 0 1-4 4"/>
        <path d="M12 13v4m-4 3h8m-7-3h6v3H9z"/>
      </svg>
    `,
    book: `
      <svg class="${className}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
        <path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v17H6.5A2.5 2.5 0 0 0 4 22V5.5Z"/>
        <path d="M4 18.5A2.5 2.5 0 0 1 6.5 16H20M8 7h8m-8 4h8"/>
      </svg>
    `,
=======
>>>>>>> 97e9fbd38f14ba0babbf5e10a57cb6973fe46c80
    star: `
      <svg class="${className}" viewBox="0 0 24 24" fill="none">
        <path d="M12 2.8L14.85 8.58L21.23 9.51L16.61 14L17.7 20.35L12 17.35L6.3 20.35L7.39 14L2.77 9.51L9.15 8.58L12 2.8Z" fill="#F59E0B" stroke="#E58E26" stroke-width="1.2" stroke-linejoin="round"/>
      </svg>
    `,
<<<<<<< HEAD
    clock: `
      <svg class="${className}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
        <circle cx="12" cy="12" r="9"/>
        <path d="M12 7v5l3 2"/>
      </svg>
    `,
    refresh: `
      <svg class="${className}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
        <path d="M20 7v5h-5M4 17v-5h5"/>
        <path d="M5.6 9a7 7 0 0 1 11.6-2L20 12M4 12l2.8 5a7 7 0 0 0 11.6-2"/>
      </svg>
    `,
    pencil: `
      <svg class="${className}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
        <path d="m15 5 4 4M4 20l4.3-.9L19 8.4a2.1 2.1 0 0 0-3-3L5.3 16.1 4 20Z"/>
      </svg>
    `,
    history: `
      <svg class="${className}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
        <path d="M3 12a9 9 0 1 0 2.6-6.4L3 8"/>
        <path d="M3 3v5h5m4-1v5l3 2"/>
      </svg>
    `,
    help: `
      <svg class="${className}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
        <circle cx="12" cy="12" r="9"/>
        <path d="M9.6 9a2.5 2.5 0 1 1 4.3 1.7c-1.1 1.1-1.9 1.3-1.9 2.8M12 17h.01"/>
      </svg>
    `,
    logout: `
      <svg class="${className}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
        <path d="M10 17l5-5-5-5m5 5H3"/>
        <path d="M12 3h6a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-6"/>
      </svg>
    `,
    target: `
      <svg class="${className}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
        <circle cx="12" cy="12" r="9"/>
        <circle cx="12" cy="12" r="5"/>
        <circle cx="12" cy="12" r="1"/>
        <path d="M14 10 21 3m-4 0h4v4"/>
      </svg>
    `,
=======
>>>>>>> 97e9fbd38f14ba0babbf5e10a57cb6973fe46c80
    bookOpen: `
      <svg class="${className}" viewBox="0 0 24 24" fill="none">
        <path d="M3 5.5C3 4.67 3.67 4 4.5 4H10C11.1 4 12 4.9 12 6V19.5C12 18.67 11.33 18 10.5 18H4.5C3.67 18 3 17.33 3 16.5V5.5Z" fill="#7C5CD6"/>
        <path d="M21 5.5C21 4.67 20.33 4 19.5 4H14C12.9 4 12 4.9 12 6V19.5C12 18.67 12.67 18 13.5 18H19.5C20.33 18 21 17.33 21 16.5V5.5Z" fill="#9E82EA"/>
        <path d="M6 8.5H9.5M6 12H9.5M14.5 8.5H18M14.5 12H18" stroke="#FFFFFF" stroke-width="1.6" stroke-linecap="round"/>
      </svg>
    `,
    gamepad: `
      <svg class="${className}" viewBox="0 0 24 24" fill="none">
        <path d="M6.5 7.5H17.5C19.7 7.5 21.5 9.6 21.2 12.2L20.7 16.2C20.4 18.1 18.5 19.1 17 18L14.8 16.4H9.2L7 18C5.5 19.1 3.6 18.1 3.3 16.2L2.8 12.2C2.5 9.6 4.3 7.5 6.5 7.5Z" fill="#2CA57B"/>
        <path d="M7.5 10V14M5.5 12H9.5" stroke="#FFFFFF" stroke-width="1.8" stroke-linecap="round"/>
        <circle cx="16.2" cy="10.8" r="1.1" fill="#FFFFFF"/>
        <circle cx="18.2" cy="12.8" r="1.1" fill="#FDE68A"/>
      </svg>
    `,
    home: `
      <svg class="${className}" viewBox="0 0 24 24" fill="currentColor">
        <path d="M11.3 2.9a1.1 1.1 0 0 1 1.4 0l8 6.8a1 1 0 0 1 .3.74V19.5a1.5 1.5 0 0 1-1.5 1.5h-4.7a.8.8 0 0 1-.8-.8v-4.7a1.5 1.5 0 0 0-1.5-1.5h-1a1.5 1.5 0 0 0-1.5 1.5v4.7a.8.8 0 0 1-.8.8H4.5A1.5 1.5 0 0 1 3 19.5v-9.06a1 1 0 0 1 .3-.74l8-6.8Z"/>
      </svg>
    `,
    chart: `
      <svg class="${className}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
        <path d="M3 3v18h18"/>
        <path d="m7 14 4-4 3 3 5-6"/>
      </svg>
    `,
    sectionChart: `
      <svg class="${className}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round">
        <path d="M4 19h16"/>
        <path d="M7 16v-4"/>
        <path d="M12 16V9"/>
        <path d="M17 16V5"/>
      </svg>
    `,
    sectionBook: `
      <svg class="${className}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
        <path d="M2 5.5A1.5 1.5 0 0 1 3.5 4H9a3 3 0 0 1 3 3v12.5a2 2 0 0 0-2-2H3.5A1.5 1.5 0 0 1 2 16V5.5Z"/>
        <path d="M22 5.5A1.5 1.5 0 0 0 20.5 4H15a3 3 0 0 0-3 3v12.5a2 2 0 0 1 2-2h6.5A1.5 1.5 0 0 0 22 16V5.5Z"/>
      </svg>
    `,
    settings: `
      <svg class="${className}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round">
        <circle cx="12" cy="12" r="3"/>
        <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9c.26.6.77 1.02 1.4 1.1H21a2 2 0 0 1 0 4h-.09c-.63.08-1.14.5-1.51 1Z"/>
      </svg>
    `,
    user: `
      <svg class="${className}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
        <path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"/>
        <circle cx="12" cy="7" r="4"/>
      </svg>
    `,
    close: `
      <svg class="${className}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
        <path d="M18 6 6 18M6 6l12 12"/>
      </svg>
    `,
  };

  return icons[name] || '';
}

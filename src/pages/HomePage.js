import {
  APP_INFO,
  STUDENT_PROFILE,
  ACTIVE_GAME_SESSION,
  ACTIVITY_STATS,
  MAIN_MENUS,
} from '../data/homeData.js';
import {
  DolanLogoSvg,
  StudentAvatarSvg,
  GamepadHeroSvg,
  getUiIcon,
} from '../components/Icons.js';

/**
 * Halaman Beranda Mobile DOLAN (Orang 1).
 * Menampilkan Header & Identitas Pengguna, Kartu Sesi Game Berlangsung,
 * Ringkasan Aktivitas, dan Menu Utama.
 */
export function createHomePage({
  unreadNotifications = 0,
<<<<<<< HEAD
  totalPoints = 940,
  rank = 2,
  studentName = STUDENT_PROFILE.name,
=======
>>>>>>> 97e9fbd38f14ba0babbf5e10a57cb6973fe46c80
  onOpenNotifications,
  onNavigate,
} = {}) {
  const page = document.createElement('section');
  page.className = 'home-page page-enter';
  page.setAttribute('aria-label', 'Beranda DOLAN');

  page.innerHTML = `
    <!-- A. Header & Identitas Pengguna -->
    <header class="home-header">
      <div class="brand-row">
        <div class="brand-left">
          <div class="brand-logo-badge">
            ${DolanLogoSvg({ className: 'brand-logo-svg' })}
          </div>
          <div class="brand-titles">
            <span class="brand-name">${APP_INFO.name}</span>
            <span class="brand-subtitle">${APP_INFO.shortSubtitle}</span>
          </div>
        </div>

        <button
          type="button"
          class="notif-bell-btn"
          data-action="open-notifications"
          aria-label="Buka notifikasi${unreadNotifications > 0 ? `, ${unreadNotifications} belum dibaca` : ''}"
        >
          ${getUiIcon('bell', 'notif-bell-svg')}
          ${
            unreadNotifications > 0
              ? '<span class="notif-badge-dot" aria-hidden="true"></span>'
              : ''
          }
        </button>
      </div>

      <button
        type="button"
        class="student-card"
        data-route="profil"
<<<<<<< HEAD
        aria-label="Buka profil ${studentName}, ${STUDENT_PROFILE.className}"
=======
        aria-label="Buka profil ${STUDENT_PROFILE.name}, ${STUDENT_PROFILE.className}"
>>>>>>> 97e9fbd38f14ba0babbf5e10a57cb6973fe46c80
      >
        <div class="student-avatar-wrap">
          ${StudentAvatarSvg()}
        </div>
        <div class="student-info">
<<<<<<< HEAD
          <strong class="student-name">${studentName}</strong>
=======
          <strong class="student-name">${STUDENT_PROFILE.name}</strong>
>>>>>>> 97e9fbd38f14ba0babbf5e10a57cb6973fe46c80
          <span class="student-class">${STUDENT_PROFILE.className}</span>
        </div>
        <span class="student-chevron" aria-hidden="true">
          ${getUiIcon('chevronRight', 'chevron-svg')}
        </span>
      </button>
    </header>

    <!-- B. Informasi Sesi Game Berlangsung -->
    <section class="hero-session-card" aria-label="Informasi Sesi Game Berlangsung">
      <div class="hero-session-glow" aria-hidden="true"></div>
      <div class="hero-session-top">
        <div class="hero-session-info">
          <div class="session-status-pill">
            <span class="live-dot" aria-hidden="true"></span>
            <span>${ACTIVE_GAME_SESSION.status}</span>
          </div>
          <h1 class="session-title">${ACTIVE_GAME_SESSION.title}</h1>
          <p class="session-subject">${ACTIVE_GAME_SESSION.subject} - ${ACTIVE_GAME_SESSION.chapter}</p>
          <div class="session-room">
            ${getUiIcon('users', 'session-room-icon')}
            <span>Room: <strong>${ACTIVE_GAME_SESSION.roomCode}</strong></span>
          </div>
        </div>

        <div class="hero-session-art" aria-hidden="true">
          ${GamepadHeroSvg()}
        </div>
      </div>

      <button
        type="button"
        class="join-session-btn"
        data-route="${ACTIVE_GAME_SESSION.targetRoute}"
      >
        <span>${ACTIVE_GAME_SESSION.ctaLabel}</span>
        ${getUiIcon('chevronRight', 'join-btn-chevron')}
      </button>
    </section>

    <!-- C. Ringkasan Aktivitas -->
    <section class="home-section" aria-labelledby="heading-aktivitas">
      <div class="section-header">
        <h2 id="heading-aktivitas" class="section-title">
          <span class="section-title-icon" aria-hidden="true">
            ${getUiIcon('sectionChart', 'section-icon-svg')}
          </span>
          <span>Ringkasan Aktivitas</span>
        </h2>
<<<<<<< HEAD
        <button type="button" class="section-link-btn" data-route="peringkat">
          <span>Lihat Peringkat</span>
=======
        <button type="button" class="section-link-btn" data-route="laporan">
          <span>Lihat Semua</span>
>>>>>>> 97e9fbd38f14ba0babbf5e10a57cb6973fe46c80
          ${getUiIcon('chevronRight', 'section-link-chevron')}
        </button>
      </div>

      <div class="stats-grid">
        ${ACTIVITY_STATS.map(
<<<<<<< HEAD
          (stat) => {
            const value = stat.id === 'total-soal'
              ? totalPoints.toLocaleString('id-ID')
              : stat.id === 'peringkat'
              ? `#${rank}`
              : stat.value;
            return `
=======
          (stat) => `
>>>>>>> 97e9fbd38f14ba0babbf5e10a57cb6973fe46c80
          <article class="stat-card stat-card--${stat.variant}">
            <div class="stat-icon-wrap" aria-hidden="true">
              ${getUiIcon(stat.icon, 'stat-icon-svg')}
            </div>
<<<<<<< HEAD
            <strong class="stat-value">${value}</strong>
            <span class="stat-label">${stat.label}</span>
          </article>
        `
          }
=======
            <strong class="stat-value">${stat.value}</strong>
            <span class="stat-label">${stat.label}</span>
          </article>
        `
>>>>>>> 97e9fbd38f14ba0babbf5e10a57cb6973fe46c80
        ).join('')}
      </div>
    </section>

    <!-- D. Menu Utama -->
    <section class="home-section" aria-labelledby="heading-menu-utama">
      <div class="section-header">
        <h2 id="heading-menu-utama" class="section-title">
          <span class="section-title-icon" aria-hidden="true">
            ${getUiIcon('sectionBook', 'section-icon-svg')}
          </span>
          <span>Menu Utama</span>
        </h2>
      </div>

      <div class="main-menu-grid">
        ${MAIN_MENUS.map(
          (menu) => `
          <button
            type="button"
            class="menu-card menu-card--${menu.variant}"
            data-route="${menu.targetRoute}"
          >
            <div class="menu-card-content">
              <span class="menu-card-icon" aria-hidden="true">
                ${getUiIcon(menu.icon, 'menu-icon-svg')}
              </span>
              <span class="menu-card-label">${menu.title}</span>
            </div>
            <span class="menu-card-chevron" aria-hidden="true">
              ${getUiIcon('chevronRight', 'chevron-svg')}
            </span>
          </button>
        `
        ).join('')}
      </div>
    </section>
  `;

  page.addEventListener('click', (event) => {
    const notifBtn = event.target.closest('[data-action="open-notifications"]');
    if (notifBtn) {
      onOpenNotifications?.();
      return;
    }

    const routeBtn = event.target.closest('[data-route]');
    if (routeBtn) {
      const targetRoute = routeBtn.getAttribute('data-route');
      onNavigate?.(targetRoute);
    }
  });

  return {
    element: page,
    updateNotificationBadge(count) {
      const btn = page.querySelector('[data-action="open-notifications"]');
      if (!btn) return;
      const existingDot = btn.querySelector('.notif-badge-dot');
      if (count > 0 && !existingDot) {
        const dot = document.createElement('span');
        dot.className = 'notif-badge-dot';
        dot.setAttribute('aria-hidden', 'true');
        btn.appendChild(dot);
      } else if (count === 0 && existingDot) {
        existingDot.remove();
      }
    },
  };
}

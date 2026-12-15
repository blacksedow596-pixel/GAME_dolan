import {
  APP_INFO,
  STUDENT_PROFILE,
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
  totalPoints = 940,
  rank = 2,
  accuracy = null,
  studentName = STUDENT_PROFILE.name,
<<<<<<< HEAD
=======
  studentClass = STUDENT_PROFILE.className,
>>>>>>> branch-lokal
  activeSessions = [],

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
        aria-label="Buka profil siswa"

      >
        <div class="student-avatar-wrap">
          ${StudentAvatarSvg()}
        </div>
        <div class="student-info">
          <strong class="student-name"></strong>

<<<<<<< HEAD
          <span class="student-class">${STUDENT_PROFILE.className}</span>
=======
          <span class="student-class"></span>
>>>>>>> branch-lokal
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
            <span class="live-dot" data-live-dot aria-hidden="true"></span>
            <span data-session-status></span>
          </div>
          <h1 class="session-title"></h1>
          <p class="session-subject"></p>
          <div class="session-room">
            ${getUiIcon('users', 'session-room-icon')}
            <span>Room: <strong data-session-room></strong></span>
          </div>
        </div>

        <div class="hero-session-art" aria-hidden="true">
          ${GamepadHeroSvg()}
        </div>
      </div>

      <div class="home-session-options" data-session-options hidden></div>

      <button
        type="button"
        class="join-session-btn"
        data-route="arena"
        data-room-code=""
      >
        <span data-session-cta></span>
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
        <button type="button" class="section-link-btn" data-route="peringkat">
          <span>Lihat Peringkat</span>

          ${getUiIcon('chevronRight', 'section-link-chevron')}
        </button>
      </div>

      <div class="stats-grid">
        ${ACTIVITY_STATS.map(
          (stat) => {
            const value = stat.id === 'total-soal'
              ? totalPoints.toLocaleString('id-ID')
              : stat.id === 'peringkat'
              ? `#${rank}`
              : stat.id === 'akurasi' && accuracy !== null && accuracy !== undefined
              ? `${accuracy}%`
              : stat.value;
            return `

          <article class="stat-card stat-card--${stat.variant}">
            <div class="stat-icon-wrap" aria-hidden="true">
              ${getUiIcon(stat.icon, 'stat-icon-svg')}
            </div>
            <strong class="stat-value">${value}</strong>
            <span class="stat-label">${stat.label}</span>
          </article>
        `
          }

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

  page.querySelector('.student-name').textContent = studentName;
<<<<<<< HEAD
  page.querySelector('.student-card').setAttribute(
    'aria-label',
    `Buka profil ${studentName}, ${STUDENT_PROFILE.className}`
=======
  page.querySelector('.student-class').textContent = studentClass;
  page.querySelector('.student-card').setAttribute(
    'aria-label',
    `Buka profil ${studentName}, ${studentClass}`
>>>>>>> branch-lokal
  );
  const renderAvailableSessions = (sessions = []) => {
    const [session, ...otherSessions] = sessions;
    const active = Boolean(session);
    page.querySelector('[data-live-dot]').hidden = !active;
    page.querySelector('[data-session-status]').textContent = active
      ? session.status === 'terjadwal' ? 'Sesi Terjadwal' : 'Sesi Game Berlangsung'
      : 'Belum ada sesi tersedia';
    page.querySelector('.session-title').textContent = session?.nama || 'Sesi belum tersedia';
    page.querySelector('.session-subject').textContent = session?.kuisJudul || 'Sesi akan tampil setelah guru membuat jadwal.';
    page.querySelector('[data-session-room]').textContent = session?.kodeRoom || '—';
    page.querySelector('[data-session-cta]').textContent = active
      ? 'Gabung Sesi'
      : 'Masukkan Kode Room';
    page.querySelector('.join-session-btn').dataset.roomCode = session?.kodeRoom || '';

    const sessionOptions = page.querySelector('[data-session-options]');
    sessionOptions.replaceChildren();
    sessionOptions.hidden = otherSessions.length === 0;
    if (otherSessions.length) {
      const heading = document.createElement('span');
      heading.className = 'home-session-options-heading';
      heading.textContent = 'Sesi lain untuk kelasmu';
      sessionOptions.appendChild(heading);
    }
    otherSessions.forEach((availableSession) => {
      const button = document.createElement('button');
      button.type = 'button';
      button.className = 'home-session-option';
      button.dataset.roomCode = availableSession.kodeRoom;

      const title = document.createElement('strong');
      title.textContent = availableSession.nama;
      const details = document.createElement('span');
      details.textContent = `${availableSession.kuisJudul} · Room ${availableSession.kodeRoom} · ${
        availableSession.status === 'berlangsung' ? 'Berlangsung' : 'Terjadwal'
      }`;
      button.append(title, details);
      sessionOptions.appendChild(button);
    });
  };
  renderAvailableSessions(activeSessions);

  page.addEventListener('click', (event) => {
    const notifBtn = event.target.closest('[data-action="open-notifications"]');
    if (notifBtn) {
      onOpenNotifications?.();
      return;
    }

    const sessionOption = event.target.closest('[data-room-code]:not(.join-session-btn)');
    if (sessionOption) {
      onNavigate?.('arena', sessionOption.dataset.roomCode);
      return;
    }

    const routeBtn = event.target.closest('[data-route]');
    if (routeBtn) {
      const targetRoute = routeBtn.getAttribute('data-route');
      onNavigate?.(
        targetRoute,
        routeBtn.hasAttribute('data-room-code') ? routeBtn.dataset.roomCode : undefined
      );
    }
  });

  return {
    element: page,
    updateAvailableSessions: renderAvailableSessions,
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

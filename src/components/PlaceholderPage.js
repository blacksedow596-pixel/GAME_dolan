import { PLACEHOLDER_ROUTES, ACTIVE_GAME_SESSION } from '../data/homeData.js';
import { getUiIcon } from './Icons.js';

/**
 * Halaman placeholder rapi untuk rute yang dikerjakan oleh Anggota 2, 3, dan 4.
 * Memastikan seluruh tombol & navigasi di Beranda berfungsi tanpa membuat ulang
 * halaman yang menjadi tanggung jawab anggota tim lainnya.
 */
export function createPlaceholderPage({ route, onBackHome } = {}) {
  const meta = PLACEHOLDER_ROUTES[route] || {
    title: 'Halaman Dalam Pengembangan',
    owner: 'Anggota Tim Lain',
    badge: 'Placeholder Navigasi',
    description: 'Halaman ini disiapkan untuk integrasi dengan anggota tim lain.',
    tone: 'sky',
  };

  const page = document.createElement('section');
  page.className = 'placeholder-page page-enter';
  page.setAttribute('aria-label', meta.title);

  const isArena = route === 'arena';

  page.innerHTML = `
    <header class="placeholder-header">
      <button type="button" class="back-pill-btn" data-back-home>
        ${getUiIcon('arrowLeft', 'back-pill-icon')}
        <span>Kembali ke Beranda</span>
      </button>
    </header>

    <div class="placeholder-card placeholder-card--${meta.tone}">
      <span class="placeholder-badge">${meta.badge}</span>
      <h1 class="placeholder-title">${meta.title}</h1>
      <p class="placeholder-desc">${meta.description}</p>

      ${
        isArena
          ? `
        <div class="placeholder-room-box">
          <span class="placeholder-room-label">Info Sesi Terpilih</span>
          <strong class="placeholder-room-value">
            ${ACTIVE_GAME_SESSION.title} • ${ACTIVE_GAME_SESSION.subject} (${ACTIVE_GAME_SESSION.chapter})
          </strong>
          <span class="placeholder-room-code">Kode Room: ${ACTIVE_GAME_SESSION.roomCode}</span>
        </div>
      `
          : ''
      }

      <div class="placeholder-footer-note">
        <span>Penanggung jawab: <strong>${meta.owner}</strong></span>
      </div>

      <button type="button" class="placeholder-home-cta" data-back-home>
        Kembali ke Beranda
      </button>
    </div>
  `;

  page.addEventListener('click', (event) => {
    if (event.target.closest('[data-back-home]')) {
      onBackHome?.();
    }
  });

  return page;
}

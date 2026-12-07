import { BOTTOM_NAV_ITEMS } from '../data/homeData.js';
import { getUiIcon } from './Icons.js';

/**
 * Komponen Navigasi Bawah Mobile (sticky/fixed).
<<<<<<< HEAD
 * Menu: Beranda, Latihan, Peringkat, Profil.
=======
 * Menu: Beranda, Laporan, Pengaturan, Profil.
>>>>>>> 97e9fbd38f14ba0babbf5e10a57cb6973fe46c80
 */
export function createBottomNav({ activeRoute = 'beranda', onNavigate } = {}) {
  const nav = document.createElement('nav');
  nav.className = 'bottom-nav';
  nav.setAttribute('aria-label', 'Navigasi Utama');

  const renderItems = (currentRoute) => {
    nav.innerHTML = BOTTOM_NAV_ITEMS.map((item) => {
      const isActive = item.id === currentRoute;
      return `
        <button
          type="button"
          class="bottom-nav-item ${isActive ? 'is-active' : ''}"
          data-nav-route="${item.id}"
          aria-current="${isActive ? 'page' : 'false'}"
        >
          <span class="bottom-nav-icon" aria-hidden="true">
            ${getUiIcon(item.icon, 'bottom-nav-svg')}
          </span>
          <span class="bottom-nav-label">${item.label}</span>
        </button>
      `;
    }).join('');
  };

  renderItems(activeRoute);

  nav.addEventListener('click', (event) => {
    const button = event.target.closest('[data-nav-route]');
    if (!button) return;
    const targetRoute = button.getAttribute('data-nav-route');
    if (typeof onNavigate === 'function') {
      onNavigate(targetRoute);
    }
  });

  return {
    element: nav,
    setActive(route) {
      renderItems(route);
    },
  };
}

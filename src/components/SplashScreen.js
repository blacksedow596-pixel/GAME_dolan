import { APP_INFO } from '../data/homeData.js';
import { DolanLogoSvg, SchoolBuildingSvg } from './Icons.js';

/**
 * Komponen Splash Screen DOLAN (Orang 1).
 * Menampilkan logo buku & topi wisuda, nama aplikasi, slogan, ilustrasi sekolah,
 * serta animasi loading bar halus sebelum otomatis berpindah ke halaman Beranda.
 */
export function createSplashScreen({ onComplete, durationMs = 2600 } = {}) {
  const section = document.createElement('section');
  section.className = 'splash-screen';
  section.setAttribute('aria-label', 'Layar Pembuka DOLAN');

  section.innerHTML = `
    <!-- Dekorasi lengkungan soft blue & soft orange -->
    <div class="splash-decor-top-left" aria-hidden="true">
      <svg viewBox="0 0 220 180" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M0 0H182C154 68 92 104 0 112V0Z" fill="#8BB9E8" fill-opacity="0.45" />
        <path d="M0 0H142C116 52 68 80 0 86V0Z" fill="#8BB9E8" fill-opacity="0.65" />
        <path d="M0 78C36 82 54 114 38 144C26 164 12 172 0 174V78Z" fill="#FBE6D9" />
        <path d="M0 92C24 96 36 118 25 138C17 152 8 158 0 160V92Z" fill="#F5C496" fill-opacity="0.6" />
      </svg>
    </div>

    <div class="splash-decor-dots" aria-hidden="true">
      ${Array.from({ length: 16 }, () => '<span></span>').join('')}
    </div>

    <div class="splash-decor-right-arc" aria-hidden="true"></div>

    <!-- Konten tengah Splash Screen -->
    <div class="splash-content">
      <div class="splash-logo-wrap">
        <!-- Kilauan bintang dekoratif -->
        <svg class="splash-sparkle splash-sparkle--left" viewBox="0 0 28 28" fill="none" aria-hidden="true">
          <path d="M14 2L16.6 11.4L26 14L16.6 16.6L14 26L11.4 16.6L2 14L11.4 11.4L14 2Z" fill="#F5A623" />
        </svg>
        <svg class="splash-sparkle splash-sparkle--right" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path d="M12 2L14.2 9.8L22 12L14.2 14.2L12 22L9.8 14.2L2 12L9.8 9.8L12 2Z" fill="#F7C242" />
        </svg>
        <span class="splash-sparkle-dot splash-sparkle-dot--1" aria-hidden="true"></span>
        <span class="splash-sparkle-dot splash-sparkle-dot--2" aria-hidden="true"></span>

        ${DolanLogoSvg({ className: 'splash-logo-svg' })}
      </div>

      <h1 class="splash-brand">${APP_INFO.name}</h1>
      <p class="splash-fullname">
        Digital Olah Logika<br />Ajar Nusantara
      </p>
      <p class="splash-slogan">${APP_INFO.slogan}</p>

      <div class="splash-loader" role="progressbar" aria-valuemin="0" aria-valuemax="100" aria-valuenow="0">
        <div class="splash-loader-track">
          <div class="splash-loader-fill" data-progress-fill></div>
        </div>
        <p class="splash-loading-text">${APP_INFO.loadingText}</p>
      </div>
    </div>

    <!-- Ilustrasi gedung sekolah di bagian bawah -->
    <div class="splash-school-wrap">
      ${SchoolBuildingSvg()}
    </div>
  `;

  const fillEl = section.querySelector('[data-progress-fill]');
  const progressBarEl = section.querySelector('[role="progressbar"]');
  let rafId = null;
  let exitTimer = null;
  let finished = false;

  const finishSplash = () => {
    if (finished) return;
    finished = true;
    section.classList.add('is-exiting');
    exitTimer = window.setTimeout(() => {
      if (typeof onComplete === 'function') {
        onComplete();
      }
    }, 380);
  };

  const startTime = performance.now();
  const tick = (now) => {
    const elapsed = now - startTime;
    const rawProgress = Math.min(elapsed / durationMs, 1);
    // Kurva easing agar loading terasa halus dan natural
    const eased = 1 - Math.pow(1 - rawProgress, 2.1);
    const percent = Math.round(eased * 100);

    if (fillEl) {
      fillEl.style.width = `${percent}%`;
    }
    if (progressBarEl) {
      progressBarEl.setAttribute('aria-valuenow', String(percent));
    }

    if (rawProgress < 1) {
      rafId = requestAnimationFrame(tick);
    } else {
      window.setTimeout(finishSplash, 220);
    }
  };

  rafId = requestAnimationFrame(tick);

  return {
    element: section,
    destroy() {
      if (rafId) cancelAnimationFrame(rafId);
      if (exitTimer) clearTimeout(exitTimer);
    },
  };
}

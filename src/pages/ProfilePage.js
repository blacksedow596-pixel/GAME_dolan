import { DolanLogoSvg, StudentAvatarSvg, getUiIcon } from '../components/Icons.js';
import { STUDENT_PROFILE } from '../data/homeData.js';
import { escapeHtml } from '../utils/html.js';

const PROFILE_MENU = [
  { id: 'history', label: 'Riwayat Latihan', icon: 'history', tone: 'blue' },
  { id: 'achievements', label: 'Prestasi Saya', icon: 'trophy', tone: 'gold' },
  { id: 'settings', label: 'Pengaturan Akun & Kelas', icon: 'settings', tone: 'purple' },
  { id: 'help', label: 'Bantuan & Panduan', icon: 'help', tone: 'mint' },
  { id: 'logout', label: 'Ganti Akun / Keluar', icon: 'logout', tone: 'coral' },
];

export function createProfilePage({
  name = STUDENT_PROFILE.name,
  studentClass = STUDENT_PROFILE.className,
  studentTeam = '',
  classCode = '',
  nis = '',
  totalPoints = 0,
  rank = 0,
  activity = {},
  apiStats = null,
  onNavigate,
  onSaveName,
  onSwitchAccount,
} = {}) {
  const week = activity.week || { completed: 12, studySeconds: 16200, correctAnswers: 92, totalAnswers: 100 };
  const month = activity.month || { completed: 38, studySeconds: 54720, correctAnswers: 374, totalAnswers: 420 };
  const classSummary = studentTeam
    ? `${escapeHtml(studentClass)} <span aria-hidden="true">•</span> Tim ${escapeHtml(studentTeam)}`
    : escapeHtml(studentClass);
  const page = document.createElement('section');
  page.className = 'profile-page page-enter';
  page.setAttribute('aria-label', 'Profil siswa');
  page.innerHTML = `
    <header class="profile-hero">
      <div class="profile-hero-copy">
        <h1>Profil</h1>
        <p>Kelola informasi dan<br>lihat aktivitas belajarmu di sini!</p>
      </div>
      <div class="profile-hero-art" aria-hidden="true">${DolanLogoSvg({ className: 'profile-graduation-art' })}</div>
      <span class="profile-spark profile-spark--one" aria-hidden="true">✦</span>
      <span class="profile-spark profile-spark--two" aria-hidden="true">✧</span>
      <span class="profile-spark profile-spark--three" aria-hidden="true">✦</span>
      <svg class="profile-hero-wave" viewBox="0 0 430 84" preserveAspectRatio="none" aria-hidden="true">
        <path d="M0 23c53 42 100 48 158 24 48-20 87-24 133-3 49 23 91 23 139 1v39H0V23Z" fill="#F7F9FD"/>
      </svg>
    </header>

    <div class="profile-page-content">
      <section class="profile-identity-card" aria-label="Informasi siswa">
        <div class="profile-avatar-wrap">
          ${StudentAvatarSvg()}
          <button type="button" class="profile-edit-button" data-action="edit" aria-label="Ubah nama profil">
            ${getUiIcon('pencil', 'profile-edit-icon')}
          </button>
        </div>
        <div class="profile-identity">
          <h2 class="profile-student-name"></h2>
          <p>Siswa <span aria-hidden="true">•</span> ${classSummary}</p>
          <div class="profile-badges">
            <span class="profile-badge profile-badge--rank">
              ${getUiIcon('trophy', 'profile-badge-icon')}
              <span>Peringkat <strong>#${rank}</strong></span>
            </span>
            <span class="profile-badge profile-badge--points">
              ${getUiIcon('star', 'profile-badge-icon')}
              <span>${totalPoints.toLocaleString('id-ID')} Poin</span>
            </span>
          </div>
        </div>
      </section>

      <section class="profile-activity-card" aria-labelledby="profile-activity-heading">
        <div class="profile-section-heading">
          <h2 id="profile-activity-heading">${getUiIcon('sectionChart', 'profile-heading-icon')}Ringkasan Aktivitas</h2>
          <label class="profile-period-select-wrap">
            <span class="sr-only">Periode aktivitas</span>
            <select class="profile-period-select" aria-label="Periode aktivitas">
              <option value="week">Minggu Ini</option>
              <option value="month">Bulan Ini</option>
            </select>
            <span aria-hidden="true">⌄</span>
          </label>
        </div>
        <div class="profile-activity-stats" aria-live="polite">
          ${renderActivityStats(week, apiStats)}
        </div>
      </section>

      <nav class="profile-menu-card" aria-label="Menu profil">
        ${PROFILE_MENU.map((item, index) => `
          <button type="button" class="profile-menu-row ${index === PROFILE_MENU.length - 1 ? 'is-logout' : ''}" data-profile-action="${item.id}">
            <span class="profile-menu-icon profile-menu-icon--${item.tone}">${getUiIcon(item.icon, 'profile-menu-svg')}</span>
            <span class="profile-menu-label">${item.label}</span>
            ${getUiIcon('chevronRight', 'profile-menu-chevron')}
          </button>
        `).join('')}
      </nav>
    </div>

    <div class="profile-modal-backdrop" hidden>
      <section class="profile-modal" role="dialog" aria-modal="true" aria-labelledby="profile-modal-title">
        <h2 id="profile-modal-title"></h2>
        <p class="profile-modal-description"></p>
        <form class="profile-edit-form" hidden>
          <label for="profile-name-input">Nama panggilan / tampilan</label>
          <input id="profile-name-input" name="name" type="text" maxlength="60" required>
          <p class="profile-form-error" role="alert" hidden>Nama tidak boleh kosong.</p>
          <div class="profile-modal-actions">
            <button type="button" data-action="close-modal">Batal</button>
            <button type="submit">Simpan</button>
          </div>
        </form>
        <form class="profile-account-form" hidden>
          <label for="profile-class-code-input">Kode Kelas</label>
          <input id="profile-class-code-input" name="code" type="text" autocomplete="off" placeholder="Contoh: KLS-7Q2" required>
          <label for="profile-nis-input">NIS Siswa</label>
          <input id="profile-nis-input" name="nis" type="text" autocomplete="off" placeholder="Contoh: 20261040" required>
          <p class="profile-form-error profile-account-error" role="alert" hidden></p>
          <div class="profile-modal-actions">
            <button type="button" data-action="close-modal">Batal</button>
            <button type="submit" class="profile-account-submit">Masuk Kelas</button>
          </div>
        </form>
        <div class="profile-message-actions" hidden>
          <button type="button" data-action="close-modal">Mengerti</button>
        </div>
      </section>
    </div>
    <div class="profile-page-waves" aria-hidden="true">
      <svg viewBox="0 0 430 84" preserveAspectRatio="none">
        <path d="M0 44c52-25 87-22 132 3 42-31 89-31 131 0 43-26 99-26 167-1v38H0V44Z" fill="#DCEBFB"/>
        <path d="M0 63c51-24 100-20 143 1 49-20 96-15 141 4 44-20 93-17 146-1v17H0V63Z" fill="#BCD8F5"/>
      </svg>
    </div>
  `;

  const nameHeading = page.querySelector('.profile-student-name');
  const modal = page.querySelector('.profile-modal-backdrop');
  const modalTitle = page.querySelector('#profile-modal-title');
  const modalDescription = page.querySelector('.profile-modal-description');
  const editForm = page.querySelector('.profile-edit-form');
  const accountForm = page.querySelector('.profile-account-form');
  const classCodeInput = page.querySelector('#profile-class-code-input');
  const nisInput = page.querySelector('#profile-nis-input');
  const accountError = page.querySelector('.profile-account-error');
  const accountSubmit = page.querySelector('.profile-account-submit');
  const messageActions = page.querySelector('.profile-message-actions');
  const nameInput = page.querySelector('#profile-name-input');
  const formError = page.querySelector('.profile-form-error');

  const closeModal = () => {
    modal.hidden = true;
    page.querySelector('[data-action="edit"]')?.focus();
  };
  const showMessage = (title, message) => {
    modalTitle.textContent = title;
    modalDescription.textContent = message;
    editForm.hidden = true;
    accountForm.hidden = true;
    messageActions.hidden = false;
    modal.hidden = false;
    messageActions.querySelector('button').focus();
  };
  const showEditForm = () => {
    modalTitle.textContent = 'Ubah Nama Tampilan';
    modalDescription.textContent = 'Perbarui nama panggilan yang ditampilkan di aplikasi. Kamu juga bisa mengatur kelas & preferensi di Pengaturan Akun.';
    editForm.hidden = false;
    accountForm.hidden = true;
    messageActions.hidden = true;
    nameInput.value = nameHeading.textContent;
    formError.hidden = true;
    modal.hidden = false;
    nameInput.focus();
  };
  const showAccountForm = () => {
    modalTitle.textContent = 'Ganti Akun / Kelas';
    modalDescription.textContent = 'Masukkan Kode Kelas dan NIS yang terdaftar di API. Kamu tidak dapat masuk ke kelas yang bukan kelasmu.';
    editForm.hidden = true;
    accountForm.hidden = false;
    messageActions.hidden = true;
    classCodeInput.value = classCode;
    nisInput.value = nis;
    accountError.hidden = true;
    accountError.textContent = '';
    modal.hidden = false;
    classCodeInput.focus();
  };
  const renderName = (value) => {
    nameHeading.textContent = value;
  };
  renderName(name);
  page.querySelector('.profile-period-select').addEventListener('change', (event) => {
    page.querySelector('.profile-activity-stats').innerHTML = renderActivityStats(
      event.target.value === 'month' ? month : week,
      apiStats
    );
  });
  editForm.addEventListener('submit', (event) => {
    event.preventDefault();
    const updatedName = nameInput.value.trim();
    if (!updatedName) {
      formError.hidden = false;
      nameInput.focus();
      return;
    }
    closeModal();
    onSaveName?.(updatedName);
  });
  accountForm.addEventListener('submit', async (event) => {
    event.preventDefault();
    const nextCode = classCodeInput.value.trim();
    const nextNis = nisInput.value.trim();
    if (!nextCode || !nextNis) {
      accountError.textContent = 'Kode Kelas dan NIS wajib diisi.';
      accountError.hidden = false;
      return;
    }
    accountError.hidden = true;
    accountSubmit.disabled = true;
    accountSubmit.textContent = 'Memeriksa...';
    try {
      await onSwitchAccount?.({ code: nextCode, nis: nextNis });
      closeModal();
    } catch (error) {
      accountError.textContent = error.message || 'Gagal masuk ke kelas tersebut.';
      accountError.hidden = false;
    } finally {
      accountSubmit.disabled = false;
      accountSubmit.textContent = 'Masuk Kelas';
    }
  });
  page.addEventListener('click', (event) => {
    if (event.target === modal || event.target.closest('[data-action="close-modal"]')) {
      closeModal();
      return;
    }
    if (event.target.closest('[data-action="edit"]')) {
      showEditForm();
      return;
    }
    const action = event.target.closest('[data-profile-action]')?.dataset.profileAction;
    if (action === 'history') onNavigate?.('latihan');
    if (action === 'achievements') onNavigate?.('peringkat');
    if (action === 'settings') onNavigate?.('pengaturan');
    if (action === 'help') {
      showMessage('Bantuan & Panduan', 'Gunakan tab Latihan untuk mengerjakan soal dari Bank Soal API, menu Sesi Game untuk ASALink Arena, dan Pengaturan Akun & Kelas untuk mengganti nama, akun/kelas, atau preferensi belajar.');
    }
    if (action === 'logout') {
      showAccountForm();
    }
  });

  return { element: page };
}

function renderActivityStats(activity, apiStats = null) {
  if (apiStats) {
    const completed = Number(apiStats.latihanSelesai ?? activity.completed ?? 0);
    const totalAnswered = Number(apiStats.jumlahJawaban ?? 0);
    const accuracy = Number(apiStats.akurasi ?? 0);
    return `
      <article class="profile-stat">
        <span class="profile-stat-icon profile-stat-icon--blue">${getUiIcon('checkCircle', 'profile-stat-svg')}</span>
        <strong>${completed}</strong>
        <span>Latihan Selesai</span>
      </article>
      <article class="profile-stat">
        <span class="profile-stat-icon profile-stat-icon--purple">${getUiIcon('clock', 'profile-stat-svg')}</span>
        <strong>${totalAnswered}</strong>
        <span>Soal Dijawab</span>
      </article>
      <article class="profile-stat">
        <span class="profile-stat-icon profile-stat-icon--mint">${getUiIcon('target', 'profile-stat-svg')}</span>
        <strong>${accuracy}%</strong>
        <span>Akurasi</span>
      </article>
    `;
  }
  const hours = (activity.studySeconds / 3600).toFixed(1);
  const accuracy = activity.totalAnswers
    ? Math.round((activity.correctAnswers / activity.totalAnswers) * 100)
    : 0;
  return `
    <article class="profile-stat">
      <span class="profile-stat-icon profile-stat-icon--blue">${getUiIcon('checkCircle', 'profile-stat-svg')}</span>
      <strong>${activity.completed}</strong>
      <span>Latihan Selesai</span>
    </article>
    <article class="profile-stat">
      <span class="profile-stat-icon profile-stat-icon--purple">${getUiIcon('clock', 'profile-stat-svg')}</span>
      <strong>${hours} jam</strong>
      <span>Waktu Belajar</span>
    </article>
    <article class="profile-stat">
      <span class="profile-stat-icon profile-stat-icon--mint">${getUiIcon('target', 'profile-stat-svg')}</span>
      <strong>${accuracy}%</strong>
      <span>Akurasi</span>
    </article>
  `;
}

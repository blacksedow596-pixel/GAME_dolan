import { getUiIcon } from '../components/Icons.js';
import { escapeHtml } from '../utils/html.js';

export function createSettingsPage({
  studentName = '',
  apiStudentName = '',
  studentClass = '',
  studentTeam = '',
  classCode = '',
  nis = '',
  apiUrl = 'http://localhost:3000',
  preferences = {},
  onBack,
  onSaveName,
  onResetName,
  onSwitchAccount,
  onUpdatePreferences,
  onSyncApi,
  onResetPreferences,
} = {}) {
  const prefs = {
    autoSync: true,
    showArenaResultTimer: true,
    confirmBeforeExit: true,
    soundEffects: true,
    ...preferences,
  };

  const page = document.createElement('section');
  page.className = 'settings-page page-enter';
  page.setAttribute('aria-label', 'Pengaturan Akun dan Aplikasi');
  page.innerHTML = `
    <header class="settings-header">
      <button type="button" class="settings-back-btn" data-action="back" aria-label="Kembali ke profil">
        ${getUiIcon('arrowLeft', 'settings-back-svg')}
      </button>
      <div class="settings-header-copy">
        <h1>Pengaturan</h1>
        <p>Kelola nama, kelas akun API, dan preferensi belajarmu.</p>
      </div>
    </header>

    <div class="settings-content">
      <section class="settings-card" aria-labelledby="settings-identity-heading">
        <div class="settings-card-head">
          <h2 id="settings-identity-heading">Identitas & Nama Tampilan</h2>
          <span class="settings-pill">Tersimpan Lokal</span>
        </div>
        <form class="settings-form" data-form="name">
          <label for="settings-name-input">Nama Panggilan / Tampilan</label>
          <input
            id="settings-name-input"
            name="displayName"
            type="text"
            maxlength="60"
            value="${escapeHtml(studentName)}"
            placeholder="Masukkan nama tampilan"
            required
          />
          <p class="settings-hint">Nama ini ditampilkan di Beranda, Profil, Peringkat, dan sebagai nama default di ASALink Arena.</p>
          <p class="settings-status" data-status="name" role="status" aria-live="polite" hidden></p>
          <div class="settings-form-actions">
            ${apiStudentName ? `
              <button type="button" class="settings-btn settings-btn--ghost" data-action="reset-name">
                Pakai Nama API (${escapeHtml(apiStudentName)})
              </button>
            ` : ''}
            <button type="submit" class="settings-btn settings-btn--primary">Simpan Nama</button>
          </div>
        </form>
      </section>

      <section class="settings-card" aria-labelledby="settings-class-heading">
        <div class="settings-card-head">
          <h2 id="settings-class-heading">Kelas & Akun Siswa (API)</h2>
          <span class="settings-pill settings-pill--blue">${escapeHtml(studentClass || 'Belum terhubung')}</span>
        </div>
        <div class="settings-meta-grid">
          <div>
            <span>Nama Resmi API</span>
            <strong>${escapeHtml(apiStudentName || '—')}</strong>
          </div>
          <div>
            <span>Kelas Aktif</span>
            <strong>${escapeHtml(studentClass || '—')}</strong>
          </div>
          <div>
            <span>Tim</span>
            <strong>${escapeHtml(studentTeam ? `Tim ${studentTeam}` : '—')}</strong>
          </div>
          <div>
            <span>Kode / NIS Aktif</span>
            <strong>${escapeHtml(classCode || '—')} · ${escapeHtml(nis || '—')}</strong>
          </div>
        </div>
        <p class="settings-hint">
          Kelas ditentukan oleh akun siswa di backend API. Kamu tidak bisa masuk ke kelas yang bukan kelasmu—masukkan Kode Kelas dan NIS yang cocok untuk berganti akun/kelas.
        </p>
        <form class="settings-form" data-form="account">
          <div class="settings-field-row">
            <div>
              <label for="settings-class-code">Kode Kelas</label>
              <input
                id="settings-class-code"
                name="code"
                type="text"
                autocomplete="off"
                value="${escapeHtml(classCode)}"
                placeholder="Contoh: KLS-7Q2"
                required
              />
            </div>
            <div>
              <label for="settings-nis">NIS Siswa</label>
              <input
                id="settings-nis"
                name="nis"
                type="text"
                autocomplete="off"
                value="${escapeHtml(nis)}"
                placeholder="Contoh: 20261040"
                required
              />
            </div>
          </div>
          <p class="settings-status" data-status="account" role="status" aria-live="polite" hidden></p>
          <div class="settings-form-actions">
            <button type="button" class="settings-btn settings-btn--ghost" data-action="sync-api">
              Sinkronkan Ulang
            </button>
            <button type="submit" class="settings-btn settings-btn--primary" data-account-submit>
              Ganti Akun / Kelas
            </button>
          </div>
        </form>
      </section>

      <section class="settings-card" aria-labelledby="settings-prefs-heading">
        <div class="settings-card-head">
          <h2 id="settings-prefs-heading">Preferensi Belajar & Arena</h2>
        </div>
        <div class="settings-toggle-list">
          <label class="settings-toggle-row">
            <span>
              <strong>Sinkronisasi Otomatis Bank Soal & Sesi</strong>
              <small>Muat ulang daftar latihan & sesi aktif secara berkala dari API.</small>
            </span>
            <input type="checkbox" data-pref="autoSync" ${prefs.autoSync ? 'checked' : ''} />
          </label>
          <label class="settings-toggle-row">
            <span>
              <strong>Timer Sinkron di Hasil Arena</strong>
              <small>Tetap tampilkan sisa waktu soal & status guru di halaman benar/salah.</small>
            </span>
            <input type="checkbox" data-pref="showArenaResultTimer" ${prefs.showArenaResultTimer ? 'checked' : ''} />
          </label>
          <label class="settings-toggle-row">
            <span>
              <strong>Konfirmasi Keluar Kuis / Arena</strong>
              <small>Tampilkan konfirmasi saat menekan kembali ketika sedang menjawab soal.</small>
            </span>
            <input type="checkbox" data-pref="confirmBeforeExit" ${prefs.confirmBeforeExit ? 'checked' : ''} />
          </label>
          <label class="settings-toggle-row">
            <span>
              <strong>Efek Suara Umpan Balik</strong>
              <small>Bunyi singkat saat jawaban benar atau salah pada kuis dan arena.</small>
            </span>
            <input type="checkbox" data-pref="soundEffects" ${prefs.soundEffects ? 'checked' : ''} />
          </label>
        </div>
      </section>

      <section class="settings-card settings-card--compact" aria-labelledby="settings-other-heading">
        <div class="settings-card-head">
          <h2 id="settings-other-heading">Informasi & Reset</h2>
        </div>
        <p class="settings-hint">Endpoint API aktif: <code>${escapeHtml(apiUrl)}</code></p>
        <p class="settings-status" data-status="other" role="status" aria-live="polite" hidden></p>
        <div class="settings-form-actions">
          <button type="button" class="settings-btn settings-btn--danger" data-action="reset-prefs">
            Reset Pengaturan Lokal
          </button>
        </div>
      </section>
    </div>
  `;

  const setStatus = (key, message, isError = false) => {
    const el = page.querySelector(`[data-status="${key}"]`);
    if (!el) return;
    el.textContent = message;
    el.className = `settings-status${isError ? ' is-error' : ' is-success'}`;
    el.hidden = !message;
  };

  page.querySelector('[data-form="name"]').addEventListener('submit', (event) => {
    event.preventDefault();
    const input = page.querySelector('#settings-name-input');
    const nextName = input.value.trim();
    if (!nextName) {
      setStatus('name', 'Nama tampilan tidak boleh kosong.', true);
      input.focus();
      return;
    }
    onSaveName?.(nextName);
    setStatus('name', `Nama tampilan diperbarui menjadi "${nextName}".`);
  });

  page.querySelector('[data-form="account"]').addEventListener('submit', async (event) => {
    event.preventDefault();
    const codeInput = page.querySelector('#settings-class-code');
    const nisInput = page.querySelector('#settings-nis');
    const submitBtn = page.querySelector('[data-account-submit]');
    const code = codeInput.value.trim();
    const nextNis = nisInput.value.trim();
    if (!code || !nextNis) {
      setStatus('account', 'Kode Kelas dan NIS wajib diisi.', true);
      return;
    }

    submitBtn.disabled = true;
    submitBtn.textContent = 'Memeriksa kelas...';
    setStatus('account', '');
    try {
      const switched = await onSwitchAccount?.({ code, nis: nextNis });
      setStatus(
        'account',
        `Berhasil terhubung ke ${switched?.kelas || 'kelas'} sebagai ${switched?.nama || nextNis}.`
      );
    } catch (error) {
      setStatus('account', error.message || 'Gagal masuk ke kelas tersebut.', true);
    } finally {
      submitBtn.disabled = false;
      submitBtn.textContent = 'Ganti Akun / Kelas';
    }
  });

  page.addEventListener('change', (event) => {
    const toggle = event.target.closest('[data-pref]');
    if (!toggle) return;
    const key = toggle.dataset.pref;
    prefs[key] = Boolean(toggle.checked);
    onUpdatePreferences?.({ ...prefs });
  });

  page.addEventListener('click', async (event) => {
    const action = event.target.closest('[data-action]')?.dataset.action;
    if (action === 'back') {
      onBack?.();
    } else if (action === 'reset-name') {
      onResetName?.();
      if (apiStudentName) {
        page.querySelector('#settings-name-input').value = apiStudentName;
      }
      setStatus('name', 'Nama dikembalikan mengikuti nama resmi dari API.');
    } else if (action === 'sync-api') {
      const btn = event.target.closest('[data-action="sync-api"]');
      btn.disabled = true;
      btn.textContent = 'Menyinkronkan...';
      try {
        await onSyncApi?.();
        setStatus('account', 'Data siswa, kelas, dan bank soal berhasil disinkronkan.');
      } catch (error) {
        setStatus('account', error.message || 'Gagal menyinkronkan data dari API.', true);
      } finally {
        btn.disabled = false;
        btn.textContent = 'Sinkronkan Ulang';
      }
    } else if (action === 'reset-prefs') {
      onResetPreferences?.();
      setStatus('other', 'Pengaturan lokal dikembalikan ke default.');
    }
  });

  return { element: page };
}

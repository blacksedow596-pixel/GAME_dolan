import { DolanLogoSvg, getUiIcon } from '../components/Icons.js';

export function createArenaPage({
  onBack,
  onJoinRoom,
  onStartQuiz,
  initialRoomCode = '',
  initialPlayerName = '',
} = {}) {
  const page = document.createElement('section');
  page.className = 'arena-page page-enter';
  page.setAttribute('aria-label', 'Masuk Arena Permainan');

  page.innerHTML = `
    <button type="button" class="arena-back-btn" data-action="back" aria-label="Kembali ke beranda">
      ${getUiIcon('arrowLeft', 'arena-back-svg')}
    </button>
    <div class="arena-decoration arena-decoration--top" aria-hidden="true"></div>
    <div class="arena-decoration arena-decoration--star arena-decoration--star-left" aria-hidden="true">&#10022;</div>
    <div class="arena-decoration arena-decoration--star arena-decoration--star-right" aria-hidden="true">&#10022;</div>

    <div class="arena-content">
      <header class="arena-brand">
        <div class="arena-logo-badge" aria-hidden="true">
          ${DolanLogoSvg({ className: 'arena-logo-svg' })}
        </div>
        <h1>ASALink <span>Arena</span></h1>
        <p>Masukkan kode room untuk bergabung dalam permainan</p>
      </header>

      <form class="arena-form" novalidate>
        <div class="arena-field">
          <label for="room-code">Kode Room</label>
          <div class="arena-input-wrap">
            <span class="arena-input-icon" aria-hidden="true">
              ${getUiIcon('users', 'arena-field-svg')}
            </span>
            <input
              id="room-code"
              name="roomCode"
              type="text"
              inputmode="numeric"
              autocomplete="off"
              placeholder="Contoh: 482 913"
              aria-describedby="arena-error"
            />
          </div>
        </div>

        <div class="arena-field">
          <label for="player-name">Nama Panggilan</label>
          <div class="arena-input-wrap">
            <span class="arena-input-icon" aria-hidden="true">
              ${getUiIcon('user', 'arena-field-svg')}
            </span>
            <input
              id="player-name"
              name="playerName"
              type="text"
              autocomplete="nickname"
              placeholder="Contoh: Raka"
              aria-describedby="arena-error"
            />
          </div>
        </div>

        <p class="arena-error" id="arena-error" role="alert" aria-live="polite"></p>

        <button type="submit" class="arena-submit-btn">
          <span>Masuk Arena</span>
          <span class="arena-submit-icon" aria-hidden="true">${loginIcon()}</span>
        </button>
      </form>

      <div class="arena-divider" aria-hidden="true">
        <span></span>
        <b>atau</b>
        <span></span>
      </div>

      <button type="button" class="arena-qr-btn" data-action="scan-qr">
        <span class="arena-qr-icon" aria-hidden="true">${qrIcon()}</span>
        <span>Pindai QR Code</span>
      </button>
    </div>

    <div class="arena-waves" aria-hidden="true">
      <svg viewBox="0 0 430 130" preserveAspectRatio="none">
        <path d="M0 53C72 15 144 23 207 62C278 105 348 86 430 40V130H0V53Z" fill="#789fd1" fill-opacity=".72"/>
        <path d="M0 79C82 46 150 65 218 92C291 121 355 104 430 73V130H0V79Z" fill="#203b60"/>
      </svg>
    </div>

    <div class="arena-camera-modal" hidden>
      <div class="arena-camera-card">
        <div class="arena-camera-header">
          <strong>Pindai QR Code</strong>
          <button type="button" class="arena-camera-close" data-action="close-camera" aria-label="Tutup kamera">${getUiIcon('close', 'arena-camera-close-svg')}</button>
        </div>
        <div class="arena-camera-view">
          <video muted playsinline></video>
          <div class="arena-scan-frame" aria-hidden="true"></div>
        </div>
        <p class="arena-camera-status" aria-live="polite">Arahkan kamera ke QR Code room</p>
      </div>
    </div>
  `;

  const form = page.querySelector('.arena-form');
  const roomInput = page.querySelector('#room-code');
  const nameInput = page.querySelector('#player-name');
  const error = page.querySelector('.arena-error');
  const submitBtn = page.querySelector('.arena-submit-btn');
  const modal = page.querySelector('.arena-camera-modal');
  roomInput.value = initialRoomCode;
  nameInput.value = initialPlayerName;
  let stream = null;
  let scanTimer = null;
  let joinTimer = null;

  const showError = (message) => {
    error.textContent = message;
    if (!message) error.className = 'arena-error';
  };

  roomInput.addEventListener('input', () => {
    if (roomInput.value.trim()) roomInput.closest('.arena-input-wrap').classList.remove('is-invalid');
    if (error.textContent) showError('');
  });

  nameInput.addEventListener('input', () => {
    if (nameInput.value.trim()) nameInput.closest('.arena-input-wrap').classList.remove('is-invalid');
    if (error.textContent) showError('');
  });

  form.addEventListener('submit', async (event) => {
    event.preventDefault();
    const roomCode = roomInput.value.trim().replace(/\s/g, '');
    const playerName = nameInput.value.trim();
    roomInput.value = roomCode;

    const validRoomCode = /^\d{6}$/.test(roomCode);
    roomInput.closest('.arena-input-wrap').classList.toggle('is-invalid', !validRoomCode);
    nameInput.closest('.arena-input-wrap').classList.toggle('is-invalid', !playerName);

    if (!validRoomCode && !playerName) {
      showError('Kode room dan nama panggilan wajib diisi.');
    } else if (!validRoomCode) {
      showError(roomCode ? 'Kode room harus 6 digit angka.' : 'Kode room belum diisi.');
      roomInput.focus();
    } else if (!playerName) {
      showError('Nama panggilan belum diisi.');
      nameInput.focus();
    } else {
      submitBtn.disabled = true;
      submitBtn.querySelector('span').textContent = 'Memeriksa kode room...';
      showError('');
      try {
        const joined = await onJoinRoom?.({ roomCode, playerName });
        if (!joined) throw new Error('Sesi tidak dapat dimuat.');
        showError(`Berhasil bergabung ke ${joined.sesi.nama}.`);
        error.className = 'arena-error is-success';
        if (joinTimer) window.clearTimeout(joinTimer);
        joinTimer = window.setTimeout(
          () => onStartQuiz?.({ playerName, ...joined }),
          450
        );
      } catch (joinError) {
        showError(joinError.message || 'Tidak dapat bergabung ke sesi.');
        submitBtn.disabled = false;
        submitBtn.querySelector('span').textContent = 'Masuk Arena';
      }
    }
  });

  const closeCamera = () => {
    if (scanTimer) window.clearInterval(scanTimer);
    scanTimer = null;
    if (stream) {
      stream.getTracks().forEach((track) => track.stop());
      stream = null;
    }
    modal.hidden = true;
  };

  const openCamera = async () => {
    const video = modal.querySelector('video');
    const status = modal.querySelector('.arena-camera-status');
    modal.hidden = false;

    if (!navigator.mediaDevices?.getUserMedia) {
      status.textContent = 'Kamera tidak tersedia pada perangkat ini.';
      return;
    }

    try {
      stream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: { ideal: 'environment' } },
        audio: false,
      });
      video.srcObject = stream;
      await video.play();

      if ('BarcodeDetector' in window) {
        const detector = new window.BarcodeDetector({ formats: ['qr_code'] });
        scanTimer = window.setInterval(async () => {
          try {
            const codes = await detector.detect(video);
            if (codes.length) {
              roomInput.value = codes[0].rawValue;
              roomInput.closest('.arena-input-wrap').classList.remove('is-invalid');
              showError('');
              closeCamera();
            }
          } catch {
            // Kamera tetap aktif jika satu frame QR belum terbaca.
          }
        }, 500);
      } else {
        status.textContent = 'Kamera aktif. Arahkan QR Code ke bingkai pemindaian.';
      }
    } catch {
      status.textContent = 'Izin kamera ditolak atau kamera tidak dapat dibuka.';
    }
  };

  page.addEventListener('click', (event) => {
    const action = event.target.closest('[data-action]')?.dataset.action;
    if (action === 'back') onBack?.();
    if (action === 'scan-qr') openCamera();
    if (action === 'close-camera') closeCamera();
  });

  return {
    element: page,
    destroy() {
      if (joinTimer) window.clearTimeout(joinTimer);
      closeCamera();
    },
  };
}

function loginIcon() {
  return `
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
      <path d="M10 17l5-5-5-5"/>
      <path d="M15 12H3"/>
      <path d="M14 3h4a3 3 0 0 1 3 3v12a3 3 0 0 1-3 3h-4"/>
    </svg>
  `;
}

function qrIcon() {
  return `
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round">
      <path d="M4 8V5a1 1 0 0 1 1-1h3M16 4h3a1 1 0 0 1 1 1v3M20 16v3a1 1 0 0 1-1 1h-3M8 20H5a1 1 0 0 1-1-1v-3"/>
      <rect x="7" y="7" width="3" height="3" rx=".5"/>
      <rect x="14" y="7" width="3" height="3" rx=".5"/>
      <rect x="7" y="14" width="3" height="3" rx=".5"/>
      <path d="M14 14h3v3h-3zM17 17h3v3M14 20v-3"/>
    </svg>
  `;
}

import { getUiIcon } from './Icons.js';

/**
 * Panel notifikasi mobile (bottom-sheet) saat ikon lonceng diklik.
 */
export function createNotificationSheet({
  notifications = [],
  onClose,
  onMarkAllRead,
  onSelectNotification,
} = {}) {
  const overlay = document.createElement('div');
  overlay.className = 'sheet-overlay';
  overlay.setAttribute('role', 'dialog');
  overlay.setAttribute('aria-modal', 'true');
  overlay.setAttribute('aria-label', 'Notifikasi');

  const unreadCount = notifications.filter((item) => item.unread).length;

  overlay.innerHTML = `
    <div class="sheet-card">
      <div class="sheet-handle" aria-hidden="true"></div>
      <div class="sheet-header">
        <div>
          <h2 class="sheet-title">Notifikasi</h2>
          <p class="sheet-subtitle">
            ${unreadCount > 0 ? `${unreadCount} pemberitahuan belum dibaca` : 'Semua pemberitahuan sudah dibaca'}
          </p>
        </div>
        <div class="sheet-actions">
          ${
            unreadCount > 0
              ? `<button type="button" class="sheet-mark-read" data-mark-read>Tandai Dibaca</button>`
              : ''
          }
          <button type="button" class="sheet-close-btn" data-close-sheet aria-label="Tutup notifikasi">
            ${getUiIcon('close', 'sheet-close-icon')}
          </button>
        </div>
      </div>

      <div class="sheet-list">
        ${notifications
          .map(
            (item) => `
          <button
            type="button"
            class="notif-item notif-item--${item.tone} ${item.unread ? 'is-unread' : ''}"
            data-notif-id="${item.id}"
          >
            <span class="notif-dot" aria-hidden="true"></span>
            <span class="notif-body">
              <span class="notif-row">
                <strong class="notif-item-title">${item.title}</strong>
                <span class="notif-time">${item.time}</span>
              </span>
              <span class="notif-message">${item.message}</span>
            </span>
          </button>
        `
          )
          .join('')}
      </div>
    </div>
  `;

  overlay.addEventListener('click', (event) => {
    if (event.target === overlay || event.target.closest('[data-close-sheet]')) {
      onClose?.();
      return;
    }

    if (event.target.closest('[data-mark-read]')) {
      onMarkAllRead?.();
      return;
    }

    const notifBtn = event.target.closest('[data-notif-id]');
    if (notifBtn) {
      onSelectNotification?.(notifBtn.getAttribute('data-notif-id'));
    }
  });

  return overlay;
}

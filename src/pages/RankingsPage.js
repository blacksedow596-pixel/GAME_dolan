import { getUiIcon } from '../components/Icons.js';
import { LEADERBOARD_PEERS } from '../data/exercises.js';
import { STUDENT_PROFILE } from '../data/homeData.js';

export function createRankingsPage({
  totalPoints = 0,
  exercise = null,
  exercisePoints = 0,
  studentName = STUDENT_PROFILE.name,
  studentClass = STUDENT_PROFILE.className,
  onBackToExercises,
} = {}) {
  const displayClass = studentClass.replace(/^Kelas\s+/i, '');
  const page = document.createElement('section');
  page.className = 'rankings-page page-enter';
  page.setAttribute('aria-label', exercise ? `Leaderboard ${exercise.title}` : 'Peringkat siswa');

  const rows = [
    ...LEADERBOARD_PEERS.map((player, index) => ({
      ...player,
      points: exercise ? exercise.leaderboardScores[index] ?? 0 : player.points,
      isCurrentUser: false,
    })),
    {
      name: `${studentName} (Kamu)`,
      initials: studentName.split(' ').map((part) => part[0]).join('').slice(0, 2).toUpperCase(),
      className: displayClass,
      points: exercise ? exercisePoints : totalPoints,
      movement: '↑ 1',
      isCurrentUser: true,
    },
  ].sort((a, b) => b.points - a.points);

  const currentRank = rows.findIndex((player) => player.isCurrentUser) + 1;
  const nextPlayer = rows[currentRank - 2];
  const pointsToNext = nextPlayer ? Math.max(0, nextPlayer.points - rows[currentRank - 1].points) : 0;
  const leaderboardRows = rows.slice(3).map((player, index) => {
    const rank = index + 4;
    return `
      <li class="ranking-row ${player.isCurrentUser ? 'is-current-user' : ''}">
        <span class="ranking-number">${rank}</span>
        <span class="ranking-avatar ranking-avatar--${rank % 4}">${player.initials}</span>
        <span class="ranking-player">
          <strong>${player.name}</strong>
          <small>${player.className}</small>
        </span>
        <span class="ranking-movement ${player.movement?.startsWith('↑') ? 'is-up' : player.movement?.startsWith('↓') ? 'is-down' : 'is-neutral'}">${player.movement || '—'}</span>
        <strong class="ranking-points">${player.points.toLocaleString('id-ID')} <small>poin</small></strong>
      </li>
    `;
  }).join('');

  page.innerHTML = `
    <header class="ranking-page-top">
      <button type="button" class="ranking-back-icon" data-back aria-label="Kembali">
        ${getUiIcon('arrowLeft', 'learning-header-icon')}
      </button>
      <h1>Peringkat</h1>
      <span class="ranking-class-badge">${displayClass}</span>
    </header>
    <span class="ranking-spark ranking-spark--one" aria-hidden="true">✦</span>
    <span class="ranking-spark ranking-spark--two" aria-hidden="true">✦</span>
    <span class="ranking-spark ranking-spark--three" aria-hidden="true">✧</span>

    ${exercise ? `
      <div class="ranking-exercise-banner">
        <div><span>Latihan</span><strong>${exercise.title}</strong></div>
        <div><span>Poin kamu</span><strong>${exercisePoints.toLocaleString('id-ID')}</strong></div>
      </div>
    ` : ''}

    <div class="ranking-tabs" aria-label="Jenis peringkat">
      <span class="ranking-tab is-active">Siswa</span>
      <span class="ranking-tab">Tim</span>
    </div>
    <div class="ranking-period-row" aria-label="Periode peringkat">
      <span class="ranking-period is-active">Minggu ini</span>
      <span class="ranking-period">Bulan ini</span>
    </div>

    <div class="ranking-board-card">
      <section class="ranking-podium" aria-label="Tiga peringkat teratas">
        ${rows.slice(0, 3).map((player, index) => {
          const rank = index + 1;
          return `
            <article class="podium-player podium-player--${rank} ${player.isCurrentUser ? 'is-current-user' : ''}">
              <div class="podium-avatar-wrap">
                ${rank === 1 ? '<span class="podium-crown" aria-label="Juara pertama">♛</span>' : ''}
                <span class="podium-avatar">${player.initials}</span>
              </div>
              <strong>${player.isCurrentUser ? `${studentName.split(' ')[0]} (Kamu)` : player.name.split(' ')[0]}</strong>
              <small>${player.points.toLocaleString('id-ID')} poin</small>
              <span class="podium-place">${rank === 1 ? '♛' : rank}</span>
            </article>
          `;
        }).join('')}
      </section>
      <ol class="ranking-list" start="4">${leaderboardRows}</ol>
      <div class="ranking-progress-note">
        <strong class="ranking-current-rank">#${currentRank}</strong>
        <span class="ranking-note-copy">${nextPlayer
          ? `Kamu - ${pointsToNext} poin lagi untuk naik ke #${currentRank - 1}`
          : 'Kamu berada di posisi #1'}</span>
        <strong class="ranking-progress-total">${(exercise ? exercisePoints : totalPoints).toLocaleString('id-ID')}</strong>
      </div>
      ${exercise ? `
        <button type="button" class="ranking-back-button" data-back-exercises>
          Kembali ke daftar latihan
        </button>
      ` : ''}
    </div>
    <div class="ranking-page-waves" aria-hidden="true">
      <svg viewBox="0 0 430 84" preserveAspectRatio="none">
        <path d="M0 44c52-25 87-22 132 3 42-31 89-31 131 0 43-26 99-26 167-1v38H0V44Z" fill="#DCEBFB"/>
        <path d="M0 63c51-24 100-20 143 1 49-20 96-15 141 4 44-20 93-17 146-1v17H0V63Z" fill="#BCD8F5"/>
      </svg>
    </div>
  `;

  page.addEventListener('click', (event) => {
    if (event.target.closest('[data-back], [data-back-exercises]')) onBackToExercises?.();
  });

  return { element: page, rank: currentRank };
}

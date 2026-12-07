import { getUiIcon } from '../components/Icons.js';

export function createGameResultPage({
  isCorrect = false,
  question,
  questionNumber = 0,
  totalQuestions = 0,
  selectedAnswer = null,
  earnedPoints = 0,
  totalPoints = 0,
  hasNext = false,
  timedOut = false,
  rank = '#2',
<<<<<<< HEAD
  exerciseTitle = 'Latihan',
  primaryLabel = 'Kembali ke Latihan',
  finishLabel = `Lihat leaderboard ${exerciseTitle}`,
  onBackToExercises,
=======
  onBackToHome,
>>>>>>> 97e9fbd38f14ba0babbf5e10a57cb6973fe46c80
  onNextQuestion,
  onFinish,
} = {}) {
  const correctAnswer = question?.answer ?? -1;
  const correctChoice = question?.choices?.[correctAnswer] ?? '—';
  const selectedChoice = timedOut
    ? 'Tidak terkirim (waktu habis)'
    : selectedAnswer === null
    ? 'Tidak menjawab'
    : question?.choices?.[selectedAnswer] ?? '—';
  const correctLetter = correctAnswer >= 0
    ? String.fromCharCode(65 + correctAnswer)
    : '—';

  const page = document.createElement('section');
  page.className = `game-result-page page-enter${isCorrect ? ' is-correct' : ' is-wrong'}`;
  page.setAttribute('aria-label', isCorrect ? 'Hasil jawaban benar' : 'Hasil jawaban salah');

  page.innerHTML = `
    <div class="result-sky-glow" aria-hidden="true"></div>
    <div class="result-stars" aria-hidden="true">
      <span>✦</span><span>✧</span><span>✦</span><span>·</span><span>✧</span>
    </div>

    <div class="result-content">
      <section class="result-hero" aria-label="${isCorrect ? 'Jawaban benar' : 'Jawaban salah'}">
        ${isCorrect ? `
          <div class="result-confetti" aria-hidden="true">
            <i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i>
          </div>
          <div class="result-trophy-wrap" aria-hidden="true">
            <span class="result-trophy-halo"></span>
            <svg class="result-trophy" viewBox="0 0 150 156" fill="none">
              <path d="M43 20h64v43c0 21-14 37-32 37S43 84 43 63V20Z" fill="url(#cupGold)" stroke="currentColor" stroke-width="4"/>
              <path d="M43 31H24c-7 0-12 6-12 13v8c0 16 13 29 29 29h8M107 31h19c7 0 12 6 12 13v8c0 16-13 29-29 29h-8" stroke="currentColor" stroke-width="8" stroke-linecap="round"/>
              <path d="M72 48l5 10 11 1.6-8 7.8 1.9 11L72 73l-9.9 5.4 1.9-11-8-7.8 11-1.6 5-10Z" fill="#FFF2B3"/>
              <path d="M75 100v22M53 138h44M59 122h32v16H59z" fill="currentColor" stroke="currentColor" stroke-width="5" stroke-linejoin="round"/>
              <defs>
                <linearGradient id="cupGold" x1="47" y1="20" x2="109" y2="100" gradientUnits="userSpaceOnUse">
                  <stop stop-color="#FFE28A"/><stop offset=".48" stop-color="#FFC34D"/><stop offset="1" stop-color="#E89725"/>
                </linearGradient>
              </defs>
            </svg>
            <span class="result-status-mark" aria-label="Benar">✓</span>
          </div>
        ` : `
          <div class="result-clipboard-wrap" aria-hidden="true">
            <svg class="result-clipboard" viewBox="0 0 150 156" fill="none">
              <path d="M43 29H32a7 7 0 0 0-7 7v97a7 7 0 0 0 7 7h86a7 7 0 0 0 7-7V36a7 7 0 0 0-7-7h-11" fill="#DCE6F2" stroke="#A9B7CA" stroke-width="5"/>
              <path d="M52 22a12 12 0 0 1 12-12h24a12 12 0 0 1 12 12v18H52V22Z" fill="#A9C9F5" stroke="#8098B7" stroke-width="4"/>
              <path d="M42 66h46M42 87h53M42 108h40" stroke="#8D9EB5" stroke-width="6" stroke-linecap="round"/>
              <circle cx="104" cy="103" r="24" fill="#EF7779" stroke="#192D5C" stroke-width="5"/>
              <path d="m96 95 16 16m0-16-16 16" stroke="#fff" stroke-width="5" stroke-linecap="round"/>
            </svg>
          </div>
        `}
      </section>

      <div class="result-ribbon" role="status">
        <span>${isCorrect ? 'Jawaban Benar!' : 'Jawaban Salah!'}</span>
      </div>
      <p class="result-points">+${earnedPoints} <span>Poin</span></p>

      <section class="result-stats" aria-label="Statistik pemain">
        <article class="result-stat-card">
          <span class="result-stat-icon result-crown" aria-hidden="true">
            <svg viewBox="0 0 28 24" fill="none">
              <path d="M3 8.5 8.1 12 13.8 3l5.5 9 5.7-3.5-2.2 11H5.2L3 8.5Z" fill="#FFC34D" stroke="#E49A26" stroke-width="1.5" stroke-linejoin="round"/>
              <path d="M6 22h16" stroke="#FFC34D" stroke-width="2" stroke-linecap="round"/>
              <circle cx="3" cy="7" r="2" fill="#FFE18A"/><circle cx="14" cy="3" r="2" fill="#FFE18A"/><circle cx="25" cy="7" r="2" fill="#FFE18A"/>
            </svg>
          </span>
          <span class="result-stat-label">Peringkat</span>
          <strong>${rank}</strong>
        </article>
        <article class="result-stat-card">
          <span class="result-stat-icon result-coins" aria-hidden="true">
            <svg viewBox="0 0 28 26" fill="none">
              <ellipse cx="9" cy="20" rx="7" ry="3.5" fill="#E59B27"/>
              <path d="M2 16.5v3.5c0 1.9 3.1 3.5 7 3.5s7-1.6 7-3.5v-3.5" fill="#FFC34D" stroke="#E59B27" stroke-width="1.5"/>
              <ellipse cx="9" cy="16.5" rx="7" ry="3.5" fill="#FFE18A" stroke="#E59B27" stroke-width="1.5"/>
              <ellipse cx="19" cy="9" rx="7" ry="3.5" fill="#E59B27"/>
              <path d="M12 5.5v3.5c0 1.9 3.1 3.5 7 3.5s7-1.6 7-3.5V5.5" fill="#FFC34D" stroke="#E59B27" stroke-width="1.5"/>
              <ellipse cx="19" cy="5.5" rx="7" ry="3.5" fill="#FFE18A" stroke="#E59B27" stroke-width="1.5"/>
            </svg>
          </span>
          <span class="result-stat-label">Total Poin</span>
          <strong>${totalPoints}</strong>
        </article>
      </section>

      <section class="result-explanation">
        <button type="button" class="result-explanation-toggle" aria-expanded="true" aria-controls="result-explanation-body">
          <span class="result-book-icon" aria-hidden="true">✎</span>
          <span>Pembahasan</span>
          <span class="result-toggle-chevron" aria-hidden="true">⌄</span>
        </button>
        <div class="result-explanation-body" id="result-explanation-body">
          <span class="result-question-number">Soal ${questionNumber} dari ${totalQuestions}</span>
          <p class="result-question">${question?.prompt ?? 'Soal tidak tersedia.'}</p>
          <p>${question?.explanation ?? 'Pembahasan soal ini belum tersedia.'}</p>
          <div class="result-answer-note">
            <span>✓</span>
            Jawaban benar: <strong>${correctLetter}. ${correctChoice}</strong>
          </div>
          <p class="result-selected-answer">Jawabanmu: <strong>${selectedChoice}</strong></p>
        </div>
      </section>

      <div class="result-actions">
        <button type="button" class="result-action-primary" data-action="home">
<<<<<<< HEAD
          ${getUiIcon('bookOpen', 'result-action-icon')}<span>${primaryLabel}</span>
=======
          ${getUiIcon('home', 'result-action-icon')}<span>Kembali ke Beranda</span>
>>>>>>> 97e9fbd38f14ba0babbf5e10a57cb6973fe46c80
        </button>
        <button type="button" class="result-action-secondary" data-action="${hasNext ? 'next' : 'finish'}">
          <svg class="result-action-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
            <path d="M5 12h14m-7-7 7 7-7 7"/>
          </svg>
<<<<<<< HEAD
          <span>${hasNext ? 'Lanjut ke Soal Berikutnya' : finishLabel}</span>
=======
          <span>${hasNext ? 'Lanjut ke Soal Berikutnya' : 'Kuis Selesai'}</span>
>>>>>>> 97e9fbd38f14ba0babbf5e10a57cb6973fe46c80
        </button>
      </div>
    </div>

    <div class="result-clouds" aria-hidden="true">
      <svg viewBox="0 0 430 100" preserveAspectRatio="none">
        <path d="M0 50c38-19 73-16 106 1 32-35 88-38 123-2 43-27 90-20 118 6 24-17 53-18 83-7v52H0V50Z" fill="#263F78" opacity=".8"/>
        <path d="M0 69c43-22 80-19 119 1 39-22 80-17 115 4 39-21 75-14 105 3 33-14 61-10 91 2v21H0V69Z" fill="#192D5C"/>
      </svg>
    </div>
  `;

  const toggle = page.querySelector('.result-explanation-toggle');
  const body = page.querySelector('.result-explanation-body');
  toggle.addEventListener('click', () => {
    const expanded = toggle.getAttribute('aria-expanded') === 'true';
    toggle.setAttribute('aria-expanded', String(!expanded));
    body.hidden = expanded;
  });

  page.addEventListener('click', (event) => {
    const action = event.target.closest('[data-action]')?.dataset.action;
<<<<<<< HEAD
    if (action === 'home') onBackToExercises?.();
=======
    if (action === 'home') onBackToHome?.();
>>>>>>> 97e9fbd38f14ba0babbf5e10a57cb6973fe46c80
    if (action === 'next') onNextQuestion?.();
    if (action === 'finish') onFinish?.();
  });

  return { element: page };
}

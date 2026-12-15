import { getUiIcon } from '../components/Icons.js';
import { STUDENT_PROFILE } from '../data/homeData.js';
import { escapeHtml } from '../utils/html.js';

export function createExerciseSummaryPage({
  exercise,
  result,
  studentName = STUDENT_PROFILE.name,
  onClose,
  onRetryWrong,
  onOpenLeaderboard,
} = {}) {
  if (!exercise || !result) throw new Error('Ringkasan latihan membutuhkan data latihan dan hasil.');

  const answers = result.attemptAnswers || [];
  const correctCount = answers.filter((answer) => answer.isCorrect).length;
  const totalAnswered = answers.length;
  const scorePercent = totalAnswered ? Math.round((correctCount / totalAnswered) * 100) : 0;
  const wrongAnswers = answers.filter((answer) => !answer.isCorrect);
  const wrongNumbers = wrongAnswers.map((answer) => answer.questionNumber);
  const elapsedMinutes = Math.floor((result.totalTimeSeconds || 0) / 60);
  const elapsedSeconds = (result.totalTimeSeconds || 0) % 60;
  const formattedTime = `${elapsedMinutes}:${String(elapsedSeconds).padStart(2, '0')}`;
  const levels = [
    { label: 'C1–C2', matches: (answer) => ['C1', 'C2'].includes(answer.level) },
    { label: 'C3', matches: (answer) => answer.level === 'C3' },
    { label: 'C4–C6', matches: (answer) => ['C4', 'C5', 'C6'].includes(answer.level) },
  ];

  const page = document.createElement('section');
  page.className = 'exercise-summary-page page-enter';
  page.setAttribute('aria-label', `Hasil latihan ${exercise.title}`);
  page.innerHTML = `
    <header class="exercise-summary-header">
      <div>
        <span class="learning-kicker">RINGKASAN LATIHAN</span>
        <h1>Latihan Selesai!</h1>
      </div>
      <button type="button" class="exercise-summary-close" data-action="close" aria-label="Kembali ke daftar latihan">
        ${getUiIcon('close', 'learning-header-icon')}
      </button>
    </header>

    <section class="exercise-summary-hero">
      <div class="exercise-summary-copy">
        <span class="exercise-summary-greeting">Kerja bagus, ${escapeHtml(studentName.split(' ')[0])}!</span>
        <h2>${escapeHtml(exercise.title)}</h2>
        <p>${correctCount} dari ${totalAnswered} soal benar</p>
        <div class="exercise-summary-points">
          <span>${getUiIcon('clock', 'exercise-summary-small-icon')} ${formattedTime}</span>
          <span>${getUiIcon('star', 'exercise-summary-small-icon')} +${result.totalPoints || 0} poin</span>
        </div>
      </div>
      <div class="exercise-summary-score" style="--summary-score:${scorePercent}%" role="img" aria-label="Nilai ${scorePercent} persen">
        <div><strong>${scorePercent}</strong><span>Nilai</span></div>
      </div>
      <svg class="exercise-summary-illustration" viewBox="0 0 124 105" fill="none" aria-hidden="true">
        <path d="M16 87h91" stroke="#1B4382" stroke-width="5" stroke-linecap="round"/>
        <path d="M22 80V43c0-4 3-7 7-7h27v44H22Z" fill="#F5C45B" stroke="#B37B20" stroke-width="3"/>
        <path d="M56 80V43c0-4 3-7 7-7h27v44H56Z" fill="#77B4E4" stroke="#28649B" stroke-width="3"/>
        <path d="M29 48h20M29 57h18M29 66h20M63 48h20M63 57h18M63 66h20" stroke="#FFF8E6" stroke-width="3" stroke-linecap="round"/>
        <path d="m43 28 20-13 22 13-22 13-20-13Z" fill="#183B72"/>
        <path d="M53 34v13c6 6 18 6 24 0V34" stroke="#183B72" stroke-width="3" stroke-linecap="round"/>
        <path d="M85 28v17" stroke="#E9A936" stroke-width="3" stroke-linecap="round"/>
        <circle cx="85" cy="48" r="4" fill="#E9A936"/>
        <path d="m103 28 3 6 7 1-5 5 1 7-6-3-6 3 1-7-5-5 7-1 3-6Z" fill="#FFC94F"/>
      </svg>
    </section>

    <section class="exercise-summary-levels" aria-labelledby="summary-level-heading">
      <div class="exercise-summary-section-heading">
        <h2 id="summary-level-heading">Performa per Level</h2>
        <span>${totalAnswered} soal dikerjakan</span>
      </div>
      ${levels.map(({ label, matches }) => {
        const group = answers.filter(matches);
        const correct = group.filter((answer) => answer.isCorrect).length;
        const percentage = group.length ? Math.round((correct / group.length) * 100) : 0;
        return `
          <div class="exercise-summary-level">
            <strong>${label}</strong>
            <span class="exercise-summary-level-track"><i style="width:${percentage}%"></i></span>
            <span class="exercise-summary-level-score">${group.length ? `${correct}/${group.length}` : '—'}</span>
          </div>
        `;
      }).join('')}
    </section>

    <section class="exercise-summary-insight" role="status">
      <span class="exercise-summary-insight-icon" aria-hidden="true">!</span>
      <p>${wrongNumbers.length
        ? `Ada ${wrongNumbers.length} soal yang perlu kamu pelajari lagi: nomor ${wrongNumbers.join(', ')}.`
        : 'Hebat! Semua jawabanmu benar. Pertahankan hasil belajarmu!'}</p>
    </section>

    <section class="exercise-summary-answers" aria-labelledby="summary-answers-heading">
      <div class="exercise-summary-section-heading">
        <h2 id="summary-answers-heading">Jawaban Kamu</h2>
        <span>${correctCount} benar · ${wrongNumbers.length} salah</span>
      </div>
      <div class="exercise-summary-answer-grid">
        ${answers.map((answer) => `
          <span class="exercise-summary-answer ${answer.isCorrect ? 'is-correct' : 'is-wrong'}"
            aria-label="Soal ${answer.questionNumber}, ${answer.isCorrect ? 'benar' : 'salah'}">${answer.questionNumber}</span>
        `).join('')}
      </div>
    </section>

    <section class="exercise-summary-explanations" hidden aria-label="Pembahasan jawaban">
      ${answers.map((answer) => `
        <article class="exercise-summary-explanation">
          <span class="exercise-summary-explanation-number">Soal ${answer.questionNumber} · ${answer.isCorrect ? 'Benar' : 'Perlu dipelajari'}</span>
          <h3>${escapeHtml(answer.question.prompt)}</h3>
          <p>${escapeHtml(answer.question.explanation || 'Pembahasan soal ini belum tersedia.')}</p>
          <small>Jawaban benar: ${escapeHtml(answer.question.correctAnswerText || answer.question.choices[answer.question.answer] || '—')}</small>
          <small>Jawabanmu: ${escapeHtml(answer.selectedText || (answer.selectedAnswer === null ? 'Tidak menjawab' : answer.question.choices[answer.selectedAnswer]) || '—')}</small>
        </article>
      `).join('')}
    </section>

    <div class="exercise-summary-actions">
      <button type="button" class="exercise-summary-retry" data-action="retry" ${wrongNumbers.length ? '' : 'disabled'}>
        ${getUiIcon('refresh', 'exercise-summary-action-icon')}
        <span>${wrongNumbers.length ? 'Ulangi Soal yang Salah' : 'Semua Jawaban Benar'}</span>
      </button>
      <div class="exercise-summary-secondary-actions">
        <button type="button" class="exercise-summary-review" data-action="review" aria-expanded="false">
          ${getUiIcon('bookOpen', 'exercise-summary-action-icon')}<span>Lihat Pembahasan</span>
        </button>
        <button type="button" class="exercise-summary-ranking" data-action="ranking">
          ${getUiIcon('trophy', 'exercise-summary-action-icon')}<span>Peringkat</span>
        </button>
      </div>
    </div>

    <div class="exercise-summary-waves" aria-hidden="true">
      <svg viewBox="0 0 430 84" preserveAspectRatio="none">
        <path d="M0 44c52-25 87-22 132 3 42-31 89-31 131 0 43-26 99-26 167-1v38H0V44Z" fill="#DCEBFB"/>
        <path d="M0 63c51-24 100-20 143 1 49-20 96-15 141 4 44-20 93-17 146-1v17H0V63Z" fill="#BCD8F5"/>
      </svg>
    </div>
  `;

  const explanations = page.querySelector('.exercise-summary-explanations');
  const reviewButton = page.querySelector('[data-action="review"]');
  page.addEventListener('click', (event) => {
    const action = event.target.closest('[data-action]')?.dataset.action;
    if (action === 'close') onClose?.();
    if (action === 'retry' && wrongNumbers.length) onRetryWrong?.();
    if (action === 'ranking') onOpenLeaderboard?.();
    if (action === 'review') {
      const expanded = reviewButton.getAttribute('aria-expanded') === 'true';
      reviewButton.setAttribute('aria-expanded', String(!expanded));
      explanations.hidden = expanded;
      reviewButton.querySelector('span').textContent = expanded ? 'Lihat Pembahasan' : 'Tutup Pembahasan';
    }
  });

  return { element: page };
}

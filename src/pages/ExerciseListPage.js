import { EXERCISES as STATIC_EXERCISES } from '../data/exercises.js';
import { escapeHtml } from '../utils/html.js';

export function createExerciseListPage({
  progress = {},
  exercises,
<<<<<<< HEAD
=======
  isLoading = false,
  error = '',
>>>>>>> branch-lokal
  activeExerciseId,
  activeQuestionNumber = 1,
  onStartExercise,
  onRetryLoad,
} = {}) {
  const EXERCISES = exercises ?? STATIC_EXERCISES;
  activeExerciseId = activeExerciseId || EXERCISES[0]?.id;
  const activeExercise = EXERCISES.find((item) => item.id === activeExerciseId) || EXERCISES[0];
  if (!activeExercise) {
    const page = document.createElement('section');
    page.className = 'exercise-list-page page-enter';
<<<<<<< HEAD
    page.innerHTML = '<header class="learning-page-header"><div><h1>Latihan</h1><p>Belum ada kuis yang tersedia.</p></div></header>';
=======
    page.innerHTML = `
      <header class="learning-page-header">
        <div>
          <h1>Latihan</h1>
          <p>${escapeHtml(
            isLoading
              ? 'Memuat daftar latihan dari bank soal API...'
              : error
              ? error
              : 'Belum ada kuis yang tersedia di API.'
          )}</p>
          ${!isLoading ? '<button type="button" class="exercise-retry-load-btn" data-action="retry-load">Muat Ulang</button>' : ''}
        </div>
      </header>
      <div class="exercise-page-waves" aria-hidden="true">${exerciseWaves()}</div>
    `;
    page.addEventListener('click', (event) => {
      if (event.target.closest('[data-action="retry-load"]')) {
        onRetryLoad?.();
      }
    });
>>>>>>> branch-lokal
    return { element: page };
  }
  const activeProgress = progress[activeExercise.id];
  const questionNumber = activeProgress
    ? activeExercise.questionCount
    : Math.min(activeQuestionNumber, activeExercise.questionCount);
<<<<<<< HEAD
  const progressPercent = Math.min(100, (questionNumber / activeExercise.questionCount) * 100);
=======
  const progressPercent = activeExercise.questionCount > 0
    ? Math.min(100, (questionNumber / activeExercise.questionCount) * 100)
    : 0;
>>>>>>> branch-lokal
  const subjects = [...new Set(EXERCISES.map((exercise) => exercise.subject).filter(Boolean))]
    .sort((left, right) => left.localeCompare(right));
  const page = document.createElement('section');
  page.className = 'exercise-list-page page-enter';
  page.setAttribute('aria-label', 'Daftar latihan');
  page.innerHTML = `
    <header class="learning-page-header">
      <div>
        <h1>Latihan</h1>
        <p>Belajar mandiri tanpa batas waktu. Nilainya tidak masuk rapor.</p>
      </div>
    </header>

    <div class="exercise-category-row" role="group" aria-label="Filter mata pelajaran">
      <button type="button" class="exercise-filter is-active" data-filter="Semua">Semua</button>
      ${subjects.map((subject) => `
        <button type="button" class="exercise-filter" data-filter="${escapeHtml(subject)}">${escapeHtml(subject)}</button>
      `).join('')}
    </div>

    <section class="exercise-continue-card" aria-label="Lanjutkan latihan terakhir">
      <div class="exercise-continue-top">
        <div>
          <span class="exercise-card-eyebrow">Lanjutkan latihan terakhir</span>
          <h2>${escapeHtml(activeExercise.title)} - ${escapeHtml(activeExercise.chapter)}</h2>
          <div class="exercise-continue-progress">
            <span><i style="width:${progressPercent}%"></i></span>
            <strong>${questionNumber}/${activeExercise.questionCount}</strong>
          </div>
        </div>
        <span class="exercise-continue-icon" aria-hidden="true">${exerciseBooksIllustration()}</span>
      </div>
      <button type="button" class="exercise-continue-button" data-exercise="${escapeHtml(activeExercise.id)}">
        ${activeProgress ? 'Latihan lagi' : questionNumber > 1 ? 'Lanjutkan' : 'Mulai latihan'}
        <span aria-hidden="true">→</span>
      </button>
    </section>

    <div class="exercise-list-heading">
      <h2>Semua latihan</h2>
    </div>
    <div class="exercise-cards"></div>
    <div class="exercise-page-waves" aria-hidden="true">${exerciseWaves()}</div>
  `;

  const cards = page.querySelector('.exercise-cards');
  let activeFilter = 'Semua';
  const renderCards = () => {
    const filtered = EXERCISES.filter((exercise) =>
      activeFilter === 'Semua' || exercise.subject === activeFilter
    );
    cards.innerHTML = filtered.map((exercise) => {
      const completed = progress[exercise.id];
      const inProgress = !completed
        && exercise.id === activeExercise.id
        && activeQuestionNumber > 1;
      const hasLastScore = exercise.lastScore !== null && exercise.lastScore !== undefined;
      const status = completed ? 'Selesai' : inProgress ? 'Sedang' : hasLastScore ? 'Selesai' : 'Baru';
      const bestScore = completed
        ? `nilai terbaik ${Math.min(100, Math.round((completed.bestScore / Math.max(1, exercise.questionCount * 150)) * 100))}`
        : hasLastScore
        ? `skor terakhir ${exercise.lastScore}`
        : 'Siap dikerjakan';
      const subjectBadge = exercise.subject === 'Semua Mapel' || exercise.chapter === 'Bank Soal'
        ? 'ALL'
        : exercise.subject === 'Biologi'
        ? 'BIO'
        : exercise.subject === 'Sejarah'
        ? 'SEJ'
<<<<<<< HEAD
        : (exercise.chapter || '').replace('Bab ', 'B');
      const subjectClass = exercise.subject.toLowerCase().replace(/[^a-z0-9_-]/g, '-');
=======
        : /^Bab\s+/i.test(exercise.chapter || '')
        ? exercise.chapter.replace(/^Bab\s+/i, 'B')
        : (exercise.subject || 'KUIS').slice(0, 3).toUpperCase();
      const subjectClass = (exercise.subject || 'umum').toLowerCase().replace(/[^a-z0-9_-]/g, '-');
>>>>>>> branch-lokal
      return `
        <button type="button" class="exercise-card" data-exercise="${escapeHtml(exercise.id)}">
          <span class="exercise-card-icon exercise-card-icon--${subjectClass}">
            ${escapeHtml(subjectBadge)}
          </span>
          <span class="exercise-card-main">
            <strong class="exercise-card-title">${escapeHtml(exercise.title)}</strong>
            <span class="exercise-card-description">${escapeHtml(exercise.subject)} · ${exercise.questionCount} soal · ${bestScore}</span>
          </span>
          <span class="exercise-status ${completed ? 'is-complete' : inProgress ? 'is-progress' : ''}">${status}</span>
        </button>
      `;
    }).join('');
  };
  renderCards();

  page.addEventListener('click', (event) => {
    const filter = event.target.closest('[data-filter]');
    if (filter) {
      activeFilter = filter.dataset.filter;
      page.querySelectorAll('[data-filter]').forEach((button) => {
        button.classList.toggle('is-active', button === filter);
      });
      renderCards();
      return;
    }

    const startButton = event.target.closest('[data-exercise]');
    if (startButton) onStartExercise?.(startButton.dataset.exercise);
  });

  return { element: page };
}

function exerciseBooksIllustration() {
  return `
    <svg viewBox="0 0 120 110" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="m85 12 2-6m9 12 5-5m1 14 7-1" stroke="#FFD35C" stroke-width="2.5" stroke-linecap="round"/>
      <ellipse cx="62" cy="99" rx="43" ry="5" fill="#16386B" fill-opacity=".26"/>
      <path d="M21 76h79l-6 15H27l-6-15Z" fill="#F8FBFF"/>
      <path d="M21 76h79v6H21z" fill="#F6B948"/>
      <path d="M27 60h72l-6 15H33l-6-15Z" fill="#FFF"/>
      <path d="M27 60h72v6H27z" fill="#E8A53B"/>
      <path d="M34 45h63l-6 14H40l-6-14Z" fill="#F8FBFF"/>
      <path d="M34 45h63v5H34z" fill="#F5C45A"/>
      <path d="m29 38 32-19 34 19-34 18-34-18Z" fill="#173B79"/>
      <path d="m29 38 32 18v7L29 45v-7Z" fill="#102D62"/>
      <path d="m61 56 34-18v7L61 63v-7Z" fill="#2458A7"/>
      <circle cx="61" cy="38" r="3" fill="#F8C64F"/>
      <path d="M61 39v19c0 3 2 5 5 5" stroke="#F8C64F" stroke-width="2.5" stroke-linecap="round"/>
      <path d="M65 62v9m-4-9v7m8-7v7" stroke="#F8C64F" stroke-width="2" stroke-linecap="round"/>
    </svg>
  `;
}

function exerciseWaves() {
  return `
    <svg viewBox="0 0 430 92" preserveAspectRatio="none">
      <path d="M0 37C70 3 129 25 194 43c68 19 135 6 236-31v80H0V37Z" fill="#A9CDF6" fill-opacity=".7"/>
      <path d="M0 55c72-25 128-7 196 15 74 24 145 6 234-25v51H0V55Z" fill="#76A9E9"/>
      <path d="M0 72c76-23 131-9 206 9 73 18 143 7 224-17v32H0V72Z" fill="#4E82CF"/>
    </svg>
  `;
}

import { StudentAvatarSvg, getUiIcon } from '../components/Icons.js';

const QUESTION_SECONDS = 45;

const QUESTIONS = [
  {
    prompt: 'Berikut ini adalah kota yang ada di Jepang, kecuali ...',
    choices: ['Tokyo', 'Osaka', 'Kyoto', 'Seoul'],
    answer: 3,
    explanation: 'Tokyo, Osaka, dan Kyoto berada di Jepang. Seoul adalah ibu kota Korea Selatan, jadi itulah kota yang bukan berada di Jepang.',
  },
  {
    prompt: 'Pulau terbesar di Indonesia adalah ...',
    choices: ['Jawa', 'Bali', 'Kalimantan', 'Madura'],
    answer: 2,
    explanation: 'Kalimantan merupakan pulau terbesar di Indonesia berdasarkan luas wilayah. Jawa, Bali, dan Madura memiliki luas yang lebih kecil.',
  },
  {
    prompt: 'Hasil dari 12 × 8 adalah ...',
    choices: ['86', '92', '96', '108'],
    answer: 2,
    explanation: 'Pisahkan 12 menjadi 10 + 2. Maka 12 × 8 = (10 × 8) + (2 × 8) = 80 + 16 = 96.',
  },
  {
    prompt: 'Bunyi sila ketiga Pancasila adalah ...',
    choices: ['Keadilan Sosial', 'Persatuan Indonesia', 'Ketuhanan Yang Maha Esa', 'Kemanusiaan yang Adil dan Beradab'],
    answer: 1,
    explanation: 'Sila ketiga Pancasila berbunyi “Persatuan Indonesia”, yang menegaskan pentingnya menjaga persatuan bangsa.',
  },
  {
    prompt: 'Planet yang dikenal sebagai Planet Merah adalah ...',
    choices: ['Venus', 'Jupiter', 'Mars', 'Saturnus'],
    answer: 2,
    explanation: 'Mars dikenal sebagai Planet Merah karena permukaannya kaya akan oksida besi yang tampak kemerahan.',
  },
  {
    prompt: 'Hewan mamalia yang dapat terbang adalah ...',
    choices: ['Elang', 'Kelelawar', 'Kupu-kupu', 'Ayam'],
    answer: 1,
    explanation: 'Kelelawar adalah mamalia: ia melahirkan dan menyusui anaknya. Elang dan ayam adalah burung, sedangkan kupu-kupu adalah serangga.',
  },
  {
    prompt: 'Rumus luas persegi adalah ...',
    choices: ['Sisi × sisi', '2 × (panjang + lebar)', 'Panjang × lebar', 'Sisi + sisi'],
    answer: 0,
    explanation: 'Persegi memiliki panjang dan lebar yang sama, yaitu sisi. Luasnya adalah sisi × sisi.',
  },
  {
    prompt: 'Bahasa persatuan bangsa Indonesia adalah ...',
    choices: ['Bahasa Jawa', 'Bahasa Melayu', 'Bahasa Indonesia', 'Bahasa Sunda'],
    answer: 2,
    explanation: 'Bahasa Indonesia ditetapkan sebagai bahasa persatuan melalui Sumpah Pemuda pada 28 Oktober 1928.',
  },
  {
    prompt: 'Proses tumbuhan membuat makanan dengan bantuan cahaya disebut ...',
    choices: ['Fotosintesis', 'Evaporasi', 'Kondensasi', 'Adaptasi'],
    answer: 0,
    explanation: 'Dalam fotosintesis, tumbuhan menggunakan energi cahaya untuk mengolah air dan karbon dioksida menjadi makanan.',
  },
  {
    prompt: 'Jika hari ini hari Senin, 3 hari kemudian adalah hari ...',
    choices: ['Selasa', 'Rabu', 'Kamis', 'Jumat'],
    answer: 2,
    explanation: 'Hitung tiga hari setelah Senin: Selasa (1), Rabu (2), lalu Kamis (3).',
  },
];

export function createQuizPage({ onBack, onShowResult, initialScore = 0 } = {}) {
  const page = document.createElement('section');
  page.className = 'quiz-page page-enter';
  page.setAttribute('aria-label', 'Kuis DOLAN');
  page.innerHTML = `
    <header class="quiz-header">
      <button type="button" class="quiz-back" data-action="back" aria-label="Kembali ke beranda">
        ${getUiIcon('arrowLeft', 'quiz-back-icon')}
      </button>
      <div class="quiz-brand">
        <strong>DOLAN</strong>
        <span>Digital Olah Logika Ajar Nusantara</span>
      </div>
      <div class="quiz-avatar">${StudentAvatarSvg()}</div>
      <span class="quiz-chevron" aria-hidden="true">⌄</span>
    </header>

    <main class="quiz-panel">
      <section class="quiz-status">
        <div class="quiz-status-row">
          <span class="quiz-help-icon" aria-hidden="true">?</span>
          <strong class="quiz-counter">Soal 1 / ${QUESTIONS.length}</strong>
          <span class="quiz-clock" aria-hidden="true">${clockIcon()}</span>
          <strong class="quiz-timer" aria-live="off">00:45</strong>
        </div>
        <div class="quiz-progress-track" role="progressbar" aria-label="Progress soal" aria-valuemin="0" aria-valuemax="${QUESTIONS.length}" aria-valuenow="1">
          <span class="quiz-progress-fill"></span>
        </div>
      </section>

      <div class="quiz-body">
        <section class="quiz-question-card">
          <h1 class="quiz-prompt"></h1>
        </section>
        <div class="quiz-answers" role="group" aria-label="Pilihan jawaban"></div>
        <p class="quiz-feedback" role="status" aria-live="polite"></p>

        <section class="quiz-score-card" aria-label="Statistik jawaban">
          <div class="quiz-score-item">
            <span class="quiz-score-icon quiz-star" aria-hidden="true">★</span>
            <span>Poin Saat Ini</span>
            <strong class="quiz-points">0</strong>
          </div>
          <div class="quiz-score-item">
            <span class="quiz-score-icon quiz-bolt" aria-hidden="true">ϟ</span>
            <span>Kecepatan Jawab</span>
            <strong><b class="quiz-speed">0.0</b> <small>s/soal</small></strong>
          </div>
        </section>

        <div class="quiz-actions">
          <button type="button" class="quiz-statistics-btn" data-action="statistics">
            ${chartIcon()}<span>Lihat Statistik</span>
          </button>
          <button type="button" class="quiz-submit-btn" data-action="submit">
            <span class="quiz-submit-check" aria-hidden="true">✓</span>
            <span class="quiz-submit-label">Kirim Jawaban</span>
          </button>
        </div>
      </div>
    </main>
    <div class="quiz-landscape" aria-hidden="true">${landscapeSvg()}</div>

    <div class="quiz-modal" hidden>
      <section class="quiz-modal-card" role="dialog" aria-modal="true" aria-labelledby="quiz-modal-title">
        <button type="button" class="quiz-modal-close" data-action="close-statistics" aria-label="Tutup statistik">×</button>
        <span class="quiz-modal-kicker">Perjalanan belajarmu</span>
        <h2 id="quiz-modal-title">Statistik Kuis</h2>
        <p class="quiz-modal-summary"></p>
        <div class="quiz-modal-metrics"></div>
      </section>
    </div>
  `;

  const prompt = page.querySelector('.quiz-prompt');
  const answers = page.querySelector('.quiz-answers');
  const feedback = page.querySelector('.quiz-feedback');
  const scoreLabel = page.querySelector('.quiz-points');
  const speedLabel = page.querySelector('.quiz-speed');
  const timerLabel = page.querySelector('.quiz-timer');
  const progress = page.querySelector('.quiz-progress-track');
  const progressFill = page.querySelector('.quiz-progress-fill');
  const submitLabel = page.querySelector('.quiz-submit-label');
  const statisticsModal = page.querySelector('.quiz-modal');
  let questionIndex = 0;
  let selectedAnswer = null;
  let score = initialScore;
  let correctCount = 0;
  let remainingSeconds = QUESTION_SECONDS;
  let questionStartedAt = 0;
  let answerTimes = [];
  let timerId = null;
  let isAnswered = false;

  const stopTimer = () => {
    if (timerId !== null) window.clearInterval(timerId);
    timerId = null;
  };

  const averageAnswerTime = () => answerTimes.length
    ? answerTimes.reduce((total, seconds) => total + seconds, 0) / answerTimes.length
    : 0;

  const updateScoreStats = () => {
    scoreLabel.textContent = String(score);
    speedLabel.textContent = averageAnswerTime().toFixed(1);
  };

  const updateTimer = () => {
    timerLabel.textContent = `00:${String(remainingSeconds).padStart(2, '0')}`;
    timerLabel.classList.toggle('is-low', remainingSeconds <= 10);
  };

  const revealAnswers = () => {
    const correctAnswer = QUESTIONS[questionIndex].answer;
    answers.querySelectorAll('.quiz-answer').forEach((button, index) => {
      button.disabled = true;
      if (index === correctAnswer) button.classList.add('is-correct');
      if (index === selectedAnswer && selectedAnswer !== correctAnswer) {
        button.classList.add('is-wrong');
      }
    });
  };

  const showResults = (earnedPoints, timedOut) => {
    stopTimer();
    const question = QUESTIONS[questionIndex];
    onShowResult?.({
      isCorrect: !timedOut && selectedAnswer === question.answer,
      question,
      questionNumber: questionIndex + 1,
      totalQuestions: QUESTIONS.length,
      selectedAnswer,
      earnedPoints,
      totalPoints: score,
      hasNext: questionIndex < QUESTIONS.length - 1,
      timedOut,
    });
  };

  const renderQuestion = () => {
    const question = QUESTIONS[questionIndex];
    selectedAnswer = null;
    isAnswered = false;
    remainingSeconds = QUESTION_SECONDS;
    questionStartedAt = Date.now();
    feedback.textContent = '';
    prompt.textContent = question.prompt;
    page.querySelector('.quiz-counter').textContent = `Soal ${questionIndex + 1} / ${QUESTIONS.length}`;
    progress.setAttribute('aria-valuenow', String(questionIndex + 1));
    progressFill.style.width = `${((questionIndex + 1) / QUESTIONS.length) * 100}%`;
    answers.innerHTML = question.choices.map((choice, index) => `
      <button type="button" class="quiz-answer quiz-answer--${index}" data-answer="${index}" aria-pressed="false">
        <strong>${String.fromCharCode(65 + index)}</strong>
        <span class="quiz-answer-label">${choice}</span>
        <span class="quiz-answer-indicator" aria-hidden="true">✓</span>
      </button>
    `).join('');
    submitLabel.textContent = 'Kirim Jawaban';
    updateTimer();

    stopTimer();
    timerId = window.setInterval(() => {
      remainingSeconds = Math.max(0, QUESTION_SECONDS - Math.floor((Date.now() - questionStartedAt) / 1000));
      updateTimer();
      if (remainingSeconds === 0) {
        finishAnswer(true);
      }
    }, 200);
  };

  const finishAnswer = (timedOut = false) => {
    if (selectedAnswer === null && !timedOut) {
      feedback.textContent = 'Pilih salah satu jawaban terlebih dahulu.';
      return;
    }

    const question = QUESTIONS[questionIndex];
    const elapsed = timedOut
      ? QUESTION_SECONDS
      : Math.min(QUESTION_SECONDS, (Date.now() - questionStartedAt) / 1000);
    if (timedOut) answerTimes.push(QUESTION_SECONDS);
    else answerTimes.push(elapsed);
    isAnswered = true;
    stopTimer();

    let earnedPoints = 0;
    if (!timedOut && selectedAnswer === question.answer) {
      earnedPoints = Math.max(50, Math.round(150 - elapsed * 12));
      score += earnedPoints;
      correctCount += 1;
      feedback.textContent = `Benar! Kamu mendapat ${earnedPoints} poin.`;
    } else {
      feedback.textContent = `Belum tepat. Jawaban benar: ${question.choices[question.answer]}.`;
    }
    revealAnswers();
    updateScoreStats();
    showResults(earnedPoints, timedOut);
  };

  const showStatistics = () => {
    page.querySelector('.quiz-modal-summary').textContent =
      `${answerTimes.length} dari ${QUESTIONS.length} soal telah dijawab.`;
    page.querySelector('.quiz-modal-metrics').innerHTML = `
      <div><span>Total poin</span><strong>${score}</strong></div>
      <div><span>Jawaban benar</span><strong>${correctCount}</strong></div>
      <div><span>Kecepatan rata-rata</span><strong>${averageAnswerTime().toFixed(1)} s/soal</strong></div>
    `;
    statisticsModal.hidden = false;
  };

  page.addEventListener('click', (event) => {
    const action = event.target.closest('[data-action]')?.dataset.action;
    if (action === 'back') {
      stopTimer();
      onBack?.();
      return;
    }
    if (action === 'statistics') {
      showStatistics();
      return;
    }
    if (action === 'close-statistics') {
      statisticsModal.hidden = true;
      return;
    }
    if (action === 'submit') {
      if (!isAnswered) {
        finishAnswer();
      }
      return;
    }

    const answerButton = event.target.closest('[data-answer]');
    if (!answerButton || isAnswered) return;
    selectedAnswer = Number(answerButton.dataset.answer);
    answers.querySelectorAll('.quiz-answer').forEach((button) => {
      const isSelected = button === answerButton;
      button.classList.toggle('is-selected', isSelected);
      button.setAttribute('aria-pressed', String(isSelected));
    });
    feedback.textContent = '';
  });

  renderQuestion();
  updateScoreStats();

  return {
    element: page,
    destroy: stopTimer,
    advanceQuestion() {
      if (questionIndex >= QUESTIONS.length - 1) return false;
      questionIndex += 1;
      renderQuestion();
      return true;
    },
  };
}

function clockIcon() {
  return `<svg viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><circle cx="16" cy="18" r="11"/><path d="M16 11v7l5 3M12 3h8M16 3v4"/></svg>`;
}

function chartIcon() {
  return `<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><rect x="3" y="12" width="6" height="9" rx="1.5"/><rect x="11" y="7" width="6" height="14" rx="1.5"/><rect x="19" y="3" width="3" height="18" rx="1.2"/></svg>`;
}

function landscapeSvg() {
  return `<svg viewBox="0 0 430 140" preserveAspectRatio="none"><path d="M0 56C75 12 135 20 215 62C295 102 350 82 430 34V140H0Z" fill="#dce9fa"/><path d="M0 83C83 51 142 58 222 94C300 130 364 98 430 66V140H0Z" fill="#8bb9e8"/><path d="M0 111C75 80 153 94 222 116C295 140 359 116 430 92V140H0Z" fill="#4f86cb"/><path d="M72 96h70v37H72zM64 96l43-26 43 26z" fill="#fff" opacity=".55"/><path d="M97 108h14v25H97zM78 103h12v10H78zM122 103h12v10h-12z" fill="#8bb9e8"/></svg>`;
}

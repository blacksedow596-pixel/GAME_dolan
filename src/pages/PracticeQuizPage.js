import { getUiIcon } from '../components/Icons.js';
import { EXERCISES as STATIC_EXERCISES } from '../data/exercises.js';

export function createPracticeQuizPage({
  exerciseId,
  exercise,
  questions: apiQuestions,
  attemptId,
  token,
  submitAnswerToApi,
  questionIndices,
  initialQuestion = 0,
  initialScore = 0,
  onBack,
  onProgress,
  onShowResult,
} = {}) {
  exercise = exercise || STATIC_EXERCISES.find((item) => item.id === exerciseId);
  if (!exercise) throw new Error(`Latihan tidak ditemukan: ${exerciseId}`);
  if (apiQuestions?.length) {
    exercise = {
      ...exercise,
      questions: apiQuestions.map((question) => ({
        id: question.id,
        prompt: question.teks,
        choices: question.opsi?.map((option) => option.teks) || [],
        options: question.opsi || [],
        answer: question.tipe === 'isian' ? -1 : 0,
        type: question.tipe,
        explanation: '',
        hint: 'Pilih jawaban yang paling tepat.',
        level: question.bloom,
      })),
    };
  }
  const originalQuestionIndices = questionIndices || exercise.questions.map((_, index) => index);
  const questions = originalQuestionIndices.map((index) => exercise.questions[index]);
  if (!questions.length || questions.some((question) => !question)) {
    throw new Error(`Daftar soal latihan tidak valid: ${exerciseId}`);
  }
  const page = document.createElement('section');
  page.className = 'practice-quiz-page page-enter';
  page.setAttribute('aria-label', `Latihan ${exercise.title}`);
  page.innerHTML = `
    <div class="practice-quiz-decoration practice-quiz-decoration--top" aria-hidden="true"></div>
    <header class="practice-quiz-header">
      <button type="button" class="practice-quiz-back" data-action="back" aria-label="Kembali ke daftar latihan">
        ${getUiIcon('arrowLeft', 'practice-back-icon')}
      </button>
      <div class="practice-quiz-heading">
        <h1 class="practice-quiz-title"></h1>
        <p class="practice-question-counter"></p>
      </div>
    </header>

    <div class="practice-progress" style="--practice-question-count:${questions.length}" role="progressbar" aria-label="Progres latihan" aria-valuemin="0" aria-valuemax="${questions.length}">
      ${questions.map((_, index) => `<span data-progress="${index}"></span>`).join('')}
    </div>

    <main class="practice-quiz-body">
      <section class="practice-question-card">
        <h2 class="practice-question"></h2>
      </section>
      <div class="practice-answers" role="group" aria-label="Pilihan jawaban"></div>
      <p class="practice-feedback" role="status" aria-live="polite"></p>
      <div class="practice-confidence">
        <p>Seberapa yakin dengan jawabanmu?</p>
        <div role="group" aria-label="Tingkat keyakinan">
          <button type="button" data-confidence="Ragu">Ragu</button>
          <button type="button" data-confidence="Cukup yakin">Cukup yakin</button>
          <button type="button" data-confidence="Yakin">Yakin</button>
        </div>
      </div>
      <p class="practice-hint" hidden></p>
    </main>

    <div class="practice-quiz-decoration practice-quiz-decoration--bottom" aria-hidden="true"></div>
    <footer class="practice-quiz-actions">
      <button type="button" class="practice-hint-button" data-action="hint">Petunjuk</button>
      <button type="button" class="practice-check-button" data-action="submit">Periksa Jawaban</button>
    </footer>
  `;

  page.querySelector('.practice-quiz-title').textContent = exercise.title;
  const prompt = page.querySelector('.practice-question');
  const answers = page.querySelector('.practice-answers');
  const feedback = page.querySelector('.practice-feedback');
  const counter = page.querySelector('.practice-question-counter');
  const progress = page.querySelector('.practice-progress');
  const hint = page.querySelector('.practice-hint');
  let questionIndex = Math.min(Math.max(initialQuestion, 0), questions.length - 1);
  let selectedAnswer = null;
  let confidence = '';
  let score = initialScore;
  let questionStartedAt = 0;
  let isAnswered = false;
  const attemptAnswers = [];
  const attemptStartedAt = Date.now();

  const renderQuestion = () => {
    const question = questions[questionIndex];
    const originalQuestionIndex = originalQuestionIndices[questionIndex];
    selectedAnswer = null;
    confidence = '';
    isAnswered = false;
    questionStartedAt = Date.now();
    feedback.textContent = '';
    hint.hidden = true;
    hint.textContent = '';
    counter.textContent = `Soal ${questionIndex + 1} dari ${questions.length} · Level ${getQuestionLevel(question, originalQuestionIndex)}`;
    prompt.textContent = question.prompt;
    progress.setAttribute('aria-valuenow', String(questionIndex));
    progress.querySelectorAll('[data-progress]').forEach((segment, index) => {
      segment.className = index === questionIndex
        ? 'is-current'
        : attemptAnswers[index]?.isCorrect === true
        ? 'is-complete'
        : attemptAnswers[index]?.isCorrect === false
        ? 'is-incorrect'
        : '';
    });
    if (question.type === 'isian') {
      answers.innerHTML = '<input type="text" class="practice-answer-input" data-isian-input placeholder="Tulis jawaban..." aria-label="Jawaban isian">';
    } else {
      answers.replaceChildren();
      question.choices.forEach((choice, index) => {
        const button = document.createElement('button');
        button.type = 'button';
        button.className = 'practice-answer';
        button.dataset.answer = String(index);
        button.setAttribute('aria-pressed', 'false');

        const letter = document.createElement('strong');
        letter.textContent = String.fromCharCode(65 + index);
        const label = document.createElement('span');
        label.textContent = choice;
        button.append(letter, label);
        answers.appendChild(button);
      });
    }
    page.querySelectorAll('[data-confidence]').forEach((button) => {
      button.classList.remove('is-selected');
      button.setAttribute('aria-pressed', 'false');
    });
    onProgress?.({
      exerciseId,
      questionNumber: questionIndex + 1,
      originalQuestionNumber: originalQuestionIndex + 1,
      score,
    });
  };

  const submitAnswer = async () => {
    if (isAnswered) return;
    const isianInput = page.querySelector('[data-isian-input]');
    const isianValue = isianInput?.value.trim() || '';
    if (selectedAnswer === null && questionIndex >= 0 && questions[questionIndex].type !== 'isian') {
      feedback.textContent = 'Pilih salah satu jawaban terlebih dahulu.';
      return;
    }
    if (questions[questionIndex].type === 'isian' && !isianValue) {
      feedback.textContent = 'Tulis jawaban terlebih dahulu.';
      return;
    }

    const question = questions[questionIndex];
    let isCorrect = selectedAnswer === question.answer;
    let apiResult = null;
    if (submitAnswerToApi && attemptId && question.id) {
      try {
        const option = question.options?.[selectedAnswer];
        apiResult = await submitAnswerToApi({
          soalId: question.id,
          ...(question.type === 'isian'
            ? { isian: isianValue }
            : { opsiId: option?.id }),
          yakin: confidence === 'Ragu' ? 'ragu' : confidence === 'Cukup yakin' ? 'cukup' : confidence === 'Yakin' ? 'yakin' : null,
          waktuMs: Math.max(0, Math.round((Date.now() - questionStartedAt))),
        });
        isCorrect = apiResult.benar;
        question.answer = apiResult.kunciHuruf
          ? question.options.findIndex((option) => option.huruf === apiResult.kunciHuruf)
          : question.answer;
        question.correctAnswerText = apiResult.kunciTeks || '';
        question.explanation = apiResult.pembahasan || question.explanation;
      } catch (error) {
        feedback.textContent = error.message;
        return;
      }
    }
    const originalQuestionIndex = originalQuestionIndices[questionIndex];
    const elapsed = Math.max(0, (Date.now() - questionStartedAt) / 1000);
    const earnedPoints = isCorrect
      ? (apiResult?.poin !== undefined && apiResult?.poin !== null
        ? Number(apiResult.poin)
        : Math.max(50, Math.round(150 - elapsed * 5)))
      : 0;
    score += earnedPoints;
    isAnswered = true;
    attemptAnswers[questionIndex] = {
      question,
      questionNumber: originalQuestionIndex + 1,
      selectedAnswer,
      isCorrect,
      confidence,
      earnedPoints,
      elapsedSeconds: elapsed,
      level: getQuestionLevel(question, originalQuestionIndex),
    };
    answers.querySelectorAll('.practice-answer').forEach((button, index) => {
      button.disabled = true;
      const apiCorrectIndex = apiResult?.kunciHuruf
        ? question.choices.findIndex((_, choiceIndex) =>
            question.options?.[choiceIndex]?.huruf === apiResult.kunciHuruf)
        : question.answer;
      if (index === apiCorrectIndex) button.classList.add('is-correct');
      if (index === selectedAnswer && !isCorrect) button.classList.add('is-wrong');
    });
    const correctAnswerText = question.type === 'isian'
      ? question.correctAnswerText
      : question.choices[question.answer];
    feedback.textContent = isCorrect
      ? `Benar! Kamu mendapat ${earnedPoints} poin.`
      : `Belum tepat. Jawaban benar: ${correctAnswerText || '—'}.`;

    onShowResult?.({
      isCorrect,
      question,
      questionNumber: questionIndex + 1,
      originalQuestionNumber: originalQuestionIndex + 1,
      totalQuestions: questions.length,
      selectedAnswer,
      selectedText: question.type === 'isian' ? isianValue : '',
      confidence,
      earnedPoints,
      totalPoints: score,
      hasNext: questionIndex < questions.length - 1,
      exerciseId: exercise.id,
      exerciseTitle: exercise.title,
      totalExerciseQuestions: exercise.questions.length,
      attemptAnswers: attemptAnswers.filter(Boolean),
      correctCount: attemptAnswers.filter((answer) => answer?.isCorrect).length,
      wrongQuestionNumbers: attemptAnswers
        .filter((answer) => answer && !answer.isCorrect)
        .map((answer) => answer.questionNumber),
      wrongQuestionIndices: attemptAnswers
        .map((answer, index) => answer && !answer.isCorrect ? originalQuestionIndices[index] : null)
        .filter((index) => index !== null),
      totalTimeSeconds: Math.max(1, Math.round((Date.now() - attemptStartedAt) / 1000)),
      timedOut: false,
    });
  };

  page.addEventListener('click', (event) => {
    const action = event.target.closest('[data-action]')?.dataset.action;
    if (action === 'back') {
      onBack?.();
      return;
    }
    if (action === 'submit') {
      submitAnswer();
      return;
    }
    if (action === 'hint') {
      hint.textContent = questions[questionIndex].hint || 'Baca kembali soal, lalu cari informasi penting yang membantu menemukan jawabannya.';
      hint.hidden = false;
      return;
    }

    const confidenceButton = event.target.closest('[data-confidence]');
    if (confidenceButton) {
      confidence = confidenceButton.dataset.confidence;
      page.querySelectorAll('[data-confidence]').forEach((button) => {
        const selected = button === confidenceButton;
        button.classList.toggle('is-selected', selected);
        button.setAttribute('aria-pressed', String(selected));
      });
      return;
    }

    const answerButton = event.target.closest('[data-answer]');
    if (!answerButton || isAnswered) return;
    selectedAnswer = Number(answerButton.dataset.answer);
    answers.querySelectorAll('.practice-answer').forEach((button) => {
      const selected = button === answerButton;
      button.classList.toggle('is-selected', selected);
      button.setAttribute('aria-pressed', String(selected));
    });
    feedback.textContent = '';
  });

  renderQuestion();

  return {
    element: page,
    getQuestionCount: () => questions.length,
    getAnsweredCount: () => attemptAnswers.filter(Boolean).length,
    advanceQuestion() {
      if (questionIndex >= questions.length - 1) return false;
      questionIndex += 1;
      renderQuestion();
      return true;
    },
  };
}

function getQuestionLevel(question, index) {
  if (question.level) return question.level;
  return ['C1', 'C2', 'C3', 'C4'][index % 4];
}

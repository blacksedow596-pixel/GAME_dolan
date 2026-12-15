import './styles/variables.css';
import './styles/main.css';

import { INITIAL_NOTIFICATIONS, STUDENT_PROFILE } from './data/homeData.js';

import { createSplashScreen } from './components/SplashScreen.js';
import { createHomePage } from './pages/HomePage.js';
import { createBottomNav } from './components/BottomNav.js';
import { createNotificationSheet } from './components/NotificationSheet.js';
import { createPlaceholderPage } from './components/PlaceholderPage.js';
import { createArenaPage } from './pages/ArenaPage.js';
import { createArenaQuizPage } from './pages/ArenaQuizPage.js';
import { createPracticeQuizPage } from './pages/PracticeQuizPage.js';
import { createGameResultPage } from './pages/GameResultPage.js';
import { createExerciseListPage } from './pages/ExerciseListPage.js';
import { createExerciseSummaryPage } from './pages/ExerciseSummaryPage.js';
import { createRankingsPage } from './pages/RankingsPage.js';
import { createProfilePage } from './pages/ProfilePage.js';
import { createSettingsPage } from './pages/SettingsPage.js';
import { EXERCISES, LEADERBOARD_PEERS } from './data/exercises.js';
import {
  ApiError,
  loginStudent,
<<<<<<< HEAD
=======
  switchStudentAccount,
  getSavedStudentCredentials,
>>>>>>> branch-lokal
  joinArenaSession,
  listExercises,
  startExercise,
  submitExerciseAnswer,
  submitArenaSessionAnswer,
  getArenaSessionProgress,
  getStudentRanking,
  getStudentHome,
} from './services/api.js';

<<<<<<< HEAD
const BOTTOM_NAV_ROUTES = new Set(['beranda', 'latihan', 'peringkat', 'leaderboard', 'profil']);
=======
const BOTTOM_NAV_ROUTES = new Set(['beranda', 'latihan', 'peringkat', 'leaderboard', 'profil', 'pengaturan']);
const PREFS_STORAGE_KEY = 'dolan_profile_settings';
const DEFAULT_PREFERENCES = {
  customName: '',
  autoSync: true,
  showArenaResultTimer: true,
  confirmBeforeExit: true,
  soundEffects: true,
};

function loadPreferences() {
  try {
    const raw = localStorage.getItem(PREFS_STORAGE_KEY);
    if (!raw) return { ...DEFAULT_PREFERENCES };
    return { ...DEFAULT_PREFERENCES, ...JSON.parse(raw) };
  } catch {
    return { ...DEFAULT_PREFERENCES };
  }
}

function savePreferences(prefs) {
  try {
    localStorage.setItem(PREFS_STORAGE_KEY, JSON.stringify(prefs));
  } catch {
    // Abaikan jika penyimpanan penuh/diblokir.
  }
}

function playFeedbackSound(isCorrect) {
  try {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return;
    const ctx = new AudioCtx();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(isCorrect ? 587.33 : 261.63, ctx.currentTime);
    osc.frequency.exponentialRampToValueAtTime(isCorrect ? 880 : 196, ctx.currentTime + 0.14);
    gain.gain.setValueAtTime(0.08, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.18);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start();
    osc.stop(ctx.currentTime + 0.19);
    osc.onended = () => ctx.close().catch(() => {});
  } catch {
    // Abaikan jika audio diblokir browser.
  }
}
>>>>>>> branch-lokal


/**
 * Entry point aplikasi DOLAN (Bagian Orang 1: Splash Screen & Beranda Mobile).
 */
function initApp() {
  const root = document.getElementById('app');
  if (!root) return;

  const initialPrefs = loadPreferences();
  const initialCredentials = getSavedStudentCredentials();

  const state = {
    screen: 'splash', // 'splash' | 'app'
    route: 'beranda',
    notifications: INITIAL_NOTIFICATIONS.map((item) => ({ ...item })),
    isNotifOpen: false,
    result: null,
    arenaResult: null,
    totalPoints: 940,
    studentName: initialPrefs.customName || STUDENT_PROFILE.name,
    studentClass: STUDENT_PROFILE.className,
    studentTeam: '',
    credentials: initialCredentials,
    preferences: initialPrefs,
    apiStats: null,
    profileActivity: {
      week: { completed: 12, studySeconds: 16200, correctAnswers: 92, totalAnswers: 100 },
      month: { completed: 38, studySeconds: 54720, correctAnswers: 374, totalAnswers: 420 },
    },
    exerciseProgress: {},
    exerciseId: null,
    activeExerciseId: null,
    currentQuestionNumber: 1,
    leaderboardExerciseId: null,
    apiExercises: [],
<<<<<<< HEAD
=======
    isLoadingExercises: true,
    exercisesError: '',
>>>>>>> branch-lokal
    studentToken: null,
    apiStudent: null,
    activeSessions: [],
    selectedArenaRoomCode: null,
    arenaSessionId: null,
    arenaProgress: null,
    rank: 2,
  };

  let activeSplash = null;
  let activeHome = null;
  let activeBottomNav = null;
  let activeSheet = null;
  let activeInteractivePage = null;
  let quizSession = null;
<<<<<<< HEAD
=======
  let lastPracticeQuestions = [];
>>>>>>> branch-lokal
  let arenaSession = null;
  let arenaProgressTimer = null;
  let arenaProgressRequestActive = false;
  let arenaProgressGeneration = 0;
<<<<<<< HEAD
=======
  let exercisesRefreshPromise = null;
>>>>>>> branch-lokal

  let mainContainer = null;
  let studentLoginPromise = null;

<<<<<<< HEAD
  const ensureStudentLogin = () => {
    if (state.studentToken) return Promise.resolve({ token: state.studentToken });
    if (!studentLoginPromise) {
      studentLoginPromise = loginStudent()
=======
  const ensureStudentLogin = ({ forceRefresh = false } = {}) => {
    if (!forceRefresh && state.studentToken) {
      return Promise.resolve({ token: state.studentToken });
    }
    if (forceRefresh) {
      state.studentToken = null;
      studentLoginPromise = null;
    }
    if (!studentLoginPromise) {
      studentLoginPromise = loginStudent({ forceRefresh })
>>>>>>> branch-lokal
        .then((login) => {
          state.studentToken = login.token;
          return login;
        })
        .finally(() => {
          studentLoginPromise = null;
        });
    }
    return studentLoginPromise;
  };

<<<<<<< HEAD
=======
  const withStudentAuth = async (operation) => {
    let login = await ensureStudentLogin();
    try {
      return await operation(login.token);
    } catch (error) {
      if (error.status === 401) {
        login = await ensureStudentLogin({ forceRefresh: true });
        return operation(login.token);
      }
      throw error;
    }
  };

  const syncExercisesFromApi = ({ showLoading = false } = {}) => {
    if (exercisesRefreshPromise) return exercisesRefreshPromise;
    if (showLoading && !state.apiExercises.length) {
      state.isLoadingExercises = true;
      state.exercisesError = '';
      if (state.route === 'latihan') renderCurrentRoute();
    }

    exercisesRefreshPromise = withStudentAuth((token) => listExercises(token))
      .then((exercises) => {
        const mapped = mapApiExercises(exercises);
        const previousSnapshot = JSON.stringify(state.apiExercises);
        state.apiExercises = mapped;
        state.isLoadingExercises = false;
        state.exercisesError = '';
        if (mapped.length && !mapped.some((item) => item.id === state.activeExerciseId)) {
          state.activeExerciseId = mapped[0].id;
        }
        if (state.route === 'latihan' && (previousSnapshot !== JSON.stringify(mapped) || showLoading)) {
          renderCurrentRoute();
        }
        return mapped;
      })
      .catch((error) => {
        state.isLoadingExercises = false;
        state.exercisesError = error.message || 'Gagal memuat daftar latihan dari API.';
        if (state.route === 'latihan') renderCurrentRoute();
        console.error(error);
        return null;
      })
      .finally(() => {
        exercisesRefreshPromise = null;
      });

    return exercisesRefreshPromise;
  };

  const applyStudentOverview = ({ home, exercises, ranking } = {}) => {
    if (home) {
      state.apiStudent = home.siswa || null;
      state.studentClass = home.siswa?.kelas || state.studentClass;
      state.studentTeam = home.siswa?.tim || '';
      state.studentName = state.preferences.customName || home.siswa?.nama || state.studentName;
      state.apiStats = home.statistik || null;
      state.activeSessions = home.sesiTersedia || home.sesiBerlangsung || [];
    }
    if (exercises) {
      state.apiExercises = mapApiExercises(exercises);
      state.isLoadingExercises = false;
      state.exercisesError = '';
      if (state.apiExercises.length && !state.apiExercises.some((item) => item.id === state.activeExerciseId)) {
        state.activeExerciseId = state.apiExercises[0].id;
      }
    }
    if (ranking) {
      const myRank = ranking?.siswa?.find((item) => item.saya);
      if (myRank) {
        state.rank = myRank.peringkat;
        if (Number.isFinite(Number(myRank.poin))) {
          state.totalPoints = Number(myRank.poin);
        }
      }
    }
  };

  const syncAllStudentData = async () => {
    const [home, exercises, ranking] = await Promise.all([
      withStudentAuth((token) => getStudentHome(token)),
      withStudentAuth((token) => listExercises(token)),
      withStudentAuth((token) => getStudentRanking(token, 'minggu')),
    ]);
    applyStudentOverview({ home, exercises, ranking });
    state.credentials = getSavedStudentCredentials();
    renderCurrentRoute();
    return home?.siswa;
  };

  const handleSwitchAccount = async ({ code, nis }) => {
    const switched = await switchStudentAccount({ code, nis });
    stopArenaProgressPolling();
    arenaSession = null;
    quizSession = null;
    state.result = null;
    state.arenaResult = null;
    state.arenaSessionId = null;
    state.arenaProgress = null;
    state.exerciseProgress = {};
    state.exerciseId = null;
    state.activeExerciseId = null;
    state.currentQuestionNumber = 1;
    state.studentToken = switched.token;
    state.credentials = getSavedStudentCredentials();
    state.preferences = { ...state.preferences, customName: '' };
    savePreferences(state.preferences);
    if (switched.siswa) {
      state.apiStudent = switched.siswa;
      state.studentName = switched.siswa.nama || state.studentName;
      state.studentClass = switched.siswa.kelas || state.studentClass;
      state.studentTeam = switched.siswa.tim || '';
    }
    await syncAllStudentData();
    return switched.siswa;
  };

>>>>>>> branch-lokal
  const stopArenaProgressPolling = () => {
    arenaProgressGeneration += 1;
    if (arenaProgressTimer !== null) window.clearInterval(arenaProgressTimer);
    arenaProgressTimer = null;
    arenaProgressRequestActive = false;
  };

  const startArenaProgressPolling = (token, sessionId) => {
    stopArenaProgressPolling();
    const generation = arenaProgressGeneration;
    const synchronize = async () => {
      if (generation !== arenaProgressGeneration || arenaProgressRequestActive) return;
      arenaProgressRequestActive = true;
      try {
        const progres = await getArenaSessionProgress(token, sessionId);
        if (generation !== arenaProgressGeneration || state.arenaSessionId !== sessionId) return;
        const previous = state.arenaProgress;
<<<<<<< HEAD
        const questionChanged = Boolean(progres.soalId)
          && (progres.soalId !== previous?.soalId || progres.mulaiMs !== previous?.mulaiMs);
        state.arenaProgress = progres;
        const componentChangedQuestion = arenaSession?.syncProgress(progres) || false;
=======
        const prevStartedMs = Number(previous?.mulaiMs) || 0;
        const nextStartedMs = Number(progres.mulaiMs) || 0;
        const questionChanged = Boolean(progres.soalId)
          && (progres.soalId !== previous?.soalId
            || (prevStartedMs > 0 && nextStartedMs > 0 && nextStartedMs !== prevStartedMs));
        state.arenaProgress = progres;
        const componentChangedQuestion = arenaSession?.syncProgress(progres) || false;
        if (state.route === 'arena-hasil') {
          activeInteractivePage?.syncArenaProgress?.(progres);
        }
>>>>>>> branch-lokal
        if (questionChanged && componentChangedQuestion && state.route === 'arena-hasil') {
          state.arenaResult = null;
          navigateTo('arena-game');
        }
        if (progres.status === 'selesai') stopArenaProgressPolling();
      } catch (error) {
        if (generation === arenaProgressGeneration) console.error(error);
      } finally {
        if (generation === arenaProgressGeneration) arenaProgressRequestActive = false;
      }
    };

    synchronize();
    arenaProgressTimer = window.setInterval(synchronize, 1000);
  };

  const getUnreadCount = () =>
    state.notifications.filter((item) => item.unread).length;

  const closeNotifications = () => {
    if (!state.isNotifOpen || !activeSheet) return;
    state.isNotifOpen = false;
    activeSheet.classList.add('is-closing');
    const sheetToRemove = activeSheet;
    activeSheet = null;
    window.setTimeout(() => {
      sheetToRemove.remove();
    }, 220);
  };

  const openNotifications = () => {
    if (state.isNotifOpen) return;
    state.isNotifOpen = true;

    const renderSheet = () => {
      if (activeSheet) activeSheet.remove();
      activeSheet = createNotificationSheet({
        notifications: state.notifications,
        onClose: closeNotifications,
        onMarkAllRead: () => {
          state.notifications = state.notifications.map((item) => ({
            ...item,
            unread: false,
          }));
          activeHome?.updateNotificationBadge(0);
          renderSheet();
        },
        onSelectNotification: (notifId) => {
          state.notifications = state.notifications.map((item) =>
            item.id === notifId ? { ...item, unread: false } : item
          );
          activeHome?.updateNotificationBadge(getUnreadCount());
          renderSheet();
        },
      });
      shellEl.appendChild(activeSheet);
    };

    renderSheet();
  };

  const navigateTo = (targetRoute, roomCode) => {
    if (targetRoute === 'arena') {
      state.selectedArenaRoomCode = roomCode || null;
    }
    if (!targetRoute || state.route === targetRoute) return;
    state.route = targetRoute;
    renderCurrentRoute();
    if (targetRoute === 'latihan') {
      syncExercisesFromApi({ showLoading: !state.apiExercises.length });
    }
  };

  const recordExerciseCompletion = (result) => {
    const exercise = state.apiExercises.find((item) => item.id === result.exerciseId)
      || EXERCISES.find((item) => item.id === result.exerciseId);
    if (!exercise) throw new Error(`Latihan tidak ditemukan: ${result.exerciseId}`);
    const previous = state.exerciseProgress[exercise.id];
    state.totalPoints += result.totalPoints;
    state.exerciseProgress[exercise.id] = {
      bestScore: Math.max(previous?.bestScore ?? 0, result.totalPoints),
      attempts: (previous?.attempts ?? 0) + 1,
    };
    Object.values(state.profileActivity).forEach((activity) => {
      activity.completed += 1;
      activity.studySeconds += result.totalTimeSeconds || 0;
      activity.correctAnswers += result.correctCount || 0;
      activity.totalAnswers += result.attemptAnswers?.length || 0;
    });
    state.leaderboardExerciseId = exercise.id;
  };

<<<<<<< HEAD
  const createPracticeSession = (exerciseId, questionIndices, apiData) => createPracticeQuizPage({
    exerciseId,
    exercise: state.apiExercises.find((item) => item.id === exerciseId),
    questions: apiData?.questions,
    attemptId: apiData?.attemptId,
    submitAnswerToApi: apiData?.attemptId
      ? (answer) => submitExerciseAnswer(state.studentToken, apiData.attemptId, answer)
      : undefined,
    questionIndices,
    onProgress: ({ questionNumber }) => {
      state.activeExerciseId = exerciseId;
      state.currentQuestionNumber = questionNumber;
    },
    onBack: () => navigateTo('latihan'),
    onShowResult: (result) => {
      state.result = result;
      state.currentQuestionNumber = result.hasNext
        ? result.questionNumber + 1
        : result.questionNumber;
      if (result.hasNext) {
        navigateTo('hasil');
      } else {
        recordExerciseCompletion(result);
        navigateTo('latihan-hasil');
      }
    },
  });


=======
  const createPracticeSession = (exerciseId, questionIndices, apiData) => {
    if (apiData?.questions?.length) {
      lastPracticeQuestions = apiData.questions;
    }
    return createPracticeQuizPage({
      exerciseId,
      exercise: state.apiExercises.find((item) => item.id === exerciseId),
      questions: apiData?.questions,
      attemptId: apiData?.attemptId,
      submitAnswerToApi: apiData?.attemptId
        ? (answer) => withStudentAuth((token) => submitExerciseAnswer(token, apiData.attemptId, answer))
        : undefined,
      questionIndices,
      onProgress: ({ questionNumber }) => {
        state.activeExerciseId = exerciseId;
        state.currentQuestionNumber = questionNumber;
      },
      onBack: () => {
        if (state.preferences.confirmBeforeExit && !window.confirm('Keluar dari sesi latihan saat ini?')) {
          return;
        }
        navigateTo('latihan');
      },
      onShowResult: (result) => {
        if (state.preferences.soundEffects) {
          playFeedbackSound(result.isCorrect);
        }
        state.result = result;
        state.currentQuestionNumber = result.hasNext
          ? result.questionNumber + 1
          : result.questionNumber;
        if (result.hasNext) {
          navigateTo('hasil');
        } else {
          recordExerciseCompletion(result);
          navigateTo('latihan-hasil');
        }
      },
    });
  };


>>>>>>> branch-lokal
  const renderCurrentRoute = () => {
    if (!mainContainer) return;
    activeInteractivePage?.destroy?.();
    activeInteractivePage = null;
    mainContainer.innerHTML = '';
    activeHome = null;

    if (state.route === 'arena') {
      mainContainer.className = 'app-content arena-app-content';
      activeBottomNav?.element.remove();
      const arena = createArenaPage({
        initialRoomCode: state.selectedArenaRoomCode || state.activeSessions[0]?.kodeRoom,
        initialPlayerName: state.studentName,
        onBack: () => navigateTo('beranda'),
        onJoinRoom: async ({ roomCode }) => {
          let login = await ensureStudentLogin();
          let joined;
          try {
            joined = await joinArenaSession(login.token, roomCode);
          } catch (error) {
            if (error.status === 401) {
              state.studentToken = null;
              login = await ensureStudentLogin();
              joined = await joinArenaSession(login.token, roomCode);
            } else if (error.status === 404) {
              throw new ApiError('Kode room salah atau sesi tidak ditemukan.', 404);
            } else {
              throw error;
            }
          }
          if (joined.sesi.status !== 'berlangsung') {
            throw new ApiError('Sesi belum dimulai guru. Coba lagi setelah guru memulainya dari smartboard.', 409);
          }
          if (!joined.soal?.length) {
            throw new ApiError('Sesi ini belum memiliki soal yang bisa dimainkan.', 409);
          }
          return { ...joined, token: login.token };
        },
        onStartQuiz: ({ playerName, sesi, soal, token, progres }) => {
          state.arenaSessionId = sesi.id;
          state.arenaProgress = progres;
          arenaSession = createArenaQuizPage({
            session: sesi,
            playerName,
            initialProgress: progres,
            questions: soal.map((item) => ({
              id: item.id,
              prompt: item.teks,
              choices: item.opsi.map((option) => option.teks),
              options: item.opsi,
              type: item.tipe,
              level: item.bloom,
              durationSeconds: item.durasiDetik,
            })),
            onSubmitAnswer: ({ question, selectedAnswer, typedAnswer, timeMs, timedOut }) => {
              const answer = { soalId: question.id, waktuMs: Math.round(timeMs) };
              if (timedOut) {
                answer.timeout = true;
              } else if (question.type === 'isian') {
                answer.isian = typedAnswer;
              } else {
                answer.opsiId = question.options[selectedAnswer]?.id;
              }
              return submitArenaSessionAnswer(token, sesi.id, answer);
            },
            onBack: () => {
<<<<<<< HEAD
=======
              if (state.preferences.confirmBeforeExit && !window.confirm('Keluar dari sesi ASALink Arena?')) {
                return;
              }
>>>>>>> branch-lokal
              stopArenaProgressPolling();
              state.arenaSessionId = null;
              state.arenaProgress = null;
              arenaSession = null;
              navigateTo('arena', state.selectedArenaRoomCode || '');
            },
            onShowResult: (result) => {
              if (state.preferences.soundEffects) {
                playFeedbackSound(result.isCorrect);
              }
              state.arenaResult = result;
              navigateTo('arena-hasil');
            },
          });
          startArenaProgressPolling(token, sesi.id);
          navigateTo('arena-game');
        },

      });
      activeInteractivePage = arena;
      mainContainer.appendChild(arena.element);
    } else if (state.route === 'latihan') {
      mainContainer.className = 'app-content exercise-list-app-content';
      if (activeBottomNav) shellEl.appendChild(activeBottomNav.element);
      const exerciseList = createExerciseListPage({
        progress: state.exerciseProgress,
        exercises: state.apiExercises,
<<<<<<< HEAD
        activeExerciseId: state.activeExerciseId,
        activeQuestionNumber: state.currentQuestionNumber,
        onStartExercise: async (exerciseId) => {
          if (quizSession && state.exerciseId === exerciseId) {
            navigateTo(state.result?.exerciseId === exerciseId
              ? state.result.hasNext ? 'hasil' : 'latihan-hasil'
              : 'kerjakan');
            return;
          }
          let apiData = null;
          if (state.studentToken) {
            try {
              const started = await startExercise(state.studentToken, exerciseId);
              apiData = {
                attemptId: started.percobaanId,
                questions: started.soal,
              };
            } catch (error) {
              window.alert(error.message);
              return;
            }
          }
=======
        isLoading: state.isLoadingExercises,
        error: state.exercisesError,
        activeExerciseId: state.activeExerciseId,
        activeQuestionNumber: state.currentQuestionNumber,
        onRetryLoad: () => syncExercisesFromApi({ showLoading: true }),
        onStartExercise: async (rawExerciseId) => {
          const matchedExercise = state.apiExercises.find(
            (item) => String(item.id) === String(rawExerciseId)
          );
          const exerciseId = matchedExercise ? matchedExercise.id : rawExerciseId;
          const isFinished = state.result?.exerciseId === exerciseId && !state.result.hasNext;
          const canResume = Boolean(
            quizSession
            && state.exerciseId === exerciseId
            && !isFinished
            && quizSession.getAnsweredCount?.() > 0
            && (!matchedExercise || quizSession.getQuestionCount?.() === matchedExercise.questionCount)
          );
          if (canResume) {
            navigateTo(state.result?.exerciseId === exerciseId ? 'hasil' : 'kerjakan');
            return;
          }

          let apiData = null;
          try {
            const started = await withStudentAuth((token) => startExercise(token, exerciseId));
            apiData = {
              attemptId: started.percobaanId,
              questions: started.soal,
            };
            if (matchedExercise && Array.isArray(started.soal)) {
              matchedExercise.questionCount = started.soal.length;
            }
          } catch (error) {
            window.alert(error.message || 'Gagal memulai latihan dari API.');
            return;
          }

          if (!apiData.questions?.length) {
            window.alert('Kuis ini belum memiliki soal di bank soal backend.');
            return;
          }

>>>>>>> branch-lokal
          state.exerciseId = exerciseId;
          state.activeExerciseId = exerciseId;
          state.currentQuestionNumber = 1;
          state.result = null;
          quizSession = createPracticeSession(exerciseId, undefined, apiData);
          navigateTo('kerjakan');
        },
      });
      mainContainer.appendChild(exerciseList.element);
    } else if (state.route === 'kerjakan') {
      mainContainer.className = 'app-content practice-app-content';
      activeBottomNav?.element.remove();
      activeInteractivePage = quizSession;
      if (quizSession) mainContainer.appendChild(quizSession.element);

    } else if (state.route === 'hasil') {
      mainContainer.className = 'app-content result-app-content';
      activeBottomNav?.element.remove();
      activeInteractivePage = createGameResultPage({
        ...state.result,
        rank: `#${getCurrentRank(state.totalPoints + (state.result?.hasNext ? 0 : state.result?.totalPoints ?? 0))}`,
        onBackToExercises: () => {
          if (state.result?.hasNext) {
            state.result = null;
            quizSession?.advanceQuestion();
          }
          navigateTo('latihan');
        },
        onNextQuestion: () => {
          state.result = null;
          if (quizSession?.advanceQuestion()) navigateTo('kerjakan');
        },
        onFinish: () => {
          if (state.result && !state.result.hasNext) navigateTo('latihan-hasil');
        },
      });
      mainContainer.appendChild(activeInteractivePage.element);
    } else if (state.route === 'latihan-hasil') {
      mainContainer.className = 'app-content result-app-content';
      activeBottomNav?.element.remove();
      const exercise = state.apiExercises.find((item) => item.id === state.result?.exerciseId)
        || EXERCISES.find((item) => item.id === state.result?.exerciseId);
      activeInteractivePage = createExerciseSummaryPage({
        exercise,
        result: state.result,
        studentName: state.studentName,
        onClose: () => {
          quizSession = null;
          state.result = null;
          navigateTo('latihan');
        },
        onRetryWrong: async () => {
          const questionIndices = state.result?.wrongQuestionIndices || [];
          const wrongIds = new Set(
            (state.result?.attemptAnswers || [])
              .filter((answer) => answer && !answer.isCorrect && answer.question?.id)
              .map((answer) => answer.question.id)
          );
          if (!exercise || !questionIndices.length) return;
          let apiData = null;
          let targetIndices = questionIndices;
          try {
            const started = await withStudentAuth((token) => startExercise(token, exercise.id));
            apiData = {
              attemptId: started.percobaanId,
              questions: started.soal,
            };
            if (wrongIds.size && Array.isArray(started.soal)) {
              const matchedIndices = started.soal
                .map((item, idx) => (wrongIds.has(item.id) ? idx : -1))
                .filter((idx) => idx >= 0);
              if (matchedIndices.length) targetIndices = matchedIndices;
            }
          } catch (error) {
            if (!lastPracticeQuestions.length) {
              window.alert(error.message || 'Gagal mengulang soal dari API.');
              return;
            }
            apiData = { questions: lastPracticeQuestions };
          }
          state.exerciseId = exercise.id;
          state.activeExerciseId = exercise.id;
          state.currentQuestionNumber = 1;
          state.result = null;
          quizSession = createPracticeSession(exercise.id, targetIndices, apiData);
          navigateTo('kerjakan');
        },
        onOpenLeaderboard: () => {
          if (!exercise) return;
          state.leaderboardExerciseId = exercise.id;
          navigateTo('leaderboard');
        },
      });
      mainContainer.appendChild(activeInteractivePage.element);
    } else if (state.route === 'arena-game') {
      mainContainer.className = 'app-content quiz-app-content';
      activeBottomNav?.element.remove();
      activeInteractivePage = arenaSession;
      if (arenaSession) {
        mainContainer.appendChild(arenaSession.element);
        arenaSession.resumeSync?.(state.arenaProgress);
      }
    } else if (state.route === 'arena-hasil') {
      mainContainer.className = 'app-content result-app-content';
      activeBottomNav?.element.remove();
      activeInteractivePage = createGameResultPage({
        ...state.arenaResult,
        rank: '#—',
        primaryLabel: 'Kembali ke Arena',
        finishLabel: 'Selesai bermain',
        nextLabel: 'Tunggu soal berikutnya dari guru',
        exerciseTitle: state.arenaResult?.exerciseTitle || 'Sesi Arena',
<<<<<<< HEAD
=======
        showLiveTimer: state.preferences.showArenaResultTimer,
        arenaProgress: state.arenaProgress,
>>>>>>> branch-lokal
        onBackToExercises: () => {
          stopArenaProgressPolling();
          state.arenaSessionId = null;
          state.arenaProgress = null;
          arenaSession = null;
          state.arenaResult = null;
          navigateTo('arena', state.selectedArenaRoomCode || '');
        },
        onNextQuestion: () => {
          state.arenaResult = null;
          navigateTo('arena-game');
        },
        onFinish: () => {
          stopArenaProgressPolling();
          state.arenaSessionId = null;
          state.arenaProgress = null;
          arenaSession = null;
          state.arenaResult = null;

          navigateTo('beranda');
        },
      });
      mainContainer.appendChild(activeInteractivePage.element);
    } else if (state.route === 'leaderboard' || state.route === 'peringkat') {
      mainContainer.className = 'app-content ranking-app-content';
      if (activeBottomNav) shellEl.appendChild(activeBottomNav.element);
      const exercise = state.route === 'leaderboard'
        ? (state.apiExercises.find((item) => item.id === state.leaderboardExerciseId)
          || EXERCISES.find((item) => item.id === state.leaderboardExerciseId))
        : null;
      const leaderboard = createRankingsPage({
        totalPoints: state.totalPoints,
        exercise,
        exercisePoints: exercise
          ? state.exerciseProgress[exercise.id]?.bestScore ?? 0
          : 0,
        studentName: state.studentName,
        studentClass: state.studentClass,
        onBackToExercises: () => navigateTo(exercise ? 'latihan' : 'beranda'),
      });
      mainContainer.appendChild(leaderboard.element);

    } else if (state.route === 'beranda') {
      mainContainer.className = 'app-content';
      if (activeBottomNav) shellEl.appendChild(activeBottomNav.element);
      activeHome = createHomePage({
        unreadNotifications: getUnreadCount(),
        totalPoints: state.totalPoints,
        rank: state.rank,
<<<<<<< HEAD
        studentName: state.studentName,
=======
        accuracy: state.apiStats?.akurasi ?? null,
        studentName: state.studentName,
        studentClass: state.studentClass,
>>>>>>> branch-lokal
        activeSessions: state.activeSessions,

        onOpenNotifications: openNotifications,
        onNavigate: navigateTo,
      });
      mainContainer.appendChild(activeHome.element);
    } else if (state.route === 'profil') {
      mainContainer.className = 'app-content profile-app-content';
      if (activeBottomNav) shellEl.appendChild(activeBottomNav.element);
      activeInteractivePage = createProfilePage({
        name: state.studentName,
        studentClass: state.studentClass,
        studentTeam: state.studentTeam,
        classCode: state.credentials.code,
        nis: state.credentials.nis,
        totalPoints: state.totalPoints,
        rank: state.rank,
        activity: state.profileActivity,
        apiStats: state.apiStats,
        onNavigate: navigateTo,
        onSaveName: (name) => {
          state.preferences = { ...state.preferences, customName: name };
          savePreferences(state.preferences);
          state.studentName = name;
          renderCurrentRoute();
        },
        onSwitchAccount: handleSwitchAccount,
      });
      mainContainer.appendChild(activeInteractivePage.element);

    } else if (state.route === 'pengaturan') {
      mainContainer.className = 'app-content settings-app-content';
      activeBottomNav?.element.remove();
      activeInteractivePage = createSettingsPage({
        studentName: state.studentName,
        apiStudentName: state.apiStudent?.nama || '',
        studentClass: state.studentClass,
        studentTeam: state.studentTeam,
        classCode: state.credentials.code,
        nis: state.credentials.nis,
        apiUrl: (import.meta.env.VITE_API_URL || 'http://localhost:3000').replace(/\/$/, ''),
        preferences: state.preferences,
        onBack: () => navigateTo('profil'),
        onSaveName: (name) => {
          state.preferences = { ...state.preferences, customName: name };
          savePreferences(state.preferences);
          state.studentName = name;
        },
        onResetName: () => {
          state.preferences = { ...state.preferences, customName: '' };
          savePreferences(state.preferences);
          state.studentName = state.apiStudent?.nama || STUDENT_PROFILE.name;
        },
        onSwitchAccount: handleSwitchAccount,
        onUpdatePreferences: (nextPrefs) => {
          state.preferences = { ...state.preferences, ...nextPrefs };
          savePreferences(state.preferences);
        },
        onSyncApi: syncAllStudentData,
        onResetPreferences: () => {
          state.preferences = { ...DEFAULT_PREFERENCES };
          savePreferences(state.preferences);
          state.studentName = state.apiStudent?.nama || STUDENT_PROFILE.name;
          renderCurrentRoute();
        },
      });
      mainContainer.appendChild(activeInteractivePage.element);
<<<<<<< HEAD

=======
>>>>>>> branch-lokal
    } else {
      mainContainer.className = 'app-content';
      if (activeBottomNav) shellEl.appendChild(activeBottomNav.element);
      const placeholder = createPlaceholderPage({
        route: state.route,
        onBackHome: () => navigateTo('beranda'),
      });
      mainContainer.appendChild(placeholder);
    }

<<<<<<< HEAD
    const navHighlight = state.route === 'leaderboard' ? 'peringkat' : state.route;
=======
    const navHighlight = state.route === 'leaderboard'
      ? 'peringkat'
      : state.route === 'pengaturan'
      ? 'profil'
      : state.route;
>>>>>>> branch-lokal
    activeBottomNav?.setActive(navHighlight);
    activeBottomNav?.element.classList.toggle('is-exercise-active', state.route === 'latihan');
    activeBottomNav?.element.classList.toggle('is-ranking-active', state.route === 'peringkat' || state.route === 'leaderboard');
    activeBottomNav?.element.classList.toggle('is-profile-active', state.route === 'profil' || state.route === 'pengaturan');
    shellEl.classList.toggle('is-exercise-screen', state.route === 'latihan');

    mainContainer.scrollTo({ top: 0, behavior: 'instant' });
  };

  // Shell aplikasi mobile terpusat
  const shellEl = document.createElement('div');
  shellEl.className = 'mobile-shell';
  root.innerHTML = '';
  root.appendChild(shellEl);

  const showAppShell = () => {
    state.screen = 'app';
    shellEl.innerHTML = '';

    mainContainer = document.createElement('main');
    mainContainer.className = 'app-content';

    activeBottomNav = createBottomNav({
      activeRoute: state.route,
      onNavigate: navigateTo,
    });

    shellEl.appendChild(mainContainer);
    shellEl.appendChild(activeBottomNav.element);
    renderCurrentRoute();

<<<<<<< HEAD
=======
    const refreshHomeAndExercises = async () => {
      try {
        const [refreshedHome] = await Promise.all([
          withStudentAuth((token) => getStudentHome(token)),
          syncExercisesFromApi(),
        ]);
        applyStudentOverview({ home: refreshedHome });
        activeHome?.updateAvailableSessions(state.activeSessions);
      } catch (error) {
        console.error(error);
      }
    };

>>>>>>> branch-lokal
    ensureStudentLogin()
      .then(async (login) => {
        const [home, exercises, ranking] = await Promise.all([
          getStudentHome(login.token),
          listExercises(login.token),
          getStudentRanking(login.token, 'minggu'),
        ]);
<<<<<<< HEAD
        state.apiStudent = home.siswa;
        state.studentName = home.siswa?.nama || state.studentName;
        state.activeSessions = home.sesiTersedia || home.sesiBerlangsung || [];
        state.apiExercises = mapApiExercises(exercises);
        if (state.apiExercises.length) {
          state.activeExerciseId = state.apiExercises[0].id;
        }
        const myRank = ranking?.siswa?.find((item) => item.saya);
        if (myRank) state.rank = myRank.peringkat;
        renderCurrentRoute();

        window.setInterval(async () => {
          try {
            const [exercises, refreshedHome] = await Promise.all([
              listExercises(state.studentToken),
              getStudentHome(state.studentToken),
            ]);
            state.apiExercises = mapApiExercises(exercises);
            state.activeSessions = refreshedHome.sesiTersedia || refreshedHome.sesiBerlangsung || [];
            activeHome?.updateAvailableSessions(state.activeSessions);
            if (state.apiExercises.length && !state.apiExercises.some((item) => item.id === state.activeExerciseId)) {
              state.activeExerciseId = state.apiExercises[0].id;
            }
            if (state.route === 'latihan') renderCurrentRoute();
          } catch (error) {
            console.error(error);
          }
        }, 30000);
      })
      .catch((error) => {
        console.error(error);
      });
=======
        applyStudentOverview({ home, exercises, ranking });
        renderCurrentRoute();
      })
      .catch((error) => {
        state.isLoadingExercises = false;
        state.exercisesError = error.message || 'Gagal terhubung ke API.';
        if (state.route === 'latihan') renderCurrentRoute();
        console.error(error);
      });

    window.setInterval(() => {
      if (state.screen !== 'app' || !state.preferences.autoSync) return;
      if (state.route === 'latihan') {
        syncExercisesFromApi();
      } else {
        refreshHomeAndExercises();
      }
    }, 15000);

    window.addEventListener('focus', () => {
      if (state.screen === 'app' && state.route === 'latihan' && state.preferences.autoSync) {
        syncExercisesFromApi();
      }
    });

    document.addEventListener('visibilitychange', () => {
      if (document.visibilityState === 'visible' && state.screen === 'app' && state.route === 'latihan' && state.preferences.autoSync) {
        syncExercisesFromApi();
      }
    });
>>>>>>> branch-lokal
  };

  // Tampilkan Splash Screen pertama kali saat aplikasi dibuka
  activeSplash = createSplashScreen({
    durationMs: 2500,
    onComplete: () => {
      activeSplash?.destroy();
      activeSplash = null;
      showAppShell();
    },
  });

  shellEl.appendChild(activeSplash.element);

  // Tutup panel notifikasi dengan tombol Escape
  window.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && state.isNotifOpen) {
      closeNotifications();
    }
  });
}

function getCurrentRank(points) {
  return LEADERBOARD_PEERS.filter((player) => player.points > points).length + 1;
}

function mapApiExercises(exercises) {
  return (exercises || []).map((item) => ({
    id: item.id,
    title: item.judul,
<<<<<<< HEAD
    subject: item.mapel,
    chapter: item.bab || '',
    level: 'API',
    levelCode: 'C',
    questionCount: Number(item.jumlahSoal || 0),
=======
    subject: item.mapel || 'Umum',
    chapter: item.bab || '',
    targetClass: item.kelasSasaran || '',
    level: 'API',
    levelCode: 'C',
    questionCount: Number(item.jumlahSoal || 0),
    lastScore: item.skorTerakhir ?? null,
>>>>>>> branch-lokal
    leaderboardScores: [],
    questions: [],
  }));
}

initApp();

import './styles/variables.css';
import './styles/main.css';

<<<<<<< HEAD
import { INITIAL_NOTIFICATIONS, STUDENT_PROFILE } from './data/homeData.js';
=======
import { INITIAL_NOTIFICATIONS } from './data/homeData.js';
>>>>>>> 97e9fbd38f14ba0babbf5e10a57cb6973fe46c80
import { createSplashScreen } from './components/SplashScreen.js';
import { createHomePage } from './pages/HomePage.js';
import { createBottomNav } from './components/BottomNav.js';
import { createNotificationSheet } from './components/NotificationSheet.js';
import { createPlaceholderPage } from './components/PlaceholderPage.js';
import { createArenaPage } from './pages/ArenaPage.js';
<<<<<<< HEAD
import { createArenaQuizPage } from './pages/ArenaQuizPage.js';
import { createPracticeQuizPage } from './pages/PracticeQuizPage.js';
import { createGameResultPage } from './pages/GameResultPage.js';
import { createExerciseListPage } from './pages/ExerciseListPage.js';
import { createExerciseSummaryPage } from './pages/ExerciseSummaryPage.js';
import { createRankingsPage } from './pages/RankingsPage.js';
import { createProfilePage } from './pages/ProfilePage.js';
import { EXERCISES, LEADERBOARD_PEERS } from './data/exercises.js';

const BOTTOM_NAV_ROUTES = new Set(['beranda', 'latihan', 'peringkat', 'leaderboard', 'profil']);
=======
import { createQuizPage } from './pages/QuizPage.js';
import { createGameResultPage } from './pages/GameResultPage.js';

const BOTTOM_NAV_ROUTES = new Set(['beranda', 'laporan', 'pengaturan', 'profil']);
>>>>>>> 97e9fbd38f14ba0babbf5e10a57cb6973fe46c80

/**
 * Entry point aplikasi DOLAN (Bagian Orang 1: Splash Screen & Beranda Mobile).
 */
function initApp() {
  const root = document.getElementById('app');
  if (!root) return;

  const state = {
    screen: 'splash', // 'splash' | 'app'
<<<<<<< HEAD
    route: 'beranda',
    notifications: INITIAL_NOTIFICATIONS.map((item) => ({ ...item })),
    isNotifOpen: false,
    result: null,
    arenaResult: null,
    totalPoints: 940,
    studentName: STUDENT_PROFILE.name,
    profileActivity: {
      week: { completed: 12, studySeconds: 16200, correctAnswers: 92, totalAnswers: 100 },
      month: { completed: 38, studySeconds: 54720, correctAnswers: 374, totalAnswers: 420 },
    },
    exerciseProgress: {},
    exerciseId: null,
    activeExerciseId: EXERCISES[0].id,
    currentQuestionNumber: 1,
    leaderboardExerciseId: null,
=======
    route: 'beranda', // 'beranda' | 'laporan' | 'pengaturan' | 'profil' | 'arena' | 'latihan'
    notifications: INITIAL_NOTIFICATIONS.map((item) => ({ ...item })),
    isNotifOpen: false,
    result: null,
    totalPoints: 0,
>>>>>>> 97e9fbd38f14ba0babbf5e10a57cb6973fe46c80
  };

  let activeSplash = null;
  let activeHome = null;
  let activeBottomNav = null;
  let activeSheet = null;
  let activeInteractivePage = null;
  let quizSession = null;
<<<<<<< HEAD
  let arenaSession = null;
=======
>>>>>>> 97e9fbd38f14ba0babbf5e10a57cb6973fe46c80
  let mainContainer = null;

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

  const navigateTo = (targetRoute) => {
    if (!targetRoute || state.route === targetRoute) return;
    state.route = targetRoute;
    renderCurrentRoute();
  };

<<<<<<< HEAD
  const recordExerciseCompletion = (result) => {
    const exercise = EXERCISES.find((item) => item.id === result.exerciseId);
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

  const createPracticeSession = (exerciseId, questionIndices) => createPracticeQuizPage({
    exerciseId,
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
>>>>>>> 97e9fbd38f14ba0babbf5e10a57cb6973fe46c80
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
        onBack: () => navigateTo('beranda'),
<<<<<<< HEAD
        onStartQuiz: ({ playerName }) => {
          arenaSession = createArenaQuizPage({
            playerName,
            onBack: () => {
              arenaSession = null;
              navigateTo('arena');
            },
            onShowResult: (result) => {
              state.arenaResult = result;
              navigateTo('arena-hasil');
            },
          });
          navigateTo('arena-game');
        },
=======
        onStartQuiz: () => navigateTo('latihan'),
>>>>>>> 97e9fbd38f14ba0babbf5e10a57cb6973fe46c80
      });
      activeInteractivePage = arena;
      mainContainer.appendChild(arena.element);
    } else if (state.route === 'latihan') {
<<<<<<< HEAD
      mainContainer.className = 'app-content exercise-list-app-content';
      if (activeBottomNav) shellEl.appendChild(activeBottomNav.element);
      const exerciseList = createExerciseListPage({
        progress: state.exerciseProgress,
        activeExerciseId: state.activeExerciseId,
        activeQuestionNumber: state.currentQuestionNumber,
        onStartExercise: (exerciseId) => {
          if (quizSession && state.exerciseId === exerciseId) {
            navigateTo(state.result?.exerciseId === exerciseId
              ? state.result.hasNext ? 'hasil' : 'latihan-hasil'
              : 'kerjakan');
            return;
          }
          state.exerciseId = exerciseId;
          state.activeExerciseId = exerciseId;
          state.currentQuestionNumber = 1;
          state.result = null;
          quizSession = createPracticeSession(exerciseId);
          navigateTo('kerjakan');
        },
      });
      mainContainer.appendChild(exerciseList.element);
    } else if (state.route === 'kerjakan') {
      mainContainer.className = 'app-content practice-app-content';
      activeBottomNav?.element.remove();
      activeInteractivePage = quizSession;
      if (quizSession) mainContainer.appendChild(quizSession.element);
=======
      mainContainer.className = 'app-content quiz-app-content';
      activeBottomNav?.element.remove();
      if (!quizSession) {
        quizSession = createQuizPage({
          initialScore: state.totalPoints,
          onBack: () => {
            quizSession = null;
            navigateTo('beranda');
          },
          onShowResult: (result) => {
            state.totalPoints = result.totalPoints;
            state.result = result;
            navigateTo('hasil');
          },
        });
      }
      activeInteractivePage = quizSession;
      mainContainer.appendChild(quizSession.element);
>>>>>>> 97e9fbd38f14ba0babbf5e10a57cb6973fe46c80
    } else if (state.route === 'hasil') {
      mainContainer.className = 'app-content result-app-content';
      activeBottomNav?.element.remove();
      activeInteractivePage = createGameResultPage({
        ...state.result,
<<<<<<< HEAD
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
      const exercise = EXERCISES.find((item) => item.id === state.result?.exerciseId);
      activeInteractivePage = createExerciseSummaryPage({
        exercise,
        result: state.result,
        studentName: state.studentName,
        onClose: () => {
          quizSession = null;
          state.result = null;
          navigateTo('latihan');
        },
        onRetryWrong: () => {
          const questionIndices = state.result?.wrongQuestionIndices || [];
          if (!exercise || !questionIndices.length) return;
          state.exerciseId = exercise.id;
          state.activeExerciseId = exercise.id;
          state.currentQuestionNumber = 1;
          state.result = null;
          quizSession = createPracticeSession(exercise.id, questionIndices);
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
      if (arenaSession) mainContainer.appendChild(arenaSession.element);
    } else if (state.route === 'arena-hasil') {
      mainContainer.className = 'app-content result-app-content';
      activeBottomNav?.element.remove();
      activeInteractivePage = createGameResultPage({
        ...state.arenaResult,
        rank: '#—',
        primaryLabel: 'Kembali ke Arena',
        finishLabel: 'Selesai bermain',
        exerciseTitle: 'Speed Clash',
        onBackToExercises: () => {
          arenaSession = null;
          state.arenaResult = null;
          navigateTo('arena');
        },
        onNextQuestion: () => {
          if (arenaSession?.advanceQuestion()) navigateTo('arena-game');
        },
        onFinish: () => {
          arenaSession = null;
          state.arenaResult = null;
=======
        onBackToHome: () => {
          quizSession = null;
          navigateTo('beranda');
        },
        onNextQuestion: () => {
          if (quizSession?.advanceQuestion()) navigateTo('latihan');
        },
        onFinish: () => {
          quizSession = null;
>>>>>>> 97e9fbd38f14ba0babbf5e10a57cb6973fe46c80
          navigateTo('beranda');
        },
      });
      mainContainer.appendChild(activeInteractivePage.element);
<<<<<<< HEAD
    } else if (state.route === 'leaderboard' || state.route === 'peringkat') {
      mainContainer.className = 'app-content ranking-app-content';
      if (activeBottomNav) shellEl.appendChild(activeBottomNav.element);
      const exercise = state.route === 'leaderboard'
        ? EXERCISES.find((item) => item.id === state.leaderboardExerciseId)
        : null;
      const leaderboard = createRankingsPage({
        totalPoints: state.totalPoints,
        exercise,
        exercisePoints: exercise
          ? state.exerciseProgress[exercise.id]?.bestScore ?? 0
          : 0,
        studentName: state.studentName,
        onBackToExercises: () => navigateTo(exercise ? 'latihan' : 'beranda'),
      });
      mainContainer.appendChild(leaderboard.element);
=======
>>>>>>> 97e9fbd38f14ba0babbf5e10a57cb6973fe46c80
    } else if (state.route === 'beranda') {
      mainContainer.className = 'app-content';
      if (activeBottomNav) shellEl.appendChild(activeBottomNav.element);
      activeHome = createHomePage({
        unreadNotifications: getUnreadCount(),
<<<<<<< HEAD
        totalPoints: state.totalPoints,
        rank: getCurrentRank(state.totalPoints),
        studentName: state.studentName,
=======
>>>>>>> 97e9fbd38f14ba0babbf5e10a57cb6973fe46c80
        onOpenNotifications: openNotifications,
        onNavigate: navigateTo,
      });
      mainContainer.appendChild(activeHome.element);
<<<<<<< HEAD
    } else if (state.route === 'profil') {
      mainContainer.className = 'app-content profile-app-content';
      if (activeBottomNav) shellEl.appendChild(activeBottomNav.element);
      activeInteractivePage = createProfilePage({
        name: state.studentName,
        totalPoints: state.totalPoints,
        rank: getCurrentRank(state.totalPoints),
        activity: state.profileActivity,
        onNavigate: navigateTo,
        onSaveName: (name) => {
          state.studentName = name;
          renderCurrentRoute();
        },
      });
      mainContainer.appendChild(activeInteractivePage.element);
=======
>>>>>>> 97e9fbd38f14ba0babbf5e10a57cb6973fe46c80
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
    activeBottomNav?.setActive(navHighlight);
    activeBottomNav?.element.classList.toggle('is-exercise-active', state.route === 'latihan');
    activeBottomNav?.element.classList.toggle('is-ranking-active', state.route === 'peringkat' || state.route === 'leaderboard');
    activeBottomNav?.element.classList.toggle('is-profile-active', state.route === 'profil');
    shellEl.classList.toggle('is-exercise-screen', state.route === 'latihan');
=======
    const navHighlight = BOTTOM_NAV_ROUTES.has(state.route)
      ? state.route
      : 'beranda';
    activeBottomNav?.setActive(navHighlight);
>>>>>>> 97e9fbd38f14ba0babbf5e10a57cb6973fe46c80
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

<<<<<<< HEAD
function getCurrentRank(points) {
  return LEADERBOARD_PEERS.filter((player) => player.points > points).length + 1;
}

=======
>>>>>>> 97e9fbd38f14ba0babbf5e10a57cb6973fe46c80
initApp();

import './styles/variables.css';
import './styles/main.css';

import { INITIAL_NOTIFICATIONS } from './data/homeData.js';
import { createSplashScreen } from './components/SplashScreen.js';
import { createHomePage } from './pages/HomePage.js';
import { createBottomNav } from './components/BottomNav.js';
import { createNotificationSheet } from './components/NotificationSheet.js';
import { createPlaceholderPage } from './components/PlaceholderPage.js';
import { createArenaPage } from './pages/ArenaPage.js';
import { createQuizPage } from './pages/QuizPage.js';
import { createGameResultPage } from './pages/GameResultPage.js';

const BOTTOM_NAV_ROUTES = new Set(['beranda', 'laporan', 'pengaturan', 'profil']);

/**
 * Entry point aplikasi DOLAN (Bagian Orang 1: Splash Screen & Beranda Mobile).
 */
function initApp() {
  const root = document.getElementById('app');
  if (!root) return;

  const state = {
    screen: 'splash', // 'splash' | 'app'
    route: 'beranda', // 'beranda' | 'laporan' | 'pengaturan' | 'profil' | 'arena' | 'latihan'
    notifications: INITIAL_NOTIFICATIONS.map((item) => ({ ...item })),
    isNotifOpen: false,
    result: null,
    totalPoints: 0,
  };

  let activeSplash = null;
  let activeHome = null;
  let activeBottomNav = null;
  let activeSheet = null;
  let activeInteractivePage = null;
  let quizSession = null;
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
        onStartQuiz: () => navigateTo('latihan'),
      });
      activeInteractivePage = arena;
      mainContainer.appendChild(arena.element);
    } else if (state.route === 'latihan') {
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
    } else if (state.route === 'hasil') {
      mainContainer.className = 'app-content result-app-content';
      activeBottomNav?.element.remove();
      activeInteractivePage = createGameResultPage({
        ...state.result,
        onBackToHome: () => {
          quizSession = null;
          navigateTo('beranda');
        },
        onNextQuestion: () => {
          if (quizSession?.advanceQuestion()) navigateTo('latihan');
        },
        onFinish: () => {
          quizSession = null;
          navigateTo('beranda');
        },
      });
      mainContainer.appendChild(activeInteractivePage.element);
    } else if (state.route === 'beranda') {
      mainContainer.className = 'app-content';
      if (activeBottomNav) shellEl.appendChild(activeBottomNav.element);
      activeHome = createHomePage({
        unreadNotifications: getUnreadCount(),
        onOpenNotifications: openNotifications,
        onNavigate: navigateTo,
      });
      mainContainer.appendChild(activeHome.element);
    } else {
      mainContainer.className = 'app-content';
      if (activeBottomNav) shellEl.appendChild(activeBottomNav.element);
      const placeholder = createPlaceholderPage({
        route: state.route,
        onBackHome: () => navigateTo('beranda'),
      });
      mainContainer.appendChild(placeholder);
    }

    const navHighlight = BOTTOM_NAV_ROUTES.has(state.route)
      ? state.route
      : 'beranda';
    activeBottomNav?.setActive(navHighlight);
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

initApp();

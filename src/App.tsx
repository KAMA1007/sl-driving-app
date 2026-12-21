import { useEffect, useState } from 'react';
import './native/safeArea.css';
import { registerAndroidBackHandler } from './native/androidPolish';
import { initOtaUpdater } from './lib/otaUpdater';
import { FeedbackModal } from './components/FeedbackModal';
import { ui } from './lib/ui';
import { useQuizStore } from './store/useQuizStore';
import Home from './components/Home';
import Navbar from './components/Navbar';
import QuizView from './components/QuizView';
import ResultsView from './components/ResultsView';

const THEME_COLOR = { dark: '#0f172a', light: '#f1f5f9' } as const;

export default function App() {
  const view = useQuizStore((s) => s.view);
  const goHome = useQuizStore((s) => s.goHome);
  const theme = useQuizStore((s) => s.theme);
  const language = useQuizStore((s) => s.language);
  const resumeCheck = useQuizStore((s) => s.resumeCheck);
  const [feedbackOpen, setFeedbackOpen] = useState(false);
  const t = ui[language];

  useEffect(() => {
    document.documentElement.classList.toggle('dark', theme === 'dark');
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content', THEME_COLOR[theme]);
  }, [theme]);

  useEffect(() => {
    document.documentElement.lang = language;
    document.title = `${t.appTitle} - ${t.appTagline}`;
  }, [language, t]);

  useEffect(() => {
    resumeCheck();
    void initOtaUpdater();
    const onVisible = () => {
      if (document.visibilityState === 'visible') resumeCheck();
    void initOtaUpdater();
    };
    document.addEventListener('visibilitychange', onVisible);
    return () => document.removeEventListener('visibilitychange', onVisible);
  }, [resumeCheck]);

  useEffect(() => {
    return registerAndroidBackHandler(() => {
      if (feedbackOpen) {
        setFeedbackOpen(false);
        return true;
      }
      if (view === 'quiz' || view === 'results') {
        goHome();
        return true;
      }
      return false;
    });
  }, [feedbackOpen, goHome, view]);

  return (
    <div className="safe-top safe-bottom flex min-h-dvh flex-col bg-slate-100 text-slate-900 dark:bg-slate-950 dark:text-slate-100">
      <Navbar />
      <main className="mx-auto w-full max-w-3xl flex-1 px-4 py-5">
        {view === 'home' && <Home />}
        {view === 'quiz' && <QuizView />}
        {view === 'results' && <ResultsView />}
      </main>
      <button
        type="button"
        onClick={() => setFeedbackOpen(true)}
        className="fixed bottom-5 right-4 z-40 rounded-full bg-amber-500 px-4 py-2.5 text-xs font-semibold text-slate-950 shadow-lg"
      >
        Feedback
      </button>
      <FeedbackModal open={feedbackOpen} onClose={() => setFeedbackOpen(false)} contextLabel={view} />
    </div>
  );
}


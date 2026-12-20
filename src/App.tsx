import { useEffect } from 'react';
import { ui } from './lib/ui';
import { useQuizStore } from './store/useQuizStore';
import Home from './components/Home';
import Navbar from './components/Navbar';
import QuizView from './components/QuizView';
import ResultsView from './components/ResultsView';

const THEME_COLOR = { dark: '#0f172a', light: '#f1f5f9' } as const;

export default function App() {
  const view = useQuizStore((s) => s.view);
  const theme = useQuizStore((s) => s.theme);
  const language = useQuizStore((s) => s.language);
  const resumeCheck = useQuizStore((s) => s.resumeCheck);
  const t = ui[language];

  useEffect(() => {
    document.documentElement.classList.toggle('dark', theme === 'dark');
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content', THEME_COLOR[theme]);
  }, [theme]);

  useEffect(() => {
    document.documentElement.lang = language;
    document.title = `${t.appTitle} – ${t.appTagline}`;
  }, [language, t]);

  // An exam may have timed out while the app was closed or the phone was asleep.
  useEffect(() => {
    resumeCheck();
    const onVisible = () => {
      if (document.visibilityState === 'visible') resumeCheck();
    };
    document.addEventListener('visibilitychange', onVisible);
    return () => document.removeEventListener('visibilitychange', onVisible);
  }, [resumeCheck]);

  return (
    <div className="flex min-h-dvh flex-col bg-slate-100 text-slate-900 dark:bg-slate-950 dark:text-slate-100">
      <Navbar />
      <main className="mx-auto w-full max-w-3xl flex-1 px-4 py-5">
        {view === 'home' && <Home />}
        {view === 'quiz' && <QuizView />}
        {view === 'results' && <ResultsView />}
      </main>
    </div>
  );
}

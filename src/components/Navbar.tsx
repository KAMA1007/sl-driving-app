import { Moon, Sun } from 'lucide-react';
import { ui } from '../lib/ui';
import { focusRing } from '../lib/styles';
import { useQuizStore } from '../store/useQuizStore';
import { LANGUAGES } from '../types/quiz';
import type { Language } from '../types/quiz';
import Logo from './Logo';

const LABELS: Record<Language, string> = { si: 'සිංහල', en: 'English', ta: 'தமிழ்' };

export default function Navbar() {
  const language = useQuizStore((s) => s.language);
  const theme = useQuizStore((s) => s.theme);
  const view = useQuizStore((s) => s.view);
  const setLanguage = useQuizStore((s) => s.setLanguage);
  const toggleTheme = useQuizStore((s) => s.toggleTheme);
  const goHome = useQuizStore((s) => s.goHome);
  const t = ui[language];

  const onHome = () => {
    if (view === 'quiz' && !window.confirm(t.confirmLeave)) return;
    goHome();
  };

  return (
    <header className="sticky top-0 z-20 border-b border-slate-200 bg-white/85 pt-[env(safe-area-inset-top)] backdrop-blur dark:border-slate-800 dark:bg-slate-950/85">
      <div className="mx-auto flex max-w-3xl items-center justify-between gap-2 px-4 py-2.5">
        <button
          type="button"
          onClick={onHome}
          className={`flex min-h-11 items-center gap-2.5 rounded-xl pr-2 text-left ${focusRing}`}
        >
          <Logo />
          <span className="hidden leading-tight sm:block">
            <span className="block text-base font-extrabold">{t.appTitle}</span>
            <span className="block text-xs text-slate-600 dark:text-slate-400">{t.appTagline}</span>
          </span>
        </button>

        <div className="flex items-center gap-2">
          <div
            role="group"
            aria-label={t.languageLabel}
            className="flex rounded-xl border border-slate-200 bg-slate-100 p-1 dark:border-slate-800 dark:bg-slate-900"
          >
            {LANGUAGES.map((code) => (
              <button
                key={code}
                type="button"
                onClick={() => setLanguage(code)}
                aria-pressed={language === code}
                className={`min-h-9 rounded-lg px-2.5 text-sm font-semibold transition-colors ${focusRing} ${
                  language === code
                    ? 'bg-blue-600 text-white'
                    : 'text-slate-700 hover:bg-white dark:text-slate-300 dark:hover:bg-slate-800'
                }`}
              >
                {LABELS[code]}
              </button>
            ))}
          </div>
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={t.toggleTheme}
            className={`grid h-11 w-11 place-items-center rounded-xl border border-slate-200 bg-white text-slate-800 hover:bg-slate-50 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-100 dark:hover:bg-slate-800 ${focusRing}`}
          >
            {theme === 'dark' ? <Sun className="h-5 w-5" aria-hidden="true" /> : <Moon className="h-5 w-5" aria-hidden="true" />}
          </button>
        </div>
      </div>
    </header>
  );
}

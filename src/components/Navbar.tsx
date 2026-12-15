import { useQuizStore } from '../store/useQuizStore';
import { ui } from '../lib/ui';
import type { Language } from '../types/quiz';
import { Sun, Moon } from 'lucide-react';

const LANGS: { code: Language; label: string }[] = [
  { code: 'si', label: 'සිංහල' },
  { code: 'en', label: 'English' },
  { code: 'ta', label: 'தமிழ்' },
];

export default function Navbar() {
  const language = useQuizStore((s) => s.language);
  const setLanguage = useQuizStore((s) => s.setLanguage);
  const goHome = useQuizStore((s) => s.goHome);
  const theme = useQuizStore((s) => s.theme);
  const toggleTheme = useQuizStore((s) => s.toggleTheme);
  const t = ui[language];

  return (
    <header className={`max-w-xl mx-auto w-full flex justify-between items-center gap-3 py-4 border-b transition-colors ${
      theme === 'dark' ? 'border-slate-800' : 'border-slate-200'
    }`}>
      <button onClick={goHome} className="text-left text-lg font-bold text-blue-400 leading-snug hover:opacity-80 transition">
        {t.appTitle}
      </button>

      <div className="flex items-center gap-2">
        {/* Light / Dark Mode Toggle Button */}
        <button
          onClick={toggleTheme}
          aria-label="Toggle theme"
          className={`p-2 rounded-xl border transition-all ${
            theme === 'dark'
              ? 'bg-slate-800 text-amber-400 border-slate-700 hover:bg-slate-700'
              : 'bg-slate-100 text-slate-700 border-slate-300 hover:bg-slate-200'
          }`}
        >
          {theme === 'dark' ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
        </button>

        {/* Language Selector */}
        <div className={`flex items-center gap-1 p-1 rounded-xl border transition-colors ${
          theme === 'dark' ? 'bg-slate-800 border-slate-700' : 'bg-slate-100 border-slate-300'
        }`}>
          {LANGS.map((l) => (
            <button
              key={l.code}
              onClick={() => setLanguage(l.code)}
              aria-pressed={language === l.code}
              className={`px-2.5 py-1 text-xs font-semibold rounded-lg transition-all ${
                language === l.code
                  ? 'bg-blue-600 text-white shadow'
                  : theme === 'dark' ? 'text-slate-400 hover:text-white' : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              {l.label}
            </button>
          ))}
        </div>
      </div>
    </header>
  );
}
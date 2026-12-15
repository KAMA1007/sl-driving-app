import { useState } from 'react';
import {
  Trophy,
  FileCheck2,
  Target,
  BookOpen,
  Clock,
  RotateCcw,
  ChevronRight,
} from 'lucide-react';
import { EXAM_SECONDS, PASS_PERCENT, useQuizStore } from '../store/useQuizStore';
import { buildExam, buildPractice, buildRevision, EXAM_QUESTION_COUNT } from '../lib/quizUtils';
import { ui } from '../lib/ui';
import type { QuizCategory } from '../types/quiz';

const CATS: (QuizCategory | 'all')[] = [
  'all',
  'road_signs',
  'road_markings',
  'hand_signals',
  'rules_regulations',
  'general_knowledge',
];

export default function Home() {
  const language = useQuizStore((s) => s.language);
  const theme = useQuizStore((s) => s.theme);
  const attempts = useQuizStore((s) => s.attempts);
  const mistakeIds = useQuizStore((s) => s.mistakeIds);
  const startSession = useQuizStore((s) => s.startSession);
  const [cat, setCat] = useState<QuizCategory | 'all'>('all');

  const isDark = theme === 'dark';
  const t = ui[language];

  const exams = attempts.filter((a) => a.mode === 'exam');
  const pct = (a: { score: number; totalQuestions: number }) =>
    Math.round((a.score / a.totalQuestions) * 100);
  const best = exams.length ? Math.max(...exams.map(pct)) : 0;
  const recent = exams.slice(0, 5);
  const readiness = recent.length
    ? Math.round(recent.reduce((sum, a) => sum + pct(a), 0) / recent.length)
    : 0;

  const examLen = Math.min(EXAM_QUESTION_COUNT, buildPractice('all').length);

  const stats = [
    { value: `${best}%`, label: t.best, icon: Trophy, accent: 'text-amber-500' },
    { value: String(exams.length), label: t.taken, icon: FileCheck2, accent: 'text-blue-500' },
    { value: `${readiness}%`, label: t.readiness, icon: Target, accent: 'text-emerald-500' },
  ];

  return (
    <div className="max-w-xl mx-auto w-full py-6 space-y-6">
      {/* Performance Stats */}
      <div className="grid grid-cols-3 gap-3">
        {stats.map(({ value, label, icon: Icon, accent }) => (
          <div
            key={label}
            className={`rounded-2xl p-3.5 border text-center transition-colors ${
              isDark
                ? 'bg-slate-800/90 border-slate-700/80'
                : 'bg-white border-slate-200 shadow-sm'
            }`}
          >
            <Icon className={`w-4 h-4 mx-auto mb-1.5 ${accent}`} />
            <div className={`text-2xl font-extrabold ${isDark ? 'text-slate-100' : 'text-slate-800'}`}>
              {value}
            </div>
            <div className={`text-[11px] font-medium mt-0.5 ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>
              {label}
            </div>
          </div>
        ))}
      </div>

      {/* Category Filter Pills */}
      <div className="flex flex-wrap gap-2">
        {CATS.map((c) => {
          const active = cat === c;
          return (
            <button
              key={c}
              onClick={() => setCat(c)}
              aria-pressed={active}
              className={`px-3.5 py-1.5 rounded-full text-xs sm:text-sm font-medium border transition-all ${
                active
                  ? 'bg-blue-600 border-blue-500 text-white shadow-md shadow-blue-600/20'
                  : isDark
                  ? 'bg-slate-800/80 border-slate-700 text-slate-300 hover:bg-slate-700'
                  : 'bg-white border-slate-200 text-slate-600 hover:bg-slate-100'
              }`}
            >
              {t[c]}
            </button>
          );
        })}
      </div>

      {/* Mode Launcher Cards */}
      <div className="space-y-3">
        <button
          onClick={() => startSession('practice', buildPractice(cat))}
          className="w-full text-left rounded-2xl p-4 sm:p-5 border border-blue-500 bg-gradient-to-r from-blue-600 to-blue-500 hover:from-blue-500 hover:to-blue-400 shadow-lg shadow-blue-600/20 transition-all active:scale-[0.99] flex items-center justify-between gap-4"
        >
          <div className="flex items-center gap-3.5">
            <div className="p-2.5 rounded-xl bg-white/15 text-white shrink-0">
              <BookOpen className="w-6 h-6" />
            </div>
            <div>
              <div className="font-bold text-white text-base">{t.practice}</div>
              <div className="text-xs sm:text-sm text-blue-100 mt-0.5">{t.practiceDesc}</div>
            </div>
          </div>
          <ChevronRight className="w-5 h-5 text-white/80 shrink-0" />
        </button>

        <button
          onClick={() => startSession('exam', buildExam())}
          className="w-full text-left rounded-2xl p-4 sm:p-5 border border-amber-400 bg-gradient-to-r from-amber-500 to-amber-400 hover:from-amber-400 hover:to-amber-300 shadow-lg shadow-amber-500/20 transition-all active:scale-[0.99] flex items-center justify-between gap-4"
        >
          <div className="flex items-center gap-3.5">
            <div className="p-2.5 rounded-xl bg-slate-900/15 text-slate-950 shrink-0">
              <Clock className="w-6 h-6" />
            </div>
            <div>
              <div className="font-bold text-slate-950 text-base">{t.exam}</div>
              <div className="text-xs sm:text-sm text-slate-900/80 font-medium mt-0.5">
                {t.examDesc(examLen, EXAM_SECONDS / 60, PASS_PERCENT)}
              </div>
            </div>
          </div>
          <ChevronRight className="w-5 h-5 text-slate-900/80 shrink-0" />
        </button>

        <button
          onClick={() => startSession('revision', buildRevision(mistakeIds))}
          disabled={mistakeIds.length === 0}
          className={`w-full text-left rounded-2xl p-4 sm:p-5 border transition-all active:scale-[0.99] flex items-center justify-between gap-4 disabled:opacity-50 disabled:pointer-events-none ${
            isDark
              ? 'bg-slate-800/90 border-slate-700 hover:bg-slate-700/80'
              : 'bg-white border-slate-200 hover:bg-slate-50 shadow-sm'
          }`}
        >
          <div className="flex items-center gap-3.5">
            <div
              className={`p-2.5 rounded-xl shrink-0 ${
                isDark ? 'bg-rose-500/15 text-rose-400' : 'bg-rose-50 text-rose-600'
              }`}
            >
              <RotateCcw className="w-6 h-6" />
            </div>
            <div>
              <div className={`font-bold text-base ${isDark ? 'text-slate-100' : 'text-slate-800'}`}>
                {t.revision} ({mistakeIds.length})
              </div>
              <div className={`text-xs sm:text-sm mt-0.5 ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>
                {mistakeIds.length ? t.revisionDesc : t.revisionEmpty}
              </div>
            </div>
          </div>
          <ChevronRight className={`w-5 h-5 shrink-0 ${isDark ? 'text-slate-500' : 'text-slate-400'}`} />
        </button>
      </div>
    </div>
  );
}
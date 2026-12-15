import { useState } from 'react';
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
  const attempts = useQuizStore((s) => s.attempts);
  const mistakeIds = useQuizStore((s) => s.mistakeIds);
  const startSession = useQuizStore((s) => s.startSession);
  const [cat, setCat] = useState<QuizCategory | 'all'>('all');
  const t = ui[language];

  const exams = attempts.filter((a) => a.mode === 'exam');
  const pct = (a: { score: number; totalQuestions: number }) =>
    Math.round((a.score / a.totalQuestions) * 100);
  const best = exams.length ? Math.max(...exams.map(pct)) : 0;
  const recent = exams.slice(0, 5); // attempts are stored newest-first
  const readiness = recent.length
    ? Math.round(recent.reduce((sum, a) => sum + pct(a), 0) / recent.length)
    : 0;

  const examLen = Math.min(EXAM_QUESTION_COUNT, buildPractice('all').length);
  const cardBase = 'w-full text-left rounded-2xl p-4 border transition';

  return (
    <div className="max-w-xl mx-auto w-full py-6 space-y-6">
      <div className="grid grid-cols-3 gap-3">
        {[
          [`${best}%`, t.best],
          [String(exams.length), t.taken],
          [`${readiness}%`, t.readiness],
        ].map(([value, label]) => (
          <div key={label} className="bg-slate-800 border border-slate-700 rounded-2xl p-3 text-center">
            <div className="text-2xl font-bold text-slate-100">{value}</div>
            <div className="text-xs text-slate-400">{label}</div>
          </div>
        ))}
      </div>

      <div className="flex flex-wrap gap-2">
        {CATS.map((c) => (
          <button
            key={c}
            onClick={() => setCat(c)}
            aria-pressed={cat === c}
            className={`px-3 py-1.5 rounded-full text-sm border transition ${
              cat === c
                ? 'bg-blue-600 border-blue-500 text-white'
                : 'bg-slate-800 border-slate-700 text-slate-300 hover:bg-slate-700'
            }`}
          >
            {t[c]}
          </button>
        ))}
      </div>

      <div className="space-y-3">
        <button
          onClick={() => startSession('practice', buildPractice(cat))}
          className={`${cardBase} bg-blue-600 border-blue-500 hover:bg-blue-500`}
        >
          <div className="font-semibold text-white">{t.practice}</div>
          <div className="text-sm text-blue-100">{t.practiceDesc}</div>
        </button>

        <button
          onClick={() => startSession('exam', buildExam())}
          className={`${cardBase} bg-amber-500 border-amber-400 hover:bg-amber-400`}
        >
          <div className="font-semibold text-slate-900">{t.exam}</div>
          <div className="text-sm text-slate-800">
            {t.examDesc(examLen, EXAM_SECONDS / 60, PASS_PERCENT)}
          </div>
        </button>

        <button
          onClick={() => startSession('revision', buildRevision(mistakeIds))}
          disabled={mistakeIds.length === 0}
          className={`${cardBase} bg-slate-800 border-slate-700 hover:bg-slate-700 disabled:opacity-50 disabled:hover:bg-slate-800`}
        >
          <div className="font-semibold text-slate-100">
            {t.revision} ({mistakeIds.length})
          </div>
          <div className="text-sm text-slate-400">
            {mistakeIds.length ? t.revisionDesc : t.revisionEmpty}
          </div>
        </button>
      </div>
    </div>
  );
}

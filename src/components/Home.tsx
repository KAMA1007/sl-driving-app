import { useMemo } from 'react';
import { BookOpen, CheckCircle2, Play, RotateCcw, Trash2, Trophy, XCircle, Zap } from 'lucide-react';
import { EXAM_QUESTION_COUNT, EXAM_SECONDS, PASS_PERCENT } from '../lib/config';
import {
  allQuestions,
  buildExam,
  buildPractice,
  buildRevision,
  categoryStats,
  percent,
  questionById,
  questionsIn,
  readiness,
} from '../lib/quizUtils';
import { btnAmber, btnBase, card, chip, focusRing, muted } from '../lib/styles';
import { LOCALES, ui } from '../lib/ui';
import { useQuizStore } from '../store/useQuizStore';
import { CATEGORIES } from '../types/quiz';
import CategoryCard from './CategoryCard';
import HeroIllustration from './HeroIllustration';
import ProgressRing from './ProgressRing';

export default function Home() {
  const language = useQuizStore((s) => s.language);
  const attempts = useQuizStore((s) => s.attempts);
  const mistakeIds = useQuizStore((s) => s.mistakeIds);
  const startSession = useQuizStore((s) => s.startSession);
  const resetProgress = useQuizStore((s) => s.resetProgress);
  const t = ui[language];

  const stats = useMemo(() => categoryStats(attempts), [attempts]);
  const exams = attempts.filter((a) => a.mode === 'exam');
  const best = exams.length ? Math.max(...exams.map((a) => percent(a.score, a.totalQuestions))) : 0;
  const ready = readiness(attempts);
  const examLen = Math.min(EXAM_QUESTION_COUNT, allQuestions.length);
  const revisionIds = mistakeIds.filter((id) => questionById.has(id));
  const hasData = attempts.length > 0 || mistakeIds.length > 0;

  const onReset = () => {
    if (window.confirm(t.confirmReset)) resetProgress();
  };

  return (
    <div className="space-y-6">
      <section className="relative overflow-hidden rounded-3xl bg-linear-to-br from-blue-700 via-blue-800 to-indigo-950 p-6 text-white shadow-lg">
        <HeroIllustration className="pointer-events-none absolute -bottom-2 -right-6 hidden w-72 opacity-95 sm:block" />
        <div className="relative max-w-md">
          <h1 className="text-2xl font-extrabold leading-snug sm:text-3xl">{t.heroTitle}</h1>
          <p className="mt-2 text-sm text-blue-100 sm:text-base">{t.heroSub}</p>
          <div className="mt-5 flex flex-col gap-3 sm:flex-row">
            <button type="button" className={`${btnAmber} px-5`} onClick={() => startSession('exam', buildExam())}>
              <Play className="h-5 w-5" aria-hidden="true" />
              {t.startExam}
            </button>
            <button
              type="button"
              className={`${btnBase} border border-white/40 bg-white/10 text-white hover:bg-white/20`}
              onClick={() => startSession('practice', buildPractice('all'))}
            >
              <Zap className="h-5 w-5" aria-hidden="true" />
              {t.quickPractice}
            </button>
          </div>
          <p className="mt-3 text-xs text-blue-100">{t.examMeta(examLen, EXAM_SECONDS / 60, PASS_PERCENT)}</p>
        </div>
      </section>

      <section aria-labelledby="progress-h" className={`${card} p-5`}>
        <h2 id="progress-h" className="mb-4 text-lg font-bold">
          {t.yourProgress}
        </h2>
        <div className="flex items-center gap-5">
          <ProgressRing value={ready} className="h-28 w-28">
            <span>
              <span className="block text-2xl font-extrabold">{ready}%</span>
              <span className={`block text-xs font-medium ${muted}`}>{t.readiness}</span>
            </span>
          </ProgressRing>
          <div className="min-w-0 flex-1 space-y-3">
            <p className={`text-sm ${muted}`}>{t.readinessHint}</p>
            <div className="grid grid-cols-2 gap-3">
              <div className="rounded-xl bg-slate-100 p-3 dark:bg-slate-800">
                <Trophy className="mb-1 h-5 w-5 text-amber-600 dark:text-amber-400" aria-hidden="true" />
                <div className="text-xl font-extrabold">{best}%</div>
                <div className={`text-xs ${muted}`}>{t.best}</div>
              </div>
              <div className="rounded-xl bg-slate-100 p-3 dark:bg-slate-800">
                <BookOpen className="mb-1 h-5 w-5 text-blue-700 dark:text-blue-400" aria-hidden="true" />
                <div className="text-xl font-extrabold">{exams.length}</div>
                <div className={`text-xs ${muted}`}>{t.taken}</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section aria-labelledby="topics-h">
        <h2 id="topics-h" className="mb-3 text-lg font-bold">
          {t.topics}
        </h2>
        <div className="grid gap-3 sm:grid-cols-2">
          {CATEGORIES.map((c, i) => {
            const m = stats[c].mastery;
            const lastOdd = i === CATEGORIES.length - 1 && CATEGORIES.length % 2 === 1;
            return (
              <div key={c} className={lastOdd ? 'sm:col-span-2' : ''}>
                <CategoryCard
                  category={c}
                  title={t[c]}
                  countLabel={t.questionsCount(questionsIn(c).length)}
                  masteryLabel={m === null ? t.notStarted : t.mastery(m)}
                  mastery={m}
                  onSelect={() => startSession('practice', buildPractice(c))}
                />
              </div>
            );
          })}
        </div>
      </section>

      <button
        type="button"
        disabled={revisionIds.length === 0}
        onClick={() => startSession('revision', buildRevision(revisionIds))}
        className={`${btnBase} !justify-start w-full gap-4 rounded-2xl border border-slate-200 bg-white p-4 text-left dark:border-slate-800 dark:bg-slate-900 ${focusRing}`}
      >
        <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-rose-100 text-rose-700 dark:bg-rose-950 dark:text-rose-300">
          <RotateCcw className="h-6 w-6" aria-hidden="true" />
        </span>
        <span>
          <span className="block text-base font-bold">{t.revision}</span>
          <span className={`block text-sm font-normal ${muted}`}>
            {revisionIds.length ? t.revisionDesc(revisionIds.length) : t.revisionEmpty}
          </span>
        </span>
      </button>

      <section aria-labelledby="recent-h" className={`${card} p-5`}>
        <h2 id="recent-h" className="mb-3 text-lg font-bold">
          {t.recent}
        </h2>
        {attempts.length === 0 ? (
          <p className={`text-sm ${muted}`}>{t.noHistory}</p>
        ) : (
          <ul className="divide-y divide-slate-200 dark:divide-slate-800">
            {attempts.slice(0, 5).map((a) => {
              const p = percent(a.score, a.totalQuestions);
              const mode = a.mode === 'exam' ? t.modeExam : a.mode === 'revision' ? t.modeRevision : t.modePractice;
              return (
                <li key={a.id} className="flex items-center justify-between gap-3 py-2.5">
                  <div>
                    <div className="text-sm font-semibold">{mode}</div>
                    <div className={`text-xs ${muted}`}>
                      {new Date(a.timestamp).toLocaleDateString(LOCALES[language], {
                        day: 'numeric',
                        month: 'short',
                      })}
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    {a.mode === 'exam' && (
                      <span
                        className={`${chip} gap-1 ${
                          a.isPassed
                            ? '!bg-emerald-100 !text-emerald-800 dark:!bg-emerald-950 dark:!text-emerald-300'
                            : '!bg-rose-100 !text-rose-800 dark:!bg-rose-950 dark:!text-rose-300'
                        }`}
                      >
                        {a.isPassed ? (
                          <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                        ) : (
                          <XCircle className="h-3.5 w-3.5" aria-hidden="true" />
                        )}
                        {a.isPassed ? t.passed : t.failed}
                      </span>
                    )}
                    <span className="w-12 text-right text-base font-extrabold">{p}%</span>
                  </div>
                </li>
              );
            })}
          </ul>
        )}
      </section>

      <footer className="space-y-3 pb-4 text-center">
        <p className={`text-xs ${muted}`}>{t.disclaimer}</p>
        {hasData && (
          <button
            type="button"
            onClick={onReset}
            className={`inline-flex min-h-11 items-center gap-2 rounded-xl px-3 text-sm font-medium text-rose-700 hover:bg-rose-50 dark:text-rose-300 dark:hover:bg-rose-950 ${focusRing}`}
          >
            <Trash2 className="h-4 w-4" aria-hidden="true" />
            {t.resetProgress}
          </button>
        )}
      </footer>
    </div>
  );
}

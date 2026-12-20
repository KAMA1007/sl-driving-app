import { Home as HomeIcon, RotateCcw } from 'lucide-react';
import { buildExam, attemptBreakdown, formatTime, percent, questionById, shuffle } from '../lib/quizUtils';
import { PASS_PERCENT } from '../lib/config';
import { btnGhost, btnPrimary, card, muted } from '../lib/styles';
import { ui } from '../lib/ui';
import { useQuizStore } from '../store/useQuizStore';
import { CATEGORIES } from '../types/quiz';
import Bar from './Bar';
import ProgressRing from './ProgressRing';
import TrafficSign from './TrafficSign';

export default function ResultsView() {
  const attempt = useQuizStore((s) => s.lastAttempt);
  const language = useQuizStore((s) => s.language);
  const goHome = useQuizStore((s) => s.goHome);
  const startSession = useQuizStore((s) => s.startSession);
  if (!attempt) return null;

  const t = ui[language];
  const isExam = attempt.mode === 'exam';
  const passed = attempt.isPassed === true;
  const pct = percent(attempt.score, attempt.totalQuestions);
  const answered = attempt.questionIds.filter((id) => attempt.userAnswers[id] !== undefined).length;
  const wrongCount = answered - attempt.score;
  const skipped = attempt.totalQuestions - answered;
  const breakdown = attemptBreakdown(attempt);

  const wrong = attempt.questionIds
    .map((id) => questionById.get(id))
    .filter((q): q is NonNullable<typeof q> => !!q && attempt.userAnswers[q.id] !== q.correctAnswerIndex);

  const retry = () =>
    attempt.mode === 'exam'
      ? startSession('exam', buildExam())
      : startSession(attempt.mode, shuffle(attempt.questionIds));

  const tone = !isExam ? 'brand' : passed ? 'pass' : 'fail';
  const heading = isExam ? (passed ? t.passed : t.failed) : t.practiceDone;

  return (
    <div className="space-y-5">
      <section className={`${card} p-6 text-center`}>
        <div className="flex justify-center">
          <ProgressRing value={pct} tone={tone} className="h-36 w-36">
            <span className="text-3xl font-extrabold">{pct}%</span>
          </ProgressRing>
        </div>
        <h1
          className={`mt-4 text-2xl font-extrabold ${
            tone === 'pass'
              ? 'text-emerald-700 dark:text-emerald-400'
              : tone === 'fail'
                ? 'text-rose-700 dark:text-rose-400'
                : ''
          }`}
        >
          {heading}
        </h1>
        {isExam && (
          <p className={`mt-1 text-sm ${muted}`}>
            {passed ? t.passMsg : t.failMsg} ({PASS_PERCENT}%)
          </p>
        )}
        <p className={`mt-2 text-sm ${muted}`}>
          {t.score}: {attempt.score} / {attempt.totalQuestions} · {t.time}: {formatTime(attempt.timeSpentSeconds)}
        </p>
        <dl className="mt-5 grid grid-cols-3 gap-3 text-center">
          <div className="rounded-xl bg-emerald-50 p-3 dark:bg-emerald-950">
            <dd className="text-xl font-extrabold text-emerald-800 dark:text-emerald-300">{attempt.score}</dd>
            <dt className="text-xs text-emerald-900 dark:text-emerald-200">{t.correctLabel}</dt>
          </div>
          <div className="rounded-xl bg-rose-50 p-3 dark:bg-rose-950">
            <dd className="text-xl font-extrabold text-rose-800 dark:text-rose-300">{wrongCount}</dd>
            <dt className="text-xs text-rose-900 dark:text-rose-200">{t.wrongLabel}</dt>
          </div>
          <div className="rounded-xl bg-slate-100 p-3 dark:bg-slate-800">
            <dd className="text-xl font-extrabold">{skipped}</dd>
            <dt className="text-xs text-slate-700 dark:text-slate-300">{t.skippedLabel}</dt>
          </div>
        </dl>
      </section>

      <section className={`${card} space-y-3 p-5`} aria-labelledby="topic-h">
        <h2 id="topic-h" className="text-lg font-bold">
          {t.byTopic}
        </h2>
        {CATEGORIES.filter((c) => breakdown[c].total > 0).map((c) => {
          const b = breakdown[c];
          const p = percent(b.correct, b.total);
          return (
            <div key={c} className="space-y-1">
              <div className="flex justify-between text-sm font-medium">
                <span>{t[c]}</span>
                <span>
                  {b.correct}/{b.total}
                </span>
              </div>
              <Bar value={p} label={`${t[c]} ${p}%`} tone={p >= PASS_PERCENT ? 'pass' : 'fail'} />
            </div>
          );
        })}
      </section>

      <section aria-labelledby="review-h" className="space-y-3">
        <h2 id="review-h" className="text-lg font-bold">
          {t.reviewTitle}
        </h2>
        {wrong.length === 0 && <p className="text-sm font-medium text-emerald-700 dark:text-emerald-400">{t.perfect}</p>}
        {wrong.map((q) => {
          const given = attempt.userAnswers[q.id];
          return (
            <article key={q.id} className={`${card} space-y-2 p-4 text-sm`}>
              {q.signId && <TrafficSign signId={q.signId} label={t.signAlt} className="h-16 w-16" />}
              <h3 className="text-base font-semibold">{q.question[language]}</h3>
              <p className="text-rose-800 dark:text-rose-300">
                {t.yourAnswer}: {given === undefined ? t.unanswered : q.options[language][given]}
              </p>
              <p className="font-medium text-emerald-800 dark:text-emerald-300">
                {t.correctAnswer}: {q.options[language][q.correctAnswerIndex]}
              </p>
              <p className={`leading-relaxed ${muted}`}>{q.explanation[language]}</p>
            </article>
          );
        })}
      </section>

      <div className="flex flex-col gap-3 sm:flex-row">
        <button type="button" className={`${btnPrimary} flex-1`} onClick={retry}>
          <RotateCcw className="h-5 w-5" aria-hidden="true" />
          {t.retry}
        </button>
        <button type="button" className={`${btnGhost} flex-1`} onClick={goHome}>
          <HomeIcon className="h-5 w-5" aria-hidden="true" />
          {t.home}
        </button>
      </div>
    </div>
  );
}

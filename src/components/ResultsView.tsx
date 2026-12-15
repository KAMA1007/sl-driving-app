import { Trophy, AlertCircle, Home as HomeIcon, CheckCircle2, XCircle } from 'lucide-react';
import { useQuizStore } from '../store/useQuizStore';
import { formatTime, questionById } from '../lib/quizUtils';
import { ui } from '../lib/ui';
import TrafficSign from './TrafficSign';

export default function ResultsView() {
  const attempt = useQuizStore((s) => s.lastAttempt);
  const language = useQuizStore((s) => s.language);
  const theme = useQuizStore((s) => s.theme);
  const goHome = useQuizStore((s) => s.goHome);

  if (!attempt) return null;

  const isDark = theme === 'dark';
  const t = ui[language];
  const pct = Math.round((attempt.score / attempt.totalQuestions) * 100);
  const isExam = attempt.mode === 'exam';
  const passed = attempt.isPassed === true;

  const wrong = attempt.questionIds
    .map((id) => questionById.get(id))
    .filter(
      (q): q is NonNullable<typeof q> =>
        !!q && attempt.userAnswers[q.id] !== q.correctAnswerIndex
    );

  return (
    <div className="max-w-xl mx-auto w-full py-6 space-y-6">
      {/* Score Summary Card */}
      <div
        className={`rounded-2xl p-6 border text-center shadow-xl transition-colors ${
          isDark
            ? 'bg-slate-800/95 border-slate-700'
            : 'bg-white border-slate-200 shadow-slate-200/60'
        }`}
      >
        <div
          className={`w-16 h-16 mx-auto mb-3 rounded-2xl flex items-center justify-center border ${
            !isExam
              ? 'bg-blue-500/15 border-blue-500/30 text-blue-500'
              : passed
              ? 'bg-emerald-500/15 border-emerald-500/30 text-emerald-500'
              : 'bg-rose-500/15 border-rose-500/30 text-rose-500'
          }`}
        >
          {!isExam || passed ? (
            <Trophy className="w-8 h-8" />
          ) : (
            <AlertCircle className="w-8 h-8" />
          )}
        </div>

        <div
          className={`text-5xl sm:text-6xl font-extrabold tracking-tight ${
            !isExam ? 'text-blue-500' : passed ? 'text-emerald-500' : 'text-rose-500'
          }`}
        >
          {pct}%
        </div>

        <div
          className={`mt-2 text-lg font-bold ${
            isDark ? 'text-slate-100' : 'text-slate-800'
          }`}
        >
          {isExam ? (passed ? t.passed : t.failed) : t.practiceDone}
        </div>

        <div
          className={`mt-2 inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-medium ${
            isDark ? 'bg-slate-900 text-slate-300' : 'bg-slate-100 text-slate-600'
          }`}
        >
          <span>
            {t.score}: {attempt.score} / {attempt.totalQuestions}
          </span>
          <span>•</span>
          <span>
            {t.time}: {formatTime(attempt.timeSpentSeconds)}
          </span>
        </div>
      </div>

      {/* Wrong Answers Review */}
      <div className="space-y-3">
        <h2
          className={`font-bold text-sm uppercase tracking-wider ${
            isDark ? 'text-slate-400' : 'text-slate-500'
          }`}
        >
          {t.reviewTitle}
        </h2>

        {wrong.length === 0 && (
          <div
            className={`p-4 rounded-2xl border text-sm font-medium flex items-center gap-2.5 ${
              isDark
                ? 'bg-emerald-950/40 border-emerald-500/30 text-emerald-300'
                : 'bg-emerald-50 border-emerald-200 text-emerald-800'
            }`}
          >
            <CheckCircle2 className="w-5 h-5 text-emerald-500 shrink-0" />
            <span>{t.perfect}</span>
          </div>
        )}

        {wrong.map((q) => {
          const given = attempt.userAnswers[q.id];
          return (
            <div
              key={q.id}
              className={`rounded-2xl p-4 border text-sm space-y-2.5 transition-colors ${
                isDark
                  ? 'bg-slate-800/90 border-slate-700'
                  : 'bg-white border-slate-200 shadow-sm'
              }`}
            >
              <div className="flex items-start gap-3">
                {q.signId && (
                  <div
                    className={`p-2 rounded-xl border shrink-0 ${
                      isDark ? 'bg-slate-900 border-slate-700' : 'bg-slate-50 border-slate-200'
                    }`}
                  >
                    <TrafficSign signId={q.signId} className="w-14 h-14" />
                  </div>
                )}
                <div
                  className={`font-semibold leading-snug ${
                    isDark ? 'text-slate-100' : 'text-slate-800'
                  }`}
                >
                  {q.question[language]}
                </div>
              </div>

              <div
                className={`flex items-start gap-2 text-xs sm:text-sm ${
                  isDark ? 'text-rose-300' : 'text-rose-700'
                }`}
              >
                <XCircle className="w-4 h-4 text-rose-500 shrink-0 mt-0.5" />
                <span>
                  {t.yourAnswer}:{' '}
                  {given === undefined ? t.unanswered : q.options[language][given]}
                </span>
              </div>

              <div
                className={`flex items-start gap-2 text-xs sm:text-sm font-medium ${
                  isDark ? 'text-emerald-300' : 'text-emerald-700'
                }`}
              >
                <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                <span>
                  {t.correctAnswer}: {q.options[language][q.correctAnswerIndex]}
                </span>
              </div>

              <div
                className={`pt-2 border-t text-xs leading-relaxed ${
                  isDark
                    ? 'border-slate-700/80 text-slate-400'
                    : 'border-slate-100 text-slate-600'
                }`}
              >
                {q.explanation[language]}
              </div>
            </div>
          );
        })}
      </div>

      <button
        onClick={goHome}
        className="w-full px-6 py-3.5 rounded-xl bg-blue-600 hover:bg-blue-500 font-semibold text-white shadow-lg shadow-blue-600/25 transition flex items-center justify-center gap-2"
      >
        <HomeIcon className="w-4 h-4" />
        {t.home}
      </button>
    </div>
  );
}
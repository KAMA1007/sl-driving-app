import { useQuizStore } from '../store/useQuizStore';
import { formatTime, questionById } from '../lib/quizUtils';
import { ui } from '../lib/ui';

export default function ResultsView() {
  const attempt = useQuizStore((s) => s.lastAttempt);
  const language = useQuizStore((s) => s.language);
  const goHome = useQuizStore((s) => s.goHome);
  if (!attempt) return null;

  const t = ui[language];
  const pct = Math.round((attempt.score / attempt.totalQuestions) * 100);
  const isExam = attempt.mode === 'exam';
  const passed = attempt.isPassed === true;

  const wrong = attempt.questionIds
    .map((id) => questionById.get(id))
    .filter((q): q is NonNullable<typeof q> => !!q && attempt.userAnswers[q.id] !== q.correctAnswerIndex);

  return (
    <div className="max-w-xl mx-auto w-full py-6 space-y-6">
      <div className="bg-slate-800 border border-slate-700 rounded-2xl p-6 text-center">
        <div
          className={`text-6xl font-extrabold ${
            !isExam ? 'text-blue-400' : passed ? 'text-emerald-400' : 'text-rose-400'
          }`}
        >
          {pct}%
        </div>
        <div className="mt-2 text-lg font-semibold">
          {isExam ? (passed ? t.passed : t.failed) : t.practiceDone}
        </div>
        <div className="mt-1 text-sm text-slate-400">
          {t.score}: {attempt.score} / {attempt.totalQuestions} · {t.time}:{' '}
          {formatTime(attempt.timeSpentSeconds)}
        </div>
      </div>

      <div className="space-y-3">
        <h2 className="font-semibold text-slate-200">{t.reviewTitle}</h2>
        {wrong.length === 0 && <p className="text-emerald-400 text-sm">{t.perfect}</p>}
        {wrong.map((q) => {
          const given = attempt.userAnswers[q.id];
          return (
            <div key={q.id} className="bg-slate-800 border border-slate-700 rounded-2xl p-4 text-sm space-y-2">
              <div className="font-medium text-slate-100">{q.question[language]}</div>
              <div className="text-rose-300">
                {t.yourAnswer}: {given === undefined ? t.unanswered : q.options[language][given]}
              </div>
              <div className="text-emerald-300">
                {t.correctAnswer}: {q.options[language][q.correctAnswerIndex]}
              </div>
              <div className="text-slate-400 leading-relaxed">{q.explanation[language]}</div>
            </div>
          );
        })}
      </div>

      <button
        onClick={goHome}
        className="w-full px-6 py-3 rounded-xl bg-blue-600 hover:bg-blue-500 font-medium text-white transition"
      >
        {t.home}
      </button>
    </div>
  );
}

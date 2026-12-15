import { useQuizStore } from '../store/useQuizStore';
import { allQuestions, questionById } from '../lib/quizUtils';
import { ui } from '../lib/ui';
import QuestionCard from './QuestionCard';
import Timer from './Timer';

export default function QuizView() {
  const session = useQuizStore((s) => s.session);
  const language = useQuizStore((s) => s.language);
  const selectAnswer = useQuizStore((s) => s.selectAnswer);
  const next = useQuizStore((s) => s.next);
  const prev = useQuizStore((s) => s.prev);
  const finish = useQuizStore((s) => s.finish);

  if (!session) return null;
  const q = questionById.get(session.questionIds[session.index]);
  if (!q) return null;

  const t = ui[language];
  const isExam = session.mode === 'exam';
  const total = session.questionIds.length;
  const selected = session.answers[q.id];
  const isLast = session.index === total - 1;

  const handleFinish = () => {
    const unanswered = total - Object.keys(session.answers).length;
    if (isExam && unanswered > 0 && !window.confirm(t.confirmFinish(unanswered))) return;
    finish(allQuestions);
  };

  return (
    <div className="max-w-xl mx-auto w-full py-6">
      <div className="flex items-center justify-between gap-3 mb-3">
        <div className="flex-1 h-2 rounded-full bg-slate-800 overflow-hidden">
          <div
            className="h-full bg-blue-500 transition-all"
            style={{ width: `${((session.index + 1) / total) * 100}%` }}
          />
        </div>
        {isExam && session.endsAt && (
          <Timer endsAt={session.endsAt} onExpire={() => finish(allQuestions)} />
        )}
      </div>

      <QuestionCard
        question={q}
        language={language}
        index={session.index}
        total={total}
        selected={selected}
        reveal={!isExam}
        locked={!isExam && selected !== undefined}
        onSelect={(i) => selectAnswer(q, i)}
      />

      <div className="flex justify-between items-center mt-6">
        <button
          onClick={prev}
          disabled={session.index === 0}
          className="px-5 py-2.5 rounded-xl bg-slate-800 border border-slate-700 text-slate-300 text-sm disabled:opacity-40 hover:bg-slate-700 transition"
        >
          {t.prev}
        </button>
        {isLast ? (
          <button
            onClick={handleFinish}
            className="px-6 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 font-medium text-white text-sm transition"
          >
            {t.finish}
          </button>
        ) : (
          <button
            onClick={next}
            className="px-6 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-500 font-medium text-white text-sm transition"
          >
            {t.next}
          </button>
        )}
      </div>
    </div>
  );
}

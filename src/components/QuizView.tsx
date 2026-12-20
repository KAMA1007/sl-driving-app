import { useEffect, useMemo } from 'react';
import { ChevronLeft, ChevronRight, Flag, X } from 'lucide-react';
import { presentQuestion, questionById } from '../lib/quizUtils';
import { btnAmber, btnGhost, btnPrimary, chip, focusRing, muted } from '../lib/styles';
import { ui } from '../lib/ui';
import { useQuizStore } from '../store/useQuizStore';
import Bar from './Bar';
import QuestionCard from './QuestionCard';
import QuestionPalette from './QuestionPalette';
import Timer from './Timer';

const IDENTITY = [0, 1, 2, 3];

export default function QuizView() {
  const session = useQuizStore((s) => s.session);
  const language = useQuizStore((s) => s.language);
  const selectAnswer = useQuizStore((s) => s.selectAnswer);
  const goTo = useQuizStore((s) => s.goTo);
  const next = useQuizStore((s) => s.next);
  const prev = useQuizStore((s) => s.prev);
  const toggleFlag = useQuizStore((s) => s.toggleFlag);
  const finish = useQuizStore((s) => s.finish);
  const goHome = useQuizStore((s) => s.goHome);
  const t = ui[language];

  const q = session ? questionById.get(session.questionIds[session.index]) : undefined;
  const order = (session && q && session.optionOrder[q.id]) || IDENTITY;
  const presented = useMemo(() => (q ? presentQuestion(q, order) : null), [q, order]);

  // Keyboard shortcuts: 1-4 answer, arrows navigate.
  useEffect(() => {
    if (!q) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.ctrlKey || e.metaKey || e.altKey) return;
      const tag = (e.target as HTMLElement | null)?.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;
      if (e.key >= '1' && e.key <= '4') selectAnswer(q, order[Number(e.key) - 1]);
      else if (e.key === 'ArrowRight') next();
      else if (e.key === 'ArrowLeft') prev();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [q, order, selectAnswer, next, prev]);

  if (!session || !q || !presented) return null;

  const isExam = session.mode === 'exam';
  const total = session.questionIds.length;
  const selectedOriginal = session.answers[q.id];
  const selectedDisplay = selectedOriginal === undefined ? undefined : order.indexOf(selectedOriginal);
  const answeredCount = Object.keys(session.answers).length;
  const isLast = session.index === total - 1;
  const flagged = session.flagged.includes(q.id);
  const modeLabel = isExam ? t.modeExam : session.mode === 'revision' ? t.modeRevision : t.modePractice;

  const onQuit = () => {
    if (window.confirm(t.confirmLeave)) goHome();
  };
  const onFinish = () => {
    const unanswered = total - answeredCount;
    if (isExam && unanswered > 0 && !window.confirm(t.confirmFinish(unanswered))) return;
    finish();
  };

  return (
    <div className="space-y-4 pb-24">
      <div className="flex items-center gap-2">
        <button
          type="button"
          onClick={onQuit}
          aria-label={t.quit}
          className={`grid h-11 w-11 place-items-center rounded-xl border border-slate-300 bg-white text-slate-800 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100 dark:hover:bg-slate-800 ${focusRing}`}
        >
          <X className="h-5 w-5" aria-hidden="true" />
        </button>
        <span className={chip}>{modeLabel}</span>
        <div className="flex-1" />
        {isExam && session.endsAt !== null && <Timer endsAt={session.endsAt} onExpire={finish} label={t.timeLeft} />}
        {isExam && (
          <button
            type="button"
            onClick={() => toggleFlag(q.id)}
            aria-pressed={flagged}
            aria-label={flagged ? t.unflag : t.flag}
            className={`grid h-11 w-11 place-items-center rounded-xl border ${focusRing} ${
              flagged
                ? 'border-amber-500 bg-amber-100 text-amber-900 dark:bg-amber-950 dark:text-amber-200'
                : 'border-slate-300 bg-white text-slate-800 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100 dark:hover:bg-slate-800'
            }`}
          >
            <Flag className="h-5 w-5" aria-hidden="true" />
          </button>
        )}
      </div>

      <div className="space-y-1">
        <Bar value={((session.index + 1) / total) * 100} label={t.questionOf(session.index + 1, total)} />
        <p className={`text-xs ${muted}`}>{t.answeredOf(answeredCount, total)}</p>
      </div>

      <QuestionCard
        question={presented}
        language={language}
        index={session.index}
        total={total}
        selected={selectedDisplay}
        reveal={!isExam}
        locked={!isExam && selectedOriginal !== undefined}
        onSelect={(d) => selectAnswer(q, order[d])}
      />

      {isExam && (
        <section aria-label={t.palette} className="space-y-2">
          <h2 className="text-sm font-bold">{t.palette}</h2>
          <QuestionPalette
            total={total}
            current={session.index}
            isAnswered={(i) => session.answers[session.questionIds[i]] !== undefined}
            isFlagged={(i) => session.flagged.includes(session.questionIds[i])}
            label={(n) => t.questionOf(n, total)}
            onGo={goTo}
          />
        </section>
      )}

      <p className={`hidden text-xs md:block ${muted}`}>{t.kbdHint}</p>

      <div className="fixed inset-x-0 bottom-0 z-10 border-t border-slate-200 bg-white/90 pb-[env(safe-area-inset-bottom)] backdrop-blur dark:border-slate-800 dark:bg-slate-950/90">
        <div className="mx-auto flex max-w-3xl items-center justify-between gap-3 px-4 py-3">
          <button type="button" className={btnGhost} onClick={prev} disabled={session.index === 0}>
            <ChevronLeft className="h-5 w-5" aria-hidden="true" />
            {t.prev}
          </button>
          {isLast ? (
            <button type="button" className={btnAmber} onClick={onFinish}>
              {t.finish}
            </button>
          ) : (
            <button type="button" className={btnPrimary} onClick={next}>
              {t.next}
              <ChevronRight className="h-5 w-5" aria-hidden="true" />
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

import { CheckCircle2, Lightbulb, XCircle } from 'lucide-react';
import { card, chip, focusRing } from '../lib/styles';
import { ui } from '../lib/ui';
import type { Language, Question } from '../types/quiz';
import TrafficSign from './TrafficSign';

interface Props {
  /** Question with options already in display order (see presentQuestion). */
  question: Question;
  language: Language;
  index: number;
  total: number;
  /** Display position of the selected option. */
  selected?: number;
  /** Show correct/incorrect feedback (practice). */
  reveal: boolean;
  locked: boolean;
  onSelect: (displayIndex: number) => void;
}

const LETTERS = ['A', 'B', 'C', 'D'];

function optionClass(state: 'idle' | 'selected' | 'correct' | 'wrong' | 'dim'): string {
  const base = `flex min-h-14 w-full items-center gap-3 rounded-xl border-2 p-3 text-left text-base transition-colors disabled:cursor-default ${focusRing}`;
  switch (state) {
    case 'correct':
      return `${base} border-emerald-600 bg-emerald-50 text-emerald-950 dark:border-emerald-500 dark:bg-emerald-950 dark:text-emerald-50`;
    case 'wrong':
      return `${base} border-rose-600 bg-rose-50 text-rose-950 dark:border-rose-500 dark:bg-rose-950 dark:text-rose-50`;
    case 'selected':
      return `${base} border-blue-600 bg-blue-50 text-slate-900 dark:border-blue-400 dark:bg-blue-950 dark:text-slate-50`;
    case 'dim':
      return `${base} border-slate-200 bg-white text-slate-600 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-400`;
    default:
      return `${base} border-slate-200 bg-white text-slate-900 hover:border-blue-500 hover:bg-blue-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100 dark:hover:bg-slate-800`;
  }
}

export default function QuestionCard({ question, language, index, total, selected, reveal, locked, onSelect }: Props) {
  const t = ui[language];
  const answered = selected !== undefined;
  const isCorrect = answered && selected === question.correctAnswerIndex;

  return (
    <article className={`${card} p-5 sm:p-6`}>
      <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
        <span className={chip}>{t.questionOf(index + 1, total)}</span>
        <span className={`${chip} !bg-blue-100 !text-blue-800 dark:!bg-blue-950 dark:!text-blue-200`}>
          {t[question.category]}
        </span>
      </div>

      {question.signId && (
        <div className="mb-5 flex justify-center rounded-xl border border-slate-200 bg-slate-100 p-4 dark:border-slate-800 dark:bg-slate-950">
          <TrafficSign signId={question.signId} label={t.signAlt} className="h-32 w-32" />
        </div>
      )}

      <h2 id={`q-${question.id}`} className="mb-5 text-lg font-semibold leading-relaxed">
        {question.question[language]}
      </h2>

      <div role="group" aria-labelledby={`q-${question.id}`} className="space-y-3">
        {question.options[language].map((opt, i) => {
          const isRight = i === question.correctAnswerIndex;
          const isPicked = selected === i;
          let state: Parameters<typeof optionClass>[0] = 'idle';
          if (reveal && answered) state = isRight ? 'correct' : isPicked ? 'wrong' : 'dim';
          else if (isPicked) state = 'selected';
          return (
            <button
              key={i}
              type="button"
              disabled={locked}
              aria-pressed={isPicked}
              onClick={() => onSelect(i)}
              className={optionClass(state)}
            >
              <span className="grid h-9 w-9 shrink-0 place-items-center rounded-lg bg-slate-200 text-sm font-bold text-slate-800 dark:bg-slate-700 dark:text-slate-100">
                {LETTERS[i]}
              </span>
              <span className="flex-1">{opt}</span>
              {reveal && answered && isRight && (
                <CheckCircle2 className="h-6 w-6 shrink-0 text-emerald-700 dark:text-emerald-400" aria-label={t.correct} />
              )}
              {reveal && answered && isPicked && !isRight && (
                <XCircle className="h-6 w-6 shrink-0 text-rose-700 dark:text-rose-400" aria-label={t.wrong} />
              )}
            </button>
          );
        })}
      </div>

      {reveal && answered && (
        <div role="status" aria-live="polite" className="mt-5 space-y-3">
          <p className={`text-base font-bold ${isCorrect ? 'text-emerald-800 dark:text-emerald-300' : 'text-rose-800 dark:text-rose-300'}`}>
            {isCorrect ? t.correct : t.wrong}
          </p>
          <div className="rounded-xl border border-blue-200 bg-blue-50 p-4 text-sm leading-relaxed text-slate-800 dark:border-blue-900 dark:bg-blue-950 dark:text-slate-200">
            <div className="mb-1 flex items-center gap-2 font-bold text-blue-800 dark:text-blue-300">
              <Lightbulb className="h-4 w-4" aria-hidden="true" />
              {t.explanation}
            </div>
            {question.explanation[language]}
          </div>
        </div>
      )}
    </article>
  );
}

import { CheckCircle2, XCircle, Lightbulb } from 'lucide-react';
import { useQuizStore } from '../store/useQuizStore';
import type { Language, Question } from '../types/quiz';
import { ui } from '../lib/ui';
import TrafficSign from './TrafficSign';

interface Props {
  question: Question;
  language: Language;
  index: number;
  total: number;
  selected?: number;
  reveal: boolean;
  locked: boolean;
  onSelect: (answerIndex: number) => void;
}

const OPTION_LETTERS = ['A', 'B', 'C', 'D'] as const;

export default function QuestionCard({
  question,
  language,
  index,
  total,
  selected,
  reveal,
  locked,
  onSelect,
}: Props) {
  const theme = useQuizStore((s) => s.theme);
  const isDark = theme === 'dark';
  const t = ui[language];
  const answered = selected !== undefined;

  return (
    <div
      className={`rounded-2xl p-5 sm:p-6 border shadow-xl transition-colors ${
        isDark
          ? 'bg-slate-800/95 border-slate-700/80'
          : 'bg-white border-slate-200 shadow-slate-200/60'
      }`}
    >
      <div className="flex items-center justify-between gap-2 mb-4">
        <span
          className={`inline-flex items-center text-xs font-semibold tracking-wider px-3 py-1 rounded-full border ${
            isDark
              ? 'text-blue-400 bg-blue-500/10 border-blue-500/20'
              : 'text-blue-700 bg-blue-50 border-blue-200'
          }`}
        >
          {t.questionOf(index + 1, total)}
        </span>
        <span
          className={`text-[11px] font-medium px-2.5 py-0.5 rounded-md ${
            isDark ? 'bg-slate-700/70 text-slate-400' : 'bg-slate-100 text-slate-500'
          }`}
        >
          {t[question.category]}
        </span>
      </div>

      {(question.signId || question.image) && (
        <div
          className={`my-4 p-5 rounded-xl border flex justify-center items-center ${
            isDark
              ? 'bg-slate-900/90 border-slate-700/80'
              : 'bg-slate-50 border-slate-200'
          }`}
        >
          {question.signId ? (
            <TrafficSign signId={question.signId} className="w-32 h-32 drop-shadow-md" />
          ) : (
            <img src={question.image} alt="" className="h-36 object-contain" />
          )}
        </div>
      )}

      <h2
        className={`text-base sm:text-lg font-semibold mb-5 leading-relaxed ${
          isDark ? 'text-slate-100' : 'text-slate-800'
        }`}
      >
        {question.question[language]}
      </h2>

      <div className="space-y-3">
        {question.options[language].map((opt, idx) => {
          const isSelected = selected === idx;
          const isCorrect = idx === question.correctAnswerIndex;

          let cardStyle = isDark
            ? 'bg-slate-700/60 hover:bg-slate-700 border-slate-600/80 text-slate-200'
            : 'bg-slate-50 hover:bg-slate-100 border-slate-200 text-slate-700';

          let badgeStyle = isDark
            ? 'bg-slate-800 text-slate-300 border-slate-600'
            : 'bg-white text-slate-600 border-slate-300';

          if (reveal && answered) {
            if (isCorrect) {
              cardStyle = isDark
                ? 'bg-emerald-950/90 border-emerald-500 text-emerald-100 font-medium'
                : 'bg-emerald-50 border-emerald-500 text-emerald-950 font-medium';
              badgeStyle = 'bg-emerald-600 text-white border-emerald-500';
            } else if (isSelected) {
              cardStyle = isDark
                ? 'bg-rose-950/90 border-rose-500 text-rose-100'
                : 'bg-rose-50 border-rose-500 text-rose-950';
              badgeStyle = 'bg-rose-600 text-white border-rose-500';
            } else {
              cardStyle = isDark
                ? 'bg-slate-800/40 border-slate-700/50 text-slate-500'
                : 'bg-slate-50/50 border-slate-200/60 text-slate-400';
            }
          } else if (isSelected) {
            cardStyle = isDark
              ? 'bg-blue-900/70 border-blue-400 text-white font-medium'
              : 'bg-blue-50 border-blue-500 text-blue-950 font-medium';
            badgeStyle = 'bg-blue-600 text-white border-blue-500';
          }

          return (
            <button
              key={idx}
              onClick={() => onSelect(idx)}
              disabled={locked}
              className={`w-full text-left p-3.5 sm:p-4 rounded-xl border transition-all duration-150 flex items-center justify-between gap-3 active:scale-[0.99] ${cardStyle}`}
            >
              <div className="flex items-start gap-3">
                <span
                  className={`w-7 h-7 rounded-lg border text-xs font-bold flex items-center justify-center shrink-0 mt-0.5 transition-colors ${badgeStyle}`}
                >
                  {OPTION_LETTERS[idx]}
                </span>
                <span className="text-sm leading-snug">{opt}</span>
              </div>

              {reveal && answered && isCorrect && (
                <CheckCircle2
                  aria-label={t.correct}
                  className="w-5 h-5 text-emerald-500 shrink-0"
                />
              )}
              {reveal && answered && isSelected && !isCorrect && (
                <XCircle
                  aria-label={t.wrong}
                  className="w-5 h-5 text-rose-500 shrink-0"
                />
              )}
            </button>
          );
        })}
      </div>

      {reveal && answered && (
        <div
          className={`mt-5 p-4 rounded-xl border text-sm leading-relaxed flex items-start gap-3 ${
            isDark
              ? 'bg-blue-950/50 border-blue-500/30 text-blue-200'
              : 'bg-blue-50/80 border-blue-200 text-blue-900'
          }`}
        >
          <Lightbulb className="w-5 h-5 text-blue-500 shrink-0 mt-0.5" />
          <div>
            <strong
              className={`block mb-1 font-semibold ${
                isDark ? 'text-blue-400' : 'text-blue-700'
              }`}
            >
              {t.explanation}
            </strong>
            {question.explanation[language]}
          </div>
        </div>
      )}
    </div>
  );
}
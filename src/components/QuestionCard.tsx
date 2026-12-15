import type { Language, Question } from '../types/quiz';
import { ui } from '../lib/ui';

interface Props {
  question: Question;
  language: Language;
  index: number;
  total: number;
  selected?: number;
  reveal: boolean; // true in practice/revision after answering
  locked: boolean; // true = options disabled
  onSelect: (answerIndex: number) => void;
}

export default function QuestionCard({
  question, language, index, total, selected, reveal, locked, onSelect,
}: Props) {
  const t = ui[language];
  const answered = selected !== undefined;

  return (
    <div className="bg-slate-800 rounded-2xl p-6 border border-slate-700 shadow-2xl">
      <span className="inline-block text-xs font-semibold tracking-wider text-blue-400 bg-blue-500/10 px-3 py-1 rounded-full border border-blue-500/20 mb-4">
        {t.questionOf(index + 1, total)}
      </span>

      {question.image && (
        <div className="my-4 p-4 bg-slate-900 rounded-xl border border-slate-700 flex justify-center">
          <img src={question.image} alt="" className="h-36 object-contain" />
        </div>
      )}

      <h2 className="text-lg font-medium text-slate-100 mb-6 leading-relaxed">
        {question.question[language]}
      </h2>

      <div className="space-y-3">
        {question.options[language].map((opt, idx) => {
          const isSelected = selected === idx;
          const isCorrect = idx === question.correctAnswerIndex;

          let style = 'bg-slate-700 hover:bg-slate-600 border-slate-600 text-slate-200';
          if (reveal && answered) {
            if (isCorrect) style = 'bg-emerald-800 border-emerald-500 text-white font-medium';
            else if (isSelected) style = 'bg-rose-800 border-rose-500 text-white';
            else style = 'bg-slate-700 border-slate-600 text-slate-400';
          } else if (isSelected) {
            style = 'bg-blue-800 border-blue-400 text-white';
          }

          return (
            <button
              key={idx}
              onClick={() => onSelect(idx)}
              disabled={locked}
              className={`w-full text-left p-4 rounded-xl border transition-all flex items-center justify-between gap-3 ${style}`}
            >
              <span className="text-sm">{opt}</span>
              {reveal && answered && isCorrect && <span aria-label={t.correct}>✓</span>}
              {reveal && answered && isSelected && !isCorrect && <span aria-label={t.wrong}>✗</span>}
            </button>
          );
        })}
      </div>

      {reveal && answered && (
        <div className="mt-6 p-4 rounded-xl bg-blue-950/60 border border-blue-500/40 text-blue-200 text-sm leading-relaxed">
          <strong className="block mb-1 text-blue-400 font-semibold">💡 {t.explanation}</strong>
          {question.explanation[language]}
        </div>
      )}
    </div>
  );
}

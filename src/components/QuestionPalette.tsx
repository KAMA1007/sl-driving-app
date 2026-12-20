import { focusRing } from '../lib/styles';

interface Props {
  total: number;
  current: number;
  isAnswered: (index: number) => boolean;
  isFlagged: (index: number) => boolean;
  label: (n: number) => string;
  onGo: (index: number) => void;
}

export default function QuestionPalette({ total, current, isAnswered, isFlagged, label, onGo }: Props) {
  return (
    <div className="grid grid-cols-8 gap-1.5 sm:grid-cols-10">
      {Array.from({ length: total }, (_, i) => {
        const answered = isAnswered(i);
        const flagged = isFlagged(i);
        return (
          <button
            key={i}
            type="button"
            onClick={() => onGo(i)}
            aria-label={label(i + 1)}
            aria-current={i === current ? 'step' : undefined}
            className={`h-10 rounded-lg text-sm font-semibold transition-colors ${focusRing} ${
              answered
                ? 'bg-blue-600 text-white dark:bg-blue-500'
                : 'bg-slate-200 text-slate-800 hover:bg-slate-300 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700'
            } ${i === current ? 'ring-2 ring-slate-900 ring-offset-2 ring-offset-slate-100 dark:ring-white dark:ring-offset-slate-950' : ''} ${
              flagged ? 'border-2 border-amber-500' : 'border-2 border-transparent'
            }`}
          >
            {i + 1}
          </button>
        );
      })}
    </div>
  );
}

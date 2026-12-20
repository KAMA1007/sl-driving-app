import { Hand, Route, Scale, ShieldCheck, Signpost } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import { btnBase, focusRing } from '../lib/styles';
import type { QuizCategory } from '../types/quiz';
import Bar from './Bar';

const ICONS: Record<QuizCategory, LucideIcon> = {
  road_signs: Signpost,
  road_markings: Route,
  hand_signals: Hand,
  rules_regulations: Scale,
  general_knowledge: ShieldCheck,
};

interface Props {
  category: QuizCategory;
  title: string;
  countLabel: string;
  masteryLabel: string;
  mastery: number | null;
  onSelect: () => void;
}

export default function CategoryCard({ category, title, countLabel, masteryLabel, mastery, onSelect }: Props) {
  const Icon = ICONS[category];
  return (
    <button
      type="button"
      onClick={onSelect}
      className={`${btnBase} !min-h-0 w-full flex-col !items-stretch !justify-start gap-3 rounded-2xl border border-slate-200 bg-white p-4 text-left shadow-sm hover:border-blue-400 dark:border-slate-800 dark:bg-slate-900 dark:hover:border-blue-500 ${focusRing}`}
    >
      <span className="flex items-center gap-3">
        <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-blue-100 text-blue-700 dark:bg-blue-950 dark:text-blue-300">
          <Icon className="h-6 w-6" aria-hidden="true" />
        </span>
        <span className="min-w-0">
          <span className="block text-base font-bold text-slate-900 dark:text-slate-100">{title}</span>
          <span className="block text-sm font-normal text-slate-600 dark:text-slate-400">{countLabel}</span>
        </span>
      </span>
      <span className="block space-y-1">
        <Bar value={mastery ?? 0} label={masteryLabel} />
        <span className="block text-xs font-medium text-slate-600 dark:text-slate-400">{masteryLabel}</span>
      </span>
    </button>
  );
}

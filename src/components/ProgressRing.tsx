import type { ReactNode } from 'react';

type Tone = 'brand' | 'pass' | 'fail';
const stroke: Record<Tone, string> = {
  brand: 'stroke-blue-600 dark:stroke-blue-400',
  pass: 'stroke-emerald-600 dark:stroke-emerald-400',
  fail: 'stroke-rose-600 dark:stroke-rose-400',
};

interface Props {
  value: number; // 0-100
  tone?: Tone;
  className?: string;
  children?: ReactNode;
}

const R = 44;
const C = 2 * Math.PI * R;

export default function ProgressRing({ value, tone = 'brand', className = 'h-24 w-24', children }: Props) {
  const v = Math.min(100, Math.max(0, value));
  return (
    <div className={`relative shrink-0 ${className}`}>
      <svg viewBox="0 0 100 100" className="h-full w-full" aria-hidden="true" focusable="false">
        <circle cx="50" cy="50" r={R} fill="none" strokeWidth="10" className="stroke-slate-200 dark:stroke-slate-800" />
        <circle
          cx="50"
          cy="50"
          r={R}
          fill="none"
          strokeWidth="10"
          strokeLinecap="round"
          strokeDasharray={`${(C * v) / 100} ${C}`}
          transform="rotate(-90 50 50)"
          className={stroke[tone]}
        />
      </svg>
      <div className="absolute inset-0 grid place-items-center text-center">{children}</div>
    </div>
  );
}

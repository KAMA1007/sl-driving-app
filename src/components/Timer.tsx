import { useEffect, useRef, useState } from 'react';
import { Clock } from 'lucide-react';
import { formatTime } from '../lib/quizUtils';

interface Props {
  /** Absolute end time (ms since epoch). Survives tab sleeping and page reloads. */
  endsAt: number;
  onExpire: () => void;
  label: string;
}

const secondsLeft = (endsAt: number) => Math.max(0, Math.ceil((endsAt - Date.now()) / 1000));

export default function Timer({ endsAt, onExpire, label }: Props) {
  const [left, setLeft] = useState(() => secondsLeft(endsAt));
  const expire = useRef(onExpire);

  useEffect(() => {
    expire.current = onExpire;
  });

  useEffect(() => {
    let fired = false;
    const tick = () => {
      const s = secondsLeft(endsAt);
      setLeft(s);
      if (s === 0 && !fired) {
        fired = true;
        expire.current();
      }
    };
    tick();
    const id = setInterval(tick, 500);
    return () => clearInterval(id);
  }, [endsAt]);

  const low = left <= 300;
  return (
    <span
      role="timer"
      aria-label={label}
      className={`inline-flex min-h-10 items-center gap-1.5 rounded-full border px-3 font-mono text-sm font-bold ${
        low
          ? 'border-rose-500 bg-rose-50 text-rose-800 dark:bg-rose-950 dark:text-rose-200'
          : 'border-slate-300 bg-white text-slate-800 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100'
      }`}
    >
      <Clock className="h-4 w-4" aria-hidden="true" />
      {formatTime(left)}
    </span>
  );
}

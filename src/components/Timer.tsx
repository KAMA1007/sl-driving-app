import { useEffect, useRef, useState } from 'react';
import { formatTime } from '../lib/quizUtils';

interface Props {
  endsAt: number; // timestamp (ms)
  onExpire: () => void;
}

export default function Timer({ endsAt, onExpire }: Props) {
  const [left, setLeft] = useState(() => Math.max(0, Math.ceil((endsAt - Date.now()) / 1000)));
  const cb = useRef(onExpire);

  useEffect(() => {
    cb.current = onExpire;
  });

  useEffect(() => {
    let fired = false;
    const tick = () => {
      const s = Math.max(0, Math.ceil((endsAt - Date.now()) / 1000));
      setLeft(s);
      if (s === 0 && !fired) {
        fired = true;
        cb.current();
      }
    };
    tick();
    const id = setInterval(tick, 500);
    return () => clearInterval(id);
  }, [endsAt]);

  return (
    <span
      className={`font-mono text-sm font-semibold px-3 py-1 rounded-full border ${
        left <= 300
          ? 'text-rose-300 border-rose-500/40 bg-rose-500/10'
          : 'text-slate-200 border-slate-600 bg-slate-800'
      }`}
    >
      ⏱ {formatTime(left)}
    </span>
  );
}
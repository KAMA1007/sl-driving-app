type Tone = 'brand' | 'pass' | 'fail';
const fill: Record<Tone, string> = {
  brand: 'fill-blue-600 dark:fill-blue-400',
  pass: 'fill-emerald-600 dark:fill-emerald-400',
  fail: 'fill-rose-600 dark:fill-rose-400',
};

/** Progress bar drawn with SVG attributes, so it needs no inline styles (strict CSP). */
export default function Bar({ value, label, tone = 'brand' }: { value: number; label: string; tone?: Tone }) {
  const v = Math.min(100, Math.max(0, value));
  return (
    <svg role="img" aria-label={label} viewBox="0 0 100 6" preserveAspectRatio="none" className="h-2 w-full">
      <rect width="100" height="6" rx="3" className="fill-slate-200 dark:fill-slate-800" />
      <rect width={v} height="6" rx="3" className={fill[tone]} />
    </svg>
  );
}

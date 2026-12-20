export default function Logo({ className = 'h-9 w-9' }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 64" className={className} aria-hidden="true" focusable="false">
      <rect width="64" height="64" rx="14" fill="#0F172A" />
      <path d="M25 10h14l15 44H10z" fill="#334155" />
      <path d="M32 15v6M32 27v8M32 41v10" stroke="#FBBF24" strokeWidth="3.5" strokeLinecap="round" />
    </svg>
  );
}

export default function HeroIllustration({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 320 170" className={className} aria-hidden="true" focusable="false">
      <style>{`
        .hero-sun {
          transform-origin: 262px 38px;
          animation: heroSunPulse 4s ease-in-out infinite;
        }
        .hero-sign-left {
          transform-origin: 66.5px 128px;
          animation: heroSignPop 0.7s cubic-bezier(0.22, 1, 0.36, 1) both;
        }
        .hero-sign-right {
          transform-origin: 228.5px 128px;
          animation: heroSignPop 0.7s cubic-bezier(0.22, 1, 0.36, 1) 0.15s both;
        }
        .hero-lane {
          transform-origin: 160px 100px;
          animation: heroLaneFlow 1.1s linear infinite;
        }
        .hero-car {
          transform-origin: 160px 140px;
          animation: heroCarBounce 1.4s ease-in-out infinite;
        }
        .hero-beam {
          animation: heroBeamPulse 1.8s ease-in-out infinite;
        }
        @keyframes heroSunPulse {
          0%, 100% { transform: scale(1); opacity: 0.95; }
          50% { transform: scale(1.08); opacity: 1; }
        }
        @keyframes heroSignPop {
          0% { transform: translateY(14px) scale(0.88); opacity: 0; }
          100% { transform: translateY(0) scale(1); opacity: 1; }
        }
        @keyframes heroLaneFlow {
          0% { transform: translateY(0) scale(0.92); opacity: 0.75; }
          100% { transform: translateY(22px) scale(1.14); opacity: 1; }
        }
        @keyframes heroCarBounce {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-2.5px); }
        }
        @keyframes heroBeamPulse {
          0%, 100% { opacity: 0.75; }
          50% { opacity: 1; }
        }
        @media (prefers-reduced-motion: reduce) {
          .hero-sun, .hero-sign-left, .hero-sign-right, .hero-lane, .hero-car, .hero-beam {
            animation: none;
          }
        }
      `}</style>

      <circle className="hero-sun" cx="262" cy="38" r="20" fill="#FDE68A" opacity="0.95" />
      <rect x="0" y="118" width="320" height="52" fill="#0F172A" opacity="0.35" />
      <polygon points="118,100 202,100 306,170 14,170" fill="#1E293B" />

      <g className="hero-lane">
        <polygon points="158,102 162,102 165,114 155,114" fill="#FBBF24" />
        <polygon points="156,122 164,122 168,140 152,140" fill="#FBBF24" />
        <polygon points="153,150 167,150 173,170 147,170" fill="#FBBF24" />
      </g>

      <g className="hero-sign-left">
        <rect x="64" y="66" width="5" height="62" rx="2" fill="#CBD5E1" />
        <polygon points="66.5,38 86,72 47,72" fill="#FFFFFF" stroke="#EF4444" strokeWidth="5" strokeLinejoin="round" />
        <path d="M62 66 L66.5 52 L71 66" stroke="#0F172A" strokeWidth="3" fill="none" strokeLinecap="round" />
      </g>

      <g className="hero-sign-right">
        <rect x="226" y="82" width="5" height="46" rx="2" fill="#CBD5E1" />
        <circle cx="228.5" cy="74" r="13" fill="#2563EB" stroke="#FFFFFF" strokeWidth="3" />
        <path d="M222 74h13M229 68l6 6-6 6" stroke="#FFFFFF" strokeWidth="3" fill="none" strokeLinecap="round" strokeLinejoin="round" />
      </g>

      <g className="hero-car">
        <polygon className="hero-beam" points="194,138 258,128 258,154 194,144" fill="#FEF08A" opacity="0.22" />
        <rect x="126" y="128" width="68" height="24" rx="9" fill="#F59E0B" />
        <path d="M140 128l9-15h24l10 15z" fill="#FBBF24" />
        <path d="M150 126l6-10h8v10zM168 126v-10h6l7 10z" fill="#0F172A" opacity="0.75" />
        <circle cx="144" cy="153" r="7.5" fill="#0F172A" stroke="#E2E8F0" strokeWidth="2" />
        <circle cx="176" cy="153" r="7.5" fill="#0F172A" stroke="#E2E8F0" strokeWidth="2" />
        <rect x="186" y="136" width="8" height="5" rx="2" fill="#FEF3C7" />
      </g>
    </svg>
  );
}
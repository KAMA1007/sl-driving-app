import type { TrafficSignId } from '../types/quiz';

interface Props {
  signId: TrafficSignId;
  className?: string;
}

export default function TrafficSign({ signId, className = 'w-32 h-32' }: Props) {
  switch (signId) {
    case 'stop':
      return (
        <svg viewBox="0 0 120 120" className={className} role="img" aria-label="Stop Sign">
          <polygon
            points="38,8 82,8 112,38 112,82 82,112 38,112 8,82 8,38"
            fill="#DC2626"
            stroke="#FFFFFF"
            strokeWidth="4"
          />
          <text
            x="60"
            y="69"
            textAnchor="middle"
            fill="#FFFFFF"
            fontSize="26"
            fontWeight="800"
            fontFamily="sans-serif"
          >
            STOP
          </text>
        </svg>
      );

    case 'give_way':
      return (
        <svg viewBox="0 0 120 120" className={className} role="img" aria-label="Give Way Sign">
          <polygon
            points="12,20 108,20 60,105"
            fill="#FFFFFF"
            stroke="#DC2626"
            strokeWidth="10"
            strokeLinejoin="round"
          />
        </svg>
      );

    case 'no_entry':
      return (
        <svg viewBox="0 0 120 120" className={className} role="img" aria-label="No Entry Sign">
          <circle cx="60" cy="60" r="50" fill="#DC2626" stroke="#FFFFFF" strokeWidth="3" />
          <rect x="24" y="51" width="72" height="18" rx="3" fill="#FFFFFF" />
        </svg>
      );

    case 'speed_50':
      return (
        <svg viewBox="0 0 120 120" className={className} role="img" aria-label="Speed Limit 50">
          <circle cx="60" cy="60" r="48" fill="#FFFFFF" stroke="#DC2626" strokeWidth="10" />
          <text
            x="60"
            y="73"
            textAnchor="middle"
            fill="#0F172A"
            fontSize="38"
            fontWeight="800"
            fontFamily="sans-serif"
          >
            50
          </text>
        </svg>
      );

    case 'no_parking':
      return (
        <svg viewBox="0 0 120 120" className={className} role="img" aria-label="No Parking Sign">
          <circle cx="60" cy="60" r="48" fill="#1D4ED8" stroke="#DC2626" strokeWidth="10" />
          <line x1="27" y1="27" x2="93" y2="93" stroke="#DC2626" strokeWidth="10" />
        </svg>
      );

    case 'no_stopping':
      return (
        <svg viewBox="0 0 120 120" className={className} role="img" aria-label="No Stopping Sign">
          <circle cx="60" cy="60" r="48" fill="#1D4ED8" stroke="#DC2626" strokeWidth="10" />
          <line x1="27" y1="27" x2="93" y2="93" stroke="#DC2626" strokeWidth="10" />
          <line x1="93" y1="27" x2="27" y2="93" stroke="#DC2626" strokeWidth="10" />
        </svg>
      );

    case 'sharp_left':
      return (
        <svg viewBox="0 0 120 120" className={className} role="img" aria-label="Sharp Left Curve">
          <polygon
            points="60,14 110,102 10,102"
            fill="#FFFFFF"
            stroke="#DC2626"
            strokeWidth="9"
            strokeLinejoin="round"
          />
          <path
            d="M70 88 V62 H46 M55 52 L44 62 L55 72"
            fill="none"
            stroke="#0F172A"
            strokeWidth="7"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );

    case 'pedestrian_crossing':
      return (
        <svg viewBox="0 0 120 120" className={className} role="img" aria-label="Pedestrian Crossing Ahead">
          <polygon
            points="60,14 110,102 10,102"
            fill="#FFFFFF"
            stroke="#DC2626"
            strokeWidth="9"
            strokeLinejoin="round"
          />
          <circle cx="60" cy="48" r="5" fill="#0F172A" />
          <path
            d="M60 54 L60 72 M60 60 L50 68 M60 60 L70 67 M60 72 L52 84 M60 72 L68 84"
            stroke="#0F172A"
            strokeWidth="4.5"
            strokeLinecap="round"
          />
          <line x1="34" y1="90" x2="46" y2="90" stroke="#0F172A" strokeWidth="4" />
          <line x1="54" y1="90" x2="66" y2="90" stroke="#0F172A" strokeWidth="4" />
          <line x1="74" y1="90" x2="86" y2="90" stroke="#0F172A" strokeWidth="4" />
        </svg>
      );

    case 'road_narrow':
      return (
        <svg viewBox="0 0 120 120" className={className} role="img" aria-label="Road Narrows Ahead">
          <polygon
            points="60,14 110,102 10,102"
            fill="#FFFFFF"
            stroke="#DC2626"
            strokeWidth="9"
            strokeLinejoin="round"
          />
          <path
            d="M44 90 V72 L53 58 V42 M76 90 V72 L67 58 V42"
            fill="none"
            stroke="#0F172A"
            strokeWidth="6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );

    case 'compulsory_left':
      return (
        <svg viewBox="0 0 120 120" className={className} role="img" aria-label="Turn Left Compulsory">
          <circle cx="60" cy="60" r="50" fill="#1D4ED8" stroke="#FFFFFF" strokeWidth="3" />
          <path
            d="M84 60 H38 M54 44 L36 60 L54 76"
            fill="none"
            stroke="#FFFFFF"
            strokeWidth="8"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );

    case 'roundabout':
      return (
        <svg viewBox="0 0 120 120" className={className} role="img" aria-label="Roundabout Compulsory">
          <circle cx="60" cy="60" r="50" fill="#1D4ED8" stroke="#FFFFFF" strokeWidth="3" />
          <circle
            cx="60"
            cy="60"
            r="24"
            fill="none"
            stroke="#FFFFFF"
            strokeWidth="7"
            strokeDasharray="34 16"
          />
          <polygon points="60,29 69,37 58,41" fill="#FFFFFF" />
          <polygon points="87,74 76,77 79,66" fill="#FFFFFF" />
          <polygon points="33,74 41,66 44,77" fill="#FFFFFF" />
        </svg>
      );

    case 'double_white_line':
      return (
        <svg viewBox="0 0 120 120" className={className} role="img" aria-label="Double Continuous White Lines">
          <rect x="14" y="14" width="92" height="92" rx="14" fill="#334155" />
          <line x1="55" y1="22" x2="55" y2="98" stroke="#FFFFFF" strokeWidth="4" />
          <line x1="65" y1="22" x2="65" y2="98" stroke="#FFFFFF" strokeWidth="4" />
        </svg>
      );

    case 'broken_white_line':
      return (
        <svg viewBox="0 0 120 120" className={className} role="img" aria-label="Broken White Center Line">
          <rect x="14" y="14" width="92" height="92" rx="14" fill="#334155" />
          <line
            x1="60"
            y1="22"
            x2="60"
            y2="98"
            stroke="#FFFFFF"
            strokeWidth="4.5"
            strokeDasharray="14 10"
          />
        </svg>
      );

    case 'hand_slow_down':
      return (
        <svg viewBox="0 0 120 120" className={className} role="img" aria-label="Driver Hand Signal Slow Down">
          <rect x="12" y="12" width="96" height="96" rx="14" fill="#1E293B" />
          <rect x="22" y="34" width="32" height="52" rx="6" fill="#3B82F6" />
          <path
            d="M54 56 H92"
            stroke="#FBBF24"
            strokeWidth="8"
            strokeLinecap="round"
          />
          <path
            d="M78 68 Q85 78 92 68 M78 78 Q85 88 92 78"
            fill="none"
            stroke="#38BDF8"
            strokeWidth="3"
            strokeLinecap="round"
          />
        </svg>
      );

    case 'hand_turn_right':
      return (
        <svg viewBox="0 0 120 120" className={className} role="img" aria-label="Driver Hand Signal Turn Right">
          <rect x="12" y="12" width="96" height="96" rx="14" fill="#1E293B" />
          <rect x="22" y="34" width="32" height="52" rx="6" fill="#3B82F6" />
          <path
            d="M54 60 H96"
            stroke="#FBBF24"
            strokeWidth="8"
            strokeLinecap="round"
          />
          <path
            d="M84 48 L98 60 L84 72"
            fill="none"
            stroke="#38BDF8"
            strokeWidth="3.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
  }
}
import { useId } from 'react';
import { darken, lighten } from '../utils.js';

// Hand-drawn style illustration used when a product has no photo yet.
// It recolours itself to the selected product colour.
export default function ProductArt({ type = 'abaya', color = '#1a1a1a' }) {
  const id = useId().replace(/:/g, '');
  const dark = darken(color, 0.35);
  const light = lighten(color, 0.18);
  const bg1 = lighten(color, 0.9);
  const bg2 = lighten(color, 0.78);
  const gold = '#c8a45c';
  const skin = '#f2dcc8';

  return (
    <svg viewBox="0 0 300 400" className="art" role="img" aria-label={`${type} illustration`} preserveAspectRatio="xMidYMid slice">
      <defs>
        <linearGradient id={`bg${id}`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor={bg1} />
          <stop offset="1" stopColor={bg2} />
        </linearGradient>
        <linearGradient id={`f${id}`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor={dark} />
          <stop offset="0.45" stopColor={light} />
          <stop offset="1" stopColor={dark} />
        </linearGradient>
      </defs>

      <rect width="300" height="400" fill={`url(#bg${id})`} />
      <circle cx="150" cy="190" r="128" fill="#fff" opacity="0.45" />
      <path d="M60 400 Q150 330 240 400Z" fill={darken(color, 0.1)} opacity="0.08" />

      {type === 'hijab' ? (
        <g>
          {/* draped scarf */}
          <path
            d="M150 38 C98 38 82 98 86 156 C70 210 38 292 36 400 L264 400 C262 292 230 210 214 156 C218 98 202 38 150 38Z"
            fill={`url(#f${id})`}
          />
          <path d="M96 190 C120 250 110 330 100 400" stroke={dark} strokeWidth="2" fill="none" opacity="0.35" />
          <path d="M204 190 C180 250 190 330 200 400" stroke={dark} strokeWidth="2" fill="none" opacity="0.35" />
          <path d="M150 250 C140 300 150 350 150 400" stroke={light} strokeWidth="3" fill="none" opacity="0.4" />
          <path d="M60 330 C120 300 190 330 250 300" stroke={light} strokeWidth="2" fill="none" opacity="0.35" />
          {/* face */}
          <ellipse cx="150" cy="118" rx="36" ry="46" fill={skin} />
          <ellipse cx="150" cy="118" rx="36" ry="46" fill="none" stroke={dark} strokeWidth="5" opacity="0.5" />
          <path d="M138 130 Q150 140 162 130" stroke="#c98f7a" strokeWidth="2.5" fill="none" strokeLinecap="round" />
          <circle cx="138" cy="112" r="2.2" fill="#6a4a3a" />
          <circle cx="162" cy="112" r="2.2" fill="#6a4a3a" />
          {/* pin */}
          <circle cx="178" cy="208" r="6" fill={gold} />
          <circle cx="178" cy="208" r="2.5" fill="#fff" opacity="0.8" />
        </g>
      ) : (
        <g>
          {/* sleeves */}
          <path d="M108 128 C78 175 58 262 50 352 L88 362 C94 290 108 208 126 150Z" fill={`url(#f${id})`} />
          <path d="M192 128 C222 175 242 262 250 352 L212 362 C206 290 192 208 174 150Z" fill={`url(#f${id})`} />
          {/* body */}
          <path d="M150 88 C120 92 106 118 102 158 L74 392 L226 392 L198 158 C194 118 180 92 150 88Z" fill={`url(#f${id})`} />
          {/* folds */}
          <path d="M122 190 C112 260 100 330 92 392" stroke={dark} strokeWidth="2" fill="none" opacity="0.35" />
          <path d="M178 190 C188 260 200 330 208 392" stroke={dark} strokeWidth="2" fill="none" opacity="0.35" />
          <path d="M136 200 C132 270 128 330 124 392" stroke={light} strokeWidth="2" fill="none" opacity="0.35" />
          {/* gold front trim + cuffs */}
          <line x1="150" y1="122" x2="150" y2="392" stroke={gold} strokeWidth="2.5" />
          <path d="M52 340 L90 350" stroke={gold} strokeWidth="5" strokeLinecap="round" />
          <path d="M248 340 L210 350" stroke={gold} strokeWidth="5" strokeLinecap="round" />
          <circle cx="150" cy="150" r="3" fill={gold} />
          <circle cx="150" cy="190" r="3" fill={gold} />
          <circle cx="150" cy="230" r="3" fill={gold} />
          {/* head + hijab */}
          <path d="M120 66 C120 30 180 30 180 66 C180 90 194 104 200 128 L100 128 C106 104 120 90 120 66Z" fill={dark} />
          <ellipse cx="150" cy="68" rx="14" ry="18" fill={skin} />
        </g>
      )}
    </svg>
  );
}

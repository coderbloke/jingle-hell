import React from 'react';
import type { CardDimension } from '../types/game';

interface CardArtSvgProps {
  dimension: CardDimension;
  iconKey: string;
}

export const CardArtSvg: React.FC<CardArtSvgProps> = ({ dimension, iconKey }) => {
  const palette: Record<CardDimension, { bg1: string; bg2: string; stroke: string; glow: string }> = {
    snark: { bg1: '#1e1b4b', bg2: '#312e81', stroke: '#38bdf8', glow: '#818cf8' },
    warmth: { bg1: '#451a03', bg2: '#7c2d12', stroke: '#fbbf24', glow: '#f97316' },
    planner: { bg1: '#064e3b', bg2: '#0f766e', stroke: '#34d399', glow: '#2dd4bf' },
    budget: { bg1: '#422006', bg2: '#713f12', stroke: '#facc15', glow: '#fde047' },
    social: { bg1: '#4c0519', bg2: '#881337', stroke: '#fb7185', glow: '#f43f5e' },
    chaotic: { bg1: '#3b0764', bg2: '#701a75', stroke: '#e879f9', glow: '#f97316' },
    curse: { bg1: '#18181b', bg2: '#27272a', stroke: '#a855f7', glow: '#ef4444' },
  };

  const p = palette[dimension];

  const renderGlyph = () => {
    switch (iconKey) {
      case 'cocoa':
      case 'wine':
        return (
          <g>
            <path d="M24 34h26v14a10 10 0 0 1-10 10H34a10 10 0 0 1-10-10V34Z" fill="#fde68a" fillOpacity="0.22" stroke={p.stroke} strokeWidth="2.5" />
            <path d="M50 37h5a5 5 0 0 1 0 10h-5" fill="none" stroke={p.stroke} strokeWidth="2.5" />
            <path d="M31 27c0-4 4-4 4-8M39 27c0-4 4-4 4-8" fill="none" stroke="#fff7ed" strokeWidth="2" strokeLinecap="round" />
            <circle cx="33" cy="39" r="2.2" fill="#fffbeb" />
            <circle cx="40" cy="40" r="2.2" fill="#fffbeb" />
          </g>
        );
      case 'hug':
      case 'cookie':
      case 'candle':
      case 'sparkler':
        return (
          <g>
            <path
              d="M40 54S23 44 23 32a9 9 0 0 1 17-4 9 9 0 0 1 17 4c0 12-17 22-17 22Z"
              fill={p.stroke}
              fillOpacity="0.28"
              stroke={p.stroke}
              strokeWidth="2.5"
            />
            <path d="M40 14v6M27 19l4 4M53 19l-4 4" stroke="#fef08a" strokeWidth="2" strokeLinecap="round" />
          </g>
        );
      case 'checklist':
      case 'tape':
      case 'audit':
      case 'delegate':
        return (
          <g>
            <rect x="24" y="18" width="32" height="40" rx="5" fill={p.stroke} fillOpacity="0.16" stroke={p.stroke} strokeWidth="2.5" />
            <rect x="33" y="14" width="14" height="7" rx="3" fill={p.stroke} />
            <path d="M30 31l3 3 6-6M30 42l3 3 6-6M43 32h7M43 43h7" stroke="#ecfdf5" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
          </g>
        );
      case 'jar':
      case 'cart':
      case 'receipt':
      case 'coupon':
      case 'luxury':
        return (
          <g>
            <circle cx="40" cy="38" r="16" fill={p.stroke} fillOpacity="0.2" stroke={p.stroke} strokeWidth="2.5" />
            <path d="M40 27v22M45 32c0-2.5-2.2-4-5-4s-5 1.5-5 4 2 3.5 5 4.5 5 2 5 4.5-2.2 4-5 4-5-1.5-5-4" fill="none" stroke="#fef9c3" strokeWidth="2.4" strokeLinecap="round" />
          </g>
        );
      case 'gas_candle':
      case 'bejgli':
      case 'bolt':
      case 'regift':
      case 'cat':
        return (
          <g>
            <polygon points="43,15 24,41 38,41 35,60 56,34 42,34" fill={p.stroke} fillOpacity="0.3" stroke={p.stroke} strokeWidth="2.4" strokeLinejoin="round" />
            <circle cx="24" cy="24" r="2.2" fill="#fde047" />
            <circle cx="56" cy="50" r="2.2" fill="#fde047" />
          </g>
        );
      case 'curse_cake':
      case 'curse_chat':
      case 'curse_clock':
      case 'curse_bejgli':
      case 'curse_ribbon':
        return (
          <g>
            <circle cx="40" cy="38" r="17" fill="#ef4444" fillOpacity="0.16" stroke="#c084fc" strokeWidth="2.4" strokeDasharray="4 3" />
            <path d="M33 32l4 4m0-4l-4 4M43 32l4 4m0-4l-4 4M32 46c3-3 13-3 16 0" stroke="#f87171" strokeWidth="2.5" strokeLinecap="round" />
          </g>
        );
      default:
        return (
          <g>
            <path d="M22 38c6-12 30-12 36 0-6 12-30 12-36 0Z" fill={p.stroke} fillOpacity="0.2" stroke={p.stroke} strokeWidth="2.4" />
            <circle cx="40" cy="38" r="6" fill={p.stroke} />
            <path d="M24 22l32 32" stroke="#bae6fd" strokeWidth="1.6" strokeDasharray="3 4" opacity="0.55" />
          </g>
        );
    }
  };

  return (
    <svg viewBox="0 0 80 74" className="h-full w-full rounded-lg" role="img" aria-label={dimension}>
      <defs>
        <linearGradient id={`bg_${dimension}_${iconKey}`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor={p.bg1} />
          <stop offset="100%" stopColor={p.bg2} />
        </linearGradient>
      </defs>
      <rect width="80" height="74" rx="8" fill={`url(#bg_${dimension}_${iconKey})`} />
      {/* subtle corner snowflakes */}
      <circle cx="11" cy="12" r="1.4" fill="#ffffff" opacity="0.45" />
      <circle cx="69" cy="14" r="1.2" fill="#ffffff" opacity="0.35" />
      <circle cx="66" cy="62" r="1.6" fill="#ffffff" opacity="0.4" />
      <circle cx="14" cy="60" r="1.2" fill="#ffffff" opacity="0.3" />
      {renderGlyph()}
    </svg>
  );
};

import React from 'react';
import { getCardCost, getCardDef } from '../engine/gameEngine';
import { t } from '../data/i18n';
import type { CardDimension, CardInstance, Lang } from '../types/game';
import { CardArtSvg } from './CardArtSvg';
import { soundEngine } from '../audio/soundEngine';

const DIMENSION_STYLES: Record<
  CardDimension,
  { border: string; badge: string; label: { en: string; hu: string } }
> = {
  snark: {
    border: 'border-sky-400/50 hover:border-sky-300 shadow-sky-950/60',
    badge: 'bg-sky-500/20 text-sky-200',
    label: { en: 'Snark', hu: 'Irónia' },
  },
  warmth: {
    border: 'border-amber-400/60 hover:border-amber-300 shadow-amber-950/60',
    badge: 'bg-amber-500/20 text-amber-200',
    label: { en: 'Warmth', hu: 'Melegség' },
  },
  planner: {
    border: 'border-emerald-400/50 hover:border-emerald-300 shadow-emerald-950/60',
    badge: 'bg-emerald-500/20 text-emerald-200',
    label: { en: 'Planner', hu: 'Tervező' },
  },
  budget: {
    border: 'border-yellow-400/55 hover:border-yellow-300 shadow-yellow-950/60',
    badge: 'bg-yellow-500/20 text-yellow-200',
    label: { en: 'Budget', hu: 'Büdzsé' },
  },
  social: {
    border: 'border-rose-400/55 hover:border-rose-300 shadow-rose-950/60',
    badge: 'bg-rose-500/20 text-rose-200',
    label: { en: 'Social', hu: 'Társasági' },
  },
  chaotic: {
    border: 'border-fuchsia-400/55 hover:border-fuchsia-300 shadow-fuchsia-950/60',
    badge: 'bg-fuchsia-500/20 text-fuchsia-200',
    label: { en: 'Chaotic', hu: 'Kaotikus' },
  },
  curse: {
    border: 'border-purple-500/60 hover:border-red-400 shadow-purple-950/70',
    badge: 'bg-purple-500/25 text-purple-200',
    label: { en: 'Curse', hu: 'Átok' },
  },
};

interface HolidayCardProps {
  card: CardInstance;
  lang: Lang;
  playable?: boolean;
  compact?: boolean;
  onClick?: () => void;
  actionLabel?: string;
}

export const HolidayCard: React.FC<HolidayCardProps> = ({
  card,
  lang,
  playable = true,
  compact = false,
  onClick,
  actionLabel,
}) => {
  const def = getCardDef(card.defId);
  const cost = getCardCost(card);
  const style = DIMENSION_STYLES[def.dimension];
  const desc = card.upgraded && def.upgradedDescription ? def.upgradedDescription : def.description;

  return (
    <button
      type="button"
      disabled={!playable && Boolean(onClick)}
      onMouseEnter={() => playable && soundEngine.playHover()}
      onClick={onClick}
      className={`holiday-card group relative flex flex-col justify-between rounded-2xl border-2 bg-gradient-to-b from-[#1a2236] via-[#13192a] to-[#0e1320] text-left shadow-xl ${
        style.border
      } ${compact ? 'w-40 p-2.5 min-h-[215px]' : 'w-44 sm:w-48 p-3 min-h-[248px]'} ${
        !playable && onClick ? 'opacity-45 cursor-not-allowed grayscale-[30%]' : 'cursor-pointer'
      }`}
    >
      {/* Energy Orb */}
      <div className="absolute -top-2.5 -left-2.5 flex h-8 w-8 items-center justify-center rounded-full border-2 border-amber-200 bg-gradient-to-br from-amber-400 to-orange-600 text-sm font-extrabold text-slate-950 shadow-lg">
        {cost}
      </div>

      {/* Upgraded + Badge */}
      {card.upgraded && (
        <div className="absolute -top-2 -right-2 rounded-full border border-yellow-200 bg-amber-400 px-1.5 py-0.5 text-[10px] font-black text-slate-950 shadow">
          +
        </div>
      )}

      {/* Header */}
      <div className="pl-4">
        <span className={`inline-block rounded-full px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider ${style.badge}`}>
          {t(style.label, lang)}
        </span>
        <h4 className="mt-1 font-display text-sm font-bold leading-tight text-amber-50">
          {t(def.name, lang)}
          {card.upgraded ? '+' : ''}
        </h4>
      </div>

      {/* SVG Art */}
      <div className="my-2 h-16 w-full overflow-hidden rounded-lg border border-white/10">
        <CardArtSvg dimension={def.dimension} iconKey={def.iconKey} />
      </div>

      {/* Description */}
      <p className="text-[11.5px] leading-snug text-slate-200">{t(desc, lang)}</p>

      {/* Flavor */}
      <p className="mt-1.5 border-t border-white/10 pt-1 text-[10px] italic leading-tight text-amber-200/70">
        {t(def.flavor, lang)}
      </p>

      {actionLabel && (
        <div className="mt-2 rounded-lg bg-amber-400/20 py-1 text-center text-[11px] font-bold text-amber-200 group-hover:bg-amber-400 group-hover:text-slate-950 transition-colors">
          {actionLabel}
        </div>
      )}
    </button>
  );
};

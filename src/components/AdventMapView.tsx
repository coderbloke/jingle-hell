import React from 'react';
import { Coffee, Gift, HelpCircle, Skull, Sparkles, Swords } from 'lucide-react';
import { ENEMIES } from '../data/enemies';
import { ACT_META, t, UI_TEXT } from '../data/i18n';
import type { Lang, MapNode, MapNodeType, RunState } from '../types/game';
import { soundEngine } from '../audio/soundEngine';

interface AdventMapViewProps {
  run: RunState;
  lang: Lang;
  onSelectNode: (nodeId: string) => void;
}

const NODE_VISUAL: Record<
  MapNodeType,
  { icon: React.ReactNode; badge: { en: string; hu: string }; ring: string }
> = {
  battle: {
    icon: <Swords className="h-5 w-5 text-sky-300" />,
    badge: { en: 'Card Battle', hu: 'Kártyaharc' },
    ring: 'border-sky-400/50 bg-sky-500/10',
  },
  elite: {
    icon: <Sparkles className="h-5 w-5 text-fuchsia-300" />,
    badge: { en: 'Elite Crisis + Keepsake', hu: 'Elit Krízis + Emléktárgy' },
    ring: 'border-fuchsia-400/55 bg-fuchsia-500/15',
  },
  event: {
    icon: <HelpCircle className="h-5 w-5 text-amber-300" />,
    badge: { en: 'Dilemma Event', hu: 'Dilemma Esemény' },
    ring: 'border-amber-400/55 bg-amber-500/15',
  },
  shop: {
    icon: <Gift className="h-5 w-5 text-yellow-300" />,
    badge: { en: 'Gift Shop & Regift', hu: 'Bolt és Továbbajándékozó' },
    ring: 'border-yellow-400/55 bg-yellow-500/15',
  },
  rest: {
    icon: <Coffee className="h-5 w-5 text-emerald-300" />,
    badge: { en: 'Cozy Rest Stop', hu: 'Kuckózós Pihenő' },
    ring: 'border-emerald-400/55 bg-emerald-500/15',
  },
  boss: {
    icon: <Skull className="h-5 w-5 text-rose-300" />,
    badge: { en: 'Act Boss Finale', hu: 'Felvonás Főellenség' },
    ring: 'border-rose-400/70 bg-rose-600/20',
  },
};

export const AdventMapView: React.FC<AdventMapViewProps> = ({ run, lang, onSelectNode }) => {
  const actMeta = ACT_META[run.act];
  const bossId = run.selectedBossIds[run.act];
  const boss = ENEMIES[bossId];

  const steps = [0, 1, 2, 3];

  return (
    <div className="mx-auto max-w-6xl space-y-6 px-3 py-6 sm:px-5">
      {/* 5-Act Snowy Timeline Bar */}
      <div className="grid grid-cols-5 gap-2">
        {[1, 2, 3, 4, 5].map((a) => {
          const m = ACT_META[a];
          const isCurrent = a === run.act;
          const isPast = a < run.act;
          return (
            <div
              key={a}
              className={`rounded-xl border px-2.5 py-2 text-center transition ${
                isCurrent
                  ? 'border-amber-400 bg-amber-400/20 text-amber-100 shadow-lg'
                  : isPast
                    ? 'border-emerald-400/40 bg-emerald-500/15 text-emerald-200'
                    : 'border-white/10 bg-white/5 text-slate-400'
              }`}
            >
              <div className="font-display text-xs font-extrabold sm:text-sm">
                Act {m.roman} {isPast ? '✓' : ''}
              </div>
              <div className="hidden truncate text-[10px] opacity-85 sm:block">
                {t(m.dates, lang)}
              </div>
            </div>
          );
        })}
      </div>

      {/* Illustrated Act Banner */}
      <div className="storybook-panel relative overflow-hidden rounded-3xl p-5 sm:p-6">
        <div
          className="pointer-events-none absolute inset-0 bg-cover bg-center opacity-35"
          style={{ backgroundImage: `url(${actMeta.backdrop})` }}
        />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#0e1526]/95 via-[#0e1526]/75 to-[#0e1526]/30" />

        <div className="relative z-10 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <div className="text-xs font-bold uppercase tracking-widest text-amber-300">
              Act {actMeta.roman} • {t(actMeta.dates, lang)}
            </div>
            <h2 className="mt-1 font-display text-2xl font-extrabold text-amber-50 sm:text-3xl">
              {t(actMeta.title, lang)}
            </h2>
            <p className="mt-1 text-sm text-slate-200">{t(UI_TEXT.chooseNode, lang)}</p>
          </div>
          {boss && (
            <div className="rounded-2xl border border-rose-400/40 bg-rose-950/70 px-4 py-2.5 backdrop-blur-md">
              <div className="text-[10px] font-bold uppercase tracking-wider text-rose-300">
                {t(UI_TEXT.actBossBadge, lang)}
              </div>
              <div className="font-display text-sm font-bold text-rose-50">
                {boss.emoji} {t(boss.name, lang)}
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Branching Snowy Advent Path */}
      <div className="storybook-panel rounded-3xl p-5 sm:p-7">
        <div className="grid grid-cols-1 gap-4 md:grid-cols-4 md:items-center">
          {steps.map((stepIdx) => {
            const nodesAtStep: MapNode[] = run.mapNodes.filter((n) => n.step === stepIdx);
            const isCurrentStep = run.currentStep === stepIdx;
            const isDoneStep = run.currentStep > stepIdx;

            return (
              <div key={stepIdx} className="relative flex flex-col gap-3">
                <div className="text-center text-[11px] font-bold uppercase tracking-widest text-slate-400">
                  {stepIdx === 0 && (lang === 'en' ? 'Stop 1 • Warmup' : '1. Állomás')}
                  {stepIdx === 1 && (lang === 'en' ? 'Stop 2 • Branch' : '2. Elágazás')}
                  {stepIdx === 2 && (lang === 'en' ? 'Stop 3 • Prep' : '3. Felkészülés')}
                  {stepIdx === 3 && (lang === 'en' ? 'Stop 4 • Act Boss' : '4. Főellenség')}
                </div>

                {nodesAtStep.map((node) => {
                  const vis = NODE_VISUAL[node.type];
                  const clickable = isCurrentStep;
                  return (
                    <button
                      key={node.id}
                      type="button"
                      disabled={!clickable}
                      onClick={() => {
                        if (!clickable) return;
                        soundEngine.playCardWhoosh();
                        onSelectNode(node.id);
                      }}
                      className={`group relative flex flex-col gap-2 rounded-2xl border-2 p-4 text-left transition ${
                        clickable
                          ? `${vis.ring} hover:scale-[1.03] hover:brightness-115 shadow-lg shadow-amber-500/10 cursor-pointer ring-2 ring-amber-300/50`
                          : node.completed || isDoneStep
                            ? 'border-emerald-400/30 bg-emerald-950/30 opacity-65'
                            : 'border-white/10 bg-slate-900/55 opacity-55 cursor-not-allowed'
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-black/35">
                          {vis.icon}
                        </span>
                        <span className="rounded-full bg-black/40 px-2 py-0.5 text-[10px] font-bold uppercase text-amber-200">
                          {node.completed ? '✓' : t(vis.badge, lang)}
                        </span>
                      </div>
                      <div className="font-display text-sm font-bold leading-snug text-amber-50">
                        {t(node.title, lang)}
                      </div>
                      {clickable && (
                        <div className="mt-1 text-xs font-bold text-amber-300 group-hover:translate-x-1 transition-transform">
                          {lang === 'en' ? 'Enter Stop →' : 'Belépés →'}
                        </div>
                      )}
                    </button>
                  );
                })}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

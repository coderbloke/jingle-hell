import React from 'react';
import { Play, RotateCcw, Sparkles } from 'lucide-react';
import { KEEPSAKES } from '../data/cards';
import { MECHANICS_MODES, SPICE_LEVELS, t, UI_TEXT } from '../data/i18n';
import { PERSONA_LIST } from '../data/personas';
import type {
  Lang,
  MechanicsMode,
  PersonaId,
  SavedRunRecord,
  SpiceLevel,
} from '../types/game';
import { soundEngine } from '../audio/soundEngine';

interface TitleScreenProps {
  lang: Lang;
  selectedPersona: PersonaId;
  selectedMode: MechanicsMode;
  selectedSpice: SpiceLevel;
  onSelectPersona: (id: PersonaId) => void;
  onSelectMode: (m: MechanicsMode) => void;
  onSelectSpice: (s: SpiceLevel) => void;
  onStartRun: () => void;
  savedRun: SavedRunRecord | null;
  onResumeCloudRun: () => void;
}

export const TitleScreen: React.FC<TitleScreenProps> = ({
  lang,
  selectedPersona,
  selectedMode,
  selectedSpice,
  onSelectPersona,
  onSelectMode,
  onSelectSpice,
  onStartRun,
  savedRun,
  onResumeCloudRun,
}) => {
  return (
    <div className="mx-auto max-w-7xl space-y-6 px-3 py-6 sm:px-5 sm:py-8">
      {/* Storybook Hero Banner */}
      <section className="storybook-panel relative overflow-hidden rounded-3xl p-6 sm:p-8">
        <div
          className="pointer-events-none absolute inset-0 bg-cover bg-center opacity-25"
          style={{ backgroundImage: 'url(/art/act3_family_feast.jpg)' }}
        />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#0e1526] via-[#0e1526]/85 to-transparent" />

        <div className="relative z-10 flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
          <div className="max-w-2xl space-y-3">
            <div className="inline-flex items-center gap-2 rounded-full border border-amber-300/35 bg-amber-400/15 px-3 py-1 text-xs font-bold text-amber-200">
              <Sparkles className="h-3.5 w-3.5" />
              <span>
                {lang === 'en'
                  ? '5-Act Snowy Advent Deckbuilder • 10 Randomized Bosses • EN / HU'
                  : '5 Felvonásos Adventi Pakliépítő • 10 Véletlen Főellenség • EN / HU'}
              </span>
            </div>
            <h1 className="font-display text-3xl font-extrabold tracking-tight text-amber-50 sm:text-5xl">
              {t(UI_TEXT.title, lang)}
            </h1>
            <p className="text-sm leading-relaxed text-slate-200 sm:text-base">
              {lang === 'en'
                ? 'Survive late-November flash sales, tangled fairy lights, awkward family dinners, cracked bejgli, and Dec 28 limbo all the way to midnight fireworks — armed with razor-sharp sarcasm or genuine cocoa warmth.'
                : 'Éld túl a Black Friday csapdákat, az összegubancolt fényfüzért, a családi asztalt, a megrepedt bejglit és a dec. 28-i időhurkot egészen az éjféli tűzijátékig — csípős szarkazmussal vagy valódi kakaós melegséggel.'}
            </p>
          </div>

          <div className="flex flex-col gap-2.5 sm:flex-row lg:flex-col">
            <button
              type="button"
              onClick={() => {
                soundEngine.playWarmChime();
                onStartRun();
              }}
              className="flex items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-amber-400 via-orange-400 to-rose-500 px-7 py-3.5 font-display text-lg font-extrabold text-slate-950 shadow-lg shadow-amber-500/25 hover:brightness-110 active:scale-[0.98] transition cursor-pointer"
            >
              <Play className="h-5 w-5 fill-slate-950" />
              <span>{t(UI_TEXT.startRun, lang)}</span>
            </button>

            {savedRun && (
              <button
                type="button"
                onClick={() => {
                  soundEngine.playCardWhoosh();
                  onResumeCloudRun();
                }}
                className="flex items-center justify-center gap-2 rounded-2xl border border-sky-400/50 bg-sky-500/15 px-5 py-2.5 text-sm font-bold text-sky-100 hover:bg-sky-500/25 transition cursor-pointer"
              >
                <RotateCcw className="h-4 w-4" />
                <span>
                  {t(UI_TEXT.resumeCloud, lang)} (Act {savedRun.act} • ❤️ {savedRun.sanity})
                </span>
              </button>
            )}
          </div>
        </div>
      </section>

      {/* 1. Personas */}
      <section className="space-y-3">
        <h2 className="font-display text-xl font-bold text-amber-100 sm:text-2xl">
          {t(UI_TEXT.choosePersona, lang)}
        </h2>
        <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-5">
          {PERSONA_LIST.map((p) => {
            const active = selectedPersona === p.id;
            const keepsake = KEEPSAKES[p.starterKeepsakeId];
            return (
              <button
                key={p.id}
                type="button"
                onClick={() => {
                  soundEngine.playHover();
                  onSelectPersona(p.id);
                }}
                className={`group flex flex-col overflow-hidden rounded-2xl border-2 text-left transition cursor-pointer ${
                  active
                    ? 'border-amber-400 bg-amber-500/15 shadow-xl shadow-amber-500/15 scale-[1.01]'
                    : 'border-white/10 bg-[#121a2d]/85 hover:border-amber-300/40 hover:bg-[#172138]'
                }`}
              >
                <div className="relative aspect-square w-full overflow-hidden bg-slate-900">
                  <img
                    src={p.portrait}
                    alt={t(p.name, lang)}
                    className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                  />
                  {active && (
                    <span className="absolute top-2 right-2 rounded-full bg-amber-400 px-2.5 py-0.5 text-[11px] font-black text-slate-950 shadow">
                      ✓ {lang === 'en' ? 'Selected' : 'Kiválasztva'}
                    </span>
                  )}
                </div>
                <div className="flex flex-1 flex-col justify-between p-3.5">
                  <div>
                    <h3 className="font-display text-base font-bold text-amber-50">
                      {t(p.name, lang)}
                    </h3>
                    <p className="text-[11px] font-semibold text-amber-300/90">
                      {t(p.subtitle, lang)}
                    </p>
                    <p className="mt-1.5 text-xs leading-snug text-slate-300">
                      {t(p.description, lang)}
                    </p>
                  </div>

                  <div className="mt-3 space-y-1.5 border-t border-white/10 pt-2.5 text-[11px]">
                    <div className="flex items-center justify-between text-slate-200">
                      <span>❤️ {p.maxSanity}</span>
                      <span>💰 {p.startingBudget}</span>
                      <span>🧭 {p.startingWarmthCompass > 0 ? `+${p.startingWarmthCompass}` : p.startingWarmthCompass}</span>
                    </div>
                    {keepsake && (
                      <div className="rounded-lg bg-black/30 px-2 py-1 text-[10.5px] text-amber-200/90">
                        ✨ <span className="font-semibold">{t(keepsake.name, lang)}</span>
                      </div>
                    )}
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </section>

      {/* 2 & 3. Mechanics Mode & Comedy Spice Level */}
      <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
        <section className="storybook-panel rounded-2xl p-5 space-y-3">
          <h2 className="font-display text-lg font-bold text-amber-100">
            {t(UI_TEXT.chooseMode, lang)}
          </h2>
          <div className="space-y-2.5">
            {(['cozy', 'festive', 'meltdown'] as MechanicsMode[]).map((m) => {
              const info = MECHANICS_MODES[m];
              const active = selectedMode === m;
              return (
                <button
                  key={m}
                  type="button"
                  onClick={() => {
                    soundEngine.playHover();
                    onSelectMode(m);
                  }}
                  className={`w-full rounded-xl border p-3.5 text-left transition cursor-pointer ${
                    active
                      ? 'border-amber-400 bg-amber-400/15 shadow-md'
                      : 'border-white/10 bg-white/5 hover:border-white/25'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-display text-base font-bold text-amber-50">
                      {t(info.name, lang)}
                    </span>
                    <span className="rounded-full bg-white/10 px-2.5 py-0.5 text-[11px] font-semibold text-amber-200">
                      {t(info.badge, lang)}
                    </span>
                  </div>
                  <p className="mt-1 text-xs leading-relaxed text-slate-300">
                    {t(info.description, lang)}
                  </p>
                </button>
              );
            })}
          </div>
        </section>

        <section className="storybook-panel rounded-2xl p-5 space-y-3">
          <h2 className="font-display text-lg font-bold text-amber-100">
            {t(UI_TEXT.chooseSpice, lang)}
          </h2>
          <div className="space-y-2.5">
            {(['cinnamon', 'gluhwein', 'palinka'] as SpiceLevel[]).map((s) => {
              const info = SPICE_LEVELS[s];
              const active = selectedSpice === s;
              return (
                <button
                  key={s}
                  type="button"
                  onClick={() => {
                    soundEngine.playHover();
                    onSelectSpice(s);
                  }}
                  className={`w-full rounded-xl border p-3.5 text-left transition cursor-pointer ${
                    active
                      ? 'border-rose-400 bg-rose-500/15 shadow-md'
                      : 'border-white/10 bg-white/5 hover:border-white/25'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-display text-base font-bold text-amber-50">
                      {info.emoji} {t(info.name, lang)}
                    </span>
                    <span className="rounded-full bg-white/10 px-2.5 py-0.5 text-[11px] font-semibold text-rose-200">
                      {t(info.badge, lang)}
                    </span>
                  </div>
                  <p className="mt-1 text-xs leading-relaxed text-slate-300">
                    {t(info.description, lang)}
                  </p>
                </button>
              );
            })}
          </div>
        </section>
      </div>
    </div>
  );
};

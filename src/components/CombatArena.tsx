import React from 'react';
import { Shield, Sparkles, Zap } from 'lucide-react';
import { ENEMIES } from '../data/enemies';
import { COACH_TIPS, STATUS_INFO, t, UI_TEXT } from '../data/i18n';
import { PERSONAS } from '../data/personas';
import { getCardCost, getCardDef, getCurrentEnemyIntent } from '../engine/gameEngine';
import type { Lang, RunState, StatusId } from '../types/game';
import { HolidayCard } from './HolidayCard';
import { soundEngine } from '../audio/soundEngine';

interface CombatArenaProps {
  run: RunState;
  lang: Lang;
  onPlayCard: (cardUid: string) => void;
  onEndTurn: () => void;
  onAdvanceTutorial: () => void;
  onDismissTutorial: () => void;
}

export const CombatArena: React.FC<CombatArenaProps> = ({
  run,
  lang,
  onPlayCard,
  onEndTurn,
  onAdvanceTutorial,
  onDismissTutorial,
}) => {
  const combat = run.combat;
  if (!combat) return null;

  const persona = PERSONAS[run.personaId];
  const enemyDef = ENEMIES[combat.enemy.defId];
  const intent = getCurrentEnemyIntent(combat);
  const enemyHpPct = Math.max(0, Math.round((combat.enemy.hp / combat.enemy.maxHp) * 100));
  const sanityPct = Math.max(0, Math.round((run.sanity / run.maxSanity) * 100));

  const showCoach = !run.tutorialDismissed && run.act === 1 && combat.turn === 1;
  const currentTip = COACH_TIPS[Math.min(run.tutorialStep, COACH_TIPS.length - 1)];

  const handleCardClick = (uid: string, defId: string) => {
    const def = getCardDef(defId);
    if (def.isCurse) {
      soundEngine.playCurseGroan();
    } else if (def.dimension === 'warmth' || def.dimension === 'social') {
      soundEngine.playWarmChime();
    } else if (def.dimension === 'snark' || def.dimension === 'chaotic') {
      soundEngine.playSnarkBonk();
    } else if (def.effect.composure && !def.effect.snarkDamage) {
      soundEngine.playShield();
    } else {
      soundEngine.playCardWhoosh();
    }
    onPlayCard(uid);
  };

  return (
    <div
      key={`shake-${combat.screenShake}`}
      className={`mx-auto max-w-7xl space-y-5 px-3 py-4 sm:px-5 ${
        combat.screenShake > 0 ? 'animate-shake' : ''
      }`}
    >
      {/* Interactive Turn-1 Coach Tooltip Banner */}
      {showCoach && (
        <div className="storybook-panel flex flex-col gap-3 rounded-2xl border-amber-400/60 bg-amber-950/45 p-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-start gap-3">
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-amber-400 text-lg text-slate-950 font-black">
              💡
            </span>
            <div>
              <div className="font-display text-sm font-bold text-amber-200">
                {t(currentTip.title, lang)} ({run.tutorialStep + 1}/{COACH_TIPS.length})
              </div>
              <p className="text-xs leading-relaxed text-amber-50/90">
                {t(currentTip.body, lang)}
              </p>
            </div>
          </div>
          <div className="flex shrink-0 items-center gap-2">
            <button
              type="button"
              onClick={onDismissTutorial}
              className="rounded-lg border border-white/20 px-3 py-1.5 text-xs font-semibold text-slate-200 hover:bg-white/10 cursor-pointer"
            >
              {t(UI_TEXT.skipCoach, lang)}
            </button>
            <button
              type="button"
              onClick={onAdvanceTutorial}
              className="rounded-lg bg-amber-400 px-3.5 py-1.5 text-xs font-extrabold text-slate-950 hover:bg-amber-300 cursor-pointer"
            >
              {run.tutorialStep >= COACH_TIPS.length - 1
                ? t(UI_TEXT.finishTips, lang)
                : t(UI_TEXT.gotIt, lang)}
            </button>
          </div>
        </div>
      )}

      {/* Stage: Player vs Holiday Crisis */}
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
        {/* Player Panel */}
        <div className="storybook-panel flex flex-col justify-between gap-4 rounded-3xl p-4 sm:p-5 lg:col-span-5">
          <div className="flex items-center gap-4">
            <img
              src={persona.portrait}
              alt={t(persona.name, lang)}
              className="h-20 w-20 rounded-2xl border-2 border-amber-400/60 object-cover shadow-lg sm:h-24 sm:w-24"
            />
            <div className="min-w-0 flex-1 space-y-2">
              <div>
                <h3 className="font-display text-lg font-bold text-amber-50">
                  {t(persona.name, lang)}
                </h3>
                <p className="text-xs text-amber-200/80">{t(persona.subtitle, lang)}</p>
              </div>

              {/* Sanity Bar */}
              <div>
                <div className="mb-1 flex justify-between text-xs font-bold">
                  <span className="text-rose-200">❤️ {t(UI_TEXT.sanity, lang)}</span>
                  <span className="text-rose-100">
                    {run.sanity} / {run.maxSanity}
                  </span>
                </div>
                <div className="h-3 overflow-hidden rounded-full bg-slate-900/90 ring-1 ring-white/10">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-rose-500 to-amber-400 transition-all duration-300"
                    style={{ width: `${sanityPct}%` }}
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Energy & Composure & Active Statuses */}
          <div className="flex flex-wrap items-center gap-2.5">
            <div className="flex items-center gap-2 rounded-2xl border border-amber-400/50 bg-amber-500/20 px-3.5 py-2">
              <Zap className="h-4 w-4 text-amber-300" />
              <span className="font-display text-lg font-extrabold text-amber-100">
                {combat.energy}/{combat.maxEnergy}
              </span>
              <span className="text-xs font-semibold text-amber-200/80">
                {t(UI_TEXT.energy, lang)}
              </span>
            </div>

            <div className="flex items-center gap-2 rounded-2xl border border-sky-400/50 bg-sky-500/20 px-3.5 py-2">
              <Shield className="h-4 w-4 text-sky-300" />
              <span className="font-display text-lg font-extrabold text-sky-100">
                {combat.composure}
              </span>
              <span className="text-xs font-semibold text-sky-200/80">
                {t(UI_TEXT.composure, lang)}
              </span>
            </div>

            <div className="ml-auto text-xs font-semibold text-slate-300">
              {lang === 'en' ? `Turn ${combat.turn}` : `${combat.turn}. Kör`}
            </div>
          </div>

          {/* Active Status Pills */}
          <div className="flex flex-wrap gap-1.5">
            {(Object.keys(combat.statuses) as StatusId[]).map((sid) => {
              const count = combat.statuses[sid];
              if (!count) return null;
              const info = STATUS_INFO[sid];
              return (
                <span
                  key={sid}
                  title={t(info.desc, lang)}
                  className={`cursor-help rounded-full border px-2.5 py-0.5 text-xs font-bold ${info.color}`}
                >
                  {info.emoji} {t(info.name, lang)} ×{count}
                </span>
              );
            })}
          </div>
        </div>

        {/* Enemy / Holiday Crisis Panel */}
        <div className="storybook-panel relative overflow-hidden rounded-3xl p-4 sm:p-5 lg:col-span-7">
          {enemyDef.artwork && (
            <>
              <div
                className="pointer-events-none absolute inset-0 bg-cover bg-center opacity-25"
                style={{ backgroundImage: `url(${enemyDef.artwork})` }}
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0e1526] via-[#0e1526]/75 to-[#0e1526]/40" />
            </>
          )}

          <div className="relative z-10 flex h-full flex-col justify-between gap-4">
            {/* Telegraphed Intent Pill */}
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <div className="flex items-center gap-2">
                  <span className="text-3xl animate-float-slow">{enemyDef.emoji}</span>
                  <div>
                    <h3 className="font-display text-xl font-extrabold text-amber-50 sm:text-2xl">
                      {t(enemyDef.name, lang)}
                    </h3>
                    <p className="text-xs font-medium text-rose-200/85">
                      {t(enemyDef.subtitle, lang)}
                    </p>
                  </div>
                </div>
              </div>

              <div className="rounded-2xl border border-rose-400/60 bg-rose-950/85 px-3.5 py-2 shadow-lg">
                <div className="text-[10px] font-bold uppercase tracking-wider text-rose-300">
                  ⚠️ {t(UI_TEXT.nextIntent, lang)}
                </div>
                <div className="mt-0.5 text-xs font-extrabold text-rose-50 sm:text-sm">
                  {t(intent.label, lang)}
                </div>
              </div>
            </div>

            {/* Dialogue / Reaction Bubble */}
            {combat.lastEnemyQuip && (
              <div className="rounded-2xl border border-amber-200/20 bg-black/45 px-4 py-2.5 text-sm italic text-amber-100/95">
                {t(combat.lastEnemyQuip, lang)}
              </div>
            )}

            {/* Enemy HP + Block + Weak */}
            <div className="space-y-2">
              <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-bold">
                <div className="flex items-center gap-2">
                  <span className="text-amber-100">
                    {lang === 'en' ? 'Crisis Intensity' : 'Krízis Erőssége'}: {combat.enemy.hp} /{' '}
                    {combat.enemy.maxHp}
                  </span>
                  {combat.enemy.block > 0 && (
                    <span className="rounded-full bg-sky-500/25 px-2 py-0.5 text-sky-200">
                      🛡️ {combat.enemy.block}
                    </span>
                  )}
                  {combat.enemy.weak > 0 && (
                    <span className="rounded-full bg-emerald-500/25 px-2 py-0.5 text-emerald-200">
                      🌀 {lang === 'en' ? 'Weak' : 'Gyengített'} ×{combat.enemy.weak}
                    </span>
                  )}
                </div>
                <span className="text-[11px] text-slate-300">
                  🔥 {combat.enemy.warmthDealt} • ❄️ {combat.enemy.snarkDealt}
                </span>
              </div>

              <div className="h-4 overflow-hidden rounded-full bg-slate-950/90 ring-1 ring-white/15">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-rose-600 via-orange-500 to-amber-400 transition-all duration-300"
                  style={{ width: `${enemyHpPct}%` }}
                />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Hand & Turn Controls */}
      <div className="storybook-panel rounded-3xl p-4 sm:p-5">
        <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3 text-xs font-bold text-slate-300">
            <span className="rounded-lg border border-white/15 bg-white/5 px-2.5 py-1">
              🃏 {t(UI_TEXT.drawPile, lang)}: {combat.drawPile.length}
            </span>
            <span className="rounded-lg border border-white/15 bg-white/5 px-2.5 py-1">
              ♻️ {t(UI_TEXT.discardPile, lang)}: {combat.discardPile.length}
            </span>
          </div>

          <button
            type="button"
            onClick={() => {
              soundEngine.playEnemyHit();
              onEndTurn();
            }}
            className="flex items-center gap-2 rounded-2xl bg-gradient-to-r from-rose-500 to-amber-500 px-6 py-2.5 font-display text-base font-extrabold text-slate-950 shadow-lg hover:brightness-110 active:scale-[0.98] transition cursor-pointer"
          >
            <Sparkles className="h-4 w-4" />
            <span>{t(UI_TEXT.endTurn, lang)}</span>
          </button>
        </div>

        {/* Cards in Hand */}
        <div className="flex flex-wrap items-stretch justify-center gap-3 pb-2 pt-2">
          {combat.hand.map((card) => {
            const cost = getCardCost(card);
            const def = getCardDef(card.defId);
            const canPlay = !def.unplayable && combat.energy >= cost;
            return (
              <HolidayCard
                key={card.uid}
                card={card}
                lang={lang}
                playable={canPlay}
                onClick={() => handleCardClick(card.uid, card.defId)}
              />
            );
          })}
          {combat.hand.length === 0 && (
            <div className="py-10 text-sm text-slate-400">
              {lang === 'en'
                ? 'Hand empty — click End Turn to draw fresh holiday tactics!'
                : 'Üres a kezed — kattints a Kör Vége gombra új lapokért!'}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

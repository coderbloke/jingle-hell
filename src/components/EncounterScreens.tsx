import React, { useState } from 'react';
import { ArrowRight, Check, Coffee, Gift, Sparkles, Trash2 } from 'lucide-react';
import { KEEPSAKES } from '../data/cards';
import { DILEMMA_EVENTS } from '../data/events';
import { t } from '../data/i18n';
import { getCardDef } from '../engine/gameEngine';
import type { DilemmaChoice, Lang, RunState } from '../types/game';
import { HolidayCard } from './HolidayCard';
import { soundEngine } from '../audio/soundEngine';

/* ==================== REWARD SCREEN ==================== */
export const RewardView: React.FC<{
  run: RunState;
  lang: Lang;
  onClaim: (cardDefId: string | null, claimKeepsake: boolean) => void;
}> = ({ run, lang, onClaim }) => {
  const rewards = run.combat?.victoryRewards;
  const [selectedCard, setSelectedCard] = useState<string | null>(null);
  const [takeKeepsake, setTakeKeepsake] = useState(true);

  if (!rewards) return null;
  const ks = rewards.keepsakeId ? KEEPSAKES[rewards.keepsakeId] : null;

  return (
    <div className="mx-auto max-w-5xl space-y-6 px-3 py-6 sm:px-5">
      <div className="storybook-panel rounded-3xl p-6 text-center space-y-3">
        <div className="text-4xl">🎉</div>
        <h2 className="font-display text-2xl font-extrabold text-amber-100 sm:text-3xl">
          {lang === 'en' ? 'Holiday Crisis Survived!' : 'Ünnepi Krízis Túlélve!'}
        </h2>
        <p className="text-sm text-amber-200/90">
          {lang === 'en'
            ? `Earned +${rewards.budget} Budget! Choose 1 new card to add to your deck (or skip).`
            : `Nyertél +${rewards.budget} Büdzsét! Válassz 1 új lapot a paklidba (vagy ugorj tovább).`}
        </p>

        {ks && (
          <div className="mx-auto mt-3 flex max-w-xl items-center justify-between gap-3 rounded-2xl border border-amber-400/50 bg-amber-400/15 p-3.5 text-left">
            <div>
              <div className="text-xs font-bold uppercase text-amber-300">
                ✨ {lang === 'en' ? 'New Holiday Keepsake Found!' : 'Új Ünnepi Emléktárgy!'}
              </div>
              <div className="font-display text-base font-bold text-amber-50">
                {t(ks.name, lang)}
              </div>
              <div className="text-xs text-slate-200">{t(ks.description, lang)}</div>
            </div>
            <button
              type="button"
              onClick={() => setTakeKeepsake((v) => !v)}
              className={`rounded-xl px-3 py-1.5 text-xs font-bold cursor-pointer ${
                takeKeepsake ? 'bg-amber-400 text-slate-950' : 'bg-white/10 text-slate-300'
              }`}
            >
              {takeKeepsake ? '✓ Keep' : 'Skip'}
            </button>
          </div>
        )}
      </div>

      <div className="flex flex-wrap justify-center gap-4">
        {rewards.cardChoices.map((defId) => {
          const picked = selectedCard === defId;
          return (
            <div
              key={defId}
              className={`rounded-2xl p-1 transition ${
                picked ? 'ring-3 ring-amber-400 bg-amber-400/20' : ''
              }`}
            >
              <HolidayCard
                card={{ uid: `rew_${defId}`, defId, upgraded: false }}
                lang={lang}
                onClick={() => {
                  soundEngine.playHover();
                  setSelectedCard(picked ? null : defId);
                }}
                actionLabel={
                  picked
                    ? lang === 'en'
                      ? '✓ Selected'
                      : '✓ Kiválasztva'
                    : lang === 'en'
                      ? 'Pick Card'
                      : 'Kiválaszt'
                }
              />
            </div>
          );
        })}
      </div>

      <div className="flex justify-center">
        <button
          type="button"
          onClick={() => {
            soundEngine.playWarmChime();
            onClaim(selectedCard, takeKeepsake);
          }}
          className="flex items-center gap-2 rounded-2xl bg-gradient-to-r from-amber-400 to-rose-500 px-8 py-3.5 font-display text-lg font-extrabold text-slate-950 shadow-lg hover:brightness-110 cursor-pointer"
        >
          <span>
            {selectedCard
              ? lang === 'en'
                ? 'Add Card & Continue'
                : 'Lap Hozzáadása és Tovább'
              : lang === 'en'
                ? 'Skip Card & Continue'
                : 'Tovább Lap Nélkül'}
          </span>
          <ArrowRight className="h-5 w-5" />
        </button>
      </div>
    </div>
  );
};

/* ==================== DILEMMA EVENT SCREEN ==================== */
export const EventView: React.FC<{
  run: RunState;
  lang: Lang;
  onChoose: (choice: DilemmaChoice) => void;
  onContinue: () => void;
}> = ({ run, lang, onChoose, onContinue }) => {
  const ev = DILEMMA_EVENTS.find((e) => e.id === run.activeEventId) || DILEMMA_EVENTS[0];

  return (
    <div className="mx-auto max-w-3xl px-3 py-8 sm:px-5">
      <div className="storybook-panel space-y-5 rounded-3xl p-6 sm:p-8">
        <div className="flex items-center gap-3">
          <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-amber-400/20 text-3xl">
            {ev.emoji}
          </span>
          <div>
            <div className="text-xs font-bold uppercase tracking-wider text-amber-300">
              {t(ev.subtitle, lang)}
            </div>
            <h2 className="font-display text-2xl font-extrabold text-amber-50">
              {t(ev.title, lang)}
            </h2>
          </div>
        </div>

        <p className="text-base leading-relaxed text-slate-200">{t(ev.body, lang)}</p>

        {!run.eventResolution ? (
          <div className="space-y-3 pt-2">
            {ev.choices.map((c) => (
              <button
                key={c.id}
                type="button"
                onClick={() => {
                  soundEngine.playWarmChime();
                  onChoose(c);
                }}
                className="w-full rounded-2xl border border-amber-300/30 bg-white/5 p-4 text-left hover:border-amber-400 hover:bg-amber-400/10 transition cursor-pointer"
              >
                <div className="font-display text-base font-bold text-amber-100">
                  {t(c.label, lang)}
                </div>
                <div className="mt-1 text-xs font-semibold text-amber-300/90">
                  {t(c.detail, lang)}
                </div>
              </button>
            ))}
          </div>
        ) : (
          <div className="space-y-4 rounded-2xl border border-emerald-400/40 bg-emerald-950/40 p-5">
            <p className="text-sm leading-relaxed text-emerald-100">
              {t(run.eventResolution, lang)}
            </p>
            <button
              type="button"
              onClick={() => {
                soundEngine.playCardWhoosh();
                onContinue();
              }}
              className="inline-flex items-center gap-2 rounded-xl bg-amber-400 px-5 py-2.5 font-display text-sm font-extrabold text-slate-950 hover:bg-amber-300 cursor-pointer"
            >
              <span>{lang === 'en' ? 'Back to Snowy Map' : 'Vissza a Térképre'}</span>
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

/* ==================== GIFT SHOP & REGIFT STATION ==================== */
export const ShopView: React.FC<{
  run: RunState;
  lang: Lang;
  onBuyCard: (idx: number) => void;
  onBuyKeepsake: (idx: number) => void;
  onRegiftCard: (uid: string) => void;
  onUpgradeCard: (uid: string) => void;
  onLeave: () => void;
}> = ({ run, lang, onBuyCard, onBuyKeepsake, onRegiftCard, onUpgradeCard, onLeave }) => {
  const [subMode, setSubMode] = useState<'browse' | 'upgrade' | 'regift'>('browse');
  const shop = run.shop;
  if (!shop) return null;

  const curses = run.deck.filter((c) => getCardDef(c.defId).isCurse);
  const upgradable = run.deck.filter((c) => !c.upgraded && !getCardDef(c.defId).isCurse);

  return (
    <div className="mx-auto max-w-6xl space-y-6 px-3 py-6 sm:px-5">
      <div className="storybook-panel flex flex-wrap items-center justify-between gap-4 rounded-3xl p-5 sm:p-6">
        <div className="flex items-center gap-3">
          <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-yellow-400/20 text-2xl">
            <Gift className="h-6 w-6 text-yellow-300" />
          </span>
          <div>
            <h2 className="font-display text-2xl font-extrabold text-amber-50">
              {lang === 'en'
                ? 'Holiday Gift Shop & Regift Station'
                : 'Ajándékbolt és Továbbajándékozó'}
            </h2>
            <p className="text-xs text-amber-200/80">
              {lang === 'en'
                ? `Your Budget: ${run.budget} • Upgrade cards to + or regift annoying Curses!`
                : `Büdzséd: ${run.budget} • Fejlessz lapokat +-ra vagy add tovább az Átkokat!`}
            </p>
          </div>
        </div>

        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => setSubMode('browse')}
            className={`rounded-xl px-3.5 py-2 text-xs font-bold cursor-pointer ${
              subMode === 'browse' ? 'bg-amber-400 text-slate-950' : 'bg-white/10 text-slate-200'
            }`}
          >
            🛍️ {lang === 'en' ? 'Shop Shelves' : 'Polcok'}
          </button>
          <button
            type="button"
            onClick={() => setSubMode('upgrade')}
            className={`rounded-xl px-3.5 py-2 text-xs font-bold cursor-pointer ${
              subMode === 'upgrade' ? 'bg-emerald-400 text-slate-950' : 'bg-white/10 text-slate-200'
            }`}
          >
            ⬆️ {lang === 'en' ? `Upgrade + (${shop.upgradePrice})` : `Fejlesztés + (${shop.upgradePrice})`}
          </button>
          <button
            type="button"
            onClick={() => setSubMode('regift')}
            className={`rounded-xl px-3.5 py-2 text-xs font-bold cursor-pointer ${
              subMode === 'regift' ? 'bg-purple-400 text-slate-950' : 'bg-white/10 text-slate-200'
            }`}
          >
            ♻️ {lang === 'en' ? `Regift Station (${shop.regiftPrice})` : `Továbbajándékozó (${shop.regiftPrice})`}
            {curses.length > 0 ? ` • ${curses.length}!` : ''}
          </button>
          <button
            type="button"
            onClick={() => {
              soundEngine.playCardWhoosh();
              onLeave();
            }}
            className="flex items-center gap-1.5 rounded-xl bg-gradient-to-r from-amber-400 to-rose-500 px-4 py-2 text-xs font-extrabold text-slate-950 cursor-pointer"
          >
            <span>{lang === 'en' ? 'Leave Shop' : 'Tovább'}</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>

      {subMode === 'browse' && (
        <div className="space-y-6">
          {/* Cards for sale */}
          <div className="flex flex-wrap justify-center gap-4">
            {shop.cards.map((item, idx) => (
              <HolidayCard
                key={`${item.defId}_${idx}`}
                card={{ uid: `shop_${idx}`, defId: item.defId, upgraded: false }}
                lang={lang}
                playable={!item.sold && run.budget >= item.price}
                onClick={() => {
                  soundEngine.playWarmChime();
                  onBuyCard(idx);
                }}
                actionLabel={
                  item.sold
                    ? lang === 'en'
                      ? 'SOLD'
                      : 'ELADVA'
                    : `💰 ${item.price}`
                }
              />
            ))}
          </div>

          {/* Keepsakes for sale */}
          {shop.keepsakes.length > 0 && (
            <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
              {shop.keepsakes.map((item, idx) => {
                const ks = KEEPSAKES[item.defId];
                if (!ks) return null;
                const canBuy = !item.sold && run.budget >= item.price;
                return (
                  <button
                    key={item.defId}
                    type="button"
                    disabled={!canBuy}
                    onClick={() => {
                      soundEngine.playJingleCrit();
                      onBuyKeepsake(idx);
                    }}
                    className={`storybook-panel flex items-center justify-between gap-4 rounded-2xl p-4 text-left transition ${
                      canBuy
                        ? 'hover:border-amber-400 cursor-pointer'
                        : 'opacity-50 cursor-not-allowed'
                    }`}
                  >
                    <div>
                      <div className="font-display text-base font-bold text-amber-100">
                        ✨ {t(ks.name, lang)}
                      </div>
                      <p className="mt-1 text-xs text-slate-200">{t(ks.description, lang)}</p>
                      <p className="mt-1 text-[11px] italic text-amber-200/70">
                        {t(ks.flavor, lang)}
                      </p>
                    </div>
                    <span className="shrink-0 rounded-xl bg-amber-400/20 px-3 py-1.5 text-sm font-extrabold text-amber-200">
                      {item.sold ? '✓' : `💰 ${item.price}`}
                    </span>
                  </button>
                );
              })}
            </div>
          )}
        </div>
      )}

      {subMode === 'upgrade' && (
        <div className="storybook-panel rounded-3xl p-5 space-y-4">
          <p className="text-sm text-emerald-200">
            {lang === 'en'
              ? `Pick any card to upgrade to + for ${shop.upgradePrice} Budget:`
              : `Válassz egy lapot + fejlesztésre ${shop.upgradePrice} Büdzséért:`}
          </p>
          <div className="flex flex-wrap justify-center gap-3">
            {upgradable.map((c) => (
              <HolidayCard
                key={c.uid}
                card={c}
                lang={lang}
                compact
                playable={run.budget >= shop.upgradePrice}
                onClick={() => {
                  soundEngine.playJingleCrit();
                  onUpgradeCard(c.uid);
                }}
                actionLabel={`⬆️ + (💰 ${shop.upgradePrice})`}
              />
            ))}
          </div>
        </div>
      )}

      {subMode === 'regift' && (
        <div className="storybook-panel rounded-3xl p-5 space-y-4">
          <div className="flex items-center gap-2 text-sm text-purple-200">
            <Trash2 className="h-4 w-4" />
            <span>
              {lang === 'en'
                ? `Wrap any Holiday Curse (or clutter card) with a fresh bow and regift it permanently for ${shop.regiftPrice} Budget:`
                : `Csomagolj be bármely Ünnepi Átkot (vagy felesleges lapot) és ajándékozd tovább végleg ${shop.regiftPrice} Büdzséért:`}
            </span>
          </div>
          <div className="flex flex-wrap justify-center gap-3">
            {run.deck.map((c) => (
              <HolidayCard
                key={c.uid}
                card={c}
                lang={lang}
                compact
                playable={run.budget >= shop.regiftPrice && run.deck.length > 5}
                onClick={() => {
                  soundEngine.playSnarkBonk();
                  onRegiftCard(c.uid);
                }}
                actionLabel={`🎁 ${lang === 'en' ? 'Regift' : 'Továbbad'} (💰 ${shop.regiftPrice})`}
              />
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

/* ==================== COZY REST STOP ==================== */
export const RestView: React.FC<{
  run: RunState;
  lang: Lang;
  onRestAction: (action: 'nap' | 'mulled_wine' | 'upgrade' | 'therapy', cardUid?: string) => void;
  onContinue: () => void;
}> = ({ run, lang, onRestAction, onContinue }) => {
  const [pickingUpgrade, setPickingUpgrade] = useState(false);
  const upgradable = run.deck.filter((c) => !c.upgraded && !getCardDef(c.defId).isCurse);

  return (
    <div className="mx-auto max-w-4xl space-y-5 px-3 py-8 sm:px-5">
      <div className="storybook-panel space-y-5 rounded-3xl p-6 sm:p-8">
        <div className="flex items-center gap-3">
          <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-emerald-400/20">
            <Coffee className="h-6 w-6 text-emerald-300" />
          </span>
          <div>
            <h2 className="font-display text-2xl font-extrabold text-amber-50">
              {lang === 'en' ? 'Cozy Winter Rest Stop' : 'Kuckózós Téli Pihenőhely'}
            </h2>
            <p className="text-xs text-emerald-200/85">
              {lang === 'en'
                ? 'Crackling fireplace, warm socks, zero family notifications. Pick 1 restorative treat.'
                : 'Ropogó kandalló, meleg zokni, nulla családi értesítés. Válassz 1 feltöltődést!'}
            </p>
          </div>
        </div>

        {!run.restUsed && !pickingUpgrade && (
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <button
              type="button"
              onClick={() => {
                soundEngine.playWarmChime();
                onRestAction('nap');
              }}
              className="rounded-2xl border border-rose-300/30 bg-rose-500/10 p-4 text-left hover:border-rose-300 transition cursor-pointer"
            >
              <div className="font-display text-base font-bold text-amber-50">
                🛌 {lang === 'en' ? 'Power Nap Under Quilt' : 'Szundi a Paplan Alatt'}
              </div>
              <p className="mt-1 text-xs text-slate-200">
                {lang === 'en'
                  ? `Restore +${Math.round(run.maxSanity * 0.35)} Sanity.`
                  : `+${Math.round(run.maxSanity * 0.35)} Épelméjűség gyógyítása.`}
              </p>
            </button>

            <button
              type="button"
              onClick={() => {
                soundEngine.playWarmChime();
                onRestAction('mulled_wine');
              }}
              className="rounded-2xl border border-amber-300/30 bg-amber-500/10 p-4 text-left hover:border-amber-300 transition cursor-pointer"
            >
              <div className="font-display text-base font-bold text-amber-50">
                🍷 {lang === 'en' ? 'Spiced Mulled Wine & Cocoa' : 'Fűszeres Forralt Bor és Kakaó'}
              </div>
              <p className="mt-1 text-xs text-slate-200">
                {lang === 'en'
                  ? '+12 Sanity, +18 Holiday Spirit, +10 Warmth.'
                  : '+12 Épelméjűség, +18 Ünnepi Hangulat, +10 Melegség.'}
              </p>
            </button>

            <button
              type="button"
              disabled={upgradable.length === 0}
              onClick={() => setPickingUpgrade(true)}
              className="rounded-2xl border border-emerald-300/30 bg-emerald-500/10 p-4 text-left hover:border-emerald-300 transition cursor-pointer disabled:opacity-45"
            >
              <div className="font-display text-base font-bold text-amber-50">
                ✨ {lang === 'en' ? 'Refine a Holiday Tactic (+)' : 'Ünnepi Lap Fejlesztése (+)'}
              </div>
              <p className="mt-1 text-xs text-slate-200">
                {lang === 'en'
                  ? 'Upgrade any 1 card in your deck to + for free.'
                  : 'Fejlessz ingyen 1 lapot a paklidból + szintre.'}
              </p>
            </button>

            <button
              type="button"
              onClick={() => {
                soundEngine.playWarmChime();
                onRestAction('therapy');
              }}
              className="rounded-2xl border border-sky-300/30 bg-sky-500/10 p-4 text-left hover:border-sky-300 transition cursor-pointer"
            >
              <div className="font-display text-base font-bold text-amber-50">
                💬 {lang === 'en' ? 'Holiday Therapy Vent Chat' : 'Ünnepi Terápiás Beszélgetés'}
              </div>
              <p className="mt-1 text-xs text-slate-200">
                {lang === 'en'
                  ? 'Remove 1 Curse from deck, +8 Sanity, +22 Harmony & Organization.'
                  : 'Töröl 1 Átkot a paklidból, +8 Épelméjűség, +22 Béke és Szervezettség.'}
              </p>
            </button>
          </div>
        )}

        {!run.restUsed && pickingUpgrade && (
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-sm font-bold text-emerald-200">
                {lang === 'en' ? 'Select a card to upgrade to +:' : 'Válassz egy lapot a + fejlesztéshez:'}
              </span>
              <button
                type="button"
                onClick={() => setPickingUpgrade(false)}
                className="text-xs text-slate-300 underline cursor-pointer"
              >
                {lang === 'en' ? 'Back' : 'Vissza'}
              </button>
            </div>
            <div className="flex flex-wrap justify-center gap-3">
              {upgradable.map((c) => (
                <HolidayCard
                  key={c.uid}
                  card={c}
                  lang={lang}
                  compact
                  onClick={() => {
                    soundEngine.playJingleCrit();
                    onRestAction('upgrade', c.uid);
                    setPickingUpgrade(false);
                  }}
                  actionLabel="⬆️ Upgrade +"
                />
              ))}
            </div>
          </div>
        )}

        {run.restUsed && (
          <div className="flex flex-col items-center gap-4 rounded-2xl border border-emerald-400/40 bg-emerald-950/40 p-5 text-center">
            <div className="flex items-center gap-2 text-emerald-200 font-bold">
              <Check className="h-5 w-5" />
              <span>
                {lang === 'en'
                  ? 'Feeling cozier and ready for the next holiday boss!'
                  : 'Feltöltődtél és készen állsz a következő főellenségre!'}
              </span>
            </div>
            <button
              type="button"
              onClick={() => {
                soundEngine.playCardWhoosh();
                onContinue();
              }}
              className="inline-flex items-center gap-2 rounded-xl bg-amber-400 px-6 py-2.5 font-display text-sm font-extrabold text-slate-950 hover:bg-amber-300 cursor-pointer"
            >
              <Sparkles className="h-4 w-4" />
              <span>{lang === 'en' ? 'Continue to Act Boss' : 'Tovább a Főellenséghez'}</span>
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

import React, { useState } from 'react';
import { Award, Check, Copy, Download, RotateCcw, Trophy } from 'lucide-react';
import { BADGES, ENDINGS, MECHANICS_MODES, SPICE_LEVELS, t, UI_TEXT } from '../data/i18n';
import { PERSONAS } from '../data/personas';
import type { Lang, RunState } from '../types/game';
import { buildShareSummaryText, downloadHolidayReportPng } from '../utils/reportPng';
import { soundEngine } from '../audio/soundEngine';

interface SummaryScreenProps {
  run: RunState;
  lang: Lang;
  defaultDisplayName: string;
  onSaveGallery: () => Promise<boolean>;
  onSubmitLeaderboard: (nickname: string) => Promise<boolean>;
  onPlayAgain: () => void;
  onReturnTitle: () => void;
}

export const SummaryScreen: React.FC<SummaryScreenProps> = ({
  run,
  lang,
  defaultDisplayName,
  onSaveGallery,
  onSubmitLeaderboard,
  onPlayAgain,
  onReturnTitle,
}) => {
  const persona = PERSONAS[run.personaId];
  const ending = ENDINGS[run.endingId || 'burnout_nap'] || ENDINGS.burnout_nap;
  const [nickname, setNickname] = useState(defaultDisplayName || '');
  const [copied, setCopied] = useState(false);
  const [gallerySaved, setGallerySaved] = useState(false);
  const [lbSubmitted, setLbSubmitted] = useState(false);
  const [busy, setBusy] = useState(false);

  const handleCopy = async () => {
    const text = buildShareSummaryText(run, lang);
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      soundEngine.playWarmChime();
      window.setTimeout(() => setCopied(false), 2400);
    } catch {
      // ignore
    }
  };

  const handlePng = async () => {
    soundEngine.playFireworkPop();
    await downloadHolidayReportPng(run, lang);
  };

  const handleSaveGalleryClick = async () => {
    setBusy(true);
    try {
      const ok = await onSaveGallery();
      if (ok) {
        setGallerySaved(true);
        soundEngine.playWarmChime();
      }
    } finally {
      setBusy(false);
    }
  };

  const handleLeaderboardClick = async () => {
    setBusy(true);
    try {
      const ok = await onSubmitLeaderboard(nickname);
      if (ok) {
        setLbSubmitted(true);
        soundEngine.playVictoryFanfare();
      }
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="mx-auto max-w-4xl space-y-6 px-3 py-6 sm:px-5 sm:py-8">
      <div className="storybook-panel relative overflow-hidden rounded-3xl p-6 sm:p-8">
        <div
          className="pointer-events-none absolute inset-0 bg-cover bg-center opacity-20"
          style={{
            backgroundImage: `url(${run.victory ? '/art/act5_nye_midnight.jpg' : '/art/act4_dec28_void.jpg'})`,
          }}
        />
        <div className="relative z-10 space-y-6">
          {/* Header */}
          <div className="flex flex-col items-center gap-4 text-center sm:flex-row sm:text-left">
            <img
              src={persona.portrait}
              alt={t(persona.name, lang)}
              className="h-24 w-24 rounded-2xl border-2 border-amber-400 object-cover shadow-xl"
            />
            <div className="space-y-1">
              <div className="inline-block rounded-full border border-amber-300/40 bg-amber-400/15 px-3 py-0.5 text-xs font-bold text-amber-200">
                {run.victory
                  ? lang === 'en'
                    ? '🎆 HAPPY NEW YEAR • RUN SURVIVED!'
                    : '🎆 BOLDOG ÚJ ÉVET • TÚLÉLTED A DECEMBERT!'
                  : lang === 'en'
                    ? `🛌 SANITY DEPLETED IN ACT ${run.act}`
                    : `🛌 ELFOGYOTT AZ ÉPELMÉJŰSÉG (${run.act}. FELVONÁS)`}
              </div>
              <h1 className="font-display text-3xl font-extrabold text-amber-50 sm:text-4xl">
                {ending.badgeEmoji} {t(ending.title, lang)}
              </h1>
              <p className="text-sm font-semibold text-amber-200/90">
                {t(persona.name, lang)} • {t(MECHANICS_MODES[run.mechanicsMode].name, lang)} •{' '}
                {t(SPICE_LEVELS[run.spiceLevel].name, lang)}
              </p>
            </div>
          </div>

          {/* Epilogue */}
          <div className="rounded-2xl border border-amber-200/20 bg-black/40 p-4 text-sm leading-relaxed text-amber-50/95">
            {t(ending.epilogue, lang)}
          </div>

          {/* Scores */}
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
            <div className="rounded-2xl border border-amber-400/30 bg-amber-500/10 p-3.5 text-center">
              <div className="text-[11px] font-bold uppercase text-amber-200/80">
                {lang === 'en' ? 'Survival Score' : 'Pontszám'}
              </div>
              <div className="font-display text-2xl font-extrabold text-amber-100">{run.score}</div>
            </div>
            <div className="rounded-2xl border border-rose-400/30 bg-rose-500/10 p-3.5 text-center">
              <div className="text-[11px] font-bold uppercase text-rose-200/80">
                {lang === 'en' ? 'Wholesome' : 'Melegség Pont'}
              </div>
              <div className="font-display text-2xl font-extrabold text-rose-100">
                {run.wholesomeScore}
              </div>
            </div>
            <div className="rounded-2xl border border-sky-400/30 bg-sky-500/10 p-3.5 text-center">
              <div className="text-[11px] font-bold uppercase text-sky-200/80">
                {lang === 'en' ? 'Chaos' : 'Káosz Pont'}
              </div>
              <div className="font-display text-2xl font-extrabold text-sky-100">
                {run.chaosScore}
              </div>
            </div>
            <div className="rounded-2xl border border-emerald-400/30 bg-emerald-500/10 p-3.5 text-center">
              <div className="text-[11px] font-bold uppercase text-emerald-200/80">
                {lang === 'en' ? 'Compass' : 'Iránytű'}
              </div>
              <div className="font-display text-2xl font-extrabold text-emerald-100">
                {run.warmthCompass > 0 ? `+${run.warmthCompass}` : run.warmthCompass}
              </div>
            </div>
          </div>

          {/* Earned Silly Badges */}
          <div className="space-y-2">
            <h3 className="text-xs font-bold uppercase tracking-wider text-amber-300">
              🏅 {lang === 'en' ? 'Silly Badges Earned This Run' : 'Körben Szerzett Jelvények'}
            </h3>
            <div className="flex flex-wrap gap-2">
              {run.earnedBadges.length > 0 ? (
                run.earnedBadges.map((id) => {
                  const b = BADGES[id];
                  if (!b) return null;
                  return (
                    <span
                      key={id}
                      title={t(b.description, lang)}
                      className="rounded-xl border border-amber-300/40 bg-amber-400/15 px-3 py-1.5 text-xs font-bold text-amber-100"
                    >
                      {b.emoji} {t(b.name, lang)}
                    </span>
                  );
                })
              ) : (
                <span className="text-xs text-slate-400">
                  {lang === 'en'
                    ? 'Survive deeper into December to unlock silly badges!'
                    : 'Juss mélyebbre decemberben vicces jelvényekért!'}
                </span>
              )}
            </div>
          </div>

          {/* Shareable Report Actions */}
          <div className="flex flex-wrap gap-2.5 border-t border-white/10 pt-4">
            <button
              type="button"
              onClick={handlePng}
              className="flex items-center gap-2 rounded-xl bg-amber-400 px-4 py-2.5 text-xs font-extrabold text-slate-950 hover:bg-amber-300 cursor-pointer"
            >
              <Download className="h-4 w-4" />
              <span>{t(UI_TEXT.downloadPng, lang)}</span>
            </button>

            <button
              type="button"
              onClick={handleCopy}
              className="flex items-center gap-2 rounded-xl border border-white/20 bg-white/10 px-4 py-2.5 text-xs font-bold text-slate-100 hover:bg-white/15 cursor-pointer"
            >
              {copied ? <Check className="h-4 w-4 text-emerald-300" /> : <Copy className="h-4 w-4" />}
              <span>{copied ? t(UI_TEXT.copied, lang) : t(UI_TEXT.copySummary, lang)}</span>
            </button>

            <button
              type="button"
              disabled={busy || gallerySaved}
              onClick={handleSaveGalleryClick}
              className="flex items-center gap-2 rounded-xl border border-rose-400/40 bg-rose-500/15 px-4 py-2.5 text-xs font-bold text-rose-100 hover:bg-rose-500/25 disabled:opacity-55 cursor-pointer"
            >
              <Award className="h-4 w-4" />
              <span>
                {gallerySaved
                  ? lang === 'en'
                    ? 'Saved to Gallery ✓'
                    : 'Mentve a Galériába ✓'
                  : t(UI_TEXT.saveGallery, lang)}
              </span>
            </button>
          </div>

          {/* Submit to Global Leaderboard */}
          <div className="flex flex-col gap-2.5 rounded-2xl border border-amber-300/25 bg-black/30 p-4 sm:flex-row sm:items-center">
            <input
              type="text"
              maxLength={40}
              value={nickname}
              onChange={(e) => setNickname(e.target.value)}
              placeholder={lang === 'en' ? 'Your leaderboard nickname...' : 'Ranglista beceneved...'}
              className="flex-1 rounded-xl border border-white/15 bg-slate-900/90 px-3.5 py-2 text-sm text-amber-50 placeholder:text-slate-500 focus:border-amber-400 focus:outline-none"
            />
            <button
              type="button"
              disabled={busy || lbSubmitted}
              onClick={handleLeaderboardClick}
              className="flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-emerald-400 to-teal-500 px-5 py-2.5 text-xs font-extrabold text-slate-950 hover:brightness-110 disabled:opacity-55 cursor-pointer"
            >
              <Trophy className="h-4 w-4" />
              <span>
                {lbSubmitted
                  ? lang === 'en'
                    ? 'Submitted ✓'
                    : 'Feltöltve ✓'
                  : t(UI_TEXT.submitLeaderboard, lang)}
              </span>
            </button>
          </div>

          {/* Replay */}
          <div className="flex flex-wrap justify-between gap-3 pt-2">
            <button
              type="button"
              onClick={onReturnTitle}
              className="rounded-xl border border-white/15 bg-white/5 px-5 py-2.5 text-sm font-bold text-slate-200 hover:bg-white/10 cursor-pointer"
            >
              {t(UI_TEXT.backToTitle, lang)}
            </button>
            <button
              type="button"
              onClick={() => {
                soundEngine.playWarmChime();
                onPlayAgain();
              }}
              className="flex items-center gap-2 rounded-xl bg-gradient-to-r from-amber-400 to-rose-500 px-6 py-2.5 font-display text-sm font-extrabold text-slate-950 hover:brightness-110 cursor-pointer"
            >
              <RotateCcw className="h-4 w-4" />
              <span>{t(UI_TEXT.playAgain, lang)}</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

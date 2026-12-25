import React from 'react';
import {
  BookOpen,
  Cloud,
  Flame,
  Globe,
  Heart,
  HelpCircle,
  Layers,
  LogIn,
  LogOut,
  Music,
  Snowflake,
  Trophy,
  Volume2,
  VolumeX,
  Wallet,
} from 'lucide-react';
import type { User } from 'firebase/auth';
import { KEEPSAKES } from '../data/cards';
import { ACT_META, MELTDOWN_INFO, t, UI_TEXT } from '../data/i18n';
import type { Lang, RunState } from '../types/game';

interface TopHudProps {
  lang: Lang;
  onToggleLang: () => void;
  sfxMuted: boolean;
  musicEnabled: boolean;
  onToggleSfx: () => void;
  onToggleMusic: () => void;
  user: User | null;
  onSignIn: () => void;
  onSignOut: () => void;
  onOpenHowToPlay: () => void;
  onOpenLeaderboard: () => void;
  onOpenGallery: () => void;
  onOpenDeck?: () => void;
  onCloudSave?: () => void;
  saveFeedback?: string | null;
  run: RunState | null;
  onReturnTitle?: () => void;
}

export const TopHud: React.FC<TopHudProps> = ({
  lang,
  onToggleLang,
  sfxMuted,
  musicEnabled,
  onToggleSfx,
  onToggleMusic,
  user,
  onSignIn,
  onSignOut,
  onOpenHowToPlay,
  onOpenLeaderboard,
  onOpenGallery,
  onOpenDeck,
  onCloudSave,
  saveFeedback,
  run,
  onReturnTitle,
}) => {
  const actMeta = run ? ACT_META[run.act] : null;
  const compassPercent = run ? Math.round(((run.warmthCompass + 100) / 200) * 100) : 50;

  return (
    <header className="sticky top-0 z-30 border-b border-amber-300/20 bg-[#0d1424]/90 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-2 px-3 py-2.5 sm:px-5">
        {/* Brand */}
        <button
          type="button"
          onClick={onReturnTitle}
          className="flex items-center gap-2 text-left group"
        >
          <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-gradient-to-br from-amber-400 to-rose-600 text-lg shadow-md">
            🎄
          </span>
          <div>
            <div className="font-display text-sm font-extrabold tracking-tight text-amber-100 sm:text-base group-hover:text-amber-300 transition-colors">
              {t(UI_TEXT.title, lang)}
            </div>
            {run && actMeta && (
              <div className="text-[11px] font-medium text-amber-200/75">
                Act {actMeta.roman}: {t(actMeta.title, lang)} • {t(actMeta.dates, lang)}
              </div>
            )}
          </div>
        </button>

        {/* Controls */}
        <div className="flex flex-wrap items-center gap-1.5 sm:gap-2">
          {/* Bilingual Live Toggle */}
          <button
            type="button"
            onClick={onToggleLang}
            className="flex items-center gap-1 rounded-lg border border-amber-300/30 bg-amber-400/10 px-2.5 py-1.5 text-xs font-bold text-amber-100 hover:bg-amber-400/20 transition"
            title="Switch English / Hungarian"
          >
            <Globe className="h-3.5 w-3.5 text-amber-300" />
            <span>{lang === 'en' ? 'EN / HU' : 'HU / EN'}</span>
          </button>

          {/* Music & SFX */}
          <button
            type="button"
            onClick={onToggleMusic}
            className={`flex items-center gap-1 rounded-lg border px-2 py-1.5 text-xs font-semibold transition ${
              musicEnabled
                ? 'border-emerald-400/50 bg-emerald-500/20 text-emerald-100'
                : 'border-white/15 bg-white/5 text-slate-300 hover:bg-white/10'
            }`}
            title={lang === 'en' ? 'Toggle Winter Music Box' : 'Téli Zenélődoboz Ki/Be'}
          >
            <Music className="h-3.5 w-3.5" />
            <span className="hidden md:inline">{musicEnabled ? 'ON' : 'OFF'}</span>
          </button>

          <button
            type="button"
            onClick={onToggleSfx}
            className={`flex items-center gap-1 rounded-lg border px-2 py-1.5 text-xs font-semibold transition ${
              !sfxMuted
                ? 'border-amber-400/40 bg-amber-500/15 text-amber-100'
                : 'border-white/15 bg-white/5 text-slate-400 hover:bg-white/10'
            }`}
            title={lang === 'en' ? 'Toggle Sound Effects' : 'Hangeffektek Ki/Be'}
          >
            {sfxMuted ? <VolumeX className="h-3.5 w-3.5" /> : <Volume2 className="h-3.5 w-3.5" />}
          </button>

          <button
            type="button"
            onClick={onOpenHowToPlay}
            className="flex items-center gap-1 rounded-lg border border-white/15 bg-white/5 px-2.5 py-1.5 text-xs font-semibold text-slate-200 hover:bg-white/10 transition"
          >
            <HelpCircle className="h-3.5 w-3.5 text-sky-300" />
            <span className="hidden sm:inline">{t(UI_TEXT.howToPlay, lang)}</span>
          </button>

          <button
            type="button"
            onClick={onOpenLeaderboard}
            className="flex items-center gap-1 rounded-lg border border-white/15 bg-white/5 px-2.5 py-1.5 text-xs font-semibold text-slate-200 hover:bg-white/10 transition"
          >
            <Trophy className="h-3.5 w-3.5 text-amber-300" />
            <span className="hidden md:inline">{t(UI_TEXT.leaderboard, lang)}</span>
          </button>

          <button
            type="button"
            onClick={onOpenGallery}
            className="flex items-center gap-1 rounded-lg border border-white/15 bg-white/5 px-2.5 py-1.5 text-xs font-semibold text-slate-200 hover:bg-white/10 transition"
          >
            <BookOpen className="h-3.5 w-3.5 text-rose-300" />
            <span className="hidden md:inline">{t(UI_TEXT.gallery, lang)}</span>
          </button>

          {run && run.phase !== 'summary' && onCloudSave && (
            <button
              type="button"
              onClick={onCloudSave}
              className="flex items-center gap-1 rounded-lg border border-sky-400/40 bg-sky-500/15 px-2.5 py-1.5 text-xs font-bold text-sky-100 hover:bg-sky-500/25 transition"
            >
              <Cloud className="h-3.5 w-3.5" />
              <span>{saveFeedback || t(UI_TEXT.cloudSave, lang)}</span>
            </button>
          )}

          {user ? (
            <button
              type="button"
              onClick={onSignOut}
              className="flex items-center gap-1.5 rounded-lg border border-emerald-400/35 bg-emerald-500/15 px-2.5 py-1.5 text-xs font-semibold text-emerald-100 hover:bg-emerald-500/25 transition"
              title={t(UI_TEXT.signOut, lang)}
            >
              <span className="max-w-[90px] truncate">{user.displayName || 'Player'}</span>
              <LogOut className="h-3.5 w-3.5 opacity-80" />
            </button>
          ) : (
            <button
              type="button"
              onClick={onSignIn}
              className="flex items-center gap-1 rounded-lg border border-amber-300/40 bg-amber-400/15 px-2.5 py-1.5 text-xs font-bold text-amber-100 hover:bg-amber-400/25 transition"
            >
              <LogIn className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">{t(UI_TEXT.signIn, lang)}</span>
            </button>
          )}
        </div>
      </div>

      {/* Live Run Meter Bar */}
      {run && run.phase !== 'title' && (
        <div className="border-t border-white/10 bg-[#0a101d]/80 px-3 py-2 sm:px-5">
          <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-2.5 text-xs">
            {/* Core Meters */}
            <div className="flex flex-wrap items-center gap-2 sm:gap-3">
              {/* Sanity */}
              <div className="flex items-center gap-1.5 rounded-lg border border-rose-400/30 bg-rose-500/10 px-2.5 py-1">
                <Heart className="h-3.5 w-3.5 text-rose-400" />
                <span className="font-bold text-rose-100">
                  {run.sanity}/{run.maxSanity}
                </span>
                <span className="hidden text-[11px] text-rose-200/70 sm:inline">
                  {t(UI_TEXT.sanity, lang)}
                </span>
              </div>

              {/* Budget */}
              <div className="flex items-center gap-1.5 rounded-lg border border-yellow-400/30 bg-yellow-500/10 px-2.5 py-1">
                <Wallet className="h-3.5 w-3.5 text-yellow-400" />
                <span className="font-bold text-yellow-100">{run.budget}</span>
                <span className="hidden text-[11px] text-yellow-200/70 sm:inline">
                  {t(UI_TEXT.budget, lang)}
                </span>
              </div>

              {/* Festive Mode: Holiday Spirit */}
              {run.mechanicsMode !== 'cozy' && (
                <div className="flex items-center gap-1.5 rounded-lg border border-amber-400/30 bg-amber-500/10 px-2.5 py-1">
                  <Flame className="h-3.5 w-3.5 text-amber-300" />
                  <span className="font-bold text-amber-100">{run.holidaySpirit}%</span>
                  <span className="hidden text-[11px] text-amber-200/70 md:inline">
                    {t(UI_TEXT.spirit, lang)}
                  </span>
                </div>
              )}

              {/* Meltdown Mode: Social Harmony & Organization */}
              {run.mechanicsMode === 'meltdown' && (
                <>
                  <div className="flex items-center gap-1 rounded-lg border border-pink-400/30 bg-pink-500/10 px-2 py-1">
                    <span>🤝</span>
                    <span className="font-bold text-pink-100">{run.socialHarmony}%</span>
                    <span className="hidden text-[10px] text-pink-200/70 lg:inline">
                      {t(UI_TEXT.harmony, lang)}
                    </span>
                  </div>
                  <div className="flex items-center gap-1 rounded-lg border border-emerald-400/30 bg-emerald-500/10 px-2 py-1">
                    <span>📋</span>
                    <span className="font-bold text-emerald-100">{run.organization}%</span>
                    <span className="hidden text-[10px] text-emerald-200/70 lg:inline">
                      {t(UI_TEXT.organization, lang)}
                    </span>
                  </div>
                </>
              )}

              {/* Active Meltdowns */}
              {run.activeMeltdowns.map((m) => (
                <span
                  key={m}
                  title={t(MELTDOWN_INFO[m].desc, lang)}
                  className="animate-pulse rounded-full border border-red-400/60 bg-red-600/30 px-2 py-0.5 text-[11px] font-bold text-red-100"
                >
                  {MELTDOWN_INFO[m].emoji} {t(MELTDOWN_INFO[m].name, lang)}
                </span>
              ))}
            </div>

            {/* Warmth vs Cynicism Compass + Deck + Keepsakes */}
            <div className="flex flex-wrap items-center gap-3">
              <div className="flex items-center gap-2 rounded-lg border border-white/10 bg-white/5 px-2.5 py-1">
                <Snowflake className="h-3.5 w-3.5 text-sky-300" />
                <span className="text-[10px] font-semibold text-sky-200 hidden sm:inline">
                  {t(UI_TEXT.compassCynic, lang)}
                </span>
                <div className="relative h-2 w-24 overflow-hidden rounded-full bg-gradient-to-r from-sky-500 via-slate-500 to-amber-400">
                  <div
                    className="absolute top-0 h-2 w-2.5 -translate-x-1/2 rounded-full bg-white shadow ring-2 ring-slate-950 transition-all duration-300"
                    style={{ left: `${compassPercent}%` }}
                  />
                </div>
                <span className="text-[10px] font-semibold text-amber-200 hidden sm:inline">
                  {t(UI_TEXT.compassWarmth, lang)}
                </span>
                <span className="font-mono text-[11px] font-bold text-amber-100">
                  {run.warmthCompass > 0 ? `+${run.warmthCompass}` : run.warmthCompass}
                </span>
              </div>

              {/* Keepsakes pills */}
              <div className="hidden items-center gap-1 xl:flex">
                {run.keepsakes.map((id) => {
                  const ks = KEEPSAKES[id];
                  if (!ks) return null;
                  return (
                    <span
                      key={id}
                      title={`${t(ks.name, lang)}: ${t(ks.description, lang)}`}
                      className="cursor-help rounded-md border border-amber-300/30 bg-amber-400/10 px-1.5 py-0.5 text-[11px] text-amber-100"
                    >
                      ✨ {t(ks.name, lang)}
                    </span>
                  );
                })}
              </div>

              {onOpenDeck && (
                <button
                  type="button"
                  onClick={onOpenDeck}
                  className="flex items-center gap-1 rounded-lg border border-amber-300/30 bg-amber-500/10 px-2.5 py-1 font-bold text-amber-100 hover:bg-amber-500/20 transition"
                >
                  <Layers className="h-3.5 w-3.5" />
                  <span>
                    {t(UI_TEXT.deck, lang)} ({run.deck.length})
                  </span>
                </button>
              )}
            </div>
          </div>
        </div>
      )}
    </header>
  );
};

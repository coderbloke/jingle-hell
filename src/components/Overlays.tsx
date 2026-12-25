import React, { useEffect, useState } from 'react';
import { ExternalLink, RefreshCw, Trophy, X } from 'lucide-react';
import { KEEPSAKES } from '../data/cards';
import { BADGES, ENDINGS, MECHANICS_MODES, STATUS_INFO, t, UI_TEXT } from '../data/i18n';
import { PERSONAS } from '../data/personas';
import { fetchLeaderboardEntries } from '../services/cloudService';
import type {
  CardInstance,
  Lang,
  LeaderboardEntryRecord,
  MechanicsMode,
  PlayerCollectionRecord,
  StatusId,
} from '../types/game';
import { HolidayCard } from './HolidayCard';

/* ==================== HOW TO PLAY DRAWER ==================== */
export const HowToPlayModal: React.FC<{ lang: Lang; onClose: () => void }> = ({
  lang,
  onClose,
}) => (
  <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm">
    <div className="storybook-panel max-h-[88vh] w-full max-w-2xl overflow-y-auto rounded-3xl p-6 space-y-5">
      <div className="flex items-center justify-between">
        <h2 className="font-display text-2xl font-extrabold text-amber-100">
          📖 {t(UI_TEXT.howToPlay, lang)}
        </h2>
        <button
          type="button"
          onClick={onClose}
          className="rounded-lg bg-white/10 p-1.5 text-slate-200 hover:bg-white/20 cursor-pointer"
        >
          <X className="h-5 w-5" />
        </button>
      </div>

      <div className="space-y-4 text-sm leading-relaxed text-slate-200">
        <div className="rounded-2xl border border-amber-400/25 bg-amber-400/10 p-4">
          <h3 className="font-display font-bold text-amber-200">
            {lang === 'en' ? '🎯 Survive Late November to Jan 1 Midnight' : '🎯 Éld túl a novembertől szilveszter éjfélig tartó káoszt'}
          </h3>
          <p className="mt-1 text-xs">
            {lang === 'en'
              ? 'Travel across 5 Snowy Advent Acts, picking branching Battles, Funny Dilemma Events, Gift Shops, and Cozy Rest Stops before confronting each Act’s randomized Boss.'
              : 'Járj be 5 havas Adventi felvonást: válassz elágazó kártyaharcok, vicces dilemma-események, ajándékboltok és pihenőhelyek között, majd nézz szembe a felvonás főellenségével!'}
          </p>
        </div>

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          <div className="rounded-xl border border-white/10 bg-white/5 p-3.5">
            <div className="font-bold text-sky-200">❄️ {lang === 'en' ? 'Snark vs. Warmth 🔥' : 'Irónia vs. Melegség 🔥'}</div>
            <p className="mt-1 text-xs text-slate-300">
              {lang === 'en'
                ? 'Both Snark (sarcasm & avoidance) and Warmth (kindness & hugs) reduce enemy Crisis Intensity — while shifting your Warmth vs. Cynicism Compass toward distinct NYE endings!'
                : 'Az Irónia és a Melegség is csökkenti az ellenfél Krízis-erejét, miközben az iránytűd más-más szilveszteri befejezés felé tereli a történetet!'}
            </p>
          </div>
          <div className="rounded-xl border border-white/10 bg-white/5 p-3.5">
            <div className="font-bold text-purple-200">🎁 {lang === 'en' ? 'Holiday Curses & Regifting' : 'Ünnepi Átkok és Továbbajándékozás'}</div>
            <p className="mt-1 text-xs text-slate-300">
              {lang === 'en'
                ? 'Rock-Hard Fruitcake and Group Chat Drama clog your deck. Dump them at the Gift Shop Regift Station — or weaponize them as the Panic Buyer!'
                : 'A Betonkemény Gyümölcskenyér és Csoportchat Dráma elfoglalja a helyet a paklidban. Add tovább őket a boltban — vagy használd fegyverként Pánikvásárlóként!'}
            </p>
          </div>
        </div>

        <div className="space-y-2">
          <div className="text-xs font-bold uppercase tracking-wider text-amber-300">
            {lang === 'en' ? 'Status Effects' : 'Állapotjelzők'}
          </div>
          <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
            {(Object.keys(STATUS_INFO) as StatusId[]).map((sid) => (
              <div key={sid} className="rounded-xl border border-white/10 bg-black/30 p-2.5 text-xs">
                <span className="font-bold text-amber-100">
                  {STATUS_INFO[sid].emoji} {t(STATUS_INFO[sid].name, lang)}
                </span>
                <p className="mt-0.5 text-[11px] text-slate-300">{t(STATUS_INFO[sid].desc, lang)}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  </div>
);

/* ==================== GLOBAL LEADERBOARD MODAL ==================== */
export const LeaderboardModal: React.FC<{ lang: Lang; onClose: () => void }> = ({
  lang,
  onClose,
}) => {
  const [modeFilter, setModeFilter] = useState<MechanicsMode | 'all'>('all');
  const [category, setCategory] = useState<'score' | 'wholesomeScore' | 'chaosScore'>('score');
  const [entries, setEntries] = useState<LeaderboardEntryRecord[]>([]);
  const [loading, setLoading] = useState(true);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const load = async () => {
    setLoading(true);
    setErrorMsg(null);
    try {
      const data = await fetchLeaderboardEntries(modeFilter);
      data.sort((a, b) => (b[category] || 0) - (a[category] || 0));
      setEntries(data.slice(0, 25));
    } catch (e) {
      setErrorMsg(e instanceof Error ? e.message : 'Unable to load leaderboard.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    void load();
  }, [modeFilter, category]);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm">
      <div className="storybook-panel flex max-h-[88vh] w-full max-w-3xl flex-col rounded-3xl p-6">
        <div className="flex items-center justify-between gap-2 pb-4 border-b border-white/10">
          <div className="flex items-center gap-2">
            <Trophy className="h-6 w-6 text-amber-300" />
            <h2 className="font-display text-2xl font-extrabold text-amber-100">
              {t(UI_TEXT.leaderboard, lang)}
            </h2>
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => void load()}
              className="rounded-lg bg-white/10 p-1.5 text-slate-200 hover:bg-white/20 cursor-pointer"
              title="Refresh"
            >
              <RefreshCw className={`h-4 w-4 ${loading ? 'animate-spin' : ''}`} />
            </button>
            <button
              type="button"
              onClick={onClose}
              className="rounded-lg bg-white/10 p-1.5 text-slate-200 hover:bg-white/20 cursor-pointer"
            >
              <X className="h-5 w-5" />
            </button>
          </div>
        </div>

        {/* Filters */}
        <div className="mt-4 flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap gap-1.5">
            {(['all', 'cozy', 'festive', 'meltdown'] as const).map((m) => (
              <button
                key={m}
                type="button"
                onClick={() => setModeFilter(m)}
                className={`rounded-lg px-2.5 py-1 text-xs font-bold cursor-pointer ${
                  modeFilter === m
                    ? 'bg-amber-400 text-slate-950'
                    : 'bg-white/10 text-slate-200 hover:bg-white/15'
                }`}
              >
                {m === 'all'
                  ? lang === 'en'
                    ? 'All Modes'
                    : 'Összes Mód'
                  : t(MECHANICS_MODES[m].name, lang)}
              </button>
            ))}
          </div>

          <div className="flex flex-wrap gap-1.5">
            {(
              [
                ['score', { en: 'Highest Score', hu: 'Legmagasabb Pont' }],
                ['wholesomeScore', { en: 'Most Wholesome', hu: 'Legmelegszívűbb' }],
                ['chaosScore', { en: 'Most Chaotic', hu: 'Legkaotikusabb' }],
              ] as const
            ).map(([cat, label]) => (
              <button
                key={cat}
                type="button"
                onClick={() => setCategory(cat)}
                className={`rounded-lg px-2.5 py-1 text-xs font-bold cursor-pointer ${
                  category === cat
                    ? 'bg-rose-400 text-slate-950'
                    : 'bg-white/10 text-slate-200 hover:bg-white/15'
                }`}
              >
                {t(label, lang)}
              </button>
            ))}
          </div>
        </div>

        {/* List */}
        <div className="mt-4 flex-1 overflow-y-auto space-y-2 pr-1">
          {errorMsg && (
            <div className="rounded-xl border border-red-400/40 bg-red-950/50 p-3 text-xs text-red-200">
              {errorMsg}
            </div>
          )}

          {loading ? (
            <div className="py-12 text-center text-sm text-slate-400">
              {lang === 'en' ? 'Loading snowy hall of fame...' : 'Ranglista betöltése...'}
            </div>
          ) : entries.length === 0 ? (
            <div className="py-12 text-center text-sm text-slate-400">
              {lang === 'en'
                ? 'No holiday survivors posted in this category yet — be the first!'
                : 'Még nincs feltöltött eredmény ebben a kategóriában — légy te az első!'}
            </div>
          ) : (
            entries.map((entry, idx) => {
              const p = PERSONAS[entry.personaId];
              const end = ENDINGS[entry.endingId];
              return (
                <div
                  key={entry.id}
                  className="flex items-center justify-between gap-3 rounded-2xl border border-white/10 bg-black/30 px-4 py-2.5"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <span className="w-6 text-center font-display text-base font-extrabold text-amber-300">
                      #{idx + 1}
                    </span>
                    <div className="min-w-0">
                      <div className="truncate font-bold text-sm text-amber-50">
                        {entry.displayName}{' '}
                        <span className="text-xs font-normal text-slate-400">
                          • {p ? t(p.name, lang) : entry.personaId}
                        </span>
                      </div>
                      <div className="text-[11px] text-slate-300">
                        {end ? `${end.badgeEmoji} ${t(end.title, lang)}` : entry.endingId} •{' '}
                        {t(MECHANICS_MODES[entry.mechanicsMode].name, lang)}
                      </div>
                    </div>
                  </div>
                  <div className="text-right shrink-0">
                    <div className="font-display text-lg font-extrabold text-amber-200">
                      {entry[category]}
                    </div>
                    <div className="text-[10px] text-slate-400">
                      🏅 {entry.badgesCount}
                    </div>
                  </div>
                </div>
              );
            })
          )}
        </div>
      </div>
    </div>
  );
};

/* ==================== ENDINGS & BADGES GALLERY ==================== */
export const GalleryModal: React.FC<{
  lang: Lang;
  collection: PlayerCollectionRecord | null;
  signedIn: boolean;
  onSignIn: () => void;
  onClose: () => void;
}> = ({ lang, collection, signedIn, onSignIn, onClose }) => {
  const unlockedEndings = new Set(collection?.unlockedEndings || []);
  const unlockedBadges = new Set(collection?.unlockedBadges || []);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm">
      <div className="storybook-panel max-h-[88vh] w-full max-w-3xl overflow-y-auto rounded-3xl p-6 space-y-5">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="font-display text-2xl font-extrabold text-amber-100">
              🏆 {t(UI_TEXT.gallery, lang)}
            </h2>
            {collection && (
              <p className="text-xs text-amber-200/80">
                {lang === 'en'
                  ? `Runs: ${collection.totalRuns} • Victories: ${collection.victories} • Best Score: ${collection.bestScore}`
                  : `Körök: ${collection.totalRuns} • Győzelmek: ${collection.victories} • Rekord: ${collection.bestScore}`}
              </p>
            )}
          </div>
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg bg-white/10 p-1.5 text-slate-200 hover:bg-white/20 cursor-pointer"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {!signedIn && (
          <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-amber-400/40 bg-amber-500/15 p-3.5 text-xs text-amber-100">
            <span>
              {lang === 'en'
                ? 'Sign in with Google to track unlocked NYE Endings & Silly Badges across devices!'
                : 'Jelentkezz be Google-lel, hogy minden eszközödön mentsd a feloldott befejezéseket és jelvényeket!'}
            </span>
            <button
              type="button"
              onClick={onSignIn}
              className="rounded-lg bg-amber-400 px-3 py-1.5 font-extrabold text-slate-950 cursor-pointer"
            >
              {t(UI_TEXT.signIn, lang)}
            </button>
          </div>
        )}

        <div className="space-y-2.5">
          <h3 className="text-xs font-bold uppercase tracking-wider text-amber-300">
            🎆 {lang === 'en' ? 'New Year’s Eve Endings' : 'Szilveszteri Befejezések'} ({unlockedEndings.size}/
            {Object.keys(ENDINGS).length})
          </h3>
          <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
            {Object.values(ENDINGS).map((e) => {
              const unlocked = unlockedEndings.has(e.id);
              return (
                <div
                  key={e.id}
                  className={`rounded-2xl border p-3.5 ${
                    unlocked
                      ? 'border-amber-400/50 bg-amber-500/15'
                      : 'border-white/10 bg-black/30 opacity-60'
                  }`}
                >
                  <div className="font-display text-base font-bold text-amber-50">
                    {e.badgeEmoji} {t(e.title, lang)} {unlocked ? '✓' : '🔒'}
                  </div>
                  <p className="mt-1 text-xs text-slate-300">{t(e.tagline, lang)}</p>
                </div>
              );
            })}
          </div>
        </div>

        <div className="space-y-2.5">
          <h3 className="text-xs font-bold uppercase tracking-wider text-rose-300">
            🏅 {lang === 'en' ? 'Silly Holiday Badges' : 'Vicces Ünnepi Jelvények'} ({unlockedBadges.size}/
            {Object.keys(BADGES).length})
          </h3>
          <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
            {Object.values(BADGES).map((b) => {
              const unlocked = unlockedBadges.has(b.id);
              return (
                <div
                  key={b.id}
                  className={`rounded-xl border p-3 ${
                    unlocked
                      ? 'border-emerald-400/45 bg-emerald-500/15'
                      : 'border-white/10 bg-black/25 opacity-60'
                  }`}
                >
                  <div className="text-sm font-bold text-amber-50">
                    {b.emoji} {t(b.name, lang)} {unlocked ? '✓' : ''}
                  </div>
                  <p className="mt-0.5 text-xs text-slate-300">{t(b.description, lang)}</p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};

/* ==================== DECK & KEEPSAKES VIEWER ==================== */
export const DeckViewerModal: React.FC<{
  lang: Lang;
  deck: CardInstance[];
  keepsakes: string[];
  onClose: () => void;
}> = ({ lang, deck, keepsakes, onClose }) => (
  <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm">
    <div className="storybook-panel max-h-[88vh] w-full max-w-5xl overflow-y-auto rounded-3xl p-6 space-y-5">
      <div className="flex items-center justify-between">
        <h2 className="font-display text-2xl font-extrabold text-amber-100">
          🃏 {t(UI_TEXT.deck, lang)} ({deck.length}) & {t(UI_TEXT.keepsakes, lang)} ({keepsakes.length})
        </h2>
        <button
          type="button"
          onClick={onClose}
          className="rounded-lg bg-white/10 p-1.5 text-slate-200 hover:bg-white/20 cursor-pointer"
        >
          <X className="h-5 w-5" />
        </button>
      </div>

      {keepsakes.length > 0 && (
        <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
          {keepsakes.map((id) => {
            const ks = KEEPSAKES[id];
            if (!ks) return null;
            return (
              <div key={id} className="rounded-xl border border-amber-400/35 bg-amber-500/10 p-3">
                <div className="font-display text-sm font-bold text-amber-100">
                  ✨ {t(ks.name, lang)}
                </div>
                <p className="mt-0.5 text-xs text-slate-200">{t(ks.description, lang)}</p>
              </div>
            );
          })}
        </div>
      )}

      <div className="flex flex-wrap justify-center gap-3">
        {deck.map((c) => (
          <HolidayCard key={c.uid} card={c} lang={lang} compact playable />
        ))}
      </div>
    </div>
  </div>
);

/* ==================== STANDALONE SIGN-IN FALLBACK BANNER ==================== */
export const StandaloneSignInBanner: React.FC<{
  lang: Lang;
  url: string;
  onDismiss: () => void;
}> = ({ lang, url, onDismiss }) => (
  <div className="mx-auto mt-3 max-w-4xl px-3">
    <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-amber-400/60 bg-amber-950/85 px-4 py-3 text-xs text-amber-100 shadow-lg">
      <span>
        {lang === 'en'
          ? 'Sign-in popups need a standalone browser tab. Open this page in a new tab to sign in with Google:'
          : 'A Google bejelentkezési ablak külön böngészőfülön működik. Nyisd meg új fülön a belépéshez:'}
      </span>
      <div className="flex items-center gap-2">
        <a
          href={url}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 rounded-lg bg-amber-400 px-3 py-1.5 font-extrabold text-slate-950 hover:bg-amber-300"
        >
          <span>{t(UI_TEXT.openInBrowser, lang)}</span>
          <ExternalLink className="h-3.5 w-3.5" />
        </a>
        <button
          type="button"
          onClick={onDismiss}
          className="rounded-lg bg-white/10 p-1 text-amber-200 hover:bg-white/20 cursor-pointer"
        >
          <X className="h-4 w-4" />
        </button>
      </div>
    </div>
  </div>
);

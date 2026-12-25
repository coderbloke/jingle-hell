import React, { useEffect, useState } from 'react';
import { onAuthStateChanged, type User } from 'firebase/auth';
import { soundEngine } from './audio/soundEngine';
import { AdventMapView } from './components/AdventMapView';
import { CombatArena } from './components/CombatArena';
import { EventView, RestView, RewardView, ShopView } from './components/EncounterScreens';
import {
  DeckViewerModal,
  GalleryModal,
  HowToPlayModal,
  LeaderboardModal,
  StandaloneSignInBanner,
} from './components/Overlays';
import { SeasonalAtmosphere } from './components/SeasonalAtmosphere';
import { SummaryScreen } from './components/SummaryScreen';
import { TitleScreen } from './components/TitleScreen';
import { TopHud } from './components/TopHud';
import { COACH_TIPS, t, UI_TEXT } from './data/i18n';
import {
  advanceMapStep,
  applyRestChoice,
  buyShopCard,
  buyShopKeepsake,
  claimRewardAndAdvance,
  createNewRun,
  endPlayerTurn,
  playCard,
  regiftCurseAtShop,
  resolveEventChoice,
  selectMapNode,
  upgradeCardAtShop,
} from './engine/gameEngine';
import {
  clearSavedRunFromCloud,
  recordRunInPlayerCollection,
  saveRunToCloud,
  submitLeaderboardEntry,
  subscribePlayerCollection,
  subscribeSavedRun,
} from './services/cloudService';
import { auth, getStandaloneBrowserUrl, signInWithGoogle, signOutUser } from './services/firebase';
import type {
  Lang,
  MechanicsMode,
  PersonaId,
  PlayerCollectionRecord,
  RunState,
  SavedRunRecord,
  SpiceLevel,
} from './types/game';

export const App: React.FC = () => {
  const [lang, setLang] = useState<Lang>('en');
  const [sfxMuted, setSfxMuted] = useState(false);
  const [musicEnabled, setMusicEnabled] = useState(false);

  // Setup selections
  const [selectedPersona, setSelectedPersona] = useState<PersonaId>('spreadsheet_elf');
  const [selectedMode, setSelectedMode] = useState<MechanicsMode>('festive');
  const [selectedSpice, setSelectedSpice] = useState<SpiceLevel>('gluhwein');

  // Active run
  const [run, setRun] = useState<RunState | null>(null);

  // Firebase Auth & Cloud state (listeners gated strictly inside onAuthStateChanged)
  const [user, setUser] = useState<User | null>(null);
  const [savedRun, setSavedRun] = useState<SavedRunRecord | null>(null);
  const [collection, setCollection] = useState<PlayerCollectionRecord | null>(null);
  const [standaloneUrl, setStandaloneUrl] = useState<string | null>(null);
  const [saveFeedback, setSaveFeedback] = useState<string | null>(null);
  const [cloudNotice, setCloudNotice] = useState<string | null>(null);

  // Modals
  const [showHowToPlay, setShowHowToPlay] = useState(false);
  const [showLeaderboard, setShowLeaderboard] = useState(false);
  const [showGallery, setShowGallery] = useState(false);
  const [showDeck, setShowDeck] = useState(false);

  useEffect(() => {
    let unsubSaved: (() => void) | null = null;
    let unsubCollection: (() => void) | null = null;

    const unsubAuth = onAuthStateChanged(auth, (currentUser) => {
      unsubSaved?.();
      unsubSaved = null;
      unsubCollection?.();
      unsubCollection = null;

      setUser(currentUser);
      if (!currentUser) {
        setSavedRun(null);
        setCollection(null);
        return;
      }

      unsubSaved = subscribeSavedRun(currentUser.uid, (record) => {
        setSavedRun(record);
      });
      unsubCollection = subscribePlayerCollection(currentUser.uid, (record) => {
        setCollection(record);
      });
    });

    return () => {
      unsubAuth();
      unsubSaved?.();
      unsubCollection?.();
      soundEngine.stopMusicLoop();
    };
  }, []);

  const handleSignIn = async () => {
    try {
      const res = await signInWithGoogle();
      if (res.needsStandaloneWindow) {
        setStandaloneUrl(res.standaloneUrl || getStandaloneBrowserUrl());
      } else {
        setStandaloneUrl(null);
      }
    } catch (err) {
      setCloudNotice(err instanceof Error ? err.message : 'Sign-in failed.');
    }
  };

  const handleSignOut = async () => {
    await signOutUser();
  };

  const handleStartRun = () => {
    const fresh = createNewRun(selectedPersona, selectedMode, selectedSpice, false);
    setRun(fresh);
  };

  const handleResumeCloudRun = () => {
    if (!savedRun) return;
    try {
      const parsed = JSON.parse(savedRun.runStateJson) as RunState;
      setRun(parsed);
    } catch {
      setCloudNotice(
        lang === 'en' ? 'Saved run could not be restored.' : 'A mentett kör nem tölthető be.'
      );
    }
  };

  const handleCloudSave = async () => {
    if (!run) return;
    try {
      const res = await saveRunToCloud(run);
      if (res.needsStandalone) {
        setStandaloneUrl(getStandaloneBrowserUrl());
        return;
      }
      if (res.saved) {
        soundEngine.playWarmChime();
        setSaveFeedback(t(UI_TEXT.savedOk, lang));
        window.setTimeout(() => setSaveFeedback(null), 2400);
      }
    } catch (err) {
      setCloudNotice(err instanceof Error ? err.message : 'Cloud save failed.');
    }
  };

  const handleSaveGallery = async (): Promise<boolean> => {
    if (!run) return false;
    try {
      const res = await recordRunInPlayerCollection(run);
      if (res.needsStandalone) {
        setStandaloneUrl(getStandaloneBrowserUrl());
        return false;
      }
      if (res.saved && auth.currentUser) {
        void clearSavedRunFromCloud(auth.currentUser.uid).catch(() => {});
      }
      return res.saved;
    } catch (err) {
      setCloudNotice(err instanceof Error ? err.message : 'Could not update gallery.');
      return false;
    }
  };

  const handleSubmitLeaderboard = async (nickname: string): Promise<boolean> => {
    if (!run) return false;
    try {
      const res = await submitLeaderboardEntry(run, nickname);
      if (res.needsStandalone) {
        setStandaloneUrl(getStandaloneBrowserUrl());
        return false;
      }
      if (res.submitted && auth.currentUser) {
        void recordRunInPlayerCollection(run).catch(() => {});
      }
      return res.submitted;
    } catch (err) {
      setCloudNotice(err instanceof Error ? err.message : 'Could not submit score.');
      return false;
    }
  };

  const currentAct = run ? run.act : 3;
  const showFireworks = Boolean(run && (run.act === 5 || (run.phase === 'summary' && run.victory)));

  return (
    <div className="relative min-h-screen text-[#fdf6e9]">
      <SeasonalAtmosphere act={currentAct} fireworks={showFireworks} />

      <div className="relative z-10 flex min-h-screen flex-col">
        <TopHud
          lang={lang}
          onToggleLang={() => setLang((prev) => (prev === 'en' ? 'hu' : 'en'))}
          sfxMuted={sfxMuted}
          musicEnabled={musicEnabled}
          onToggleSfx={() => setSfxMuted(soundEngine.toggleSfx())}
          onToggleMusic={() => setMusicEnabled(soundEngine.toggleMusic())}
          user={user}
          onSignIn={() => void handleSignIn()}
          onSignOut={() => void handleSignOut()}
          onOpenHowToPlay={() => setShowHowToPlay(true)}
          onOpenLeaderboard={() => setShowLeaderboard(true)}
          onOpenGallery={() => setShowGallery(true)}
          onOpenDeck={run ? () => setShowDeck(true) : undefined}
          onCloudSave={run ? () => void handleCloudSave() : undefined}
          saveFeedback={saveFeedback}
          run={run}
          onReturnTitle={() => setRun(null)}
        />

        {standaloneUrl && (
          <StandaloneSignInBanner
            lang={lang}
            url={standaloneUrl}
            onDismiss={() => setStandaloneUrl(null)}
          />
        )}

        {cloudNotice && (
          <div className="mx-auto mt-3 max-w-4xl px-3">
            <div
              role="alert"
              className="flex items-center justify-between gap-3 rounded-xl border border-rose-400/50 bg-rose-950/80 px-4 py-2.5 text-xs text-rose-100"
            >
              <span>{cloudNotice}</span>
              <button
                type="button"
                onClick={() => setCloudNotice(null)}
                className="font-bold underline cursor-pointer"
              >
                OK
              </button>
            </div>
          </div>
        )}

        <main className="flex-1 pb-10">
          {!run && (
            <TitleScreen
              lang={lang}
              selectedPersona={selectedPersona}
              selectedMode={selectedMode}
              selectedSpice={selectedSpice}
              onSelectPersona={setSelectedPersona}
              onSelectMode={setSelectedMode}
              onSelectSpice={setSelectedSpice}
              onStartRun={handleStartRun}
              savedRun={savedRun}
              onResumeCloudRun={handleResumeCloudRun}
            />
          )}

          {run && run.phase === 'map' && (
            <AdventMapView
              run={run}
              lang={lang}
              onSelectNode={(nodeId) => setRun((prev) => (prev ? selectMapNode(prev, nodeId) : prev))}
            />
          )}

          {run && run.phase === 'combat' && (
            <CombatArena
              run={run}
              lang={lang}
              onPlayCard={(uid) => setRun((prev) => (prev ? playCard(prev, uid) : prev))}
              onEndTurn={() => setRun((prev) => (prev ? endPlayerTurn(prev) : prev))}
              onAdvanceTutorial={() =>
                setRun((prev) => {
                  if (!prev) return prev;
                  if (prev.tutorialStep >= COACH_TIPS.length - 1) {
                    return { ...prev, tutorialDismissed: true };
                  }
                  return { ...prev, tutorialStep: prev.tutorialStep + 1 };
                })
              }
              onDismissTutorial={() =>
                setRun((prev) => (prev ? { ...prev, tutorialDismissed: true } : prev))
              }
            />
          )}

          {run && run.phase === 'reward' && (
            <RewardView
              run={run}
              lang={lang}
              onClaim={(cardId, takeKs) =>
                setRun((prev) => (prev ? claimRewardAndAdvance(prev, cardId, takeKs) : prev))
              }
            />
          )}

          {run && run.phase === 'event' && (
            <EventView
              run={run}
              lang={lang}
              onChoose={(choice) =>
                setRun((prev) => (prev ? resolveEventChoice(prev, choice) : prev))
              }
              onContinue={() => setRun((prev) => (prev ? advanceMapStep(prev, false) : prev))}
            />
          )}

          {run && run.phase === 'shop' && (
            <ShopView
              run={run}
              lang={lang}
              onBuyCard={(idx) => setRun((prev) => (prev ? buyShopCard(prev, idx) : prev))}
              onBuyKeepsake={(idx) => setRun((prev) => (prev ? buyShopKeepsake(prev, idx) : prev))}
              onRegiftCard={(uid) => setRun((prev) => (prev ? regiftCurseAtShop(prev, uid) : prev))}
              onUpgradeCard={(uid) => setRun((prev) => (prev ? upgradeCardAtShop(prev, uid) : prev))}
              onLeave={() =>
                setRun((prev) => {
                  if (!prev) return prev;
                  const marked = {
                    ...prev,
                    mapNodes: prev.mapNodes.map((n) =>
                      n.id === prev.activeNodeId ? { ...n, completed: true } : n
                    ),
                  };
                  return advanceMapStep(marked, false);
                })
              }
            />
          )}

          {run && run.phase === 'rest' && (
            <RestView
              run={run}
              lang={lang}
              onRestAction={(action, cardUid) =>
                setRun((prev) => (prev ? applyRestChoice(prev, action, cardUid) : prev))
              }
              onContinue={() => setRun((prev) => (prev ? advanceMapStep(prev, false) : prev))}
            />
          )}

          {run && run.phase === 'summary' && (
            <SummaryScreen
              run={run}
              lang={lang}
              defaultDisplayName={user?.displayName || ''}
              onSaveGallery={handleSaveGallery}
              onSubmitLeaderboard={handleSubmitLeaderboard}
              onPlayAgain={handleStartRun}
              onReturnTitle={() => setRun(null)}
            />
          )}
        </main>
      </div>

      {/* Overlays */}
      {showHowToPlay && <HowToPlayModal lang={lang} onClose={() => setShowHowToPlay(false)} />}
      {showLeaderboard && (
        <LeaderboardModal lang={lang} onClose={() => setShowLeaderboard(false)} />
      )}
      {showGallery && (
        <GalleryModal
          lang={lang}
          collection={collection}
          signedIn={Boolean(user)}
          onSignIn={() => void handleSignIn()}
          onClose={() => setShowGallery(false)}
        />
      )}
      {showDeck && run && (
        <DeckViewerModal
          lang={lang}
          deck={run.deck}
          keepsakes={run.keepsakes}
          onClose={() => setShowDeck(false)}
        />
      )}
    </div>
  );
};

export default App;

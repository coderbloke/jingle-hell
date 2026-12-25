import {
  addDoc,
  collection,
  deleteDoc,
  doc,
  getDoc,
  getDocs,
  limit,
  onSnapshot,
  query,
  setDoc,
  where,
  type Unsubscribe,
} from 'firebase/firestore';
import { auth, db, handleFirestoreError, OperationType, signInWithGoogle } from './firebase';
import type {
  LeaderboardEntryRecord,
  MechanicsMode,
  PlayerCollectionRecord,
  RunState,
  SavedRunRecord,
} from '../types/game';

async function ensureSignedInUid(): Promise<{ uid: string; displayName: string } | null> {
  if (!auth.currentUser) {
    const result = await signInWithGoogle();
    if (!result.signedIn || !auth.currentUser) {
      return null;
    }
  }
  const u = auth.currentUser;
  const rawName = (u.displayName || u.email?.split('@')[0] || 'Holiday Survivor').trim();
  return {
    uid: u.uid,
    displayName: rawName.slice(0, 40),
  };
}

export async function saveRunToCloud(run: RunState): Promise<{ saved: boolean; needsStandalone?: boolean }> {
  if (!auth.currentUser) {
    const signIn = await signInWithGoogle();
    if (!signIn.signedIn || !auth.currentUser) {
      return { saved: false, needsStandalone: signIn.needsStandaloneWindow };
    }
  }
  const uid = auth.currentUser.uid;
  const serialized = JSON.stringify(run);
  if (serialized.length > 59000) {
    throw new Error('Save snapshot exceeded maximum allowed size.');
  }

  const payload: SavedRunRecord = {
    ownerId: uid,
    personaId: run.personaId,
    mechanicsMode: run.mechanicsMode,
    spiceLevel: run.spiceLevel,
    act: Math.max(1, Math.min(5, Math.round(run.act))),
    sanity: Math.max(0, Math.min(999, Math.round(run.sanity))),
    maxSanity: Math.max(1, Math.min(999, Math.round(run.maxSanity))),
    budget: Math.max(0, Math.min(99999, Math.round(run.budget))),
    warmthCompass: Math.max(-100, Math.min(100, Math.round(run.warmthCompass))),
    runStateJson: serialized,
    updatedAt: new Date().toISOString(),
  };

  const path = `saved_runs/${uid}`;
  try {
    await setDoc(doc(db, 'saved_runs', uid), payload);
    return { saved: true };
  } catch (err) {
    handleFirestoreError(err, OperationType.WRITE, path);
  }
}

export async function loadSavedRunFromCloud(uid: string): Promise<SavedRunRecord | null> {
  const path = `saved_runs/${uid}`;
  try {
    const snap = await getDoc(doc(db, 'saved_runs', uid));
    if (!snap.exists()) return null;
    return snap.data() as SavedRunRecord;
  } catch (err) {
    handleFirestoreError(err, OperationType.GET, path);
  }
}

export async function clearSavedRunFromCloud(uid: string): Promise<void> {
  const path = `saved_runs/${uid}`;
  try {
    await deleteDoc(doc(db, 'saved_runs', uid));
  } catch (err) {
    handleFirestoreError(err, OperationType.DELETE, path);
  }
}

export function subscribeSavedRun(
  uid: string,
  onData: (record: SavedRunRecord | null) => void
): Unsubscribe {
  const path = `saved_runs/${uid}`;
  return onSnapshot(
    doc(db, 'saved_runs', uid),
    (snap) => {
      onData(snap.exists() ? (snap.data() as SavedRunRecord) : null);
    },
    (err) => {
      handleFirestoreError(err, OperationType.GET, path);
    }
  );
}

export function subscribePlayerCollection(
  uid: string,
  onData: (record: PlayerCollectionRecord | null) => void
): Unsubscribe {
  const path = `player_collections/${uid}`;
  return onSnapshot(
    doc(db, 'player_collections', uid),
    (snap) => {
      onData(snap.exists() ? (snap.data() as PlayerCollectionRecord) : null);
    },
    (err) => {
      handleFirestoreError(err, OperationType.GET, path);
    }
  );
}

export async function recordRunInPlayerCollection(run: RunState): Promise<{ saved: boolean; needsStandalone?: boolean }> {
  if (!auth.currentUser) {
    const signIn = await signInWithGoogle();
    if (!signIn.signedIn || !auth.currentUser) {
      return { saved: false, needsStandalone: signIn.needsStandaloneWindow };
    }
  }
  const user = await ensureSignedInUid();
  if (!user) return { saved: false };

  const path = `player_collections/${user.uid}`;
  try {
    const ref = doc(db, 'player_collections', user.uid);
    const existingSnap = await getDoc(ref);
    const existing = existingSnap.exists()
      ? (existingSnap.data() as PlayerCollectionRecord)
      : null;

    const endingsSet = new Set<string>(existing?.unlockedEndings || []);
    if (run.endingId) endingsSet.add(run.endingId);

    const badgesSet = new Set<string>(existing?.unlockedBadges || []);
    for (const b of run.earnedBadges) badgesSet.add(b);

    const nextRecord: PlayerCollectionRecord = {
      ownerId: user.uid,
      displayName: user.displayName,
      unlockedEndings: Array.from(endingsSet).slice(0, 30),
      unlockedBadges: Array.from(badgesSet).slice(0, 40),
      totalRuns: (existing?.totalRuns || 0) + 1,
      victories: (existing?.victories || 0) + (run.victory ? 1 : 0),
      bestScore: Math.max(existing?.bestScore || 0, Math.round(run.score)),
      updatedAt: new Date().toISOString(),
    };

    await setDoc(ref, nextRecord);
    return { saved: true };
  } catch (err) {
    handleFirestoreError(err, OperationType.WRITE, path);
  }
}

export async function submitLeaderboardEntry(
  run: RunState,
  customDisplayName?: string
): Promise<{ submitted: boolean; needsStandalone?: boolean }> {
  if (!auth.currentUser) {
    const signIn = await signInWithGoogle();
    if (!signIn.signedIn || !auth.currentUser) {
      return { submitted: false, needsStandalone: signIn.needsStandaloneWindow };
    }
  }
  const user = await ensureSignedInUid();
  if (!user) return { submitted: false };

  const cleanName = (customDisplayName?.trim() || user.displayName || 'Holiday Survivor').slice(0, 40);
  const payload = {
    ownerId: user.uid,
    isPublic: true,
    displayName: cleanName,
    personaId: run.personaId,
    mechanicsMode: run.mechanicsMode,
    spiceLevel: run.spiceLevel,
    endingId: run.endingId || 'burnout_nap',
    victory: Boolean(run.victory),
    score: Math.max(0, Math.min(100000, Math.round(run.score))),
    wholesomeScore: Math.max(0, Math.min(100000, Math.round(run.wholesomeScore))),
    chaosScore: Math.max(0, Math.min(100000, Math.round(run.chaosScore))),
    badgesCount: Math.max(0, Math.min(40, run.earnedBadges.length)),
    createdAt: new Date().toISOString(),
  };

  try {
    await addDoc(collection(db, 'leaderboard_entries'), payload);
    return { submitted: true };
  } catch (err) {
    handleFirestoreError(err, OperationType.CREATE, 'leaderboard_entries');
  }
}

export async function fetchLeaderboardEntries(
  mechanicsMode?: MechanicsMode | 'all'
): Promise<LeaderboardEntryRecord[]> {
  try {
    const colRef = collection(db, 'leaderboard_entries');
    const q = query(colRef, where('isPublic', '==', true), limit(100));
    const snap = await getDocs(q);
    const items: LeaderboardEntryRecord[] = [];
    snap.forEach((docSnap) => {
      const data = docSnap.data() as Omit<LeaderboardEntryRecord, 'id'>;
      if (!mechanicsMode || mechanicsMode === 'all' || data.mechanicsMode === mechanicsMode) {
        items.push({ id: docSnap.id, ...data });
      }
    });
    return items;
  } catch (err) {
    handleFirestoreError(err, OperationType.LIST, 'leaderboard_entries');
  }
}

import {
  doc,
  getDoc,
  setDoc,
  collection,
  getDocs,
} from 'firebase/firestore';
import { db, isFirebaseConfigured } from './firebase';
import type { LessonProgress, SrsItem, UserProfile } from '../types/domain';

const STORAGE_KEYS = {
  profile: 'emai_user_profile_v1',
  progress: 'emai_lesson_progress_v1',
  srs: 'emai_srs_queue_v1',
};

/**
 * Firestore calls must never hang or kill the app when the database is
 * missing, the rules deny the read, or the network is slow. Signed-out
 * readers hit owner-only rules (e.g. users/demo-user), so a Firestore
 * failure here is expected — fall back to the on-device copy instead.
 */
const FIRESTORE_TIMEOUT_MS = 8000;

async function withTimeout<T>(promise: Promise<T>, ms = FIRESTORE_TIMEOUT_MS): Promise<T> {
  let timer: ReturnType<typeof setTimeout> | undefined;
  try {
    return await Promise.race([
      promise,
      new Promise<never>((_, reject) => {
        timer = setTimeout(
          () => reject(new Error('Firestore request timed out')),
          ms
        );
      }),
    ]);
  } finally {
    if (timer !== undefined) clearTimeout(timer);
  }
}

function loadLocalProfile(): UserProfile | null {
  const raw = localStorage.getItem(STORAGE_KEYS.profile);
  if (!raw) return null;
  try {
    return JSON.parse(raw) as UserProfile;
  } catch {
    return null;
  }
}

function loadLocalProgress(): Record<string, LessonProgress> {
  const raw = localStorage.getItem(STORAGE_KEYS.progress);
  if (!raw) return {};
  try {
    return JSON.parse(raw) as Record<string, LessonProgress>;
  } catch {
    return {};
  }
}

function loadLocalSrs(): SrsItem[] {
  const raw = localStorage.getItem(STORAGE_KEYS.srs);
  if (!raw) return [];
  try {
    return JSON.parse(raw) as SrsItem[];
  } catch {
    return [];
  }
}

export function createDefaultProfile(uid = 'demo-user'): UserProfile {
  const today = new Date().toISOString().slice(0, 10);
  return {
    uid,
    name: 'Farhan Learner',
    email: 'learner@englishmastery.ai',
    ageGroup: 'adult',
    lang: 'en',
    level: 'A0-A1',
    placementDone: false,
    xp: 0,
    streak: 1,
    lastActiveDate: today,
    dailyGoalMin: 20,
    plan: 'free',
    aiUsageToday: 0,
  };
}

export async function loadUserProfile(uid: string): Promise<UserProfile> {
  if (isFirebaseConfigured && db) {
    try {
      const snap = await withTimeout(getDoc(doc(db, 'users', uid)));
      if (snap.exists()) {
        return snap.data() as UserProfile;
      }
      const fresh = createDefaultProfile(uid);
      // Best effort: a denied write must not break the load.
      await withTimeout(setDoc(doc(db, 'users', uid), fresh)).catch(() => undefined);
      return fresh;
    } catch {
      // Firestore missing / denied / timed out: use the on-device copy.
    }
  }

  const local = loadLocalProfile();
  if (local) return local;
  const fresh = createDefaultProfile(uid);
  localStorage.setItem(STORAGE_KEYS.profile, JSON.stringify(fresh));
  return fresh;
}

export async function saveUserProfile(profile: UserProfile): Promise<void> {
  if (isFirebaseConfigured && db) {
    try {
      await withTimeout(setDoc(doc(db, 'users', profile.uid), profile, { merge: true }));
      return;
    } catch {
      // Cloud save failed: keep the on-device copy instead of throwing.
    }
  }
  localStorage.setItem(STORAGE_KEYS.profile, JSON.stringify(profile));
}

export async function loadLessonProgress(
  uid: string
): Promise<Record<string, LessonProgress>> {
  if (isFirebaseConfigured && db) {
    try {
      const snap = await withTimeout(getDocs(collection(db, 'progress', uid, 'lessons')));
      const map: Record<string, LessonProgress> = {};
      snap.forEach((d) => {
        map[d.id] = d.data() as LessonProgress;
      });
      return map;
    } catch {
      // Fall through to the on-device copy.
    }
  }

  return loadLocalProgress();
}

export async function saveLessonProgress(
  uid: string,
  progressMap: Record<string, LessonProgress>
): Promise<void> {
  const firestore = db;
  if (isFirebaseConfigured && firestore) {
    try {
      await withTimeout(
        Promise.all(
          Object.values(progressMap).map((item) =>
            setDoc(doc(firestore, 'progress', uid, 'lessons', item.lessonId), item, {
              merge: true,
            })
          )
        )
      );
      return;
    } catch {
      // Cloud save failed: keep the on-device copy instead of throwing.
    }
  }
  localStorage.setItem(STORAGE_KEYS.progress, JSON.stringify(progressMap));
}

export async function loadSrsQueue(uid: string): Promise<SrsItem[]> {
  if (isFirebaseConfigured && db) {
    try {
      const snap = await withTimeout(getDocs(collection(db, 'srs_queue', uid, 'items')));
      return snap.docs.map((d) => d.data() as SrsItem);
    } catch {
      // Fall through to the on-device copy.
    }
  }
  return loadLocalSrs();
}

export async function saveSrsQueue(uid: string, items: SrsItem[]): Promise<void> {
  const firestore = db;
  if (isFirebaseConfigured && firestore) {
    try {
      await withTimeout(
        Promise.all(
          items.map((item) =>
            setDoc(doc(firestore, 'srs_queue', uid, 'items', item.questionId), item, {
              merge: true,
            })
          )
        )
      );
      return;
    } catch {
      // Cloud save failed: keep the on-device copy instead of throwing.
    }
  }
  localStorage.setItem(STORAGE_KEYS.srs, JSON.stringify(items));
}

/**
 * Read the local demo (signed-out) state straight from localStorage, even
 * when Firebase is configured. Used once, on first sign-in, to migrate a
 * learner's on-device progress into their Firebase account. The local copy
 * is never deleted, so signing out brings the demo state back.
 */
export function loadLocalDemoState(): {
  profile: UserProfile | null;
  progress: Record<string, LessonProgress>;
  srs: SrsItem[];
} {
  const read = <T,>(key: string): T | null => {
    try {
      const raw = localStorage.getItem(key);
      return raw ? (JSON.parse(raw) as T) : null;
    } catch {
      return null;
    }
  };
  return {
    profile: read<UserProfile>(STORAGE_KEYS.profile),
    progress: read<Record<string, LessonProgress>>(STORAGE_KEYS.progress) ?? {},
    srs: read<SrsItem[]>(STORAGE_KEYS.srs) ?? [],
  };
}

/** Merge two lesson-progress maps, keeping the best result per lesson. */
export function mergeProgressMaps(
  base: Record<string, LessonProgress>,
  incoming: Record<string, LessonProgress>
): Record<string, LessonProgress> {
  const merged: Record<string, LessonProgress> = { ...base };
  for (const [id, item] of Object.entries(incoming)) {
    const existing = merged[id];
    if (!existing) {
      merged[id] = item;
      continue;
    }
    merged[id] = {
      ...existing,
      unlocked: existing.unlocked || item.unlocked,
      completed: existing.completed || item.completed,
      bestScore: Math.max(existing.bestScore, item.bestScore),
      attempts: Math.max(existing.attempts, item.attempts),
      completedAt: existing.completedAt ?? item.completedAt,
    };
  }
  return merged;
}

/** Merge two SRS queues, keeping one entry per question (the later review wins). */
export function mergeSrsQueues(base: SrsItem[], incoming: SrsItem[]): SrsItem[] {
  const map = new Map<string, SrsItem>();
  for (const item of [...base, ...incoming]) {
    const existing = map.get(item.questionId);
    if (!existing || item.nextReviewAt >= existing.nextReviewAt) {
      map.set(item.questionId, item);
    }
  }
  return Array.from(map.values());
}

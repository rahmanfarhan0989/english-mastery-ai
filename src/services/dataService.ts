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
    const snap = await getDoc(doc(db, 'users', uid));
    if (snap.exists()) {
      return snap.data() as UserProfile;
    }
    const fresh = createDefaultProfile(uid);
    await setDoc(doc(db, 'users', uid), fresh);
    return fresh;
  }

  const raw = localStorage.getItem(STORAGE_KEYS.profile);
  if (raw) {
    try {
      return JSON.parse(raw) as UserProfile;
    } catch {
      // fall through to default
    }
  }
  const fresh = createDefaultProfile(uid);
  localStorage.setItem(STORAGE_KEYS.profile, JSON.stringify(fresh));
  return fresh;
}

export async function saveUserProfile(profile: UserProfile): Promise<void> {
  if (isFirebaseConfigured && db) {
    await setDoc(doc(db, 'users', profile.uid), profile, { merge: true });
    return;
  }
  localStorage.setItem(STORAGE_KEYS.profile, JSON.stringify(profile));
}

export async function loadLessonProgress(
  uid: string
): Promise<Record<string, LessonProgress>> {
  if (isFirebaseConfigured && db) {
    const snap = await getDocs(collection(db, 'progress', uid, 'lessons'));
    const map: Record<string, LessonProgress> = {};
    snap.forEach((d) => {
      map[d.id] = d.data() as LessonProgress;
    });
    return map;
  }

  const raw = localStorage.getItem(STORAGE_KEYS.progress);
  if (raw) {
    try {
      return JSON.parse(raw) as Record<string, LessonProgress>;
    } catch {
      return {};
    }
  }
  return {};
}

export async function saveLessonProgress(
  uid: string,
  progressMap: Record<string, LessonProgress>
): Promise<void> {
  const firestore = db;
  if (isFirebaseConfigured && firestore) {
    await Promise.all(
      Object.values(progressMap).map((item) =>
        setDoc(doc(firestore, 'progress', uid, 'lessons', item.lessonId), item, {
          merge: true,
        })
      )
    );
    return;
  }
  localStorage.setItem(STORAGE_KEYS.progress, JSON.stringify(progressMap));
}

export async function loadSrsQueue(uid: string): Promise<SrsItem[]> {
  if (isFirebaseConfigured && db) {
    const snap = await getDocs(collection(db, 'srs_queue', uid, 'items'));
    return snap.docs.map((d) => d.data() as SrsItem);
  }
  const raw = localStorage.getItem(STORAGE_KEYS.srs);
  if (raw) {
    try {
      return JSON.parse(raw) as SrsItem[];
    } catch {
      return [];
    }
  }
  return [];
}

export async function saveSrsQueue(uid: string, items: SrsItem[]): Promise<void> {
  const firestore = db;
  if (isFirebaseConfigured && firestore) {
    await Promise.all(
      items.map((item) =>
        setDoc(doc(firestore, 'srs_queue', uid, 'items', item.questionId), item, {
          merge: true,
        })
      )
    );
    return;
  }
  localStorage.setItem(STORAGE_KEYS.srs, JSON.stringify(items));
}

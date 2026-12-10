import React, { createContext, useContext, useEffect, useRef, useState } from 'react';
import { onAuthStateChanged, type User } from 'firebase/auth';
import { auth, isFirebaseConfigured } from '../services/firebase';
import {
  authUserInfo,
  mergeMigratedProfile,
  profileFromFirebaseUser,
  signOutUser,
  type AuthUserInfo,
} from '../services/auth';
import type {
  CefrLevel,
  Lang,
  LessonProgress,
  PlanTier,
  SrsItem,
  Theme,
  UserProfile,
} from '../types/domain';
import { getTranslation, type TranslationKey } from '../i18n/translations';
import {
  createDefaultProfile,
  loadLessonProgress,
  loadLocalDemoState,
  loadSrsQueue,
  loadUserProfile,
  mergeProgressMaps,
  mergeSrsQueues,
  saveLessonProgress,
  saveSrsQueue,
  saveUserProfile,
} from '../services/dataService';

interface AppContextValue {
  profile: UserProfile;
  /** Signed-in Firebase user, or null in local demo mode / signed out. */
  authUser: AuthUserInfo | null;
  /** Plain-English note when sign-in worked but the cloud copy failed. */
  authNotice: string | null;
  signOut: () => Promise<void>;
  progress: Record<string, LessonProgress>;
  srsQueue: SrsItem[];
  theme: Theme;
  isReady: boolean;
  isFirebaseLive: boolean;
  t: (key: TranslationKey) => string;
  toggleLang: () => void;
  toggleTheme: () => void;
  updateProfile: (patch: Partial<UserProfile>) => Promise<void>;
  recordLessonAttempt: (
    lessonId: string,
    nextLessonId: string | undefined,
    scorePct: number,
    xpEarned: number
  ) => Promise<{ unlockedNext: boolean }>;
  upsertSrsItems: (items: SrsItem[]) => Promise<void>;
  applyPlacementResult: (level: CefrLevel, scorePct: number, unlockedLessonIds: string[]) => Promise<void>;
  setPlanTier: (plan: PlanTier) => Promise<void>;
}

const AppContext = createContext<AppContextValue | null>(null);

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [profile, setProfile] = useState<UserProfile>(() => createDefaultProfile());
  const [progress, setProgress] = useState<Record<string, LessonProgress>>({
    'foundation-1': {
      lessonId: 'foundation-1',
      unlocked: true,
      completed: false,
      bestScore: 0,
      attempts: 0,
    },
  });
  const [srsQueue, setSrsQueue] = useState<SrsItem[]>([]);
  const [theme, setTheme] = useState<Theme>('dark');
  const [isReady, setIsReady] = useState(false);
  const [authUser, setAuthUser] = useState<AuthUserInfo | null>(null);
  const [authNotice, setAuthNotice] = useState<string | null>(null);
  const authUserRef = useRef<AuthUserInfo | null>(null);
  const authUnsubscribeRef = useRef<(() => void) | null>(null);
  // UID whose local progress was already migrated into Firebase this session.
  const migratedForRef = useRef<string | null>(null);
  // Demo (signed-out) state captured at startup, used to restore after sign-out.
  const demoStateRef = useRef<{
    profile: UserProfile;
    progress: Record<string, LessonProgress>;
    srs: SrsItem[];
  } | null>(null);

  /** Load a signed-in user's data, migrating on-device progress once. */
  const loadSignedInUser = async (
    firebaseUser: User,
    demoProfile: UserProfile,
    demoProgress: Record<string, LessonProgress>,
    demoSrs: SrsItem[]
  ) => {
    const uid = firebaseUser.uid;
    const [fbProfile, fbProgress, fbSrs] = await Promise.all([
      loadUserProfile(uid),
      loadLessonProgress(uid),
      loadSrsQueue(uid),
    ]);
    const mergedProfile = mergeMigratedProfile(fbProfile, demoProfile, firebaseUser);
    const mergedProgress = mergeProgressMaps(fbProgress, demoProgress);
    mergedProgress['foundation-1'] = {
      ...(mergedProgress['foundation-1'] ?? {
        lessonId: 'foundation-1',
        completed: false,
        bestScore: 0,
        attempts: 0,
      }),
      lessonId: 'foundation-1',
      unlocked: true,
    };
    const mergedSrs = mergeSrsQueues(fbSrs, demoSrs);
    if (migratedForRef.current !== uid) {
      migratedForRef.current = uid;
      await Promise.all([
        saveUserProfile(mergedProfile),
        saveLessonProgress(uid, mergedProgress),
        saveSrsQueue(uid, mergedSrs),
      ]);
    }
    return { mergedProfile, mergedProgress, mergedSrs };
  };

  const signOut = async () => {
    if (!isFirebaseConfigured || !auth) return;
    await signOutUser();
    // onAuthStateChanged below restores the demo state.
  };

  useEffect(() => {
    document.documentElement.classList.toggle('dark', theme === 'dark');
  }, [theme]);

  useEffect(() => {
    let active = true;

    // Register the auth listener FIRST, before any data load: a slow or
    // failing demo-data load must never stop sign-in from being observed.
    // (Before this fix, init() awaited owner-only Firestore reads for the
    // anonymous demo user, which the rules deny — so init() died and the
    // listener was never registered, and sign-in stayed invisible.)
    if (isFirebaseConfigured && auth) {
      const unsubscribe = onAuthStateChanged(auth, (firebaseUser) => {
        void (async () => {
          if (!active) return;
          if (!firebaseUser) {
            if (authUserRef.current) {
              const demo = demoStateRef.current ?? loadLocalDemoState();
              authUserRef.current = null;
              setAuthUser(null);
              setAuthNotice(null);
              migratedForRef.current = null;
              setProfile(demo.profile ?? createDefaultProfile());
              setProgress(demo.progress);
              setSrsQueue(demo.srs);
            }
            return;
          }
          // Show the signed-in user immediately, even if the cloud data
          // load below is slow or fails — auth already succeeded.
          const info = authUserInfo(firebaseUser);
          authUserRef.current = info;
          setAuthUser(info);
          const local = loadLocalDemoState();
          const demo = demoStateRef.current ?? {
            profile: local.profile ?? createDefaultProfile(),
            progress: local.progress,
            srs: local.srs,
          };
          try {
            const { mergedProfile, mergedProgress: nextProgress, mergedSrs } =
              await loadSignedInUser(
                firebaseUser,
                demo.profile,
                demo.progress,
                demo.srs
              );
            if (!active) return;
            setAuthNotice(null);
            setProfile(mergedProfile);
            setProgress(nextProgress);
            setSrsQueue(mergedSrs);
          } catch (err) {
            // Signed in, but the cloud copy could not be read: keep the
            // on-device progress and say so instead of dying silently.
            console.warn('Could not load saved progress from the cloud.', err);
            if (!active) return;
            setAuthNotice(
              'Signed in, but your cloud progress could not be loaded. Your progress is saved on this device for now.'
            );
            setProfile(profileFromFirebaseUser(firebaseUser, demo.profile));
            setProgress(demo.progress);
            setSrsQueue(demo.srs);
          }
        })();
      });
      authUnsubscribeRef.current = unsubscribe;
    }

    async function init() {
      const uid = 'demo-user';
      let loadedProfile: UserProfile;
      let loadedProgress: Record<string, LessonProgress>;
      let loadedSrs: SrsItem[];
      try {
        [loadedProfile, loadedProgress, loadedSrs] = await Promise.all([
          loadUserProfile(uid),
          loadLessonProgress(uid),
          loadSrsQueue(uid),
        ]);
      } catch {
        // Demo load failed (e.g. Firestore denied the anonymous read):
        // fall back to the on-device copy and keep the app usable.
        const demo = loadLocalDemoState();
        loadedProfile = demo.profile ?? createDefaultProfile();
        loadedProgress = demo.progress;
        loadedSrs = demo.srs;
      }
      if (!active) return;

      // Ensure Lesson 1 is always unlocked
      const mergedProgress: Record<string, LessonProgress> = {
        'foundation-1': {
          lessonId: 'foundation-1',
          unlocked: true,
          completed: false,
          bestScore: 0,
          attempts: 0,
        },
        ...loadedProgress,
      };
      mergedProgress['foundation-1'].unlocked = true;
      // Learners who finished Builder before builder-9 was added keep access
      // to the new lesson without losing any existing progress.
      if (mergedProgress['builder-8']?.completed && !mergedProgress['builder-9']) {
        mergedProgress['builder-9'] = {
          lessonId: 'builder-9',
          unlocked: true,
          completed: false,
          bestScore: 0,
          attempts: 0,
        };
      }
      if (mergedProgress['builder-9']?.completed && !mergedProgress['builder-10']) {
        mergedProgress['builder-10'] = {
          lessonId: 'builder-10',
          unlocked: true,
          completed: false,
          bestScore: 0,
          attempts: 0,
        };
      }
      if (mergedProgress['builder-10']?.completed && !mergedProgress['builder-11']) {
        mergedProgress['builder-11'] = {
          lessonId: 'builder-11',
          unlocked: true,
          completed: false,
          bestScore: 0,
          attempts: 0,
        };
      }
      if (mergedProgress['builder-11']?.completed && !mergedProgress['builder-12']) {
        mergedProgress['builder-12'] = {
          lessonId: 'builder-12',
          unlocked: true,
          completed: false,
          bestScore: 0,
          attempts: 0,
        };
      }
      if (mergedProgress['builder-12']?.completed && !mergedProgress['builder-13']) {
        mergedProgress['builder-13'] = {
          lessonId: 'builder-13',
          unlocked: true,
          completed: false,
          bestScore: 0,
          attempts: 0,
        };
      }
      if (mergedProgress['builder-13']?.completed && !mergedProgress['builder-14']) {
        mergedProgress['builder-14'] = {
          lessonId: 'builder-14',
          unlocked: true,
          completed: false,
          bestScore: 0,
          attempts: 0,
        };
      }
      if (mergedProgress['builder-14']?.completed && !mergedProgress['builder-15']) {
        mergedProgress['builder-15'] = {
          lessonId: 'builder-15',
          unlocked: true,
          completed: false,
          bestScore: 0,
          attempts: 0,
        };
      }

      if (mergedProgress['builder-15']?.completed && !mergedProgress['communicator-1']) {
        mergedProgress['communicator-1'] = {
          lessonId: 'communicator-1',
          unlocked: true,
          completed: false,
          bestScore: 0,
          attempts: 0,
        };
      }

      if (mergedProgress['communicator-1']?.completed && !mergedProgress['communicator-2']) {
        mergedProgress['communicator-2'] = {
          lessonId: 'communicator-2',
          unlocked: true,
          completed: false,
          bestScore: 0,
          attempts: 0,
        };
      }

      if (mergedProgress['communicator-2']?.completed && !mergedProgress['communicator-3']) {
        mergedProgress['communicator-3'] = {
          lessonId: 'communicator-3',
          unlocked: true,
          completed: false,
          bestScore: 0,
          attempts: 0,
        };
      }

      if (mergedProgress['communicator-3']?.completed && !mergedProgress['communicator-4']) {
        mergedProgress['communicator-4'] = {
          lessonId: 'communicator-4',
          unlocked: true,
          completed: false,
          bestScore: 0,
          attempts: 0,
        };
      }

      if (mergedProgress['communicator-4']?.completed && !mergedProgress['communicator-5']) {
        mergedProgress['communicator-5'] = {
          lessonId: 'communicator-5',
          unlocked: true,
          completed: false,
          bestScore: 0,
          attempts: 0,
        };
      }

      if (mergedProgress['communicator-5']?.completed && !mergedProgress['communicator-6']) {
        mergedProgress['communicator-6'] = {
          lessonId: 'communicator-6',
          unlocked: true,
          completed: false,
          bestScore: 0,
          attempts: 0,
        };
      }

      if (mergedProgress['communicator-6']?.completed && !mergedProgress['communicator-7']) {
        mergedProgress['communicator-7'] = {
          lessonId: 'communicator-7',
          unlocked: true,
          completed: false,
          bestScore: 0,
          attempts: 0,
        };
      }

      if (mergedProgress['communicator-7']?.completed && !mergedProgress['communicator-8']) {
        mergedProgress['communicator-8'] = {
          lessonId: 'communicator-8',
          unlocked: true,
          completed: false,
          bestScore: 0,
          attempts: 0,
        };
      }

      if (mergedProgress['communicator-8']?.completed && !mergedProgress['communicator-9']) {
        mergedProgress['communicator-9'] = {
          lessonId: 'communicator-9',
          unlocked: true,
          completed: false,
          bestScore: 0,
          attempts: 0,
        };
      }

      setProfile(loadedProfile);
      setProgress(mergedProgress);
      setSrsQueue(loadedSrs);
      setIsReady(true);
      demoStateRef.current = {
        profile: loadedProfile,
        progress: mergedProgress,
        srs: loadedSrs,
      };

    }
    void init();
    return () => {
      active = false;
      authUnsubscribeRef.current?.();
    };
  }, []);

  const updateProfile = async (patch: Partial<UserProfile>) => {
    const next = { ...profile, ...patch };
    setProfile(next);
    await saveUserProfile(next);
  };

  const toggleLang = () => {
    const nextLang: Lang = profile.lang === 'bn' ? 'en' : 'bn';
    void updateProfile({ lang: nextLang });
  };

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  };

  const recordLessonAttempt = async (
    lessonId: string,
    nextLessonId: string | undefined,
    scorePct: number,
    xpEarned: number
  ): Promise<{ unlockedNext: boolean }> => {
    const passed = scorePct >= 70;
    const prev = progress[lessonId] ?? {
      lessonId,
      unlocked: true,
      completed: false,
      bestScore: 0,
      attempts: 0,
    };

    const nextProgress: Record<string, LessonProgress> = {
      ...progress,
      [lessonId]: {
        ...prev,
        unlocked: true,
        completed: prev.completed || passed,
        bestScore: Math.max(prev.bestScore, scorePct),
        attempts: prev.attempts + 1,
        completedAt: passed ? new Date().toISOString() : prev.completedAt,
      },
    };

    let unlockedNext = false;
    if (passed && nextLessonId) {
      const existingNext = nextProgress[nextLessonId];
      nextProgress[nextLessonId] = {
        lessonId: nextLessonId,
        unlocked: true,
        completed: existingNext?.completed ?? false,
        bestScore: existingNext?.bestScore ?? 0,
        attempts: existingNext?.attempts ?? 0,
        completedAt: existingNext?.completedAt,
      };
      unlockedNext = true;
    }

    setProgress(nextProgress);
    await saveLessonProgress(profile.uid, nextProgress);

    // Update streak and XP
    const today = new Date().toISOString().slice(0, 10);
    const yesterday = new Date(Date.now() - 86400000).toISOString().slice(0, 10);
    let nextStreak = profile.streak;
    if (profile.lastActiveDate === yesterday) {
      nextStreak += 1;
    } else if (profile.lastActiveDate !== today) {
      nextStreak = 1;
    }

    await updateProfile({
      xp: profile.xp + xpEarned,
      streak: nextStreak,
      lastActiveDate: today,
    });

    return { unlockedNext };
  };

  const upsertSrsItems = async (items: SrsItem[]) => {
    const map = new Map<string, SrsItem>();
    for (const existing of srsQueue) {
      map.set(existing.questionId, existing);
    }
    for (const item of items) {
      map.set(item.questionId, item);
    }
    const next = Array.from(map.values());
    setSrsQueue(next);
    await saveSrsQueue(profile.uid, next);
  };

  const applyPlacementResult = async (
    level: CefrLevel,
    scorePct: number,
    unlockedLessonIds: string[]
  ) => {
    const nextProgress = { ...progress };
    for (const id of unlockedLessonIds) {
      const existing = nextProgress[id];
      nextProgress[id] = {
        lessonId: id,
        unlocked: true,
        completed: existing?.completed ?? false,
        bestScore: existing?.bestScore ?? 0,
        attempts: existing?.attempts ?? 0,
        completedAt: existing?.completedAt,
      };
    }
    setProgress(nextProgress);
    await saveLessonProgress(profile.uid, nextProgress);
    await updateProfile({
      level,
      placementDone: true,
      placementScore: scorePct,
      xp: profile.xp + 50,
    });
  };

  const setPlanTier = async (plan: PlanTier) => {
    await updateProfile({ plan });
  };

  const t = (key: TranslationKey) => getTranslation(profile.lang, key);

  return (
    <AppContext.Provider
      value={{
        profile,
        authUser,
        authNotice,
        signOut,
        progress,
        srsQueue,
        theme,
        isReady,
        isFirebaseLive: isFirebaseConfigured,
        t,
        toggleLang,
        toggleTheme,
        updateProfile,
        recordLessonAttempt,
        upsertSrsItems,
        applyPlacementResult,
        setPlanTier,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export function useApp(): AppContextValue {
  const ctx = useContext(AppContext);
  if (!ctx) {
    throw new Error('useApp must be used within AppProvider');
  }
  return ctx;
}

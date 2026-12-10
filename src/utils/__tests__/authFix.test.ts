import { beforeEach, describe, expect, it, vi } from 'vitest';

// Firestore is mocked to fail every call (missing database / denied rules /
// timeout), exactly like the live failure: anonymous reads of the demo
// user are denied by the owner-only rules, so the app must fall back to
// the on-device copy instead of dying.
vi.mock('firebase/firestore', () => ({
  doc: vi.fn(() => ({})),
  collection: vi.fn(() => ({})),
  getDoc: vi.fn(async () => {
    throw new Error('permission-denied');
  }),
  getDocs: vi.fn(async () => {
    throw new Error('permission-denied');
  }),
  setDoc: vi.fn(async () => {
    throw new Error('permission-denied');
  }),
}));

vi.mock('../../services/firebase', () => ({
  db: {},
  isFirebaseConfigured: true,
}));

import {
  AuthTimeoutError,
  friendlyAuthError,
  withAuthTimeout,
} from '../../services/auth';
import {
  createDefaultProfile,
  loadLessonProgress,
  loadSrsQueue,
  loadUserProfile,
  saveLessonProgress,
  saveUserProfile,
} from '../../services/dataService';

describe('auth timeout', () => {
  it('lets a fast sign-in through', async () => {
    await expect(withAuthTimeout(Promise.resolve('ok'), 50)).resolves.toBe('ok');
  });

  it('rejects a stuck sign-in instead of leaving buttons disabled', async () => {
    await expect(
      withAuthTimeout(new Promise(() => undefined), 10)
    ).rejects.toBeInstanceOf(AuthTimeoutError);
  });

  it('turns a timeout into a plain-English message', () => {
    expect(friendlyAuthError(new AuthTimeoutError())).toContain(
      'taking too long'
    );
  });
});

describe('dataService falls back to the on-device copy when Firestore fails', () => {
  beforeEach(() => {
    localStorage.clear();
  });

  it('loads the local profile when the Firestore read is denied', async () => {
    const local = { ...createDefaultProfile('demo-user'), xp: 42, level: 'A2' as const };
    localStorage.setItem('emai_user_profile_v1', JSON.stringify(local));
    const profile = await loadUserProfile('demo-user');
    expect(profile.xp).toBe(42);
    expect(profile.level).toBe('A2');
  });

  it('loads local progress and SRS when Firestore reads are denied', async () => {
    localStorage.setItem(
      'emai_lesson_progress_v1',
      JSON.stringify({
        'foundation-1': {
          lessonId: 'foundation-1',
          unlocked: true,
          completed: true,
          bestScore: 90,
          attempts: 2,
        },
      })
    );
    localStorage.setItem(
      'emai_srs_queue_v1',
      JSON.stringify([{ questionId: 'q1', lessonId: 'foundation-1' }])
    );
    const progress = await loadLessonProgress('demo-user');
    expect(progress['foundation-1'].completed).toBe(true);
    const srs = await loadSrsQueue('demo-user');
    expect(srs).toHaveLength(1);
  });

  it('saves to the on-device copy when the Firestore write is denied', async () => {
    const profile = { ...createDefaultProfile('uid-9'), xp: 7 };
    await expect(saveUserProfile(profile)).resolves.toBeUndefined();
    const saved = JSON.parse(
      localStorage.getItem('emai_user_profile_v1') ?? '{}'
    );
    expect(saved.xp).toBe(7);

    await expect(
      saveLessonProgress('uid-9', {
        'foundation-1': {
          lessonId: 'foundation-1',
          unlocked: true,
          completed: false,
          bestScore: 0,
          attempts: 0,
        },
      })
    ).resolves.toBeUndefined();
    expect(
      JSON.parse(localStorage.getItem('emai_lesson_progress_v1') ?? '{}')[
        'foundation-1'
      ]
    ).toBeDefined();
  });
});

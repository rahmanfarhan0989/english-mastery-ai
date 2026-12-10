import { describe, expect, it } from 'vitest';
import {
  AuthNotConfiguredError,
  authUserInfo,
  friendlyAuthError,
  isAuthAvailable,
  mergeMigratedProfile,
  profileFromFirebaseUser,
  signInWithGoogle,
} from '../../services/auth';
import {
  createDefaultProfile,
  mergeProgressMaps,
  mergeSrsQueues,
} from '../../services/dataService';
import type { UserProfile } from '../../types/domain';

function fakeUser(overrides: Record<string, unknown> = {}) {
  return {
    uid: 'uid-1',
    displayName: 'Test Learner',
    email: 'test@gmail.com',
    ...overrides,
  } as unknown as Parameters<typeof authUserInfo>[0];
}

describe('auth error messages', () => {
  it('turns Firebase codes into plain English', () => {
    expect(friendlyAuthError({ code: 'auth/email-already-in-use' })).toContain(
      'already exists'
    );
    expect(friendlyAuthError({ code: 'auth/wrong-password' })).toContain(
      'not correct'
    );
    expect(friendlyAuthError({ code: 'auth/weak-password' })).toContain(
      'at least 6 characters'
    );
    expect(friendlyAuthError({ code: 'auth/popup-closed-by-user' })).toContain(
      'closed'
    );
    expect(friendlyAuthError({ code: 'auth/unknown-thing' })).toContain(
      'try again'
    );
    expect(friendlyAuthError(new Error('boom'))).toContain('try again');
  });
});

describe('auth availability without Firebase keys', () => {
  it('reports auth as unavailable and Google sign-in refuses to run', async () => {
    // No VITE_FIREBASE_* vars exist in the test environment.
    expect(isAuthAvailable()).toBe(false);
    await expect(signInWithGoogle()).rejects.toBeInstanceOf(
      AuthNotConfiguredError
    );
  });
});

describe('profile migration on sign-in', () => {
  const local: UserProfile = {
    ...createDefaultProfile('demo-user'),
    level: 'B1',
    placementDone: true,
    placementScore: 72,
    xp: 120,
    streak: 5,
  };

  it('carries local learning state into the Firebase profile', () => {
    const merged = profileFromFirebaseUser(fakeUser(), local);
    expect(merged.uid).toBe('uid-1');
    expect(merged.name).toBe('Test Learner');
    expect(merged.email).toBe('test@gmail.com');
    expect(merged.level).toBe('B1');
    expect(merged.xp).toBe(120);
    expect(merged.streak).toBe(5);
  });

  it('prefers an existing Firebase account that already has progress', () => {
    const firebaseProfile: UserProfile = {
      ...createDefaultProfile('uid-1'),
      level: 'B2',
      placementDone: true,
      xp: 300,
      streak: 9,
    };
    const merged = mergeMigratedProfile(firebaseProfile, local, fakeUser());
    expect(merged.level).toBe('B2');
    expect(merged.xp).toBe(300);
    expect(merged.streak).toBe(9);
    expect(merged.uid).toBe('uid-1');
  });

  it('falls back to the email name when there is no display name', () => {
    const info = authUserInfo(fakeUser({ displayName: null }));
    expect(info.name).toBe('test');
  });
});

describe('progress merging on sign-in', () => {
  it('keeps the best result per lesson', () => {
    const merged = mergeProgressMaps(
      {
        'foundation-1': {
          lessonId: 'foundation-1',
          unlocked: true,
          completed: true,
          bestScore: 80,
          attempts: 1,
        },
      },
      {
        'foundation-1': {
          lessonId: 'foundation-1',
          unlocked: true,
          completed: false,
          bestScore: 95,
          attempts: 3,
        },
        'builder-9': {
          lessonId: 'builder-9',
          unlocked: true,
          completed: false,
          bestScore: 0,
          attempts: 0,
        },
      }
    );
    expect(merged['foundation-1'].completed).toBe(true);
    expect(merged['foundation-1'].bestScore).toBe(95);
    expect(merged['foundation-1'].attempts).toBe(3);
    expect(merged['builder-9']).toBeDefined();
  });

  it('dedupes the SRS queue by question', () => {
    const item = {
      questionId: 'q1',
      lessonId: 'foundation-1',
      prompt: 'p',
      answerText: 'a',
      explanationBn: 'e',
      intervalDays: 1 as const,
      repetitions: 1,
      nextReviewAt: '2026-12-10',
    };
    const merged = mergeSrsQueues([item], [{ ...item, nextReviewAt: '2026-12-12' }]);
    expect(merged).toHaveLength(1);
    expect(merged[0].nextReviewAt).toBe('2026-12-12');
  });
});

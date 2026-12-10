import {
  GoogleAuthProvider,
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signInWithPopup,
  signOut,
  updateProfile as updateFirebaseProfile,
  type User,
} from 'firebase/auth';
import { auth, isFirebaseConfigured } from './firebase';
import type { UserProfile } from '../types/domain';

export class AuthNotConfiguredError extends Error {
  constructor() {
    super('Firebase is not configured for this site yet.');
    this.name = 'AuthNotConfiguredError';
  }
}

/** True when the site build has Firebase credentials and can sign users in. */
export function isAuthAvailable(): boolean {
  return isFirebaseConfigured && auth !== null;
}

function requireAuth() {
  if (!isFirebaseConfigured || !auth) {
    throw new AuthNotConfiguredError();
  }
  return auth;
}

/** Plain-English message for a Firebase auth error, so the panel never shows a raw code. */
export function friendlyAuthError(error: unknown): string {
  if (error instanceof AuthTimeoutError) {
    return error.message;
  }
  const code =
    typeof error === 'object' && error !== null && 'code' in error
      ? String((error as { code: unknown }).code)
      : '';
  switch (code) {
    case 'auth/invalid-email':
      return 'That email address does not look right. Please check it and try again.';
    case 'auth/user-not-found':
      return 'No account was found with this email. Try creating an account instead.';
    case 'auth/wrong-password':
      return 'The password is not correct for this account. Please try again.';
    case 'auth/email-already-in-use':
      return 'An account already exists with this email. Try signing in instead.';
    case 'auth/weak-password':
      return 'Please choose a password with at least 6 characters.';
    case 'auth/popup-closed-by-user':
      return 'The Google sign-in window was closed before finishing. Please try again.';
    case 'auth/cancelled-popup-request':
      return 'Sign-in was interrupted. Please try again.';
    case 'auth/unauthorized-domain':
      return 'This website is not yet allowed to sign in with Google. Please tell the site owner.';
    case 'auth/operation-not-allowed':
      return 'This sign-in method is not enabled yet. Please tell the site owner.';
    case 'auth/too-many-requests':
      return 'Too many attempts. Please wait a few minutes and try again.';
    case 'auth/network-request-failed':
      return 'No internet connection. Please check your connection and try again.';
    case 'auth/invalid-credential':
      return 'The email or password is not correct. Please try again.';
    default:
      return 'Something went wrong while signing in. Please try again.';
  }
}

/** How long a sign-in attempt may run before the page stops waiting. */
export const AUTH_TIMEOUT_MS = 20000;

export class AuthTimeoutError extends Error {
  constructor() {
    super('Sign-in is taking too long. Please check your connection and try again.');
    this.name = 'AuthTimeoutError';
  }
}

/**
 * Race an auth promise against a timeout so a slow or stuck sign-in can
 * never leave the page's buttons disabled forever. The Google popup and
 * the email sign-in both go through this.
 */
export async function withAuthTimeout<T>(
  promise: Promise<T>,
  ms = AUTH_TIMEOUT_MS
): Promise<T> {
  let timer: ReturnType<typeof setTimeout> | undefined;
  try {
    return await Promise.race([
      promise,
      new Promise<never>((_, reject) => {
        timer = setTimeout(() => reject(new AuthTimeoutError()), ms);
      }),
    ]);
  } finally {
    if (timer !== undefined) clearTimeout(timer);
  }
}

/** Sign in with a Google account (Gmail). Opens the Google account picker. */
export async function signInWithGoogle(): Promise<User> {
  const authInstance = requireAuth();
  const provider = new GoogleAuthProvider();
  provider.setCustomParameters({ prompt: 'select_account' });
  const result = await withAuthTimeout(signInWithPopup(authInstance, provider));
  return result.user;
}

/** Create an account with an email address and password. */
export async function signUpWithEmail(
  name: string,
  email: string,
  password: string
): Promise<User> {
  const authInstance = requireAuth();
  const result = await withAuthTimeout(
    createUserWithEmailAndPassword(authInstance, email, password)
  );
  const displayName = name.trim();
  if (displayName) {
    await updateFirebaseProfile(result.user, { displayName });
  }
  return result.user;
}

/** Sign in with an email address and password. */
export async function signInWithEmail(email: string, password: string): Promise<User> {
  const authInstance = requireAuth();
  const result = await withAuthTimeout(
    signInWithEmailAndPassword(authInstance, email, password)
  );
  return result.user;
}

/** Sign the current user out. Local demo progress is kept and shown again. */
export async function signOutUser(): Promise<void> {
  const authInstance = requireAuth();
  await signOut(authInstance);
}

/** Small public shape of a signed-in user, kept in AppContext. */
export interface AuthUserInfo {
  uid: string;
  name: string;
  email: string;
}

export function authUserInfo(user: User): AuthUserInfo {
  return {
    uid: user.uid,
    name: user.displayName?.trim() || user.email?.split('@')[0] || 'Learner',
    email: user.email ?? '',
  };
}

/**
 * Build the app profile for a signed-in Firebase user, carrying over the
 * learning state from the local demo profile (level, XP, streak, placement)
 * so signing in never wipes what the learner already did on this device.
 */
export function profileFromFirebaseUser(
  user: User,
  local: UserProfile
): UserProfile {
  const info = authUserInfo(user);
  return {
    ...local,
    uid: info.uid,
    name: info.name,
    email: info.email || local.email,
  };
}

/**
 * Merge a Firebase profile with the local demo profile on first sign-in.
 * If the Firebase account already has real learning state, that wins;
 * otherwise the local on-device state (XP, streak, level, placement) is
 * carried over so nothing the learner already did is lost.
 */
export function mergeMigratedProfile(
  firebaseProfile: UserProfile,
  localProfile: UserProfile,
  user: User
): UserProfile {
  const info = authUserInfo(user);
  const firebaseHasProgress =
    firebaseProfile.placementDone || firebaseProfile.xp > 0;
  const base = firebaseHasProgress ? firebaseProfile : localProfile;
  return {
    ...base,
    uid: info.uid,
    name: info.name,
    email: info.email || base.email,
    xp: Math.max(firebaseProfile.xp, localProfile.xp),
    streak: Math.max(firebaseProfile.streak, localProfile.streak),
    placementDone: firebaseProfile.placementDone || localProfile.placementDone,
    placementScore:
      firebaseProfile.placementScore ?? localProfile.placementScore,
    level: firebaseHasProgress ? firebaseProfile.level : localProfile.level,
  };
}

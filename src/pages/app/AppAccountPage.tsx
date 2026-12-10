import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { LogOut, Mail, ShieldCheck, UserRound } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import {
  friendlyAuthError,
  isAuthAvailable,
  signInWithEmail,
  signInWithGoogle,
  signUpWithEmail,
  withAuthTimeout,
} from '../../services/auth';

type Mode = 'login' | 'signup';

export const AppAccountPage: React.FC = () => {
  const { authUser, authNotice, isFirebaseLive, signOut, profile } = useApp();
  const [mode, setMode] = useState<Mode>('login');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const [signedOut, setSignedOut] = useState(false);

  const run = async (fn: () => Promise<unknown>) => {
    setBusy(true);
    setError('');
    setSignedOut(false);
    try {
      // Safety net: a stuck sign-in can never leave the buttons disabled.
      // Closing the Google popup rejects at once; a slow network hits the
      // 20-second timeout and shows a plain-English message instead.
      await withAuthTimeout(fn());
    } catch (err) {
      setError(friendlyAuthError(err));
    } finally {
      setBusy(false);
    }
  };

  const submitEmail = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim() || password.length < 6) {
      setError(
        'Please enter a valid email and a password with at least 6 characters.'
      );
      return;
    }
    void run(() =>
      mode === 'signup'
        ? signUpWithEmail(name, email.trim(), password)
        : signInWithEmail(email.trim(), password)
    );
  };

  return (
    <div className="mx-auto max-w-xl space-y-6">
      <div>
        <p className="eyebrow">Your account</p>
        <h1 className="mt-2 font-display text-3xl font-bold text-slate-900 dark:text-white">
          {authUser ? `Welcome back, ${authUser.name}` : 'Create your account'}
        </h1>
        <p className="mt-2 text-sm leading-6 text-slate-500 dark:text-slate-400">
          {authUser
            ? 'Your lessons, streak, XP and Word Bank follow your account on any device.'
            : 'Sign in with Gmail or create an account with your email — your progress, streak, XP and Word Bank are saved to your account.'}
        </p>
      </div>

      {!isFirebaseLive && (
        <div className="rounded-2xl border border-amber-500/40 bg-amber-500/10 p-4 text-sm leading-6 text-amber-700 dark:text-amber-300">
          <strong>Account sign-in is not connected yet.</strong> The site is
          running in Local Demo Mode — your progress is saved on this device
          only. Once the site owner adds the Firebase keys, this page will
          sign you in for real.
        </div>
      )}

      {signedOut && (
        <div className="rounded-2xl border border-emerald-500/40 bg-emerald-500/10 p-4 text-sm text-emerald-700 dark:text-emerald-300">
          You signed out. Your demo progress on this device is kept.
        </div>
      )}

      {authNotice && (
        <div
          role="alert"
          className="rounded-2xl border border-amber-500/40 bg-amber-500/10 p-4 text-sm leading-6 text-amber-700 dark:text-amber-300"
        >
          {authNotice}
        </div>
      )}

      {authUser ? (
        <div className="rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 space-y-4">
          <div className="flex items-center gap-4">
            <span className="flex h-12 w-12 items-center justify-center rounded-full bg-slate-900 font-display text-xl font-bold text-amber-400 dark:bg-amber-400 dark:text-slate-950">
              {authUser.name.charAt(0).toUpperCase()}
            </span>
            <div>
              <p className="font-display text-lg font-bold text-slate-900 dark:text-white">
                {authUser.name}
              </p>
              <p className="text-xs text-slate-500">{authUser.email}</p>
              <p className="mt-1 inline-flex items-center gap-1 rounded-full bg-emerald-500/15 px-2.5 py-0.5 text-[11px] font-bold uppercase text-emerald-600">
                <ShieldCheck className="h-3 w-3" /> Signed in · {profile.plan} plan
              </p>
            </div>
          </div>
          <div className="grid grid-cols-3 gap-3 text-center">
            <div className="rounded-2xl bg-slate-100 dark:bg-slate-800/80 p-3">
              <p className="text-lg font-bold">{profile.level}</p>
              <p className="text-[11px] text-slate-500">Level</p>
            </div>
            <div className="rounded-2xl bg-slate-100 dark:bg-slate-800/80 p-3">
              <p className="text-lg font-bold">{profile.streak}</p>
              <p className="text-[11px] text-slate-500">Day streak</p>
            </div>
            <div className="rounded-2xl bg-slate-100 dark:bg-slate-800/80 p-3">
              <p className="text-lg font-bold">{profile.xp}</p>
              <p className="text-[11px] text-slate-500">XP</p>
            </div>
          </div>
          <div className="flex flex-wrap gap-3 pt-1">
            <Link
              to="/my-learning"
              className="btn-gold rounded-full px-5 py-2.5 text-sm font-bold"
            >
              Continue learning
            </Link>
            <button
              type="button"
              disabled={busy}
              onClick={() =>
                void run(async () => {
                  await signOut();
                  setSignedOut(true);
                })
              }
              className="inline-flex items-center gap-2 rounded-full border border-slate-300 dark:border-slate-700 px-5 py-2.5 text-sm font-semibold hover:bg-slate-100 dark:hover:bg-slate-800 disabled:opacity-50"
            >
              <LogOut className="h-4 w-4" /> Sign out
            </button>
          </div>
        </div>
      ) : (
        <div className="rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 space-y-5">
          <button
            type="button"
            disabled={busy || !isAuthAvailable()}
            onClick={() => void run(() => signInWithGoogle())}
            className="flex w-full items-center justify-center gap-3 rounded-full border border-slate-300 dark:border-slate-700 px-5 py-3 text-sm font-bold text-slate-900 dark:text-white transition hover:bg-slate-100 dark:hover:bg-slate-800 disabled:opacity-50"
          >
            <span className="flex h-5 w-5 items-center justify-center rounded-full bg-white text-sm font-black text-slate-900 shadow">
              G
            </span>
            Continue with Google
          </button>

          <div className="flex items-center gap-3 text-xs font-semibold text-slate-400">
            <span className="h-px flex-1 bg-slate-200 dark:bg-slate-800" />
            or with email
            <span className="h-px flex-1 bg-slate-200 dark:bg-slate-800" />
          </div>

          <div className="flex rounded-full bg-slate-100 dark:bg-slate-800 p-1 text-sm font-bold">
            <button
              type="button"
              onClick={() => {
                setMode('login');
                setError('');
              }}
              className={`flex-1 rounded-full py-2 ${
                mode === 'login'
                  ? 'bg-white dark:bg-slate-950 text-slate-900 dark:text-white shadow'
                  : 'text-slate-500'
              }`}
            >
              Log in
            </button>
            <button
              type="button"
              onClick={() => {
                setMode('signup');
                setError('');
              }}
              className={`flex-1 rounded-full py-2 ${
                mode === 'signup'
                  ? 'bg-white dark:bg-slate-950 text-slate-900 dark:text-white shadow'
                  : 'text-slate-500'
              }`}
            >
              Create account
            </button>
          </div>

          <form onSubmit={submitEmail} className="space-y-3">
            {mode === 'signup' && (
              <label className="block">
                <span className="text-xs font-bold text-slate-500">Your name</span>
                <span className="mt-1 flex items-center gap-2 rounded-2xl border border-slate-300 dark:border-slate-700 px-3 py-2.5">
                  <UserRound className="h-4 w-4 shrink-0 text-slate-400" />
                  <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Farhan Learner"
                    autoComplete="name"
                    className="w-full bg-transparent text-sm outline-none"
                  />
                </span>
              </label>
            )}
            <label className="block">
              <span className="text-xs font-bold text-slate-500">Email (Gmail works)</span>
              <span className="mt-1 flex items-center gap-2 rounded-2xl border border-slate-300 dark:border-slate-700 px-3 py-2.5">
                <Mail className="h-4 w-4 shrink-0 text-slate-400" />
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@gmail.com"
                  autoComplete="email"
                  required
                  className="w-full bg-transparent text-sm outline-none"
                />
              </span>
            </label>
            <label className="block">
              <span className="text-xs font-bold text-slate-500">
                Password (at least 6 characters)
              </span>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                autoComplete={mode === 'signup' ? 'new-password' : 'current-password'}
                required
                minLength={6}
                className="mt-1 w-full rounded-2xl border border-slate-300 dark:border-slate-700 bg-transparent px-3 py-2.5 text-sm outline-none"
              />
            </label>
            {error && (
              <p role="alert" className="rounded-2xl bg-red-500/10 px-3 py-2 text-sm text-red-600 dark:text-red-400">
                {error}
              </p>
            )}
            <button
              type="submit"
              disabled={busy || !isAuthAvailable()}
              className="btn-gold w-full rounded-full px-5 py-3 text-sm font-bold disabled:opacity-50"
            >
              {busy
                ? 'Please wait…'
                : mode === 'signup'
                  ? 'Create my account'
                  : 'Log in'}
            </button>
          </form>

          <p className="text-center text-xs leading-5 text-slate-400">
            Your password is handled by Google Firebase — it is never stored
            on this website. Signing in keeps your progress safe on any device.
          </p>
        </div>
      )}
    </div>
  );
};

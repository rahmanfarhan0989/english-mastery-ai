import React from 'react';
import { Link } from 'react-router-dom';
import { Award, ShieldCheck } from 'lucide-react';
import { useApp } from '../../context/AppContext';

export const AppProfilePage: React.FC = () => {
  const { profile, authUser, signOut, isFirebaseLive, toggleLang, updateProfile, t } = useApp();
  const bn = profile.lang === 'bn';

  return (
    <div className="mx-auto max-w-2xl space-y-6">
      <div className="rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-xl font-extrabold text-slate-900 dark:text-white">{profile.name}</h1>
            <p className="text-xs text-slate-500">{profile.email}</p>
          </div>
          <span className="inline-flex items-center gap-1 rounded-full bg-emerald-500/15 px-3 py-1 text-xs font-bold uppercase text-emerald-600">
            <Award className="h-3.5 w-3.5" />
            {profile.plan}
          </span>
        </div>

        <div className="grid grid-cols-3 gap-3 text-center">
          <div className="rounded-2xl bg-slate-100 dark:bg-slate-800/80 p-3">
            <p className="text-lg font-bold">{profile.level}</p>
            <p className="text-[11px] text-slate-500">{t('currentLevel')}</p>
          </div>
          <div className="rounded-2xl bg-slate-100 dark:bg-slate-800/80 p-3">
            <p className="text-lg font-bold">{profile.streak}</p>
            <p className="text-[11px] text-slate-500">{t('streakLabel')}</p>
          </div>
          <div className="rounded-2xl bg-slate-100 dark:bg-slate-800/80 p-3">
            <p className="text-lg font-bold">{profile.xp}</p>
            <p className="text-[11px] text-slate-500">{t('xpLabel')}</p>
          </div>
        </div>

        <div className="space-y-3 pt-2">
          <div className="flex items-center justify-between rounded-2xl border border-slate-200 dark:border-slate-800 p-4">
            <span className="text-sm font-semibold">{bn ? 'ভাষা (Bangla / English)' : 'Interface Language'}</span>
            <button
              type="button"
              onClick={toggleLang}
              className="rounded-xl bg-emerald-500/15 px-3.5 py-1.5 text-xs font-bold text-emerald-600"
            >
              {profile.lang === 'bn' ? 'বাংলা (BN)' : 'English (EN)'}
            </button>
          </div>

          <div className="flex items-center justify-between rounded-2xl border border-slate-200 dark:border-slate-800 p-4">
            <span className="text-sm font-semibold">{bn ? 'বয়স গ্রুপ (লাইভ সেফটি)' : 'Age Group (Live Safety)'}</span>
            <select
              value={profile.ageGroup}
              onChange={(e) =>
                void updateProfile({ ageGroup: e.target.value as 'under18' | 'adult' })
              }
              className="rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 px-3 py-1.5 text-xs font-semibold"
            >
              <option value="adult">Adult (18+)</option>
              <option value="under18">Under 18</option>
            </select>
          </div>
        </div>

        <div className="flex flex-wrap gap-3 pt-2">
          <Link
            to="/free-test"
            className="rounded-xl border border-slate-300 dark:border-slate-700 px-4 py-2 text-xs font-semibold hover:bg-slate-100 dark:hover:bg-slate-800"
          >
            {t('retakePlacement')}
          </Link>
          <Link
            to="/pricing"
            className="rounded-xl bg-emerald-500 px-4 py-2 text-xs font-bold text-slate-950 hover:bg-emerald-400"
          >
            {bn ? 'প্ল্যান আপগ্রেড করুন' : 'Upgrade Plan'}
          </Link>
        </div>
      </div>

      <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 flex items-center gap-3 text-xs text-slate-500">
        <ShieldCheck className="h-5 w-5 text-emerald-600 shrink-0" />
        <span className="flex-1">
          {authUser ? (
            <>
              Signed in as <strong>{authUser.email}</strong> — your progress is
              saved to your account.
            </>
          ) : (
            <>
              Backend Mode:{' '}
              <strong>
                {isFirebaseLive
                  ? 'Live Firebase Auth + Firestore'
                  : 'Local Demo Mode (add VITE_FIREBASE_* in .env to connect live Firebase)'}
              </strong>
            </>
          )}
        </span>
        {authUser ? (
          <button
            type="button"
            onClick={() => void signOut()}
            className="shrink-0 rounded-full border border-slate-300 dark:border-slate-700 px-3 py-1.5 text-xs font-bold hover:bg-slate-100 dark:hover:bg-slate-800"
          >
            Sign out
          </button>
        ) : (
          <Link
            to="/account"
            className="shrink-0 rounded-full bg-slate-900 px-3 py-1.5 text-xs font-bold text-white dark:bg-white dark:text-slate-950"
          >
            Sign in
          </Link>
        )}
      </div>
    </div>
  );
};

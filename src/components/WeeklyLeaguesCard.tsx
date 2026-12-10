import React, { useState } from 'react';
import { Award, Shield, Sparkles, Trophy, Volume2 } from 'lucide-react';
import { playSuccessChime, playTapSound } from '../utils/soundEffects';
import { speakText } from '../utils/speech';

const DAILY_IDIOMS = [
  {
    idiom: 'A piece of cake',
    meaning: 'Something very easy to do.',
    example: 'After practicing all week, the speaking quiz was a piece of cake.',
  },
  {
    idiom: 'Hit the ground running',
    meaning: 'Start a new project or job with immediate energy and readiness.',
    example: 'With clear onboarding notes, our new designer hit the ground running.',
  },
  {
    idiom: 'Break the ice',
    meaning: 'Say or do something to make people feel comfortable in a new conversation.',
    example: 'Asking about weekend plans is a great way to break the ice.',
  },
];

export const GamificationHubCards: React.FC<{ xp: number; streak: number }> = ({
  xp,
  streak,
}) => {
  const [freezeActive, setFreezeActive] = useState(true);
  const [idiomIdx, setIdiomIdx] = useState(0);
  const [quizResult, setQuizResult] = useState<string | null>(null);

  const currentIdiom = DAILY_IDIOMS[idiomIdx];

  const tier =
    xp >= 600
      ? { name: 'Diamond League', color: 'text-cyan-400', next: 'Top Tier Unlocked!' }
      : xp >= 300
      ? { name: 'Gold League', color: 'text-amber-400', next: `${600 - xp} XP to Diamond` }
      : xp >= 120
      ? { name: 'Silver League', color: 'text-slate-300', next: `${300 - xp} XP to Gold` }
      : { name: 'Bronze League', color: 'text-amber-600', next: `${120 - xp} XP to Silver` };

  const leaderboard = [
    { rank: 1, name: 'Nadia R.', xp: Math.max(xp + 90, 260) },
    { rank: 2, name: 'You', xp, isUser: true },
    { rank: 3, name: 'Tariq H.', xp: Math.max(xp - 25, 40) },
    { rank: 4, name: 'Sadia K.', xp: Math.max(xp - 55, 20) },
  ].sort((a, b) => b.xp - a.xp);

  return (
    <div className="grid gap-4 lg:grid-cols-3">
      {/* Weekly League */}
      <div className="rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 space-y-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Trophy className={`h-5 w-5 ${tier.color}`} />
            <h3 className="font-bold text-slate-900 dark:text-white">{tier.name}</h3>
          </div>
          <span className="rounded-full bg-emerald-500/15 px-2.5 py-0.5 text-[11px] font-bold text-emerald-600">
            Top 5 Promote
          </span>
        </div>
        <p className="text-xs text-slate-500">{tier.next}</p>
        <div className="space-y-1.5">
          {leaderboard.map((row, idx) => (
            <div
              key={row.name}
              className={`flex items-center justify-between rounded-xl px-3 py-2 text-xs font-semibold ${
                row.isUser
                  ? 'bg-emerald-500/15 text-emerald-700 dark:text-emerald-300'
                  : 'bg-slate-50 dark:bg-slate-950/60 text-slate-700 dark:text-slate-300'
              }`}
            >
              <span>
                #{idx + 1} {row.name}
              </span>
              <span>{row.xp} XP</span>
            </div>
          ))}
        </div>
      </div>

      {/* Streak Freeze Shield */}
      <div className="rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 flex flex-col justify-between space-y-3">
        <div>
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Shield className="h-5 w-5 text-sky-600" />
              <h3 className="font-bold text-slate-900 dark:text-white">Streak Freeze Shield</h3>
            </div>
            <span
              className={`rounded-full px-2.5 py-0.5 text-[11px] font-bold ${
                freezeActive
                  ? 'bg-sky-500/15 text-sky-600'
                  : 'bg-slate-200 dark:bg-slate-800 text-slate-500'
              }`}
            >
              {freezeActive ? 'Armed' : 'Off'}
            </span>
          </div>
          <p className="mt-2 text-xs text-slate-600 dark:text-slate-400">
            Protects your <strong>{streak}-day streak</strong> automatically if you miss a busy day.
          </p>
        </div>
        <button
          type="button"
          onClick={() => {
            playTapSound();
            setFreezeActive((v) => !v);
          }}
          className="w-full rounded-xl border border-sky-500/40 bg-sky-500/10 py-2.5 text-xs font-bold text-sky-600 dark:text-sky-400 hover:bg-sky-500/20"
        >
          {freezeActive ? 'Shield Active (Tap to Toggle)' : 'Activate Streak Shield'}
        </button>
      </div>

      {/* Daily Idiom Card */}
      <div className="rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 space-y-3">
        <div className="flex items-center justify-between">
          <span className="inline-flex items-center gap-1 text-xs font-bold uppercase text-indigo-600">
            <Sparkles className="h-3.5 w-3.5" /> Daily Idiom
          </span>
          <button
            type="button"
            onClick={() => speakText(`${currentIdiom.idiom}. ${currentIdiom.example}`)}
            className="rounded-lg bg-indigo-500/15 p-1.5 text-indigo-600"
            aria-label="Listen to idiom"
          >
            <Volume2 className="h-3.5 w-3.5" />
          </button>
        </div>
        <h3 className="text-base font-extrabold text-slate-900 dark:text-white">
          “{currentIdiom.idiom}”
        </h3>
        <p className="text-xs text-slate-600 dark:text-slate-300">{currentIdiom.meaning}</p>
        <p className="text-xs italic text-slate-500">“{currentIdiom.example}”</p>
        <div className="flex items-center justify-between pt-1">
          <button
            type="button"
            onClick={() => {
              playSuccessChime();
              setQuizResult('Mastered! +5 XP');
            }}
            className="inline-flex items-center gap-1 rounded-lg bg-emerald-500 px-3 py-1.5 text-xs font-bold text-slate-950"
          >
            <Award className="h-3.5 w-3.5" />
            {quizResult ?? 'Got It'}
          </button>
          <button
            type="button"
            onClick={() => {
              playTapSound();
              setQuizResult(null);
              setIdiomIdx((i) => (i + 1) % DAILY_IDIOMS.length);
            }}
            className="text-xs font-semibold text-indigo-600 hover:underline"
          >
            Next Idiom →
          </button>
        </div>
      </div>
    </div>
  );
};

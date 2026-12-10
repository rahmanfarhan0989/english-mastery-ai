import React, { useState } from 'react';
import { Bot, Volume2 } from 'lucide-react';
import { playTapSound } from '../utils/soundEffects';
import { speakText } from '../utils/speech';

const BOT_LINES = [
  "Welcome back! Let's practice three quick sentences today.",
  'Mistakes are proof that you are learning. Keep speaking!',
  'Short daily sessions beat cramming. Five minutes right now counts!',
  'Your pronunciation gets sharper every single time you speak aloud.',
];

export const MasteryBot: React.FC<{ streak: number }> = ({ streak }) => {
  const [lineIndex, setLineIndex] = useState(0);
  const [bouncing, setBouncing] = useState(false);

  const handleTap = () => {
    playTapSound();
    setBouncing(true);
    window.setTimeout(() => setBouncing(false), 380);
    const next = (lineIndex + 1) % BOT_LINES.length;
    setLineIndex(next);
    speakText(BOT_LINES[next], 0.98);
  };

  return (
    <div className="rounded-3xl border border-indigo-500/30 bg-gradient-to-br from-indigo-500/10 via-white to-emerald-500/10 dark:from-indigo-500/15 dark:via-slate-900 dark:to-emerald-500/10 p-5 flex items-center justify-between gap-4">
      <div className="flex items-center gap-4">
        <button
          type="button"
          onClick={handleTap}
          aria-label="Tap Mastery Bot for voice encouragement"
          className={`flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-slate-900 dark:bg-white text-white dark:text-slate-950 shadow-lg shadow-amber-500/25 transition-transform hover:scale-105 active:scale-95 ${
            bouncing ? '-translate-y-1.5 scale-110' : ''
          }`}
        >
          <Bot className="h-7 w-7" />
        </button>
        <div>
          <div className="flex items-center gap-2">
            <span className="text-sm font-extrabold text-slate-900 dark:text-white">
              Mastery Bot
            </span>
            <span className="rounded-full bg-amber-500/15 px-2 py-0.5 text-[11px] font-bold text-amber-600 dark:text-amber-400">
              Day {streak} Streak
            </span>
          </div>
          <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">
            “{BOT_LINES[lineIndex]}”
          </p>
        </div>
      </div>
      <button
        type="button"
        onClick={handleTap}
        className="shrink-0 inline-flex items-center gap-1.5 rounded-xl bg-slate-900 dark:bg-white px-3.5 py-2 text-xs font-bold text-white dark:text-slate-950 hover:bg-slate-800 dark:hover:bg-slate-100"
      >
        <Volume2 className="h-3.5 w-3.5" />
        Talk
      </button>
    </div>
  );
};

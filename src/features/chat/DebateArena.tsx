import React, { useState } from 'react';
import { Swords, Volume2 } from 'lucide-react';
import { playSuccessChime, playTapSound } from '../../utils/soundEffects';
import { speakText } from '../../utils/speech';

const DEBATE_ARENA_TOPICS = [
  {
    id: 'deb-1',
    topic: 'Should AI tools be allowed in university exams?',
    aiSide: 'AI tools are calculators for the modern mind; universities should test reasoning, not memorization.',
    counterHint: 'Acknowledge AI productivity, then argue why unassisted foundational thinking still matters.',
  },
  {
    id: 'deb-2',
    topic: 'Is remote work better for career growth than office work?',
    aiSide: 'Remote work removes commute stress and unlocks global salaries regardless of city.',
    counterHint: 'Mention spontaneous mentorship, team bonding, and faster onboarding in physical offices.',
  },
  {
    id: 'deb-3',
    topic: 'Should public transport be 100% free in megacities?',
    aiSide: 'Free transit reduces traffic gridlock, cuts emissions, and helps low-income commuters immediately.',
    counterHint: 'Discuss maintenance budgets, overcrowding risks, and whether targeted subsidies work better.',
  },
];

export const DebateArena: React.FC = () => {
  const [idx, setIdx] = useState(0);
  const [argument, setArgument] = useState('');
  const [feedback, setFeedback] = useState<string | null>(null);

  const current = DEBATE_ARENA_TOPICS[idx];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const words = argument.trim().split(/\s+/).filter(Boolean).length;
    if (words < 6) {
      setFeedback('Write at least 6 words with one clear reason (e.g., "I see your point, however...").');
      return;
    }
    playSuccessChime();
    setFeedback(
      `Strong rebuttal (${words} words)! Using diplomatic hedging ("While that may be true, ...") boosts Band 7.5+ Coherence.`
    );
  };

  return (
    <div className="rounded-3xl border border-indigo-500/30 bg-indigo-500/5 p-6 space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <Swords className="h-5 w-5 text-indigo-600" />
          <h2 className="text-lg font-bold text-slate-900 dark:text-white">
            AI Debate Arena (IELTS Part 3 &amp; Critical Thinking)
          </h2>
        </div>
        <button
          type="button"
          onClick={() => {
            playTapSound();
            setIdx((i) => (i + 1) % DEBATE_ARENA_TOPICS.length);
            setArgument('');
            setFeedback(null);
          }}
          className="rounded-xl border border-indigo-500/40 px-3 py-1.5 text-xs font-bold text-indigo-600 dark:text-indigo-300"
        >
          Switch Topic →
        </button>
      </div>

      <div className="rounded-2xl bg-white dark:bg-slate-900 p-4 space-y-2">
        <p className="text-base font-bold text-slate-900 dark:text-white">{current.topic}</p>
        <div className="flex items-start justify-between gap-2 text-sm text-slate-600 dark:text-slate-300">
          <p>
            <strong className="text-indigo-600">AI Opponent:</strong> “{current.aiSide}”
          </p>
          <button
            type="button"
            onClick={() => speakText(current.aiSide)}
            className="shrink-0 rounded-lg bg-indigo-500/15 p-1.5 text-indigo-600"
          >
            <Volume2 className="h-4 w-4" />
          </button>
        </div>
        <p className="text-xs text-emerald-600 dark:text-emerald-400">
          <strong>Strategy Hint:</strong> {current.counterHint}
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-3">
        <textarea
          rows={3}
          value={argument}
          onChange={(e) => setArgument(e.target.value)}
          placeholder="Write your counter-argument using: 'While I understand that..., I believe...'"
          className="w-full rounded-2xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 p-3 text-sm"
        />
        <button
          type="submit"
          className="rounded-xl bg-slate-900 dark:bg-white px-4 py-2 text-sm font-bold text-white dark:text-slate-950 hover:bg-slate-800 dark:hover:bg-slate-100"
        >
          Submit Rebuttal
        </button>
      </form>

      {feedback && (
        <div className="rounded-xl bg-emerald-500/15 p-3 text-sm font-medium text-emerald-700 dark:text-emerald-300">
          {feedback}
        </div>
      )}
    </div>
  );
};

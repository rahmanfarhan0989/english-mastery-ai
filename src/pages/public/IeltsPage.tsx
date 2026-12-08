import React from 'react';
import { Link } from 'react-router-dom';
import { SeoHead } from '../../components/SeoHead';
import { useApp } from '../../context/AppContext';

export const IeltsPage: React.FC = () => {
  const { profile } = useApp();
  const bn = profile.lang === 'bn';

  const modules = [
    { name: 'Listening', format: '~30 min · 40 questions', practice: 'Section-wise drill & mock' },
    { name: 'Reading', format: '60 min · 40 questions', practice: 'Skimming, scanning, T/F/NG' },
    { name: 'Writing', format: '60 min · 2 tasks', practice: 'Template guide + AI feedback' },
    { name: 'Speaking', format: '11–14 min · 3 parts', practice: 'Cue card, timer, recording' },
  ];

  return (
    <div className="mx-auto max-w-5xl px-4 py-12 space-y-8">
      <SeoHead
        title="IELTS Preparation Bangladesh — Academic & General Training | English Mastery AI"
        description="8-week IELTS preparation roadmap for Bangladeshi candidates with original questions and estimated band feedback."
      />
      <div>
        <span className="rounded-full bg-amber-500/15 px-3 py-1 text-xs font-bold text-amber-500">
          Academic &amp; General Training · 8-Week Plan
        </span>
        <h1 className="mt-3 text-3xl font-extrabold text-slate-900 dark:text-white">
          {bn ? 'IELTS প্রস্তুতি (B2–C1)' : 'IELTS Preparation Bangladesh (B2–C1)'}
        </h1>
        <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">
          {bn
            ? 'বিঃদ্রঃ AI স্কোরকে সবসময় "Estimated Band" হিসেবে দেখানো হয় (অফিশিয়াল স্কোর নয়)। সকল প্রশ্ন আমাদের নিজস্ব তৈরি।'
            : 'Note: AI scores are always labeled "Estimated Band" (not an official IELTS score). All questions are 100% original.'}
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        {modules.map((m) => (
          <div
            key={m.name}
            className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5"
          >
            <h2 className="text-lg font-bold text-slate-900 dark:text-white">{m.name}</h2>
            <p className="mt-1 text-xs font-semibold text-emerald-500">{m.format}</p>
            <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">{m.practice}</p>
          </div>
        ))}
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5">
          <h3 className="font-bold text-slate-900 dark:text-white">Sample Speaking Cue Card</h3>
          <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">
            Describe a skill you would like to learn. Say what it is, why you want it, how you would learn it, and how it would help you.
          </p>
        </div>
        <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5">
          <h3 className="font-bold text-slate-900 dark:text-white">Sample Writing Task 2</h3>
          <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">
            Some people believe online learning is better than classroom learning. To what extent do you agree or disagree?
          </p>
        </div>
      </div>

      <div>
        <Link
          to="/ielts-drills"
          className="inline-flex items-center gap-2 rounded-xl bg-emerald-500 px-5 py-3 text-sm font-bold text-slate-950 hover:bg-emerald-400"
        >
          {bn ? 'ইন্টারেক্টিভ IELTS হাব খুলুন →' : 'Open Interactive IELTS Hub →'}
        </Link>
      </div>
    </div>
  );
};

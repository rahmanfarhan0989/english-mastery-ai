import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { BookOpen, CheckCircle2, Search } from 'lucide-react';
import { STORIES_40, type StoryDifficulty } from '../../data/stories40';
import {
  countCompletedSections,
  getOverallStoryProgress,
  isStoryComplete,
  loadAllStoriesProgress,
} from '../../utils/storyProgress';

const LEVELS: Array<'All' | StoryDifficulty> = [
  'All',
  'Beginner',
  'Beginner to Elementary',
  'Elementary',
  'Elementary to Intermediate',
];

export const AppStoriesPage: React.FC = () => {
  const [level, setLevel] = useState<'All' | StoryDifficulty>('All');
  const [query, setQuery] = useState('');

  const allProgress = useMemo(() => loadAllStoriesProgress(), []);
  const overall = getOverallStoryProgress(allProgress, STORIES_40.length);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return STORIES_40.filter((s) => {
      const levelOk = level === 'All' || s.difficulty === level;
      const queryOk = !q || s.title.toLowerCase().includes(q) || String(s.id) === q;
      return levelOk && queryOk;
    });
  }, [level, query]);

  return (
    <div className="space-y-6 pb-24">
      <div className="rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-500/15 px-3 py-1 text-xs font-bold text-emerald-500">
              <BookOpen className="h-3.5 w-3.5" /> 40-Story Complete English System
            </span>
            <h1 className="mt-2 text-2xl font-extrabold text-slate-900 dark:text-white">
              40 Stories Based Learning Roadmap
            </h1>
            <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
              Each story is an independent 7-section lesson: Reading, Grammar, Vocabulary, Comprehension, Speaking, Writing &amp; 60-Mark Mock Test.
            </p>
          </div>
          <div className="text-right">
            <div className="text-2xl font-extrabold text-emerald-500">
              {overall.completedStories} / {overall.total}
            </div>
            <div className="text-xs text-slate-500">Stories Completed ({overall.pct}%)</div>
          </div>
        </div>

        <div className="h-2.5 w-full overflow-hidden rounded-full bg-slate-200 dark:bg-slate-800">
          <div className="h-full bg-emerald-500 transition-all" style={{ width: `${overall.pct}%` }} />
        </div>

        <div className="flex flex-col sm:flex-row gap-3">
          <div className="relative flex-1">
            <Search className="absolute left-3.5 top-3 h-4 w-4 text-slate-400" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search story # or title (e.g., Wolf, Crow, Dreams)..."
              className="w-full rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 pl-10 pr-4 py-2 text-sm"
            />
          </div>
          <div className="flex flex-wrap gap-1.5">
            {LEVELS.map((lv) => (
              <button
                key={lv}
                type="button"
                onClick={() => setLevel(lv)}
                className={`rounded-xl px-3 py-1.5 text-xs font-bold ${
                  level === lv
                    ? 'bg-emerald-500 text-slate-950'
                    : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300'
                }`}
              >
                {lv}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {filtered.map((s) => {
          const entry = allProgress[s.id];
          const doneCount = countCompletedSections(entry);
          const complete = isStoryComplete(entry);
          return (
            <Link
              key={s.id}
              to={`/app/stories/${s.id}`}
              className="group rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 flex flex-col justify-between transition hover:border-emerald-500"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="rounded-lg bg-indigo-500/15 px-2.5 py-0.5 text-[11px] font-bold text-indigo-400">
                    #{s.id} • {s.difficulty}
                  </span>
                  {complete ? (
                    <span className="inline-flex items-center gap-1 text-xs font-bold text-emerald-500">
                      <CheckCircle2 className="h-4 w-4" /> Complete
                    </span>
                  ) : (
                    <span className="text-xs font-semibold text-slate-500">{doneCount}/7</span>
                  )}
                </div>
                <h2 className="mt-3 text-base font-bold text-slate-900 group-hover:text-emerald-500 dark:text-white">
                  {s.title}
                </h2>
                <p className="mt-1 text-xs text-slate-500 dark:text-slate-400 line-clamp-2">
                  {s.paragraphs[0]}
                </p>
              </div>
              <div className="mt-4 text-xs font-bold text-emerald-600 dark:text-emerald-400">
                Open 7-Section Lesson →
              </div>
            </Link>
          );
        })}
      </div>
    </div>
  );
};

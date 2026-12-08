import React, { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Bookmark,
  BookOpen,
  CheckCircle2,
  Flame,
  Lock,
  PlayCircle,
  Plus,
  RefreshCw,
  Search,
  Target,
  Trash2,
  Zap,
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { ALL_LESSONS } from '../../data/curriculum';
import {
  addWordBankEntry,
  buildPathProgress,
  continueLesson,
  filterLessons,
  LESSON_SKILLS,
  levelForStage,
  MY_LEARNING_STORAGE_KEY,
  parseMyLearningState,
  skillForLesson,
  toggleSavedLesson,
  type LessonSkill,
  type MyLearningState,
} from '../../data/myLearning';
import { getDueSrsItems } from '../../utils/srs';
import type { CefrLevel } from '../../types/domain';

const LEVELS: Array<CefrLevel | 'all'> = ['all', 'A0-A1', 'A2', 'B1', 'B2'];
const DAILY_GOALS = [10, 20, 30, 45];

const cardClass =
  'rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6';
const chipClass = (active: boolean) =>
  `rounded-full px-3 py-1.5 text-xs font-bold transition ${
    active
      ? 'bg-emerald-500 text-slate-950'
      : 'border border-slate-300 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:border-emerald-500'
  }`;

export const AppMyLearningPage: React.FC = () => {
  const { profile, progress, srsQueue, updateProfile } = useApp();
  const [state, setState] = useState<MyLearningState>(() =>
    parseMyLearningState(
      typeof window === 'undefined' ? null : window.localStorage.getItem(MY_LEARNING_STORAGE_KEY),
    ),
  );
  const [query, setQuery] = useState('');
  const [level, setLevel] = useState<CefrLevel | 'all'>('all');
  const [skill, setSkill] = useState<LessonSkill | 'all'>('all');
  const [savedOnly, setSavedOnly] = useState(false);
  const [newWord, setNewWord] = useState('');
  const [newNote, setNewNote] = useState('');

  useEffect(() => {
    window.localStorage.setItem(MY_LEARNING_STORAGE_KEY, JSON.stringify(state));
  }, [state]);

  const dueSrs = getDueSrsItems(srsQueue);
  const completedCount = ALL_LESSONS.filter((lesson) => progress[lesson.id]?.completed).length;
  const nextLesson = continueLesson(ALL_LESSONS, progress, state.lastLessonId);
  const paths = useMemo(() => buildPathProgress(ALL_LESSONS, progress), [progress]);
  const library = useMemo(
    () =>
      filterLessons(ALL_LESSONS, {
        query,
        level,
        skill,
        savedOnly,
        savedLessonIds: state.savedLessonIds,
      }),
    [level, query, savedOnly, skill, state.savedLessonIds],
  );
  const knownWords = state.wordBank.filter((entry) => entry.known).length;

  const openLesson = (lessonId: string) => {
    setState((current) => ({
      ...current,
      lastLessonId: lessonId,
      lastStudiedAt: new Date().toISOString(),
    }));
  };

  const submitWord = (event: React.FormEvent) => {
    event.preventDefault();
    setState((current) => addWordBankEntry(current, newWord, newNote));
    setNewWord('');
    setNewNote('');
  };

  return (
    <div className="space-y-6">
      <header className={cardClass}>
        <p className="text-xs font-bold uppercase tracking-wider text-emerald-500">
          My Learning • Basic to expert, step by step
        </p>
        <div className="mt-2 flex flex-wrap items-end justify-between gap-4">
          <div>
            <h1 className="text-3xl font-extrabold text-slate-900 dark:text-white">
              Your learning home base
            </h1>
            <p className="mt-2 max-w-2xl text-sm text-slate-500 dark:text-slate-400">
              Continue where you left off, choose lessons by level and skill, save what matters,
              and build your own Word Bank. Your personal lists stay saved on this device.
            </p>
          </div>
          <div className="flex gap-3 text-center">
            <div className="rounded-2xl bg-emerald-500/10 px-4 py-3">
              <p className="text-lg font-extrabold text-emerald-500">{profile.level}</p>
              <p className="text-[11px] text-slate-500">Current level</p>
            </div>
            <div className="rounded-2xl bg-amber-500/10 px-4 py-3">
              <p className="flex items-center gap-1 text-lg font-extrabold text-amber-500">
                <Flame className="h-5 w-5" /> {profile.streak}
              </p>
              <p className="text-[11px] text-slate-500">Day streak</p>
            </div>
            <div className="rounded-2xl bg-indigo-500/10 px-4 py-3">
              <p className="flex items-center gap-1 text-lg font-extrabold text-indigo-500">
                <Zap className="h-5 w-5" /> {profile.xp}
              </p>
              <p className="text-[11px] text-slate-500">XP</p>
            </div>
          </div>
        </div>

        <div className="mt-5 flex flex-wrap items-center gap-2">
          <span className="inline-flex items-center gap-1 text-xs font-bold text-slate-500">
            <Target className="h-4 w-4 text-emerald-500" /> Daily goal
          </span>
          {DAILY_GOALS.map((minutes) => (
            <button
              key={minutes}
              type="button"
              onClick={() => void updateProfile({ dailyGoalMin: minutes })}
              className={chipClass(profile.dailyGoalMin === minutes)}
            >
              {minutes} min
            </button>
          ))}
          <span className="text-xs text-slate-500">
            {completedCount}/{ALL_LESSONS.length} core lessons completed
          </span>
        </div>
      </header>

      <section className="grid gap-6 md:grid-cols-2">
        <div className={cardClass}>
          <p className="inline-flex items-center gap-2 text-xs font-bold uppercase text-emerald-500">
            <PlayCircle className="h-4 w-4" /> Continue where you left off
          </p>
          {nextLesson ? (
            <>
              <h2 className="mt-2 text-xl font-extrabold text-slate-900 dark:text-white">
                {nextLesson.titleEn}
              </h2>
              <p className="mt-1 text-sm text-slate-500">
                {levelForStage(nextLesson.courseId)} • {skillForLesson(nextLesson)} •{' '}
                {nextLesson.durationMin} min • Lesson #{nextLesson.order}
              </p>
              <p className="mt-3 text-sm text-slate-600 dark:text-slate-300">
                {nextLesson.stages.explanation.whenToUseEn}
              </p>
              <Link
                to={`/lesson/${nextLesson.id}`}
                onClick={() => openLesson(nextLesson.id)}
                className="mt-5 inline-flex items-center gap-2 rounded-xl bg-emerald-500 px-5 py-3 text-sm font-bold text-slate-950 hover:bg-emerald-400"
              >
                Continue lesson <ArrowRight className="h-4 w-4" />
              </Link>
            </>
          ) : (
            <p className="mt-3 text-sm text-slate-500">Core lessons are complete. Review and keep speaking.</p>
          )}
        </div>

        <div className={cardClass}>
          <p className="inline-flex items-center gap-2 text-xs font-bold uppercase text-amber-500">
            <RefreshCw className="h-4 w-4" /> Review due
          </p>
          <h2 className="mt-2 text-xl font-extrabold text-slate-900 dark:text-white">
            {dueSrs.length > 0 ? `${dueSrs.length} items due for review` : 'All caught up on review'}
          </h2>
          <p className="mt-2 text-sm text-slate-500">
            Short, spaced review helps words and patterns stay in memory. Review before adding
            too many new lessons.
          </p>
          <div className="mt-5 flex flex-wrap gap-3">
            <Link
              to="/practice"
              className="inline-flex items-center gap-2 rounded-xl border border-slate-300 dark:border-slate-700 px-5 py-3 text-sm font-bold hover:border-emerald-500"
            >
              Open practice <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              to="/expert-roadmap"
              className="inline-flex items-center gap-2 rounded-xl border border-slate-300 dark:border-slate-700 px-5 py-3 text-sm font-bold hover:border-emerald-500"
            >
              Expert Roadmap
            </Link>
          </div>
        </div>
      </section>

      <section className={cardClass}>
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <h2 className="text-xl font-extrabold text-slate-900 dark:text-white">Your level path</h2>
            <p className="mt-1 text-sm text-slate-500">
              Finish one level step by step, then move to the next. IELTS is a separate specialist path.
            </p>
          </div>
          <Link to="/ielts-drills" className="text-sm font-bold text-emerald-500 hover:underline">
            Open IELTS drills
          </Link>
        </div>
        <div className="mt-5 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
          {paths.map((path) => (
            <div
              key={path.stageId}
              className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950/60 p-4"
            >
              <p className="text-xs font-bold uppercase text-emerald-500">{path.level}</p>
              <h3 className="mt-1 font-extrabold text-slate-900 dark:text-white">{path.title}</h3>
              <p className="mt-1 min-h-10 text-xs text-slate-500">{path.goal}</p>
              <div className="mt-3 h-2 overflow-hidden rounded-full bg-slate-200 dark:bg-slate-800">
                <div className="h-full rounded-full bg-emerald-500" style={{ width: `${path.percent}%` }} />
              </div>
              <p className="mt-2 text-xs font-semibold text-slate-500">
                {path.completed}/{path.total} completed • {path.percent}%
              </p>
              {path.nextLesson && (
                <Link
                  to={`/lesson/${path.nextLesson.id}`}
                  onClick={() => openLesson(path.nextLesson!.id)}
                  className="mt-3 inline-flex items-center gap-1 text-xs font-bold text-emerald-500 hover:underline"
                >
                  Next: {path.nextLesson.titleEn} <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              )}
            </div>
          ))}
        </div>
      </section>

      <section className={cardClass}>
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <h2 className="text-xl font-extrabold text-slate-900 dark:text-white">Lesson Library</h2>
            <p className="mt-1 text-sm text-slate-500">
              Search by topic, or filter by level and skill. Save lessons to build your own study list.
            </p>
          </div>
          <p className="text-xs font-bold text-slate-500">{library.length} lessons shown</p>
        </div>

        <div className="mt-5 grid gap-3 lg:grid-cols-[1fr_auto_auto]">
          <label className="flex items-center gap-2 rounded-xl border border-slate-300 dark:border-slate-700 px-3 py-2">
            <Search className="h-4 w-4 text-slate-400" />
            <input
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Search lessons, grammar, topics..."
              className="w-full bg-transparent text-sm outline-none"
            />
          </label>
          <select
            value={skill}
            onChange={(event) => setSkill(event.target.value as LessonSkill | 'all')}
            className="rounded-xl border border-slate-300 dark:border-slate-700 bg-transparent px-3 py-2 text-sm font-semibold"
            aria-label="Filter by skill"
          >
            <option value="all">All skills</option>
            {LESSON_SKILLS.map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </select>
          <button
            type="button"
            onClick={() => setSavedOnly((value) => !value)}
            className={chipClass(savedOnly)}
          >
            Saved only ({state.savedLessonIds.length})
          </button>
        </div>

        <div className="mt-3 flex flex-wrap gap-2">
          {LEVELS.map((item) => (
            <button
              key={item}
              type="button"
              onClick={() => setLevel(item)}
              className={chipClass(level === item)}
            >
              {item === 'all' ? 'All levels' : item}
            </button>
          ))}
        </div>

        {library.length === 0 ? (
          <p className="mt-6 rounded-2xl bg-slate-100 dark:bg-slate-800 p-4 text-sm text-slate-500">
            No lessons match this filter yet. Clear the search or save a lesson first.
          </p>
        ) : (
          <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {library.map((lesson) => {
              const lessonProgress = progress[lesson.id];
              const unlocked = Boolean(lessonProgress?.unlocked);
              const completed = Boolean(lessonProgress?.completed);
              const saved = state.savedLessonIds.includes(lesson.id);
              const keyPhrase = lesson.stages.examples.items[0]?.en;
              return (
                <article
                  key={lesson.id}
                  className="flex flex-col rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950/60 p-4"
                >
                  <div className="flex items-start justify-between gap-3">
                    <p className="text-[11px] font-bold uppercase text-emerald-500">
                      {levelForStage(lesson.courseId)} • {skillForLesson(lesson)}
                    </p>
                    <button
                      type="button"
                      aria-label={saved ? `Remove ${lesson.titleEn} from saved lessons` : `Save ${lesson.titleEn}`}
                      onClick={() => setState((current) => toggleSavedLesson(current, lesson.id))}
                      className={`rounded-lg p-1.5 ${saved ? 'bg-emerald-500 text-slate-950' : 'text-slate-400 hover:text-emerald-500'}`}
                    >
                      <Bookmark className="h-4 w-4" />
                    </button>
                  </div>
                  <h3 className="mt-2 font-extrabold text-slate-900 dark:text-white">{lesson.titleEn}</h3>
                  <p className="mt-1 line-clamp-2 text-xs text-slate-500">
                    {lesson.stages.explanation.whenToUseEn}
                  </p>
                  <p className="mt-3 text-[11px] font-semibold text-slate-500">
                    {lesson.durationMin} min
                    {lessonProgress?.bestScore ? ` • Best ${lessonProgress.bestScore}%` : ''}
                    {completed ? ' • Completed' : unlocked ? ' • Ready' : ' • Locked'}
                  </p>
                  <div className="mt-auto flex flex-wrap gap-2 pt-4">
                    {unlocked ? (
                      <Link
                        to={`/lesson/${lesson.id}`}
                        onClick={() => openLesson(lesson.id)}
                        className="inline-flex items-center gap-1 rounded-lg bg-emerald-500 px-3 py-2 text-xs font-bold text-slate-950"
                      >
                        {completed ? <CheckCircle2 className="h-3.5 w-3.5" /> : <PlayCircle className="h-3.5 w-3.5" />}
                        {completed ? 'Review' : 'Study'}
                      </Link>
                    ) : (
                      <span className="inline-flex items-center gap-1 rounded-lg bg-slate-200 dark:bg-slate-800 px-3 py-2 text-xs font-bold text-slate-500">
                        <Lock className="h-3.5 w-3.5" /> Score 70% before
                      </span>
                    )}
                    {keyPhrase && (
                      <button
                        type="button"
                        onClick={() =>
                          setState((current) =>
                            addWordBankEntry(current, keyPhrase, `From: ${lesson.titleEn}`, lesson.id),
                          )
                        }
                        className="rounded-lg border border-slate-300 dark:border-slate-700 px-3 py-2 text-xs font-bold hover:border-emerald-500"
                      >
                        Save key phrase
                      </button>
                    )}
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </section>

      <section className="grid gap-6 lg:grid-cols-2">
        <div className={cardClass}>
          <h2 className="text-xl font-extrabold text-slate-900 dark:text-white">My Word Bank</h2>
          <p className="mt-1 text-sm text-slate-500">
            Save words and phrases from lessons, or add your own. Mark them known after you use them
            in your own sentence. {knownWords}/{state.wordBank.length} known.
          </p>
          <form onSubmit={submitWord} className="mt-4 grid gap-2 sm:grid-cols-[1fr_1fr_auto]">
            <input
              value={newWord}
              onChange={(event) => setNewWord(event.target.value)}
              placeholder="Word or phrase"
              className="rounded-xl border border-slate-300 dark:border-slate-700 bg-transparent px-3 py-2 text-sm outline-none focus:border-emerald-500"
            />
            <input
              value={newNote}
              onChange={(event) => setNewNote(event.target.value)}
              placeholder="Meaning or your example"
              className="rounded-xl border border-slate-300 dark:border-slate-700 bg-transparent px-3 py-2 text-sm outline-none focus:border-emerald-500"
            />
            <button
              type="submit"
              className="inline-flex items-center justify-center gap-1 rounded-xl bg-emerald-500 px-4 py-2 text-sm font-bold text-slate-950"
            >
              <Plus className="h-4 w-4" /> Add
            </button>
          </form>

          {state.wordBank.length === 0 ? (
            <p className="mt-5 rounded-2xl bg-slate-100 dark:bg-slate-800 p-4 text-sm text-slate-500">
              Your Word Bank is empty. Save a key phrase from the Lesson Library to start.
            </p>
          ) : (
            <ul className="mt-5 space-y-2">
              {state.wordBank.map((entry) => (
                <li
                  key={entry.id}
                  className="flex items-start gap-3 rounded-2xl border border-slate-200 dark:border-slate-800 p-3"
                >
                  <input
                    type="checkbox"
                    checked={entry.known}
                    aria-label={`Mark ${entry.word} as known`}
                    onChange={() =>
                      setState((current) => ({
                        ...current,
                        wordBank: current.wordBank.map((item) =>
                          item.id === entry.id ? { ...item, known: !item.known } : item,
                        ),
                      }))
                    }
                    className="mt-1 h-4 w-4 accent-emerald-500"
                  />
                  <div className="min-w-0 flex-1">
                    <p className={`text-sm font-bold ${entry.known ? 'text-slate-400 line-through' : 'text-slate-900 dark:text-white'}`}>
                      {entry.word}
                    </p>
                    {entry.note && <p className="text-xs text-slate-500">{entry.note}</p>}
                  </div>
                  <button
                    type="button"
                    aria-label={`Delete ${entry.word}`}
                    onClick={() =>
                      setState((current) => ({
                        ...current,
                        wordBank: current.wordBank.filter((item) => item.id !== entry.id),
                      }))
                    }
                    className="rounded-lg p-1.5 text-slate-400 hover:text-red-500"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>

        <div className={cardClass}>
          <h2 className="flex items-center gap-2 text-xl font-extrabold text-slate-900 dark:text-white">
            <BookOpen className="h-5 w-5 text-emerald-500" /> Study tools
          </h2>
          <p className="mt-1 text-sm text-slate-500">
            Use one tool at a time: learn, practise, review, then check your level again.
          </p>
          <div className="mt-5 grid gap-3 sm:grid-cols-2">
            {[
              { to: '/basic-training', title: 'Grammar & Basics', detail: 'Step-by-step foundations' },
              { to: '/practice', title: 'Speaking Practice', detail: 'Chat coach and review drills' },
              { to: '/read-listen', title: 'Read & Listen', detail: 'Audio, speed and dictionary' },
              { to: '/stories', title: '40 Stories', detail: 'Reading, vocabulary and writing' },
              { to: '/free-test', title: 'Level Check', detail: 'Placement and progress check' },
              { to: '/expert-roadmap', title: 'Expert Roadmap', detail: 'Mastery gates and error log' },
            ].map((tool) => (
              <Link
                key={tool.to}
                to={tool.to}
                className="rounded-2xl border border-slate-200 dark:border-slate-800 p-4 transition hover:border-emerald-500"
              >
                <p className="text-sm font-extrabold text-slate-900 dark:text-white">{tool.title}</p>
                <p className="mt-1 text-xs text-slate-500">{tool.detail}</p>
              </Link>
            ))}
          </div>
          <p className="mt-5 text-xs text-slate-500">
            Saved lessons and Word Bank entries are personal study lists on this device, not
            certificates or guaranteed exam scores.
          </p>
        </div>
      </section>
    </div>
  );
};

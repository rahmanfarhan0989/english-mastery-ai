import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  BookOpen,
  CheckCircle2,
  ClipboardCheck,
  GraduationCap,
  MessageCircle,
  NotebookPen,
  RefreshCw,
  Target,
  Trash2,
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { ALL_LESSONS } from '../../data/curriculum';
import {
  buildDailyMission,
  EXPERT_ROADMAP_LEVELS,
  parseErrorLog,
  roadmapLevelForProfile,
  type ErrorLogEntry,
  type RoadmapLevelId,
} from '../../data/expertRoadmap';
import { getDueSrsItems } from '../../utils/srs';

const GATES_KEY = 'em_expert_roadmap_gates_v1';
const ERRORS_KEY = 'em_expert_error_log_v1';

function loadRecord(key: string): Record<string, boolean> {
  try {
    const raw = window.localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as Record<string, boolean>) : {};
  } catch {
    return {};
  }
}

function save(key: string, value: unknown) {
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Storage can be unavailable in private mode; the page still works for the session.
  }
}

const ENTRY_POINTS = [
  {
    title: 'Grammar & Lessons',
    detail: 'Learn the rule, see examples, then pass the quiz.',
    href: '/app/learn',
    icon: BookOpen,
  },
  {
    title: 'Vocabulary Review',
    detail: 'Bring back missed items before you forget them.',
    href: '/app/practice',
    icon: RefreshCw,
  },
  {
    title: 'Communication',
    detail: 'Answer real questions and fix one error at a time.',
    href: '/app/practice',
    icon: MessageCircle,
  },
  {
    title: 'IELTS Skills',
    detail: 'Practise Listening, Reading, Writing, and Speaking separately.',
    href: '/app/ielts',
    icon: GraduationCap,
  },
];

export const AppExpertRoadmapPage: React.FC = () => {
  const { profile, progress, srsQueue } = useApp();
  const currentLevel = roadmapLevelForProfile(profile.level);
  const [selectedLevel, setSelectedLevel] = useState<RoadmapLevelId>(currentLevel);
  const [checkedGates, setCheckedGates] = useState<Record<string, boolean>>(() =>
    loadRecord(GATES_KEY)
  );
  const [errors, setErrors] = useState<ErrorLogEntry[]>(() => {
    try {
      return parseErrorLog(window.localStorage.getItem(ERRORS_KEY));
    } catch {
      return [];
    }
  });
  const [mistake, setMistake] = useState('');
  const [correction, setCorrection] = useState('');
  const [skill, setSkill] = useState<ErrorLogEntry['skill']>('Grammar');

  const level = EXPERT_ROADMAP_LEVELS.find((item) => item.id === selectedLevel) ?? EXPERT_ROADMAP_LEVELS[0];
  const totalGates = EXPERT_ROADMAP_LEVELS.reduce((sum, item) => sum + item.gates.length, 0);
  const completedGates = EXPERT_ROADMAP_LEVELS.flatMap((item) => item.gates).filter(
    (gate) => checkedGates[gate.id]
  ).length;
  const dueReviews = getDueSrsItems(srsQueue).length;
  const nextLesson =
    ALL_LESSONS.find((lesson) => progress[lesson.id]?.unlocked && !progress[lesson.id]?.completed) ??
    ALL_LESSONS[0];

  const mission = useMemo(
    () =>
      buildDailyMission({
        placementDone: profile.placementDone,
        dueReviews,
        nextLessonTitle: nextLesson?.titleEn,
        completedGates,
        totalGates,
      }),
    [completedGates, dueReviews, nextLesson, profile.placementDone, totalGates]
  );
  const missionMinutes = mission.reduce((sum, item) => sum + item.minutes, 0);
  const unreviewedErrors = errors.filter((entry) => !entry.reviewed).length;

  const toggleGate = (id: string) => {
    setCheckedGates((prev) => {
      const next = { ...prev, [id]: !prev[id] };
      save(GATES_KEY, next);
      return next;
    });
  };

  const updateErrors = (next: ErrorLogEntry[]) => {
    setErrors(next);
    save(ERRORS_KEY, next);
  };

  const addError = () => {
    if (!mistake.trim() || !correction.trim()) return;
    updateErrors([
      {
        id: `${Date.now()}`,
        mistake: mistake.trim(),
        correction: correction.trim(),
        skill,
        reviewed: false,
        createdAt: new Date().toISOString(),
      },
      ...errors,
    ]);
    setMistake('');
    setCorrection('');
  };

  return (
    <div className="space-y-6 pb-24">
      <section className="rounded-3xl border border-emerald-500/30 bg-emerald-500/10 p-6">
        <p className="text-xs font-bold uppercase tracking-wider text-emerald-600 dark:text-emerald-300">
          Basic → Expert • Step by step
        </p>
        <div className="mt-2 flex flex-wrap items-end justify-between gap-4">
          <div className="max-w-2xl">
            <h1 className="text-3xl font-extrabold text-slate-900 dark:text-white">Expert Roadmap</h1>
            <p className="mt-2 text-sm leading-6 text-slate-600 dark:text-slate-300">
              One clear answer to four questions: What is my level? What do I do today? What must I
              master next? Where do I review my mistakes?
            </p>
          </div>
          <div className="rounded-2xl bg-white/80 px-5 py-4 text-center dark:bg-slate-900/80">
            <p className="text-2xl font-extrabold text-emerald-500">
              {completedGates}/{totalGates}
            </p>
            <p className="text-xs font-semibold text-slate-500">Mastery gates checked</p>
          </div>
        </div>
        <div className="mt-5 flex flex-wrap gap-3 text-sm">
          <span className="rounded-xl bg-white px-3 py-2 font-bold dark:bg-slate-900">
            Your level: {profile.placementDone ? profile.level : 'Not tested yet'}
          </span>
          <span className="rounded-xl bg-white px-3 py-2 font-bold dark:bg-slate-900">
            Due reviews: {dueReviews}
          </span>
          <span className="rounded-xl bg-white px-3 py-2 font-bold dark:bg-slate-900">
            Errors to review: {unreviewedErrors}
          </span>
          {!profile.placementDone && (
            <Link
              to="/free-test"
              className="inline-flex items-center gap-2 rounded-xl bg-emerald-500 px-4 py-2 font-bold text-slate-950 hover:bg-emerald-400"
            >
              Start with placement test <ArrowRight className="h-4 w-4" />
            </Link>
          )}
        </div>
      </section>

      <section className="rounded-3xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <p className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-indigo-500">
              <Target className="h-4 w-4" /> Today’s mission
            </p>
            <h2 className="mt-1 text-xl font-extrabold text-slate-900 dark:text-white">
              Do these in order — about {missionMinutes} minutes
            </h2>
          </div>
          <p className="max-w-sm text-xs leading-5 text-slate-500 dark:text-slate-400">
            Short daily retrieval and speaking practice beat one long session once a week.
          </p>
        </div>
        <ol className="mt-5 grid gap-3 md:grid-cols-2">
          {mission.map((item, index) => (
            <li key={`${item.title}-${index}`}>
              <Link
                to={item.href}
                className="flex h-full gap-3 rounded-2xl border border-slate-200 p-4 transition hover:border-emerald-500 dark:border-slate-800"
              >
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-emerald-500 font-extrabold text-slate-950">
                  {index + 1}
                </span>
                <span>
                  <span className="block font-bold text-slate-900 dark:text-white">
                    {item.title} <span className="text-xs text-emerald-500">• {item.minutes} min</span>
                  </span>
                  <span className="mt-1 block text-sm leading-5 text-slate-500 dark:text-slate-400">
                    {item.detail}
                  </span>
                </span>
              </Link>
            </li>
          ))}
        </ol>
      </section>

      <section id="mastery-gates" className="scroll-mt-24 rounded-3xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
        <p className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-emerald-500">
          <ClipboardCheck className="h-4 w-4" /> A1–C1 mastery gates
        </p>
        <h2 className="mt-1 text-xl font-extrabold text-slate-900 dark:text-white">
          Do not just finish lessons. Prove the skill.
        </h2>
        <div className="mt-5 flex flex-wrap gap-2" role="tablist" aria-label="CEFR levels">
          {EXPERT_ROADMAP_LEVELS.map((item) => (
            <button
              key={item.id}
              type="button"
              role="tab"
              aria-selected={selectedLevel === item.id}
              onClick={() => setSelectedLevel(item.id)}
              className={`rounded-xl px-4 py-2 text-sm font-extrabold transition ${
                selectedLevel === item.id
                  ? 'bg-emerald-500 text-slate-950'
                  : 'bg-slate-100 text-slate-700 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-200'
              }`}
            >
              {item.id}
              {item.id === currentLevel ? ' • You' : ''}
            </button>
          ))}
        </div>

        <div className="mt-5 rounded-2xl bg-slate-50 p-5 dark:bg-slate-950/60">
          <h3 className="text-lg font-extrabold text-slate-900 dark:text-white">
            {level.id} — {level.title}
          </h3>
          <p className="mt-1 text-sm font-semibold text-emerald-600 dark:text-emerald-300">{level.focus}</p>
          <p className="mt-2 text-sm leading-6 text-slate-600 dark:text-slate-300">
            <strong>Can-do:</strong> {level.canDo}
          </p>
        </div>

        <div className="mt-4 grid gap-3 md:grid-cols-2">
          {level.gates.map((gate) => {
            const checked = !!checkedGates[gate.id];
            return (
              <label
                key={gate.id}
                className={`flex cursor-pointer gap-3 rounded-2xl border p-4 transition ${
                  checked
                    ? 'border-emerald-500 bg-emerald-500/10'
                    : 'border-slate-200 hover:border-emerald-400 dark:border-slate-800'
                }`}
              >
                <input
                  type="checkbox"
                  checked={checked}
                  onChange={() => toggleGate(gate.id)}
                  className="mt-1 h-5 w-5 accent-emerald-500"
                />
                <span>
                  <span className="flex items-center gap-2 font-bold text-slate-900 dark:text-white">
                    {gate.label}
                    {checked && <CheckCircle2 className="h-4 w-4 text-emerald-500" />}
                  </span>
                  <span className="mt-1 block text-sm leading-5 text-slate-500 dark:text-slate-400">
                    {gate.check}
                  </span>
                </span>
              </label>
            );
          })}
        </div>
        <p className="mt-4 rounded-xl bg-amber-500/10 p-3 text-sm font-semibold text-amber-700 dark:text-amber-300">
          {level.nextStep}
        </p>
      </section>

      <section className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {ENTRY_POINTS.map((entry) => {
          const Icon = entry.icon;
          return (
            <Link
              key={entry.title}
              to={entry.href}
              className="rounded-2xl border border-slate-200 bg-white p-5 transition hover:border-emerald-500 dark:border-slate-800 dark:bg-slate-900"
            >
              <Icon className="h-6 w-6 text-emerald-500" />
              <h3 className="mt-3 font-extrabold text-slate-900 dark:text-white">{entry.title}</h3>
              <p className="mt-1 text-sm leading-5 text-slate-500 dark:text-slate-400">{entry.detail}</p>
              <span className="mt-3 inline-flex items-center gap-1 text-sm font-bold text-emerald-600 dark:text-emerald-300">
                Open <ArrowRight className="h-4 w-4" />
              </span>
            </Link>
          );
        })}
      </section>

      <section className="rounded-3xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
        <p className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-rose-500">
          <NotebookPen className="h-4 w-4" /> Personal error log
        </p>
        <h2 className="mt-1 text-xl font-extrabold text-slate-900 dark:text-white">
          Your mistakes become your next lesson
        </h2>
        <p className="mt-2 max-w-2xl text-sm leading-6 text-slate-500 dark:text-slate-400">
          Save the mistake and the correction. Review it tomorrow, then again after a few days.
          Tick “Reviewed” only after you can say or write the correction without looking.
        </p>

        <div className="mt-5 grid gap-3 md:grid-cols-[1fr_1fr_160px_auto]">
          <label className="text-xs font-bold text-slate-600 dark:text-slate-300">
            My mistake
            <input
              value={mistake}
              onChange={(event) => setMistake(event.target.value)}
              placeholder="I am agree with you"
              className="mt-1 w-full rounded-xl border border-slate-300 bg-white px-3 py-2.5 text-sm font-normal text-slate-900 outline-none focus:border-emerald-500 dark:border-slate-700 dark:bg-slate-950 dark:text-white"
            />
          </label>
          <label className="text-xs font-bold text-slate-600 dark:text-slate-300">
            Correct version
            <input
              value={correction}
              onChange={(event) => setCorrection(event.target.value)}
              placeholder="I agree with you"
              className="mt-1 w-full rounded-xl border border-slate-300 bg-white px-3 py-2.5 text-sm font-normal text-slate-900 outline-none focus:border-emerald-500 dark:border-slate-700 dark:bg-slate-950 dark:text-white"
            />
          </label>
          <label className="text-xs font-bold text-slate-600 dark:text-slate-300">
            Skill
            <select
              value={skill}
              onChange={(event) => setSkill(event.target.value as ErrorLogEntry['skill'])}
              className="mt-1 w-full rounded-xl border border-slate-300 bg-white px-3 py-2.5 text-sm font-normal text-slate-900 outline-none focus:border-emerald-500 dark:border-slate-700 dark:bg-slate-950 dark:text-white"
            >
              {(['Grammar', 'Vocabulary', 'Speaking', 'Writing', 'Listening', 'Reading', 'IELTS'] as const).map(
                (item) => (
                  <option key={item} value={item}>
                    {item}
                  </option>
                )
              )}
            </select>
          </label>
          <button
            type="button"
            onClick={addError}
            disabled={!mistake.trim() || !correction.trim()}
            className="self-end rounded-xl bg-emerald-500 px-5 py-2.5 text-sm font-extrabold text-slate-950 transition hover:bg-emerald-400 disabled:cursor-not-allowed disabled:opacity-40"
          >
            Add to log
          </button>
        </div>

        {errors.length === 0 ? (
          <p className="mt-5 rounded-2xl bg-slate-50 p-4 text-sm text-slate-500 dark:bg-slate-950/60 dark:text-slate-400">
            No errors saved yet. After your next quiz or speaking practice, add one real mistake here.
          </p>
        ) : (
          <ul className="mt-5 space-y-3">
            {errors.map((entry) => (
              <li
                key={entry.id}
                className="flex flex-wrap items-start justify-between gap-3 rounded-2xl border border-slate-200 p-4 dark:border-slate-800"
              >
                <div className="min-w-0">
                  <p className="text-xs font-bold uppercase tracking-wide text-rose-500">{entry.skill}</p>
                  <p className="mt-1 text-sm text-slate-500 line-through dark:text-slate-400">{entry.mistake}</p>
                  <p className="text-sm font-bold text-emerald-600 dark:text-emerald-300">{entry.correction}</p>
                </div>
                <div className="flex items-center gap-2">
                  <label className="inline-flex items-center gap-2 rounded-lg bg-slate-100 px-3 py-2 text-xs font-bold dark:bg-slate-800">
                    <input
                      type="checkbox"
                      checked={entry.reviewed}
                      onChange={() =>
                        updateErrors(
                          errors.map((item) =>
                            item.id === entry.id ? { ...item, reviewed: !item.reviewed } : item
                          )
                        )
                      }
                      className="h-4 w-4 accent-emerald-500"
                    />
                    Reviewed
                  </label>
                  <button
                    type="button"
                    aria-label={`Delete error: ${entry.mistake}`}
                    onClick={() => updateErrors(errors.filter((item) => item.id !== entry.id))}
                    className="rounded-lg border border-slate-200 p-2 text-slate-500 hover:text-rose-500 dark:border-slate-700"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              </li>
            ))}
          </ul>
        )}
      </section>

      <p className="text-center text-xs leading-5 text-slate-500 dark:text-slate-400">
        Progress on this page is saved on this device. A checked gate is a self-check, not a certificate
        or a guaranteed exam score — prove it again in speaking, writing, and timed practice.
      </p>
    </div>
  );
};

import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  BookOpen,
  Bookmark,
  CheckCircle2,
  Flame,
  GraduationCap,
  Library,
  MessageCircle,
  PlayCircle,
  RefreshCw,
  Sparkles,
  Target,
  Zap,
} from 'lucide-react';
import { GamificationHubCards } from '../../components/WeeklyLeaguesCard';
import { useApp } from '../../context/AppContext';
import { ALL_LESSONS } from '../../data/curriculum';
import {
  buildDailyMission,
  EXPERT_ROADMAP_LEVELS,
  roadmapLevelForProfile,
} from '../../data/expertRoadmap';
import {
  buildPathProgress,
  continueLesson,
  MY_LEARNING_STORAGE_KEY,
  parseMyLearningState,
} from '../../data/myLearning';
import { getDueSrsItems } from '../../utils/srs';

const GATES_KEY = 'em_expert_roadmap_gates_v1';

function loadCheckedGates(): Record<string, boolean> {
  try {
    const raw = window.localStorage.getItem(GATES_KEY);
    return raw ? (JSON.parse(raw) as Record<string, boolean>) : {};
  } catch {
    return {};
  }
}

const cardClass =
  'rounded-3xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900';

/**
 * Guided home dashboard: the first screen tells the student exactly
 * what to do today, in order — no separate roadmap page to open first.
 */
export const AppHomePage: React.FC = () => {
  const { profile, progress, srsQueue } = useApp();
  const [checkedGates] = useState<Record<string, boolean>>(loadCheckedGates);
  const [myLearning] = useState(() =>
    parseMyLearningState(
      typeof window === 'undefined' ? null : window.localStorage.getItem(MY_LEARNING_STORAGE_KEY),
    ),
  );

  const nextLesson = continueLesson(ALL_LESSONS, progress, myLearning.lastLessonId);
  const dueSrs = getDueSrsItems(srsQueue);
  const completedCount = ALL_LESSONS.filter((lesson) => progress[lesson.id]?.completed).length;
  const currentRoadmapLevel = roadmapLevelForProfile(profile.level);
  const totalGates = EXPERT_ROADMAP_LEVELS.reduce((sum, level) => sum + level.gates.length, 0);
  const completedGates = EXPERT_ROADMAP_LEVELS.flatMap((level) => level.gates).filter(
    (gate) => checkedGates[gate.id],
  ).length;
  const paths = useMemo(() => buildPathProgress(ALL_LESSONS, progress), [progress]);

  const mission = useMemo(
    () =>
      buildDailyMission({
        placementDone: profile.placementDone,
        dueReviews: dueSrs.length,
        nextLessonTitle: nextLesson?.titleEn,
        completedGates,
        totalGates,
      }),
    [completedGates, dueSrs.length, nextLesson, profile.placementDone, totalGates],
  );
  const missionMinutes = mission.reduce((sum, item) => sum + item.minutes, 0);

  const primaryCta = !profile.placementDone
    ? { to: '/free-test', label: 'Step 1: Find my level' }
    : nextLesson
      ? {
          to: `/lesson/${nextLesson.id}`,
          label: completedCount > 0 ? 'Continue today’s lesson' : 'Start today’s lesson',
        }
      : { to: '/my-learning', label: 'Open my lesson library' };

  return (
    <div className="space-y-6">
      {/* First screen: start here */}
      <section className="overflow-hidden rounded-3xl border border-emerald-500/30 bg-gradient-to-br from-emerald-500/15 via-white to-indigo-500/10 p-6 dark:via-slate-900 sm:p-8">
        <p className="inline-flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-emerald-600 dark:text-emerald-300">
          <Sparkles className="h-4 w-4" /> Start here today
        </p>
        <div className="mt-3 flex flex-wrap items-end justify-between gap-5">
          <div className="max-w-2xl">
            <h1 className="text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white sm:text-4xl">
              Welcome back, {profile.name}. Here is what to do next.
            </h1>
            <p className="mt-3 text-sm leading-6 text-slate-600 dark:text-slate-300 sm:text-base">
              You are on the{' '}
              <strong className="text-slate-900 dark:text-white">
                {profile.placementDone ? profile.level : 'starting'}
              </strong>{' '}
              path. Follow today’s steps in order — basics first, then one step at a time toward
              expert level. Your daily goal is {profile.dailyGoalMin} minutes.
            </p>
            <div className="mt-5 flex flex-wrap gap-3">
              <Link
                to={primaryCta.to}
                className="inline-flex items-center gap-2 rounded-2xl bg-emerald-500 px-6 py-3.5 text-sm font-extrabold text-slate-950 shadow-sm transition hover:bg-emerald-400"
              >
                <PlayCircle className="h-5 w-5" /> {primaryCta.label}
              </Link>
              <Link
                to="/my-learning"
                className="inline-flex items-center gap-2 rounded-2xl border border-slate-300 bg-white/80 px-6 py-3.5 text-sm font-bold text-slate-800 transition hover:border-emerald-500 dark:border-slate-700 dark:bg-slate-900/80 dark:text-slate-100"
              >
                <Library className="h-5 w-5" /> Lesson Library
              </Link>
            </div>
          </div>
          <div className="grid grid-cols-3 gap-3 text-center">
            <div className="rounded-2xl bg-white/85 px-4 py-3 dark:bg-slate-900/85">
              <p className="flex items-center justify-center gap-1 text-lg font-extrabold text-amber-500">
                <Flame className="h-5 w-5" /> {profile.streak}
              </p>
              <p className="text-[11px] font-semibold text-slate-500">Day streak</p>
            </div>
            <div className="rounded-2xl bg-white/85 px-4 py-3 dark:bg-slate-900/85">
              <p className="flex items-center justify-center gap-1 text-lg font-extrabold text-indigo-500">
                <Zap className="h-5 w-5" /> {profile.xp}
              </p>
              <p className="text-[11px] font-semibold text-slate-500">XP</p>
            </div>
            <div className="rounded-2xl bg-white/85 px-4 py-3 dark:bg-slate-900/85">
              <p className="flex items-center justify-center gap-1 text-lg font-extrabold text-emerald-500">
                <Target className="h-5 w-5" /> {completedCount}
              </p>
              <p className="text-[11px] font-semibold text-slate-500">Lessons done</p>
            </div>
          </div>
        </div>
      </section>

      {/* Today's mission, in order */}
      <section className={cardClass} aria-label="Today's mission">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <p className="text-xs font-extrabold uppercase tracking-wider text-indigo-500">
              Today’s mission
            </p>
            <h2 className="mt-1 text-2xl font-extrabold text-slate-900 dark:text-white">
              Do these {mission.length} steps in order
            </h2>
          </div>
          <p className="rounded-full bg-indigo-500/10 px-3 py-1.5 text-xs font-extrabold text-indigo-600 dark:text-indigo-300">
            About {missionMinutes} minutes total
          </p>
        </div>
        <ol className="mt-5 grid gap-3 md:grid-cols-2">
          {mission.map((item, index) => (
            <li key={`${item.title}-${index}`}>
              <Link
                to={item.href}
                className="flex h-full gap-3 rounded-2xl border border-slate-200 p-4 transition hover:border-emerald-500 dark:border-slate-800"
              >
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-emerald-500 text-base font-extrabold text-slate-950">
                  {index + 1}
                </span>
                <span>
                  <span className="block font-bold text-slate-900 dark:text-white">
                    {item.title}{' '}
                    <span className="text-xs font-bold text-emerald-600 dark:text-emerald-300">
                      • {item.minutes} min
                    </span>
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

      {/* Next lesson + review / Word Bank */}
      <section className="grid gap-6 md:grid-cols-2">
        <div className={`${cardClass} flex flex-col justify-between`}>
          <div>
            <p className="inline-flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-emerald-500">
              <BookOpen className="h-4 w-4" /> Your next lesson
            </p>
            {nextLesson ? (
              <>
                <h2 className="mt-2 text-2xl font-extrabold text-slate-900 dark:text-white">
                  {nextLesson.titleEn}
                </h2>
                <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
                  {nextLesson.courseId.toUpperCase()} · Lesson #{nextLesson.order} ·{' '}
                  {nextLesson.durationMin} min
                </p>
                <p className="mt-3 text-sm leading-6 text-slate-600 dark:text-slate-300">
                  Learn the rule, say the examples out loud, then pass the quiz to unlock the next
                  step.
                </p>
              </>
            ) : (
              <p className="mt-2 text-sm text-slate-500">
                Core lessons are complete. Review and keep speaking every day.
              </p>
            )}
          </div>
          <Link
            to={nextLesson ? `/lesson/${nextLesson.id}` : '/my-learning'}
            className="mt-5 inline-flex items-center justify-center gap-2 rounded-2xl bg-emerald-500 px-5 py-3 text-sm font-extrabold text-slate-950 transition hover:bg-emerald-400"
          >
            {nextLesson ? 'Start this lesson' : 'Open lesson library'}{' '}
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className={`${cardClass} flex flex-col justify-between`}>
          <div>
            <p className="inline-flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-amber-500">
              <RefreshCw className="h-4 w-4" /> Review &amp; Word Bank
            </p>
            <h2 className="mt-2 text-2xl font-extrabold text-slate-900 dark:text-white">
              {dueSrs.length > 0
                ? `${dueSrs.length} item${dueSrs.length === 1 ? '' : 's'} due for review`
                : 'All caught up on review'}
            </h2>
            <p className="mt-2 text-sm leading-6 text-slate-500 dark:text-slate-400">
              Review before adding too many new lessons. You have {myLearning.wordBank.length}{' '}
              saved word{myLearning.wordBank.length === 1 ? '' : 's'} and{' '}
              {myLearning.savedLessonIds.length} saved lesson
              {myLearning.savedLessonIds.length === 1 ? '' : 's'} in My Learning.
            </p>
          </div>
          <div className="mt-5 flex flex-wrap gap-3">
            <Link
              to="/practice"
              className="inline-flex flex-1 items-center justify-center gap-2 rounded-2xl border border-slate-300 px-5 py-3 text-sm font-bold transition hover:border-emerald-500 dark:border-slate-700"
            >
              Review now <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              to="/my-learning"
              className="inline-flex flex-1 items-center justify-center gap-2 rounded-2xl border border-slate-300 px-5 py-3 text-sm font-bold transition hover:border-emerald-500 dark:border-slate-700"
            >
              <Bookmark className="h-4 w-4" /> Word Bank
            </Link>
          </div>
        </div>
      </section>

      {/* Level path, integrated into home */}
      <section id="mastery-gates" className={`${cardClass} scroll-mt-24`}>
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <p className="text-xs font-extrabold uppercase tracking-wider text-emerald-500">
              Your path • Basics to expert
            </p>
            <h2 className="mt-1 text-2xl font-extrabold text-slate-900 dark:text-white">
              Finish one level, then move to the next
            </h2>
          </div>
          <p className="text-xs font-bold text-slate-500">
            {completedGates}/{totalGates} mastery checks done
          </p>
        </div>

        <ol className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
          {EXPERT_ROADMAP_LEVELS.map((level, index) => {
            const gatesDone = level.gates.filter((gate) => checkedGates[gate.id]).length;
            const isCurrent = level.id === currentRoadmapLevel;
            const lessonPath = paths[index];
            return (
              <li
                key={level.id}
                className={`rounded-2xl border p-4 ${
                  isCurrent
                    ? 'border-emerald-500 bg-emerald-500/10'
                    : 'border-slate-200 bg-slate-50 dark:border-slate-800 dark:bg-slate-950/60'
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span
                    className={`rounded-full px-2.5 py-1 text-xs font-extrabold ${
                      isCurrent
                        ? 'bg-emerald-500 text-slate-950'
                        : 'bg-slate-200 text-slate-700 dark:bg-slate-800 dark:text-slate-200'
                    }`}
                  >
                    {level.id}
                    {isCurrent ? ' • You' : ''}
                  </span>
                  {gatesDone === level.gates.length && (
                    <CheckCircle2 className="h-5 w-5 text-emerald-500" aria-label="Level checks complete" />
                  )}
                </div>
                <h3 className="mt-3 font-extrabold text-slate-900 dark:text-white">{level.title}</h3>
                <p className="mt-1 text-xs leading-5 text-slate-500 dark:text-slate-400">
                  {level.canDo}
                </p>
                <div
                  className="mt-3 h-2 overflow-hidden rounded-full bg-slate-200 dark:bg-slate-800"
                  role="progressbar"
                  aria-valuenow={lessonPath?.percent ?? 0}
                  aria-valuemin={0}
                  aria-valuemax={100}
                  aria-label={`${level.id} lesson progress`}
                >
                  <div
                    className="h-full rounded-full bg-emerald-500"
                    style={{ width: `${lessonPath?.percent ?? 0}%` }}
                  />
                </div>
                <p className="mt-2 text-[11px] font-bold text-slate-500">
                  {lessonPath
                    ? `${lessonPath.completed}/${lessonPath.total} lessons • `
                    : ''}
                  {gatesDone}/{level.gates.length} mastery checks
                </p>
              </li>
            );
          })}
        </ol>
        <p className="mt-4 text-sm text-slate-500 dark:text-slate-400">
          IELTS is a specialist path after your core level is strong.{' '}
          <Link to="/ielts-drills" className="font-bold text-emerald-600 hover:underline dark:text-emerald-300">
            Open IELTS drills
          </Link>
        </p>
      </section>

      {/* Study tools */}
      <section>
        <h2 className="text-xl font-extrabold text-slate-900 dark:text-white">
          Choose a study tool
        </h2>
        <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
          One tool at a time: learn, practise, review, then check your level again.
        </p>
        <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {[
            {
              to: '/my-learning',
              badge: 'Library • Saved • Word Bank',
              title: 'My Learning',
              desc: 'Search lessons by level and skill and continue your own path.',
              icon: Library,
            },
            {
              to: '/practice',
              badge: 'Speaking • Review',
              title: 'Communication Practice',
              desc: 'Answer real questions, record, and fix one error at a time.',
              icon: MessageCircle,
            },
            {
              to: '/read-listen',
              badge: 'Listening • Reading',
              title: 'Read & Listen',
              desc: 'Sentence audio, speed control, and tap-to-define dictionary.',
              icon: BookOpen,
            },
            {
              to: '/ielts-drills',
              badge: 'IELTS • Specialist path',
              title: 'IELTS Drills',
              desc: 'Listening, Reading, Writing, and Speaking practice separately.',
              icon: GraduationCap,
            },
            {
              to: '/stories',
              badge: '40 Stories',
              title: 'Story Learning',
              desc: 'Reading, vocabulary, grammar, speaking, and writing in each story.',
              icon: BookOpen,
            },
            {
              to: '/basic-training',
              badge: 'Step by step',
              title: 'Basic Training',
              desc: 'Grammar, communication, IELTS, marketing, and leadership basics.',
              icon: Target,
            },
            {
              to: '/skills',
              badge: 'Career • Marketing',
              title: 'Career Skills',
              desc: 'Interviews, offers, copywriting, sales, and leadership practice.',
              icon: Sparkles,
            },
            {
              to: '/free-test',
              badge: 'Level check',
              title: 'Placement Test',
              desc: 'Check your level so you study material that fits you.',
              icon: CheckCircle2,
            },
          ].map((tool) => {
            const Icon = tool.icon;
            return (
              <Link
                key={`${tool.to}-${tool.title}`}
                to={tool.to}
                className="rounded-2xl border border-slate-200 bg-white p-5 transition hover:border-emerald-500 dark:border-slate-800 dark:bg-slate-900"
              >
                <Icon className="h-6 w-6 text-emerald-500" />
                <p className="mt-3 text-[11px] font-extrabold uppercase tracking-wide text-indigo-500">
                  {tool.badge}
                </p>
                <h3 className="mt-1 font-extrabold text-slate-900 dark:text-white">{tool.title}</h3>
                <p className="mt-1 text-xs leading-5 text-slate-500 dark:text-slate-400">
                  {tool.desc}
                </p>
              </Link>
            );
          })}
        </div>
      </section>

      <GamificationHubCards xp={profile.xp} streak={profile.streak} />
    </div>
  );
};

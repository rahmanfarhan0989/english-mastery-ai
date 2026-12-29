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
  Mic,
  PlayCircle,
  RefreshCw,
  Sparkles,
  Target,
  Zap,
} from 'lucide-react';
import { PersonalPlatform } from '../../components/PersonalPlatform';
import { MayaTeacher } from '../../components/MayaTeacher';
import { useApp } from '../../context/AppContext';
import { ALL_LESSONS } from '../../data/curriculum';
import {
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

const cardClass = 'dash-card';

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


  const primaryCta = !profile.placementDone
    ? { to: '/free-test', label: 'Step 1: Find my level' }
    : nextLesson
      ? {
          to: `/lesson/${nextLesson.id}`,
          label: completedCount > 0 ? 'Continue today’s lesson' : 'Start today’s lesson',
        }
      : { to: '/my-learning', label: 'Open my lesson library' };

  return (
    <div className="space-y-8 pb-4">
      {/* First screen: who this is for + one primary action */}
      <section className="hero-ink p-6 sm:p-10">
        <p className="eyebrow-on-dark">Tasfiqur er personal platform</p>
        <div className="mt-5 max-w-2xl">
          <h1 className="text-4xl font-extrabold leading-[1.08] tracking-tight text-white sm:text-5xl">
            Assalamu alaikum, Tasfiqur.
            <span className="block bg-gradient-to-r from-amber-200 via-amber-400 to-teal-300 bg-clip-text text-transparent">
              Eita tomar personal practice platform.
            </span>
          </h1>
          <p className="mt-4 max-w-xl text-sm leading-7 text-teal-50/85 sm:text-base">
            Public course na — sudhu tomar English + IELTS practice er jayga. Basics first,
            protidin 30 minute, vul dhore correction, score diye proof. Band guarantee nai,
            result daily practice thekei asbe.
          </p>
          <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <Link to={primaryCta.to} className="btn-primary">
              <PlayCircle className="h-5 w-5" /> Start today&rsquo;s 30 minutes
            </Link>
            <Link to="/my-learning" className="btn-glass">
              <Library className="h-5 w-5" /> Lesson Library
            </Link>
            <a href="#maya-teacher" className="btn-glass">
              <Mic className="h-5 w-5" /> Maya Teacher
            </a>
          </div>
          <p className="mt-4 text-xs font-semibold text-teal-50/70">
            Next step: {primaryCta.label} · Level:{' '}
            {profile.placementDone ? profile.level : 'baseline test baki'}
          </p>
        </div>
      </section>

      {/* KPI band: the numbers that matter, up top */}
      <section aria-label="Your progress" className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
        {[
          { icon: Flame, chip: 'chip-amber', value: String(profile.streak), label: 'Day streak', hint: 'Protidin aslei barbe' },
          { icon: Zap, chip: 'chip-violet', value: String(profile.xp), label: 'XP', hint: 'Practice point' },
          { icon: Target, chip: 'chip-teal', value: `${completedCount}/${ALL_LESSONS.length}`, label: 'Lessons done', hint: '108 lesson library' },
          {
            icon: GraduationCap,
            chip: 'chip-sky',
            value: profile.placementDone ? profile.level : 'Baseline',
            label: 'Current level',
            hint: profile.placementDone ? 'Placement test done' : 'Baseline test baki ache',
          },
        ].map((kpi) => {
          const Icon = kpi.icon;
          return (
            <div key={kpi.label} className="kpi-tile tile-lift">
              <span className={`icon-chip ${kpi.chip} !h-11 !w-11`}>
                <Icon className="h-5 w-5" />
              </span>
              <p className="mt-3 text-2xl font-extrabold tracking-tight text-slate-900 dark:text-white">
                {kpi.value}
              </p>
              <p className="text-xs font-extrabold uppercase tracking-wide text-slate-600 dark:text-slate-300">
                {kpi.label}
              </p>
              <p className="mt-0.5 text-[11px] text-slate-500 dark:text-slate-400">{kpi.hint}</p>
            </div>
          );
        })}
      </section>

      <MayaTeacher />

      <PersonalPlatform />

      {/* Next lesson + review / Word Bank */}
      <section className="grid gap-6 md:grid-cols-2">
        <div className={`${cardClass} flex flex-col justify-between`}>
          <div>
            <p className="inline-flex items-center gap-2 section-label">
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
            className="btn-primary mt-6 w-full sm:w-auto"
          >
            {nextLesson ? 'Start this lesson' : 'Open lesson library'}{' '}
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className={`${cardClass} flex flex-col justify-between`}>
          <div>
            <p className="inline-flex items-center gap-2 section-label">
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
              className="btn-ghost flex-1 !min-h-[48px]"
            >
              Review now <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              to="/my-learning"
              className="btn-ghost flex-1 !min-h-[48px]"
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
            <p className="eyebrow">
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
                    ? 'border-amber-400 bg-gradient-to-br from-teal-500/10 to-amber-400/15 shadow-md'
                    : 'border-slate-200 bg-slate-50 dark:border-slate-800 dark:bg-slate-950/60'
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span
                    className={`rounded-full px-2.5 py-1 text-xs font-extrabold ${
                      isCurrent
                        ? 'bg-gradient-to-r from-amber-400 to-amber-500 text-slate-950'
                        : 'bg-slate-200 text-slate-700 dark:bg-slate-800 dark:text-slate-200'
                    }`}
                  >
                    {level.id}
                    {isCurrent ? ' • You' : ''}
                  </span>
                  {gatesDone === level.gates.length && (
                    <CheckCircle2 className="h-5 w-5 text-emerald-600" aria-label="Level checks complete" />
                  )}
                </div>
                <h3 className="mt-3 font-extrabold text-slate-900 dark:text-white">{level.title}</h3>
                <p className="mt-1 text-xs leading-5 text-slate-500 dark:text-slate-400">
                  {level.canDo}
                </p>
                <div
                  className="progress-track mt-3"
                  role="progressbar"
                  aria-valuenow={lessonPath?.percent ?? 0}
                  aria-valuemin={0}
                  aria-valuemax={100}
                  aria-label={`${level.id} lesson progress`}
                >
                  <div
                    className="progress-fill"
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
                className="dash-card tile-lift !p-5"
              >
                <span className="icon-chip chip-teal !h-11 !w-11">
                  <Icon className="h-5 w-5" />
                </span>
                <p className="mt-4 text-[11px] font-extrabold uppercase tracking-wide text-teal-700 dark:text-teal-300">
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

    </div>
  );
};

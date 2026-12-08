import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, BookOpen, Flame, RefreshCw, Target, Zap } from 'lucide-react';
import { MasteryBot } from '../../components/MasteryBot';
import { GamificationHubCards } from '../../components/WeeklyLeaguesCard';
import { useApp } from '../../context/AppContext';
import { ALL_LESSONS } from '../../data/curriculum';
import { getDueSrsItems } from '../../utils/srs';

export const AppHomePage: React.FC = () => {
  const { profile, progress, srsQueue, t } = useApp();
  const bn = profile.lang === 'bn';

  const nextLesson =
    ALL_LESSONS.find((l) => progress[l.id]?.unlocked && !progress[l.id]?.completed) ??
    ALL_LESSONS[0];
  const dueSrs = getDueSrsItems(srsQueue);
  const completedCount = Object.values(progress).filter((p) => p.completed).length;

  return (
    <div className="space-y-6">
      {/* Welcome & Stats */}
      <MasteryBot streak={profile.streak} />
      <div className="rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-emerald-500">
              {t('currentLevel')}: {profile.level}
            </p>
            <h1 className="mt-1 text-2xl font-extrabold text-slate-900 dark:text-white">
              {bn ? `স্বাগতম, ${profile.name}!` : `Welcome back, ${profile.name}!`}
            </h1>
            <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
              {bn
                ? 'আজকের ২০ মিনিটের লক্ষ্য পূরণ করুন — ধাপে ধাপে এগিয়ে যান।'
                : 'Complete today’s 20-minute goal — steady daily progress.'}
            </p>
          </div>
          <div className="flex gap-3">
            <div className="rounded-2xl bg-amber-500/10 px-4 py-3 text-center">
              <div className="flex items-center justify-center gap-1 text-amber-500 font-bold text-lg">
                <Flame className="h-5 w-5" />
                {profile.streak}
              </div>
              <p className="text-[11px] text-slate-500">{t('streakLabel')}</p>
            </div>
            <div className="rounded-2xl bg-indigo-500/10 px-4 py-3 text-center">
              <div className="flex items-center justify-center gap-1 text-indigo-500 font-bold text-lg">
                <Zap className="h-5 w-5" />
                {profile.xp}
              </div>
              <p className="text-[11px] text-slate-500">{t('xpLabel')}</p>
            </div>
            <div className="rounded-2xl bg-emerald-500/10 px-4 py-3 text-center">
              <div className="flex items-center justify-center gap-1 text-emerald-500 font-bold text-lg">
                <Target className="h-5 w-5" />
                {completedCount}
              </div>
              <p className="text-[11px] text-slate-500">
                {bn ? 'সম্পন্ন লেসন' : 'Completed'}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Placement Prompt if not done */}
      {!profile.placementDone && (
        <div className="rounded-2xl border border-emerald-500/40 bg-emerald-500/10 p-5 flex flex-wrap items-center justify-between gap-4">
          <div>
            <h2 className="font-bold text-slate-900 dark:text-white">
              {bn
                ? 'সঠিক লেভেল থেকে শুরু করতে ১৫ মিনিটের প্লেসমেন্ট টেস্ট দিন'
                : 'Take the 15-min Placement Test to start at your exact level'}
            </h2>
            <p className="text-xs text-slate-600 dark:text-slate-300 mt-1">
              Vocabulary · Grammar · Listening · Speaking
            </p>
          </div>
          <Link
            to="/free-test"
            className="inline-flex items-center gap-2 rounded-xl bg-emerald-500 px-4 py-2.5 text-sm font-bold text-slate-950 hover:bg-emerald-400"
          >
            {t('heroCtaPrimary')}
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      )}

      <Link
        to="/my-learning"
        className="block rounded-3xl border border-indigo-500/40 bg-indigo-500/10 p-6 transition hover:border-indigo-500"
      >
        <p className="text-xs font-bold uppercase tracking-wider text-indigo-500">
          My Learning • Library &amp; Word Bank
        </p>
        <div className="mt-2 flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="text-xl font-extrabold text-slate-900 dark:text-white">Continue your own path</h2>
            <p className="mt-1 max-w-2xl text-sm text-slate-600 dark:text-slate-300">
              Search lessons by level and skill, save lessons, set your daily goal, and build your personal Word Bank.
            </p>
          </div>
          <span className="inline-flex items-center gap-2 rounded-xl bg-indigo-500 px-4 py-2.5 text-sm font-bold text-white">
            Open My Learning <ArrowRight className="h-4 w-4" />
          </span>
        </div>
      </Link>

      <Link
        to="/expert-roadmap"
        className="block rounded-3xl border border-emerald-500/40 bg-emerald-500/10 p-6 transition hover:border-emerald-500"
      >
        <p className="text-xs font-bold uppercase tracking-wider text-emerald-500">
          Basic → Expert • Step by step
        </p>
        <div className="mt-2 flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="text-xl font-extrabold text-slate-900 dark:text-white">Expert Roadmap</h2>
            <p className="mt-1 max-w-2xl text-sm text-slate-600 dark:text-slate-300">
              See your level, today’s mission, the next mastery gates, and your personal error log in one place.
            </p>
          </div>
          <span className="inline-flex items-center gap-2 rounded-xl bg-emerald-500 px-4 py-2.5 text-sm font-bold text-slate-950">
            Open roadmap <ArrowRight className="h-4 w-4" />
          </span>
        </div>
      </Link>

      {/* Ajker Task */}
      <div className="grid gap-6 md:grid-cols-2">
        <div className="rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 flex flex-col justify-between">
          <div>
            <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase text-emerald-500">
              <BookOpen className="h-4 w-4" />
              {t('todayTask')}
            </span>
            <h2 className="mt-2 text-xl font-bold text-slate-900 dark:text-white">
              {bn ? nextLesson.titleBn : nextLesson.titleEn}
            </h2>
            <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
              {nextLesson.courseId.toUpperCase()} · Lesson #{nextLesson.order} · {nextLesson.durationMin} min
            </p>
          </div>
          <Link
            to={`/lesson/${nextLesson.id}`}
            className="mt-5 inline-flex items-center justify-center gap-2 rounded-xl bg-emerald-500 px-5 py-3 text-sm font-bold text-slate-950 hover:bg-emerald-400"
          >
            {t('startLesson')}
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 flex flex-col justify-between">
          <div>
            <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase text-amber-500">
              <RefreshCw className="h-4 w-4" />
              {t('srsDueTitle')}
            </span>
            <h2 className="mt-2 text-xl font-bold text-slate-900 dark:text-white">
              {dueSrs.length > 0
                ? bn
                  ? `${dueSrs.length}টি প্রশ্ন রিভিশনের জন্য বাকি`
                  : `${dueSrs.length} items due for review`
                : bn
                  ? 'আজকের সব রিভিশন শেষ!'
                  : 'All caught up on revisions!'}
            </h2>
            <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
              {bn
                ? 'ভুল উত্তরগুলো ১, ৩, ৭ ও ১৪ দিন পরপর রিভিশনে আসে।'
                : 'Missed quiz items automatically return after 1, 3, 7, and 14 days.'}
            </p>
          </div>
          <Link
            to="/practice"
            className="mt-5 inline-flex items-center justify-center gap-2 rounded-xl border border-slate-300 dark:border-slate-700 px-5 py-3 text-sm font-semibold hover:bg-slate-100 dark:hover:bg-slate-800"
          >
            {bn ? 'প্র্যাকটিস হাবে যান' : 'Open Practice Hub'}
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>

      {/* Quick Access: AI Chat Coach, IELTS Hub, Read & Listen, Career Skills */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <Link
          to="/practice"
          className="rounded-2xl border border-emerald-500/30 bg-emerald-500/5 p-5 transition hover:border-emerald-500"
        >
          <p className="text-xs font-bold uppercase text-emerald-500">48 Questions • 6 Scenarios</p>
          <h3 className="mt-1 font-bold text-slate-900 dark:text-white">
            {bn ? 'AI কমিউনিকেশন চ্যাট কোচ' : 'AI Communication Chat Coach'}
          </h3>
          <p className="mt-1 text-xs text-slate-600 dark:text-slate-400">
            {bn ? 'ক্লায়েন্ট কল, ইন্টারভিউ ও গ্রামার এরর ক্লিনিক।' : 'Client calls, interviews, Debate Arena & Error Clinic.'}
          </p>
        </Link>
        <Link
          to="/read-listen"
          className="rounded-2xl border border-indigo-500/30 bg-indigo-500/5 p-5 transition hover:border-indigo-500"
        >
          <p className="text-xs font-bold uppercase text-indigo-500">B1–C1 • Audio Sync</p>
          <h3 className="mt-1 font-bold text-slate-900 dark:text-white">
            Read &amp; Listen Library
          </h3>
          <p className="mt-1 text-xs text-slate-600 dark:text-slate-400">
            Sentence playback, speed control &amp; tap-to-define dictionary.
          </p>
        </Link>
        <Link
          to="/stories"
          className="rounded-2xl border border-amber-500/30 bg-amber-500/5 p-5 transition hover:border-amber-500"
        >
          <p className="text-xs font-bold uppercase text-amber-500">40 Stories • 7 Sections Each</p>
          <h3 className="mt-1 font-bold text-slate-900 dark:text-white">
            40-Story Learning System
          </h3>
          <p className="mt-1 text-xs text-slate-600 dark:text-slate-400">
            Reading, Grammar, 15+ Vocab, Speaking, Writing &amp; 60-Mark Mock.
          </p>
        </Link>
        <Link
          to="/ielts-drills"
          className="rounded-2xl border border-amber-500/30 bg-amber-500/5 p-5 transition hover:border-amber-500"
        >
          <p className="text-xs font-bold uppercase text-amber-500">Listening • Reading • Writing</p>
          <h3 className="mt-1 font-bold text-slate-900 dark:text-white">
            {bn ? 'IELTS প্রিপারেশন হাব' : 'IELTS Preparation Hub'}
          </h3>
          <p className="mt-1 text-xs text-slate-600 dark:text-slate-400">
            {bn ? 'মক ড্রিল, Band-8 মডেল উত্তর ও ৯০ দিনের প্ল্যান।' : 'Interactive drills, Band-8 models & 90-day plan.'}
          </p>
        </Link>
        <Link
          to="/skills"
          className="rounded-2xl border border-rose-500/30 bg-rose-500/5 p-5 transition hover:border-rose-500"
        >
          <p className="text-xs font-bold uppercase text-rose-500">Marketing • Sales • SBI+N</p>
          <h3 className="mt-1 font-bold text-slate-900 dark:text-white">
            {bn ? 'ক্যারিয়ার ও মার্কেটিং স্কিলস' : 'Career & Marketing Skills'}
          </h3>
          <p className="mt-1 text-xs text-slate-600 dark:text-slate-400">
            {bn ? 'ফ্রিল্যান্সিং অফার, কপিরাইটিং ও লিডারশিপ কুইজ।' : 'Offer design, copywriting, objections & quiz.'}
          </p>
        </Link>
      </div>

      {/* Gamification: Weekly League, Streak Shield & Daily Idiom */}
      <GamificationHubCards xp={profile.xp} streak={profile.streak} />
    </div>
  );
};

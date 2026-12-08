import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2, Clock, ShieldCheck, Sparkles } from 'lucide-react';
import { COURSE_STAGES } from '../../data/curriculum';
import { useApp } from '../../context/AppContext';
import { SeoHead } from '../../components/SeoHead';

export const HomePage: React.FC = () => {
  const { profile, t } = useApp();
  const bn = profile.lang === 'bn';

  return (
    <>
      <SeoHead
        title="English Mastery AI — Learn English Online in Bangladesh (Zero to IELTS)"
        description="Zero English theke IELTS ar job skill ek app e. Bangla-first explanation, daily 20-30 min practice, AI feedback, and free placement test."
        jsonLd={{
          '@context': 'https://schema.org',
          '@type': 'Course',
          name: 'English Mastery AI: Zero to IELTS & Career Skills',
          description: 'Bangla-first structured English learning roadmap from A0-A1 to IELTS B2-C1.',
          provider: {
            '@type': 'Organization',
            name: 'English Mastery AI',
          },
        }}
      />

      {/* Hero */}
      <section className="relative overflow-hidden border-b border-slate-200 dark:border-slate-800/80 py-16 sm:py-24">
        <div className="mx-auto max-w-6xl px-4 grid gap-12 lg:grid-cols-2 lg:items-center">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3.5 py-1 text-xs font-semibold text-emerald-600 dark:text-emerald-300">
              <Sparkles className="h-3.5 w-3.5" />
              {bn ? 'বাংলাদেশি শিক্ষার্থী, চাকরির প্রার্থী ও ফ্রিল্যান্সারদের জন্য' : 'Built for Bangladeshi Students, Job Seekers & Freelancers'}
            </span>
            <h1 className="mt-5 text-4xl sm:text-5xl font-extrabold tracking-tight text-slate-900 dark:text-white leading-tight">
              {t('tagline')}
            </h1>
            <p className="mt-4 text-lg text-slate-600 dark:text-slate-300">
              {t('heroPromise')}
            </p>
            <ul className="mt-6 space-y-2.5 text-sm text-slate-600 dark:text-slate-300">
              {[
                bn ? 'বাংলায় সহজ ব্যাখ্যা ও কমন মিসটেক গাইড' : 'Bangla-first grammar & common mistake guides',
                bn ? '১৫ মিনিটের ফ্রি প্লেসমেন্ট টেস্টে সঠিক লেভেল' : '15-minute Placement Test to start at your exact level',
                bn ? '৭০% কুইজ পাস + স্পেসড রিপিটিশন (১, ৩, ৭, ১৪ দিন)' : '70% quiz unlock gate + Spaced Repetition (1, 3, 7, 14 days)',
              ].map((item) => (
                <li key={item} className="flex items-center gap-2.5">
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-500" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                to="/free-test"
                className="inline-flex items-center gap-2 rounded-xl bg-emerald-500 px-6 py-3.5 text-sm font-bold text-slate-950 hover:bg-emerald-400 transition"
              >
                {t('heroCtaPrimary')}
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                to="/expert-roadmap"
                className="inline-flex items-center gap-2 rounded-xl border border-slate-300 dark:border-slate-700 px-6 py-3.5 text-sm font-semibold hover:bg-slate-100 dark:hover:bg-slate-900 transition"
              >
                {t('heroCtaSecondary')}
              </Link>
            </div>
          </div>

          {/* 20-Min Lesson Preview Card */}
          <div className="rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/90 p-6 shadow-2xl">
            <div className="flex items-center justify-between text-xs font-semibold text-slate-500 dark:text-slate-400">
              <span>{bn ? 'প্রতিদিনের ২০ মিনিটের লেসন ফ্লো' : 'Daily 20-Minute Lesson Flow'}</span>
              <span className="inline-flex items-center gap-1 text-emerald-500">
                <Clock className="h-3.5 w-3.5" /> 20 min
              </span>
            </div>
            <div className="mt-4 space-y-2.5">
              {[
                ['1. Warm-up', '2 min', bn ? 'পূর্বজ্ঞান যাচাই' : 'Quick habit check'],
                ['2. Bangla Explanation', '4 min', bn ? 'সহজ নিয়ম ও কমন মিসটেক' : 'Clear rules & mistakes'],
                ['3. Examples & Audio', '3 min', bn ? 'উচ্চারণসহ বাস্তব উদাহরণ' : 'Real examples + TTS audio'],
                ['4. Guided Practice', '6 min', bn ? 'ডিক্টেশন ও স্পিকিং ড্রিল' : 'Dictation & speaking drills'],
                ['5. Speaking / Writing Task', '3 min', bn ? 'নিজের ভাষায় প্রয়োগ' : 'Daily routine output'],
                ['6. Unlock Quiz', '2 min', bn ? '৭০% পেলেই পরের লেসন আনলক' : 'Score 70%+ to unlock next'],
              ].map(([title, time, sub]) => (
                <div
                  key={title}
                  className="flex items-center justify-between rounded-2xl border border-slate-200/80 dark:border-slate-800 bg-slate-50 dark:bg-slate-950/60 px-4 py-3"
                >
                  <div>
                    <p className="text-sm font-bold text-slate-900 dark:text-white">{title}</p>
                    <p className="text-xs text-slate-500 dark:text-slate-400">{sub}</p>
                  </div>
                  <span className="rounded-lg bg-emerald-500/15 px-2.5 py-1 text-xs font-semibold text-emerald-600 dark:text-emerald-300">
                    {time}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Interactive Learning Hubs Launcher */}
      <section className="mx-auto max-w-6xl px-4 pt-14">
        <div className="flex flex-wrap items-end justify-between gap-4 mb-6">
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-emerald-500">
              All-in-One Learning Platform
            </span>
            <h2 className="mt-1 text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white">
              Jump Straight Into Any Practice Hub
            </h2>
          </div>
          <Link to="/#dashboard" className="text-sm font-semibold text-emerald-500 hover:underline">
            Open Full Dashboard →
          </Link>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {[
            {
              to: '/stories',
              badge: '40 Stories • 7 Sections Each',
              title: '40-Story Learning System',
              desc: 'Reading, Grammar, 15+ Vocab, Comprehension, Speaking, Writing & 60-Mark Mock.',
            },
            {
              to: '/practice',
              badge: '48 Prompts • Debate Arena',
              title: 'AI Chat Coach & Error Clinic',
              desc: 'Practice real client calls, interviews, 50-Q grammar test & fix mistakes.',
            },
            {
              to: '/ielts/',
              badge: '2026 Guide • 155+ FAQs',
              title: 'Complete IELTS Hub & Drills',
              desc: 'Listening, Reading, Writing Task 1 & 2, Speaking timers & full FAQ.',
            },
            {
              to: '/read-listen',
              badge: 'B1–C1 • Audio Sync',
              title: 'Read & Listen Library',
              desc: 'Sentence audio playback, speed control & tap-to-define dictionary.',
            },
            {
              to: '/skills',
              badge: 'Freelancing • Marketing',
              title: 'Career & Leadership Skills',
              desc: 'Offer formula, PAS copywriting, Local SEO, Sales objections & SBI+N.',
            },
            {
              to: '/basic-training',
              badge: '5 Tracks • 51 Steps • 40 Quizzes',
              title: 'Step-by-Step Basic Training',
              desc: 'Grammar, Communication, IELTS, Marketing & Leadership with 30-day ladder.',
            },
            {
              to: '/#dashboard',
              badge: 'Mastery Bot • Leagues',
              title: 'Personal Learning Dashboard',
              desc: 'Track XP, streak freeze shield, daily idiom & weekly league rank.',
            },
          ].map((hub) => (
            <Link
              key={hub.to}
              to={hub.to}
              className="group rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 transition hover:border-emerald-500"
            >
              <span className="text-xs font-bold uppercase text-indigo-500">{hub.badge}</span>
              <h3 className="mt-1.5 text-lg font-bold text-slate-900 group-hover:text-emerald-500 dark:text-white">
                {hub.title}
              </h3>
              <p className="mt-1 text-xs text-slate-600 dark:text-slate-400">{hub.desc}</p>
            </Link>
          ))}
        </div>
      </section>

      {/* 6-Stage Roadmap */}
      <section className="mx-auto max-w-6xl px-4 py-16">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white">
              {bn ? 'স্পষ্ট লার্নিং রোডম্যাপ (Zero থেকে IELTS ও ক্যারিয়ার)' : 'Clear Learning Roadmap (Zero to IELTS & Career)'}
            </h2>
            <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">
              {bn ? 'আজকে কী পড়বেন তা নিয়ে আর ভাবতে হবে না।' : 'Never wonder what to study today — follow your stage step by step.'}
            </p>
          </div>
          <Link to="/courses" className="text-sm font-semibold text-emerald-500 hover:underline">
            {bn ? 'সব লেসন দেখুন →' : 'View full syllabus →'}
          </Link>
        </div>

        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {COURSE_STAGES.map((stage) => (
            <div
              key={stage.id}
              className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5"
            >
              <div className="flex items-center justify-between">
                <span className="rounded-full bg-emerald-500/15 px-3 py-1 text-xs font-bold text-emerald-600 dark:text-emerald-300">
                  {stage.level}
                </span>
                <span className="text-xs font-medium text-slate-500">{stage.weeks}</span>
              </div>
              <h3 className="mt-3 text-lg font-bold text-slate-900 dark:text-white">
                {bn ? stage.titleBn : stage.titleEn}
              </h3>
              <p className="mt-1.5 text-sm text-slate-600 dark:text-slate-400">
                {bn ? stage.goalBn : stage.goalEn}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-10 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <ShieldCheck className="h-6 w-6 text-emerald-500" />
            <p className="text-sm text-slate-700 dark:text-slate-300">
              {bn
                ? 'ওয়েবসাইট ও Android অ্যাপ (Capacitor) একই Firebase অ্যাকাউন্ট ও প্রোগ্রেসে চলে।'
                : 'Website & Android App share the exact same Firebase account, progress, and subscription.'}
            </p>
          </div>
          <Link
            to="/learn"
            className="rounded-xl bg-emerald-500 px-4 py-2 text-xs font-bold text-slate-950 hover:bg-emerald-400"
          >
            {bn ? 'রোডম্যাপ খুলুন' : 'Open Roadmap'}
          </Link>
        </div>
      </section>
    </>
  );
};

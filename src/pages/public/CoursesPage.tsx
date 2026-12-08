import React from 'react';
import { Link } from 'react-router-dom';
import { CheckCircle2, Lock } from 'lucide-react';
import { COURSE_STAGES, getLessonsByStage } from '../../data/curriculum';
import { useApp } from '../../context/AppContext';
import { SeoHead } from '../../components/SeoHead';

export const CoursesPage: React.FC = () => {
  const { profile } = useApp();
  const bn = profile.lang === 'bn';

  return (
    <div className="mx-auto max-w-6xl px-4 py-12 space-y-10">
      <SeoHead
        title="Spoken English Course Bangla — Foundation to Advanced | English Mastery AI"
        description="Structured spoken English course in Bangla from A0-A1 Foundation to B2 Advanced."
      />
      <div>
        <h1 className="text-3xl font-extrabold text-slate-900 dark:text-white">
          {bn ? 'সম্পূর্ণ কোর্স সিলেবাস (A0–B2)' : 'Complete Course Syllabus (A0–B2)'}
        </h1>
        <p className="mt-2 text-slate-600 dark:text-slate-400">
          {bn
            ? 'প্রতিটি লেসন ২০ মিনিটের — ওয়ার্ম-আপ, বাংলা ব্যাখ্যা, অডিও, প্র্যাকটিস, টাস্ক এবং ৭০% পাস কুইজ।'
            : 'Every lesson is 20 minutes: warm-up, Bangla explanation, audio, practice, task, and 70% pass quiz.'}
        </p>
      </div>

      <div className="space-y-8">
        {COURSE_STAGES.slice(0, 4).map((stage) => {
          const lessons = getLessonsByStage(stage.id);
          return (
            <div
              key={stage.id}
              className="rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <span className="text-xs font-bold uppercase tracking-wider text-emerald-500">
                    {stage.level} · {stage.weeks}
                  </span>
                  <h2 className="text-xl font-bold text-slate-900 dark:text-white">
                    {bn ? stage.titleBn : stage.titleEn}
                  </h2>
                </div>
                <Link
                  to="/app/learn"
                  className="rounded-xl bg-emerald-500/15 px-4 py-2 text-xs font-bold text-emerald-600 dark:text-emerald-300"
                >
                  {bn ? 'অ্যাপে পড়ুন' : 'Study in App'}
                </Link>
              </div>
              <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
                {lessons.map((l) => (
                  <Link
                    key={l.id}
                    to={`/app/lesson/${l.id}`}
                    className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950/60 p-4 hover:border-emerald-500 transition"
                  >
                    <div className="flex items-center justify-between text-xs text-slate-500">
                      <span>Lesson {l.order}</span>
                      {l.isReady ? (
                        <CheckCircle2 className="h-4 w-4 text-emerald-500" />
                      ) : (
                        <Lock className="h-3.5 w-3.5 text-slate-400" />
                      )}
                    </div>
                    <p className="mt-1.5 font-semibold text-sm text-slate-900 dark:text-white">
                      {bn ? l.titleBn : l.titleEn}
                    </p>
                  </Link>
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

import React from 'react';
import { Link } from 'react-router-dom';
import { CheckCircle2, Lock, PlayCircle } from 'lucide-react';
import { COURSE_STAGES, getLessonsByStage } from '../../data/curriculum';
import { useApp } from '../../context/AppContext';

export const AppLearnPage: React.FC = () => {
  const { profile, progress, t } = useApp();
  const bn = profile.lang === 'bn';

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-extrabold text-slate-900 dark:text-white">
          {bn ? 'আপনার লার্নিং রোডম্যাপ' : 'Your Learning Roadmap'}
        </h1>
        <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">{t('unlockNote')}</p>
      </div>

      {COURSE_STAGES.slice(0, 4).map((stage) => {
        const lessons = getLessonsByStage(stage.id);
        return (
          <section
            key={stage.id}
            className="rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 space-y-4"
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
              <span className="text-xs text-slate-500">
                {lessons.filter((l) => progress[l.id]?.completed).length}/{lessons.length}{' '}
                {bn ? 'সম্পন্ন' : 'completed'}
              </span>
            </div>

            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
              {lessons.map((lesson) => {
                const state = progress[lesson.id];
                const unlocked = Boolean(state?.unlocked);
                const completed = Boolean(state?.completed);

                return unlocked ? (
                  <Link
                    key={lesson.id}
                    to={`/app/lesson/${lesson.id}`}
                    className={`rounded-2xl border p-4 transition ${
                      completed
                        ? 'border-emerald-500/40 bg-emerald-500/5'
                        : 'border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950/60 hover:border-emerald-500'
                    }`}
                  >
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-semibold text-slate-500">#{lesson.order}</span>
                      {completed ? (
                        <CheckCircle2 className="h-4 w-4 text-emerald-500" />
                      ) : (
                        <PlayCircle className="h-4 w-4 text-emerald-500" />
                      )}
                    </div>
                    <p className="mt-2 text-sm font-bold text-slate-900 dark:text-white">
                      {bn ? lesson.titleBn : lesson.titleEn}
                    </p>
                    <p className="mt-1 text-[11px] text-slate-500">
                      {state?.bestScore ? `Best: ${state.bestScore}%` : `${lesson.durationMin} min`}
                    </p>
                  </Link>
                ) : (
                  <div
                    key={lesson.id}
                    className="rounded-2xl border border-slate-200/60 dark:border-slate-800/60 bg-slate-100/60 dark:bg-slate-950/30 p-4 opacity-65"
                  >
                    <div className="flex items-center justify-between text-xs text-slate-400">
                      <span>#{lesson.order}</span>
                      <Lock className="h-4 w-4" />
                    </div>
                    <p className="mt-2 text-sm font-semibold text-slate-500 dark:text-slate-400">
                      {bn ? lesson.titleBn : lesson.titleEn}
                    </p>
                    <p className="mt-1 text-[11px] text-slate-400">
                      {bn ? 'আগের লেসনে ৭০% পেলে খুলবে' : 'Score 70% in previous lesson'}
                    </p>
                  </div>
                );
              })}
            </div>
          </section>
        );
      })}
    </div>
  );
};

import React, { useState } from 'react';
import { Briefcase, CheckCircle2, Volume2 } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { CAREER_MARKETING_MODULES, CAREER_SKILLS_QUIZ } from '../../data/careerSkills';
import { QuizEngine } from '../../features/quiz/QuizEngine';
import { speakText } from '../../utils/speech';

export const AppSkillsPage: React.FC = () => {
  const { profile } = useApp();
  const bn = profile.lang === 'bn';
  const [quizScore, setQuizScore] = useState<number | null>(null);

  return (
    <div className="space-y-8">
      <div>
        <span className="inline-flex items-center gap-1.5 rounded-full bg-rose-500/15 px-3 py-1 text-xs font-bold text-rose-500">
          <Briefcase className="h-3.5 w-3.5" />
          Freelancing • Marketing • Leadership
        </span>
        <h1 className="mt-2 text-2xl font-extrabold text-slate-900 dark:text-white">
          {bn ? 'ক্যারিয়ার, মার্কেটিং ও লিডারশিপ স্কিলস' : 'Career, Marketing & Leadership Skills'}
        </h1>
        <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
          {bn
            ? 'ক্লায়েন্ট হান্টিং, অফার ফর্মুলা, কপিরাইটিং (PAS/BAB), সেলস অবজেকশন এবং টিম লিডারশিপের প্র্যাকটিক্যাল গাইড।'
            : 'Practical frameworks for Offer design, Copywriting (PAS/BAB), Sales objections, Local SEO, and SBI+N leadership.'}
        </p>
      </div>

      <div className="grid gap-5 md:grid-cols-2">
        {CAREER_MARKETING_MODULES.map((mod) => (
          <div
            key={mod.id}
            className="rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 space-y-4"
          >
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-bold text-slate-900 dark:text-white">{mod.title}</h2>
              <span className="rounded-lg bg-slate-100 dark:bg-slate-800 px-2.5 py-1 text-xs font-semibold text-slate-600 dark:text-slate-300">
                {mod.tag}
              </span>
            </div>
            {bn && <p className="text-sm text-slate-600 dark:text-slate-300">{mod.summaryBn}</p>}
            <div className="space-y-3">
              {mod.keyPoints.map((kp) => (
                <div
                  key={kp.heading}
                  className="rounded-2xl bg-slate-50 dark:bg-slate-950/60 p-3.5 space-y-1.5"
                >
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="text-sm font-bold text-emerald-600 dark:text-emerald-400">
                      {kp.heading}
                    </h3>
                    <button
                      type="button"
                      onClick={() => speakText(kp.exampleEn)}
                      className="rounded-lg p-1 text-slate-500 hover:bg-slate-200 dark:hover:bg-slate-800"
                    >
                      <Volume2 className="h-4 w-4" />
                    </button>
                  </div>
                  {bn && <p className="text-xs text-slate-600 dark:text-slate-400">{kp.detailBn}</p>}
                  <p className="text-xs italic text-slate-800 dark:text-slate-200">
                    “{kp.exampleEn}”
                  </p>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>

      <section className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-xl font-bold text-slate-900 dark:text-white">
            {bn ? 'মার্কেটিং ও কমিউনিকেশন কুইজ' : 'Marketing & Leadership Knowledge Check'}
          </h2>
          {quizScore !== null && (
            <span className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-500/15 px-3 py-1.5 text-sm font-bold text-emerald-600">
              <CheckCircle2 className="h-4 w-4" />
              Score: {quizScore}%
            </span>
          )}
        </div>
        <QuizEngine
          questions={CAREER_SKILLS_QUIZ}
          lang={profile.lang}
          title={bn ? 'ক্যারিয়ার স্কিলস কুইজ' : 'Career Skills Quiz'}
          onComplete={(res) => setQuizScore(res.scorePct)}
        />
      </section>
    </div>
  );
};

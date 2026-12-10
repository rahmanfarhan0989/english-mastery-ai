import React, { useEffect, useState } from 'react';
import { Clock, Volume2, Award, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { PLACEMENT_QUESTIONS } from '../../data/placementTest';
import { evaluatePlacement } from '../../utils/placement';
import { speakText } from '../../utils/speech';
import { useApp } from '../../context/AppContext';

export const PlacementTest: React.FC = () => {
  const { profile, applyPlacementResult } = useApp();
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [secondsLeft, setSecondsLeft] = useState(15 * 60);
  const [result, setResult] = useState<ReturnType<typeof evaluatePlacement> | null>(null);

  useEffect(() => {
    if (result) return;
    const timer = setInterval(() => {
      setSecondsLeft((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => clearInterval(timer);
  }, [result]);

  const mins = Math.floor(secondsLeft / 60);
  const secs = String(secondsLeft % 60).padStart(2, '0');

  const handleFinish = async (e: React.FormEvent) => {
    e.preventDefault();
    const evaluated = evaluatePlacement(PLACEMENT_QUESTIONS, answers);
    setResult(evaluated);
    await applyPlacementResult(evaluated.level, evaluated.scorePct, evaluated.unlockedLessonIds);
  };

  if (result) {
    return (
      <div className="mx-auto max-w-2xl rounded-3xl border border-emerald-500/30 bg-white dark:bg-slate-900 p-8 text-center shadow-xl">
        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-emerald-500/15 text-emerald-600">
          <Award className="h-9 w-9" />
        </div>
        <h2 className="mt-4 text-2xl font-extrabold text-slate-900 dark:text-white">
          {profile.lang === 'bn' ? 'আপনার নির্ধারিত লেভেল:' : 'Your Assigned Level:'}{' '}
          <span className="text-emerald-600">{result.level}</span>
        </h2>
        <p className="mt-2 text-slate-600 dark:text-slate-300">
          {profile.lang === 'bn'
            ? `স্কোর: ${result.scorePct}% · আপনার রোডম্যাপ এখন এই লেভেল অনুযায়ী সাজানো হয়েছে।`
            : `Score: ${result.scorePct}% · Your roadmap has been unlocked up to your placement level.`}
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <Link
            to="/learn"
            className="inline-flex items-center gap-2 rounded-full bg-emerald-500 px-6 py-3 font-semibold text-slate-950 shadow-gold hover:bg-emerald-400"
          >
            {profile.lang === 'bn' ? 'শেখা শুরু করুন' : 'Start Learning'}
            <ArrowRight className="h-4 w-4" />
          </Link>
          <button
            type="button"
            onClick={() => {
              setResult(null);
              setAnswers({});
              setSecondsLeft(15 * 60);
            }}
            className="rounded-full border border-slate-300 dark:border-slate-700 px-5 py-3 text-sm font-medium hover:bg-slate-100 dark:hover:bg-slate-800"
          >
            {profile.lang === 'bn' ? 'আবার টেস্ট দিন' : 'Retake Test'}
          </button>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={handleFinish} className="mx-auto max-w-3xl space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5">
        <div>
          <h1 className="text-xl font-bold text-slate-900 dark:text-white">
            {profile.lang === 'bn'
              ? '১৫ মিনিটের ফ্রি প্লেসমেন্ট টেস্ট'
              : '15-Minute Free Placement Test'}
          </h1>
          <p className="text-sm text-slate-500 dark:text-slate-400">
            Vocabulary · Grammar · Listening · Speaking
          </p>
        </div>
        <div className="inline-flex items-center gap-2 rounded-full bg-amber-500/15 px-3.5 py-2 text-sm font-semibold text-amber-600 dark:text-amber-300">
          <Clock className="h-4 w-4" />
          {mins}:{secs}
        </div>
      </div>

      {PLACEMENT_QUESTIONS.map((q, idx) => (
        <div
          key={q.id}
          className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5"
        >
          <span className="rounded-full bg-slate-100 dark:bg-slate-800 px-2.5 py-0.5 text-xs font-semibold uppercase text-slate-500 dark:text-slate-300">
            {idx + 1}. {q.section}
          </span>
          <p className="mt-2 font-semibold text-slate-900 dark:text-white">{q.prompt}</p>
          {profile.lang === 'bn' && (
            <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">{q.promptBn}</p>
          )}

          {q.audioText && (
            <button
              type="button"
              onClick={() => speakText(q.audioText!)}
              className="mt-3 inline-flex items-center gap-2 rounded-xl bg-emerald-500/15 px-3.5 py-2 text-sm font-medium text-emerald-600 dark:text-emerald-300"
            >
              <Volume2 className="h-4 w-4" />
              {profile.lang === 'bn' ? 'অডিও শুনুন' : 'Play Audio'}
            </button>
          )}

          {q.options ? (
            <div className="mt-3 grid gap-2 sm:grid-cols-2">
              {q.options.map((opt) => (
                <button
                  type="button"
                  key={opt}
                  onClick={() => setAnswers((prev) => ({ ...prev, [q.id]: opt }))}
                  className={`rounded-xl border px-4 py-2.5 text-left text-sm font-medium transition ${
                    answers[q.id] === opt
                      ? 'border-emerald-500 bg-emerald-500/15 text-emerald-600 dark:text-emerald-300'
                      : 'border-slate-200 dark:border-slate-800 hover:border-slate-300 dark:hover:border-slate-700'
                  }`}
                >
                  {opt}
                </button>
              ))}
            </div>
          ) : (
            <input
              type="text"
              value={answers[q.id] ?? ''}
              onChange={(e) => setAnswers((prev) => ({ ...prev, [q.id]: e.target.value }))}
              placeholder="I practice English for twenty minutes every day"
              className="mt-3 w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 px-4 py-2.5 text-sm"
            />
          )}
        </div>
      ))}

      <button
        type="submit"
        className="w-full rounded-full bg-emerald-500 px-6 py-3.5 font-bold text-slate-950 shadow-gold hover:bg-emerald-400 transition"
      >
        {profile.lang === 'bn' ? 'লেভেল ফলাফল দেখুন' : 'Calculate My Level'}
      </button>
    </form>
  );
};

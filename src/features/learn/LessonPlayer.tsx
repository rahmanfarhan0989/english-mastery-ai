import React, { useState } from 'react';
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  BookOpen,
  CheckCircle2,
  Clock,
  Headphones,
  MessageSquare,
  Sparkles,
  Volume2,
} from 'lucide-react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { getLessonById, getNextLessonId } from '../../data/curriculum';
import { useApp } from '../../context/AppContext';
import { speakText } from '../../utils/speech';
import { QuizEngine } from '../quiz/QuizEngine';
import { scheduleWrongItem } from '../../utils/srs';

const STAGE_TABS = [
  { key: 'warmUp', labelEn: '1. Warm-up', labelBn: '১. ওয়ার্ম-আপ', min: 2 },
  { key: 'explanation', labelEn: '2. Bangla Guide', labelBn: '২. বাংলা ব্যাখ্যা', min: 4 },
  { key: 'examples', labelEn: '3. Examples & Audio', labelBn: '৩. উদাহরণ ও অডিও', min: 3 },
  { key: 'practice', labelEn: '4. Practice', labelBn: '৪. প্র্যাকটিস', min: 6 },
  { key: 'task', labelEn: '5. Speaking/Writing', labelBn: '৫. টাস্ক', min: 3 },
  { key: 'quiz', labelEn: '6. Quiz (70% Unlock)', labelBn: '৬. কুইজ (৭০% পাস)', min: 2 },
] as const;

export const LessonPlayer: React.FC = () => {
  const { lessonId } = useParams<{ lessonId: string }>();
  const navigate = useNavigate();
  const { profile, recordLessonAttempt, upsertSrsItems } = useApp();
  const lesson = lessonId ? getLessonById(lessonId) : undefined;

  const [stepIdx, setStepIdx] = useState(0);
  const [warmUpChoice, setWarmUpChoice] = useState<string | null>(null);
  const [taskInput, setTaskInput] = useState('');
  const [showSample, setShowSample] = useState(false);

  if (!lesson) {
    return (
      <div className="mx-auto max-w-2xl rounded-2xl border border-slate-200 dark:border-slate-800 p-8 text-center">
        <p className="text-lg font-semibold">Lesson not found.</p>
        <Link to="/learn" className="mt-4 inline-block text-emerald-600 underline">
          Back to Roadmap
        </Link>
      </div>
    );
  }

  const nextLessonId = getNextLessonId(lesson.id);
  const lang = profile.lang;
  const currentTab = STAGE_TABS[stepIdx];

  const handleQuizComplete = async (res: {
    scorePct: number;
    passed: boolean;
    wrongQuestions: typeof lesson.stages.quiz.questions;
  }) => {
    const xpEarned = res.passed ? 40 : 15;
    await recordLessonAttempt(lesson.id, nextLessonId, res.scorePct, xpEarned);
    if (res.wrongQuestions.length > 0) {
      const now = new Date();
      await upsertSrsItems(res.wrongQuestions.map((q) => scheduleWrongItem(q, now)));
    }
  };

  return (
    <div className="mx-auto max-w-4xl space-y-6">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <button
          type="button"
          onClick={() => navigate('/learn')}
          className="inline-flex items-center gap-2 text-sm font-medium text-slate-500 hover:text-slate-900 dark:hover:text-white"
        >
          <ArrowLeft className="h-4 w-4" />
          {lang === 'bn' ? 'রোডম্যাপে ফিরুন' : 'Back to Roadmap'}
        </button>
        <div className="inline-flex items-center gap-2 rounded-full bg-emerald-500/15 px-3 py-1 text-xs font-semibold text-emerald-600 dark:text-emerald-300">
          <Clock className="h-3.5 w-3.5" />
          {lesson.durationMin} min · {lesson.courseId.toUpperCase()} #{lesson.order}
        </div>
      </div>

      {/* Title Card */}
      <div className="rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6">
        <h1 className="text-2xl font-extrabold text-slate-900 dark:text-white">
          {lang === 'bn' ? lesson.titleBn : lesson.titleEn}
        </h1>
        {!lesson.isReady && (
          <p className="mt-2 inline-flex items-center gap-2 rounded-xl bg-amber-500/15 px-3 py-1.5 text-xs font-medium text-amber-600 dark:text-amber-300">
            <Sparkles className="h-3.5 w-3.5" />
            {lang === 'bn'
              ? 'উচ্চতর লেভেল প্রিভিউ — ফাউন্ডেশন ও বিল্ডার (A0–A2) সম্পূর্ণ প্রস্তুত।'
              : 'Upper-level preview — full interactive lessons are live for Foundation & Builder (A0–A2).'}
          </p>
        )}

        {/* 6-Stage Progress Stepper */}
        <div className="mt-5 grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-6">
          {STAGE_TABS.map((tab, idx) => (
            <button
              type="button"
              key={tab.key}
              onClick={() => setStepIdx(idx)}
              className={`rounded-full border px-3 py-2 text-left text-xs transition ${
                idx === stepIdx
                  ? 'border-emerald-500 bg-emerald-500/15 font-bold text-emerald-600 dark:text-emerald-300'
                  : idx < stepIdx
                    ? 'border-emerald-500/30 bg-emerald-500/5 text-slate-700 dark:text-slate-200'
                    : 'border-slate-200 dark:border-slate-800 text-slate-500 dark:text-slate-400'
              }`}
            >
              <div className="truncate">{lang === 'bn' ? tab.labelBn : tab.labelEn}</div>
              <div className="mt-0.5 text-[10px] opacity-75">{tab.min} min</div>
            </button>
          ))}
        </div>
      </div>

      {/* Stage Content */}
      <div className="rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6">
        {currentTab.key === 'warmUp' && (
          <div className="space-y-4">
            <h2 className="text-lg font-bold text-slate-900 dark:text-white">
              {lang === 'bn' ? lesson.stages.warmUp.promptBn : lesson.stages.warmUp.promptEn}
            </h2>
            <p className="text-sm text-slate-600 dark:text-slate-300">
              {lesson.stages.warmUp.quickQuestion}
            </p>
            <div className="grid gap-2.5 sm:grid-cols-2">
              {lesson.stages.warmUp.quickOptions.map((opt) => {
                const chosen = warmUpChoice === opt;
                const isCorrect = opt === lesson.stages.warmUp.quickAnswer;
                return (
                  <button
                    type="button"
                    key={opt}
                    onClick={() => setWarmUpChoice(opt)}
                    className={`rounded-xl border p-3.5 text-left text-sm font-medium transition ${
                      chosen
                        ? isCorrect
                          ? 'border-success-500 bg-success-500/15 text-success-600 dark:text-success-300'
                          : 'border-rose-500 bg-rose-500/10 text-rose-500'
                        : 'border-slate-200 dark:border-slate-800 hover:border-slate-300 dark:hover:border-slate-700'
                    }`}
                  >
                    {opt}
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {currentTab.key === 'explanation' && (
          <div className="space-y-5">
            <div className="flex items-center gap-2 text-emerald-600 font-semibold text-sm">
              <BookOpen className="h-4 w-4" />
              {lang === 'bn' ? 'বাংলায় সহজ ব্যাখ্যা' : 'Clear Bangla & English Guide'}
            </div>
            <p className="text-base font-medium text-slate-900 dark:text-white">
              {lang === 'bn'
                ? lesson.stages.explanation.whenToUseBn
                : lesson.stages.explanation.whenToUseEn}
            </p>
            <div className="rounded-2xl bg-slate-100 dark:bg-slate-800/80 p-4 font-mono text-sm text-emerald-600 dark:text-emerald-300">
              {lesson.stages.explanation.structure}
            </div>
            <ul className="space-y-2 text-sm text-slate-700 dark:text-slate-300">
              {lesson.stages.explanation.rulesBn.map((rule) => (
                <li key={rule} className="flex items-start gap-2">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
                  <span>{rule}</span>
                </li>
              ))}
            </ul>
            <div className="rounded-2xl border border-amber-500/30 bg-amber-500/10 p-4">
              <div className="flex items-center gap-2 text-sm font-bold text-amber-600 dark:text-amber-300">
                <AlertTriangle className="h-4 w-4" />
                {lang === 'bn' ? 'সাধারণ ভুল (Common Mistake)' : 'Common Mistake'}
              </div>
              <p className="mt-2 text-sm">
                <span className="line-through text-rose-500">
                  {lesson.stages.explanation.commonMistake.wrong}
                </span>{' '}
                →{' '}
                <span className="font-semibold text-success-600 dark:text-success-400">
                  {lesson.stages.explanation.commonMistake.right}
                </span>
              </p>
              <p className="mt-1 text-xs text-slate-600 dark:text-slate-300">
                {lesson.stages.explanation.commonMistake.noteBn}
              </p>
            </div>
          </div>
        )}

        {currentTab.key === 'examples' && (
          <div className="space-y-4">
            <div className="flex items-center gap-2 text-sm font-semibold text-sky-600">
              <Headphones className="h-4 w-4" />
              {lang === 'bn' ? 'উদাহরণ শুনুন ও পড়ুন' : 'Listen & Read Examples'}
            </div>
            <div className="space-y-3">
              {lesson.stages.examples.items.map((ex) => (
                <div
                  key={ex.en}
                  className="flex items-center justify-between gap-4 rounded-2xl border border-slate-200 dark:border-slate-800 p-4"
                >
                  <div>
                    <p className="font-semibold text-slate-900 dark:text-white">{ex.en}</p>
                    <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">{ex.bn}</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => speakText(ex.en)}
                    aria-label={`Play ${ex.en}`}
                    className="shrink-0 rounded-xl bg-emerald-500/15 p-2.5 text-emerald-600 dark:text-emerald-300 hover:bg-emerald-500/25"
                  >
                    <Volume2 className="h-5 w-5" />
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        {currentTab.key === 'practice' && (
          <QuizEngine
            questions={lesson.stages.practice.drills}
            lang={lang}
            title={lang === 'bn' ? 'গাইডেড প্র্যাকটিস (Listening & Speaking)' : 'Guided Practice'}
            onComplete={() => {}}
          />
        )}

        {currentTab.key === 'task' && (
          <div className="space-y-4">
            <div className="flex items-center gap-2 text-sm font-semibold text-indigo-600">
              <MessageSquare className="h-4 w-4" />
              {lesson.stages.task.mode.toUpperCase()} TASK (3 min)
            </div>
            <p className="text-base font-semibold text-slate-900 dark:text-white">
              {lang === 'bn' ? lesson.stages.task.promptBn : lesson.stages.task.promptEn}
            </p>
            <textarea
              rows={4}
              value={taskInput}
              onChange={(e) => setTaskInput(e.target.value)}
              placeholder={
                lang === 'bn'
                  ? 'এখানে আপনার উত্তর লিখুন বা নোট করুন...'
                  : 'Write or draft your response here...'
              }
              className="w-full rounded-2xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 p-4 text-sm focus:border-emerald-500 focus:outline-none"
            />
            <button
              type="button"
              onClick={() => setShowSample((s) => !s)}
              className="text-sm font-medium text-emerald-600 hover:underline"
            >
              {showSample
                ? lang === 'bn'
                  ? 'নমুনা উত্তর লুকান'
                  : 'Hide Sample Answer'
                : lang === 'bn'
                  ? 'নমুনা উত্তর দেখুন'
                  : 'View Sample Answer'}
            </button>
            {showSample && (
              <div className="rounded-2xl bg-slate-100 dark:bg-slate-800 p-4 text-sm text-slate-700 dark:text-slate-200">
                {lesson.stages.task.sampleAnswer}
              </div>
            )}
          </div>
        )}

        {currentTab.key === 'quiz' && (
          <div className="space-y-4">
            <p className="text-sm text-slate-500 dark:text-slate-400">
              {lang === 'bn'
                ? 'পরবর্তী লেসন আনলক করতে কমপক্ষে ৭০% নম্বর পেতে হবে।'
                : 'Score at least 70% to unlock the next lesson.'}
            </p>
            <QuizEngine
              questions={lesson.stages.quiz.questions}
              lang={lang}
              onComplete={handleQuizComplete}
            />
          </div>
        )}
      </div>

      {/* Stage Footer Nav */}
      <div className="flex items-center justify-between">
        <button
          type="button"
          disabled={stepIdx === 0}
          onClick={() => setStepIdx((s) => Math.max(0, s - 1))}
          className="inline-flex items-center gap-2 rounded-full border border-slate-300 dark:border-slate-700 px-4 py-2.5 text-sm font-medium disabled:opacity-40"
        >
          <ArrowLeft className="h-4 w-4" />
          {lang === 'bn' ? 'আগের ধাপ' : 'Previous'}
        </button>

        {stepIdx < STAGE_TABS.length - 1 ? (
          <button
            type="button"
            onClick={() => setStepIdx((s) => Math.min(STAGE_TABS.length - 1, s + 1))}
            className="inline-flex items-center gap-2 rounded-full bg-emerald-500 px-5 py-2.5 text-sm font-semibold text-slate-950 shadow-gold hover:bg-emerald-400"
          >
            {lang === 'bn' ? 'পরবর্তী ধাপ' : 'Next Stage'}
            <ArrowRight className="h-4 w-4" />
          </button>
        ) : (
          nextLessonId && (
            <Link
              to={`/lesson/${nextLessonId}`}
              onClick={() => setStepIdx(0)}
              className="inline-flex items-center gap-2 rounded-full bg-emerald-500 px-5 py-2.5 text-sm font-semibold text-slate-950 shadow-gold hover:bg-emerald-400"
            >
              {lang === 'bn' ? 'পরবর্তী লেসনে যান' : 'Go to Next Lesson'}
              <ArrowRight className="h-4 w-4" />
            </Link>
          )
        )}
      </div>
    </div>
  );
};

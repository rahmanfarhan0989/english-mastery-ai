import React, { useState } from 'react';
import {
  Award,
  Calendar,
  CheckCircle2,
  ClipboardList,
  Layers,
  Volume2,
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import {
  BASIC_TRAINING_QUIZ_A,
  BASIC_TRAINING_QUIZ_B,
  BASIC_TRAINING_QUIZ_C,
  BASIC_TRAINING_QUIZ_STEP2,
  BASIC_TRAINING_TRACKS,
  STEP2_DRILL_12,
  THIRTY_DAY_MASTER_PLAN,
  type TrainingTrack,
} from '../../data/basicTraining';
import { QuizEngine } from '../../features/quiz/QuizEngine';
import { playTapSound } from '../../utils/soundEffects';
import { speakText } from '../../utils/speech';

type BootcampTab = 'tracks' | 'step2' | 'quizzes' | 'plan';

export const AppBasicTrainingPage: React.FC = () => {
  const { profile } = useApp();
  const [tab, setTab] = useState<BootcampTab>('tracks');
  const [activeTrackId, setActiveTrackId] = useState<TrainingTrack['id']>('grammar');
  const [completedSteps, setCompletedSteps] = useState<Record<string, boolean>>(() => {
    try {
      const raw = window.localStorage.getItem('em_basic_training_steps');
      return raw ? (JSON.parse(raw) as Record<string, boolean>) : {};
    } catch {
      return {};
    }
  });
  const [activeQuiz, setActiveQuiz] = useState<'step2' | 'quizA' | 'quizB' | 'quizC'>('step2');
  const [offerWho, setOfferWho] = useState('');
  const [offerResult, setOfferResult] = useState('');
  const [offerSteps, setOfferSteps] = useState('');
  const [offerSafe, setOfferSafe] = useState('');

  const activeTrack =
    BASIC_TRAINING_TRACKS.find((t) => t.id === activeTrackId) ?? BASIC_TRAINING_TRACKS[0];

  const toggleStep = (key: string) => {
    playTapSound();
    setCompletedSteps((prev) => {
      const next = { ...prev, [key]: !prev[key] };
      try {
        window.localStorage.setItem('em_basic_training_steps', JSON.stringify(next));
      } catch {
        // Ignore storage errors
      }
      return next;
    });
  };

  const totalSteps = BASIC_TRAINING_TRACKS.reduce((sum, t) => sum + t.steps.length, 0);
  const doneCount = Object.values(completedSteps).filter(Boolean).length;

  const quizMap = {
    step2: { title: 'Step 2 Deep Pack Quiz (10 Qs)', qs: BASIC_TRAINING_QUIZ_STEP2 },
    quizA: { title: 'Quiz A — Grammar (10 Qs)', qs: BASIC_TRAINING_QUIZ_A },
    quizB: { title: 'Quiz B — Communication + IELTS (10 Qs)', qs: BASIC_TRAINING_QUIZ_B },
    quizC: { title: 'Quiz C — Marketing + Leadership (10 Qs)', qs: BASIC_TRAINING_QUIZ_C },
  };

  return (
    <div className="space-y-6 pb-24">
      <div className="rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 flex flex-wrap items-center justify-between gap-4">
        <div>
          <span className="rounded-full bg-indigo-500/15 px-3 py-1 text-xs font-bold text-indigo-600">
            5 Tracks • 51 Steps • 40 Bootcamp Quizzes
          </span>
          <h1 className="mt-2 text-2xl font-extrabold text-slate-900 dark:text-white">
            Step-by-Step Basic Training
          </h1>
          <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
            Master the fundamentals step-by-step across Grammar, Communication, IELTS, Marketing, and Leadership.
          </p>
        </div>
        <div className="text-right">
          <div className="text-2xl font-extrabold text-emerald-600">
            {doneCount} / {totalSteps}
          </div>
          <div className="text-xs text-slate-500">Steps Completed</div>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex flex-wrap gap-2">
        {[
          { id: 'tracks' as const, label: '5-Track Ladder (51 Steps)', icon: Layers },
          { id: 'step2' as const, label: 'Step 2 Deep Pack & 12-Drill', icon: ClipboardList },
          { id: 'quizzes' as const, label: 'Bootcamp Quizzes (40 Qs)', icon: Award },
          { id: 'plan' as const, label: '30-Day Plan & Offer Builder', icon: Calendar },
        ].map((t) => {
          const Icon = t.icon;
          return (
            <button
              key={t.id}
              type="button"
              onClick={() => setTab(t.id)}
              className={`inline-flex items-center gap-2 rounded-xl px-4 py-2 text-xs font-bold transition ${
                tab === t.id
                  ? 'bg-emerald-500 text-slate-950'
                  : 'border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-300'
              }`}
            >
              <Icon className="h-4 w-4" />
              {t.label}
            </button>
          );
        })}
      </div>

      {/* Tab 1: 5 Tracks */}
      {tab === 'tracks' && (
        <div className="space-y-5">
          <div className="flex flex-wrap gap-2">
            {BASIC_TRAINING_TRACKS.map((tr) => (
              <button
                key={tr.id}
                type="button"
                onClick={() => setActiveTrackId(tr.id)}
                className={`rounded-xl px-3.5 py-2 text-xs font-bold transition ${
                  activeTrackId === tr.id
                    ? 'bg-slate-900 dark:bg-white text-white dark:text-slate-950'
                    : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300'
                }`}
              >
                {tr.title}
              </button>
            ))}
          </div>

          <div className="rounded-2xl bg-emerald-500/10 border border-emerald-500/30 p-4">
            <h2 className="font-bold text-slate-900 dark:text-white">{activeTrack.title}</h2>
            <p className="text-xs text-slate-600 dark:text-slate-300 mt-1">
              {activeTrack.subtitle} — <strong>Outcome:</strong> {activeTrack.outcome}
            </p>
          </div>

          <div className="space-y-3">
            {activeTrack.steps.map((st) => {
              const key = `${activeTrack.id}-${st.step}`;
              const done = !!completedSteps[key];
              return (
                <div
                  key={key}
                  className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 space-y-2.5"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="text-xs font-bold uppercase text-indigo-600">
                      Step {st.step} of {activeTrack.steps.length}
                    </span>
                    <button
                      type="button"
                      onClick={() => toggleStep(key)}
                      className={`inline-flex items-center gap-1 rounded-lg px-3 py-1 text-xs font-bold ${
                        done
                          ? 'bg-emerald-500 text-slate-950'
                          : 'border border-slate-300 dark:border-slate-700 text-slate-600 dark:text-slate-300'
                      }`}
                    >
                      <CheckCircle2 className="h-3.5 w-3.5" />
                      {done ? 'Completed' : 'Mark Done'}
                    </button>
                  </div>
                  <h3 className="text-base font-extrabold text-slate-900 dark:text-white">
                    {st.title}
                  </h3>
                  <p className="text-xs text-slate-600 dark:text-slate-300">{st.coreIdea}</p>
                  <p className="rounded-xl bg-slate-50 dark:bg-slate-950/60 p-3 text-xs text-slate-700 dark:text-slate-300">
                    <strong>Rule:</strong> {st.rule}
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {st.examples.map((ex) => (
                      <button
                        key={ex}
                        type="button"
                        onClick={() => speakText(ex)}
                        className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-500/10 px-2.5 py-1 text-xs text-emerald-700 dark:text-emerald-300"
                      >
                        <Volume2 className="h-3 w-3" /> {ex}
                      </button>
                    ))}
                  </div>
                  <p className="text-xs text-rose-500">
                    <strong>Avoid:</strong> {st.commonMistake}
                  </p>
                  <p className="text-xs font-semibold text-emerald-600 dark:text-emerald-400">
                    10-Min Action: {st.practiceTask}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Tab 2: Step 2 Deep Pack */}
      {tab === 'step2' && (
        <div className="space-y-6">
          <div className="rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 space-y-3">
            <h2 className="text-lg font-bold text-slate-900 dark:text-white">
              Step 2 Deep Pack: Subject + Verb (-s / -es Drill)
            </h2>
            <p className="text-xs text-slate-600 dark:text-slate-300">
              Complete all 12 sentences below. Answers and grammar reasons unlock right after submission.
            </p>
          </div>
          <QuizEngine
            questions={STEP2_DRILL_12}
            lang={profile.lang}
            title="12-Sentence -s / -es Drill"
            onComplete={() => {}}
          />
        </div>
      )}

      {/* Tab 3: Quizzes */}
      {tab === 'quizzes' && (
        <div className="space-y-5">
          <div className="flex flex-wrap gap-2">
            {(Object.keys(quizMap) as Array<keyof typeof quizMap>).map((qk) => (
              <button
                key={qk}
                type="button"
                onClick={() => setActiveQuiz(qk)}
                className={`rounded-xl px-3.5 py-2 text-xs font-bold ${
                  activeQuiz === qk
                    ? 'bg-slate-900 dark:bg-white text-white dark:text-slate-950'
                    : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300'
                }`}
              >
                {quizMap[qk].title}
              </button>
            ))}
          </div>
          <QuizEngine
            key={activeQuiz}
            questions={quizMap[activeQuiz].qs}
            lang={profile.lang}
            title={quizMap[activeQuiz].title}
            onComplete={() => {}}
          />
        </div>
      )}

      {/* Tab 4: 30-Day Plan & Offer Builder */}
      {tab === 'plan' && (
        <div className="space-y-6">
          <div className="grid gap-4 sm:grid-cols-2">
            {THIRTY_DAY_MASTER_PLAN.map((w) => (
              <div
                key={w.week}
                className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 space-y-2"
              >
                <div className="text-xs font-bold uppercase text-emerald-600">{w.week}</div>
                <div className="text-sm font-bold text-slate-900 dark:text-white">{w.focus}</div>
                <div className="text-xs text-slate-500">Output: {w.output}</div>
              </div>
            ))}
          </div>

          <div className="rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 space-y-4">
            <h2 className="text-lg font-bold text-slate-900 dark:text-white">
              Worksheet: My 1-Line Offer Builder
            </h2>
            <div className="grid gap-3 sm:grid-cols-2">
              <input
                type="text"
                value={offerWho}
                onChange={(e) => setOfferWho(e.target.value)}
                placeholder="Who (e.g., local roofing companies)"
                className="rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 px-3 py-2 text-xs"
              />
              <input
                type="text"
                value={offerResult}
                onChange={(e) => setOfferResult(e.target.value)}
                placeholder="Result (e.g., get 15+ monthly quote calls)"
                className="rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 px-3 py-2 text-xs"
              />
              <input
                type="text"
                value={offerSteps}
                onChange={(e) => setOfferSteps(e.target.value)}
                placeholder="Steps (e.g., optimizing Google Maps & reviews)"
                className="rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 px-3 py-2 text-xs"
              />
              <input
                type="text"
                value={offerSafe}
                onChange={(e) => setOfferSafe(e.target.value)}
                placeholder="Safe First Step (e.g., a free 10-minute audit)"
                className="rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 px-3 py-2 text-xs"
              />
            </div>
            <div className="rounded-2xl bg-emerald-500/10 p-4 text-sm font-semibold text-emerald-700 dark:text-emerald-300">
              “I help {offerWho || '[who]'} get {offerResult || '[result]'} by{' '}
              {offerSteps || '[steps]'}, starting with {offerSafe || '[safe first step]'}.”
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

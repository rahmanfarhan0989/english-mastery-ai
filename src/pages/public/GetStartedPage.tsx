import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  ArrowRight,
  CheckCircle2,
  Clock,
  Compass,
  Mic,
  MicOff,
  Sparkles,
  Target,
} from 'lucide-react';
import { SeoHead } from '../../components/SeoHead';
import { useApp } from '../../context/AppContext';
import type { CefrLevel } from '../../types/domain';
import { playFanfare, playTapSound } from '../../utils/soundEffects';
import { isSpeechRecognitionSupported, startSpeechRecognition } from '../../utils/speech';

const GOALS = [
  { id: 'ielts', title: 'IELTS Band 7.5+', desc: 'Academic or General Training exam mastery' },
  { id: 'freelance', title: 'Freelancing & Client Calls', desc: 'Pitch, negotiate, and close global clients' },
  { id: 'career', title: 'Global Job Interviews', desc: 'Ace behavioral and technical interviews' },
  { id: 'fluency', title: 'Everyday Fluency', desc: 'Speak naturally in daily conversations' },
];

const LEVELS: Array<{ id: CefrLevel; label: string; desc: string }> = [
  { id: 'A0-A1', label: 'A0–A1 Beginner', desc: 'Starting from basics & simple sentences' },
  { id: 'A2', label: 'A2 Elementary', desc: 'Handle daily topics with short answers' },
  { id: 'B1', label: 'B1 Intermediate', desc: 'Express opinions & tell stories' },
  { id: 'B2', label: 'B2 Upper-Intermediate', desc: 'Fluent workplace & academic discussion' },
];

const DAILY_MINS = [
  { mins: 5, label: '5 min / day', tag: 'Tea-Break Micro Sprint' },
  { mins: 15, label: '15 min / day', tag: 'Recommended Habit' },
  { mins: 30, label: '30 min / day', tag: 'Fast-Track Intensive' },
];

export const GetStartedPage: React.FC = () => {
  const navigate = useNavigate();
  const { updateProfile } = useApp();

  const [step, setStep] = useState(1);
  const [goal, setGoal] = useState('ielts');
  const [level, setLevel] = useState<CefrLevel>('A2');
  const [dailyGoalMin, setDailyGoalMin] = useState(15);
  const [micSample, setMicSample] = useState('');
  const [listening, setListening] = useState(false);

  const handleMic = () => {
    if (!isSpeechRecognitionSupported()) return;
    setListening(true);
    startSpeechRecognition(
      (transcript) => {
        setMicSample((prev) => (prev ? `${prev} ${transcript}` : transcript));
        setListening(false);
      },
      () => setListening(false)
    );
  };

  const handleFinish = async () => {
    playFanfare();
    await updateProfile({
      level,
      dailyGoalMin,
      placementDone: true,
    });
    navigate(goal === 'ielts' ? '/ielts/' : '/app');
  };

  return (
    <div className="mx-auto max-w-3xl px-4 py-10 space-y-6 pb-24">
      <SeoHead
        title="Get Started — Personalized English Roadmap | English Mastery AI"
        description="Build your custom English & IELTS study plan in 60 seconds with a quick speaking check."
      />

      {/* Progress */}
      <div className="space-y-2">
        <div className="flex items-center justify-between text-xs font-bold uppercase tracking-wider text-emerald-500">
          <span>Step {step} of 4</span>
          <span>60-Second Setup</span>
        </div>
        <div className="h-2 w-full overflow-hidden rounded-full bg-slate-200 dark:bg-slate-800">
          <div
            className="h-full bg-gradient-to-r from-indigo-500 to-emerald-500 transition-all"
            style={{ width: `${(step / 4) * 100}%` }}
          />
        </div>
      </div>

      {/* Step 1: Goal */}
      {step === 1 && (
        <div className="rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 sm:p-8 space-y-5">
          <div className="flex items-center gap-2 text-indigo-500 text-xs font-bold uppercase">
            <Target className="h-4 w-4" /> Step 1 • Primary Goal
          </div>
          <h1 className="text-2xl font-extrabold text-slate-900 dark:text-white">
            What is your #1 English goal right now?
          </h1>
          <div className="grid gap-3 sm:grid-cols-2">
            {GOALS.map((g) => (
              <button
                key={g.id}
                type="button"
                onClick={() => {
                  playTapSound();
                  setGoal(g.id);
                }}
                className={`rounded-2xl border p-4 text-left transition min-h-[72px] ${
                  goal === g.id
                    ? 'border-emerald-500 bg-emerald-500/10'
                    : 'border-slate-200 dark:border-slate-800 hover:border-indigo-400'
                }`}
              >
                <div className="font-bold text-slate-900 dark:text-white">{g.title}</div>
                <div className="mt-1 text-xs text-slate-500 dark:text-slate-400">{g.desc}</div>
              </button>
            ))}
          </div>
          <div className="flex justify-end">
            <button
              type="button"
              onClick={() => {
                playTapSound();
                setStep(2);
              }}
              className="inline-flex items-center gap-2 rounded-xl bg-emerald-500 px-5 py-3 text-sm font-bold text-slate-950 hover:bg-emerald-400"
            >
              Continue <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      )}

      {/* Step 2: Level */}
      {step === 2 && (
        <div className="rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 sm:p-8 space-y-5">
          <div className="flex items-center gap-2 text-indigo-500 text-xs font-bold uppercase">
            <Compass className="h-4 w-4" /> Step 2 • Current Level
          </div>
          <h2 className="text-2xl font-extrabold text-slate-900 dark:text-white">
            Where are you starting from?
          </h2>
          <div className="grid gap-3 sm:grid-cols-2">
            {LEVELS.map((l) => (
              <button
                key={l.id}
                type="button"
                onClick={() => {
                  playTapSound();
                  setLevel(l.id);
                }}
                className={`rounded-2xl border p-4 text-left transition ${
                  level === l.id
                    ? 'border-emerald-500 bg-emerald-500/10'
                    : 'border-slate-200 dark:border-slate-800 hover:border-indigo-400'
                }`}
              >
                <div className="font-bold text-slate-900 dark:text-white">{l.label}</div>
                <div className="mt-1 text-xs text-slate-500 dark:text-slate-400">{l.desc}</div>
              </button>
            ))}
          </div>
          <div className="flex justify-between">
            <button
              type="button"
              onClick={() => setStep(1)}
              className="rounded-xl border border-slate-300 dark:border-slate-700 px-4 py-2.5 text-sm font-semibold"
            >
              ← Back
            </button>
            <button
              type="button"
              onClick={() => {
                playTapSound();
                setStep(3);
              }}
              className="inline-flex items-center gap-2 rounded-xl bg-emerald-500 px-5 py-3 text-sm font-bold text-slate-950"
            >
              Continue <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      )}

      {/* Step 3: Daily Commitment */}
      {step === 3 && (
        <div className="rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 sm:p-8 space-y-5">
          <div className="flex items-center gap-2 text-indigo-500 text-xs font-bold uppercase">
            <Clock className="h-4 w-4" /> Step 3 • Daily Micro-Goal
          </div>
          <h2 className="text-2xl font-extrabold text-slate-900 dark:text-white">
            Pick a realistic daily practice habit
          </h2>
          <div className="grid gap-3 sm:grid-cols-3">
            {DAILY_MINS.map((d) => (
              <button
                key={d.mins}
                type="button"
                onClick={() => {
                  playTapSound();
                  setDailyGoalMin(d.mins);
                }}
                className={`rounded-2xl border p-4 text-left transition ${
                  dailyGoalMin === d.mins
                    ? 'border-emerald-500 bg-emerald-500/10'
                    : 'border-slate-200 dark:border-slate-800 hover:border-indigo-400'
                }`}
              >
                <div className="text-lg font-extrabold text-slate-900 dark:text-white">
                  {d.label}
                </div>
                <div className="mt-1 text-xs font-medium text-emerald-500">{d.tag}</div>
              </button>
            ))}
          </div>
          <div className="flex justify-between">
            <button
              type="button"
              onClick={() => setStep(2)}
              className="rounded-xl border border-slate-300 dark:border-slate-700 px-4 py-2.5 text-sm font-semibold"
            >
              ← Back
            </button>
            <button
              type="button"
              onClick={() => {
                playTapSound();
                setStep(4);
              }}
              className="inline-flex items-center gap-2 rounded-xl bg-emerald-500 px-5 py-3 text-sm font-bold text-slate-950"
            >
              Next: Quick Speaking Check <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      )}

      {/* Step 4: Quick Speaking Diagnostic */}
      {step === 4 && (
        <div className="rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 sm:p-8 space-y-5">
          <div className="flex items-center gap-2 text-emerald-500 text-xs font-bold uppercase">
            <Sparkles className="h-4 w-4" /> Step 4 • 30-Second Speaking Check
          </div>
          <h2 className="text-2xl font-extrabold text-slate-900 dark:text-white">
            Say or type one sentence about why you are learning English
          </h2>
          <textarea
            rows={3}
            value={micSample}
            onChange={(e) => setMicSample(e.target.value)}
            placeholder="Example: I am practicing English every day to achieve Band 7.5 in IELTS and work with global clients."
            className="w-full rounded-2xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 p-4 text-base text-slate-900 dark:text-white focus:border-emerald-500 focus:outline-none"
          />
          <div className="flex flex-wrap items-center justify-between gap-3">
            {isSpeechRecognitionSupported() && (
              <button
                type="button"
                onClick={handleMic}
                className={`inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-bold ${
                  listening
                    ? 'bg-rose-600 text-white'
                    : 'border border-slate-300 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800'
                }`}
              >
                {listening ? <MicOff className="h-4 w-4" /> : <Mic className="h-4 w-4" />}
                {listening ? 'Listening...' : 'Speak with Mic'}
              </button>
            )}
            <div className="text-xs font-semibold text-emerald-500 flex items-center gap-1.5">
              <CheckCircle2 className="h-4 w-4" />
              {micSample.trim()
                ? `${micSample.trim().split(/\s+/).length} words captured — Ready!`
                : 'Optional: skip or speak a sentence'}
            </div>
          </div>

          <div className="flex justify-between pt-2">
            <button
              type="button"
              onClick={() => setStep(3)}
              className="rounded-xl border border-slate-300 dark:border-slate-700 px-4 py-2.5 text-sm font-semibold"
            >
              ← Back
            </button>
            <button
              type="button"
              onClick={() => void handleFinish()}
              className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-indigo-600 to-emerald-500 px-6 py-3 text-sm font-bold text-white shadow-lg"
            >
              Launch My Personalized Plan <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

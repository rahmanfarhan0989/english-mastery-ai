import React, { useEffect, useState } from 'react';
import {
  BookOpen,
  Calendar,
  Clock,
  Headphones,
  Mic,
  PenTool,
  Play,
  RotateCcw,
  Volume2,
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import {
  IELTS_90_DAY_PLAN,
  IELTS_LISTENING_SET,
  IELTS_MODULE_STRATEGIES,
  IELTS_READING_SET,
  IELTS_SPEAKING_CARDS,
  IELTS_WRITING_MODELS,
} from '../../data/ieltsHub';
import { QuizEngine } from '../../features/quiz/QuizEngine';
import { scheduleWrongItem } from '../../utils/srs';
import { speakText } from '../../utils/speech';

type IeltsTab = 'strategies' | 'listening' | 'reading' | 'writing-speaking' | 'roadmap';

export const AppIeltsPage: React.FC = () => {
  const { profile, upsertSrsItems } = useApp();
  const bn = profile.lang === 'bn';
  const [tab, setTab] = useState<IeltsTab>('strategies');
  const [showTranscript, setShowTranscript] = useState(false);
  const [listeningSubmitted, setListeningSubmitted] = useState(false);
  const [cueSeconds, setCueSeconds] = useState(120);
  const [timerActive, setTimerActive] = useState(false);

  useEffect(() => {
    if (!timerActive) return;
    if (cueSeconds <= 0) {
      setTimerActive(false);
      return;
    }
    const id = window.setInterval(() => {
      setCueSeconds((s) => s - 1);
    }, 1000);
    return () => window.clearInterval(id);
  }, [timerActive, cueSeconds]);

  const playListeningAudio = () => {
    const fullText = IELTS_LISTENING_SET.transcript
      .map((line) => `${line.speaker} says: ${line.text}`)
      .join(' ');
    speakText(fullText, 0.92);
  };

  const tabs: Array<{ id: IeltsTab; label: string; icon: React.FC<{ className?: string }> }> = [
    { id: 'strategies', label: bn ? '৪ মডিউল স্ট্র্যাটেজি' : '4-Module Guide', icon: BookOpen },
    { id: 'listening', label: bn ? 'Listening ড্রিল' : 'Listening Drill', icon: Headphones },
    { id: 'reading', label: bn ? 'Reading (T/F/NG)' : 'Reading Drill', icon: BookOpen },
    { id: 'writing-speaking', label: bn ? 'Writing & Speaking' : 'Writing & Speaking', icon: PenTool },
    { id: 'roadmap', label: bn ? '৯০ দিনের রোডম্যাপ' : '90-Day Plan', icon: Calendar },
  ];

  return (
    <div className="space-y-6">
      <div>
        <span className="rounded-full bg-amber-500/15 px-3 py-1 text-xs font-bold text-amber-600">
          Academic &amp; General Training • Estimated Band Practice
        </span>
        <h1 className="mt-2 text-2xl font-extrabold text-slate-900 dark:text-white">
          {bn ? 'IELTS প্রিপারেশন হাব' : 'IELTS Preparation Hub'}
        </h1>
        <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
          {bn
            ? 'বিঃদ্রঃ অ্যাপের AI/প্র্যাকটিস স্কোরকে সবসময় "Estimated Band" হিসেবে দেখানো হয় (অফিশিয়াল স্কোর নয়)।'
            : 'Note: All practice scores are shown as "Estimated Band" (not an official IELTS score).'}
        </p>
      </div>

      {/* Tabs */}
      <div className="flex flex-wrap gap-2">
        {tabs.map((t) => {
          const Icon = t.icon;
          const active = tab === t.id;
          return (
            <button
              key={t.id}
              type="button"
              onClick={() => setTab(t.id)}
              className={`inline-flex items-center gap-2 rounded-xl px-4 py-2 text-sm font-semibold transition ${
                active
                  ? 'bg-emerald-500 text-slate-950'
                  : 'border border-slate-200 bg-white text-slate-700 hover:bg-slate-50 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300 dark:hover:bg-slate-800'
              }`}
            >
              <Icon className="h-4 w-4" />
              {t.label}
            </button>
          );
        })}
      </div>

      {/* Strategies */}
      {tab === 'strategies' && (
        <div className="grid gap-4 md:grid-cols-2">
          {IELTS_MODULE_STRATEGIES.map((m) => (
            <div
              key={m.id}
              className="rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 space-y-3"
            >
              <div className="flex items-center justify-between">
                <h2 className="text-lg font-bold text-slate-900 dark:text-white">{m.title}</h2>
                <span className="rounded-lg bg-emerald-500/15 px-2.5 py-1 text-xs font-semibold text-emerald-600">
                  {m.duration}
                </span>
              </div>
              <p className="text-xs font-semibold text-slate-500">{m.format}</p>
              {bn && (
                <>
                  <p className="text-sm text-slate-700 dark:text-slate-300">{m.summaryBn}</p>
                  <ul className="list-disc space-y-1 pl-5 text-xs text-slate-600 dark:text-slate-400">
                    {m.tipsBn.map((tip) => (
                      <li key={tip}>{tip}</li>
                    ))}
                  </ul>
                  <div className="rounded-xl bg-amber-500/10 p-3 text-xs font-medium text-amber-700 dark:text-amber-300">
                    {m.bandTrapBn}
                  </div>
                </>
              )}
            </div>
          ))}
        </div>
      )}

      {/* Listening */}
      {tab === 'listening' && (
        <div className="space-y-5">
          <div className="rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <h2 className="text-lg font-bold text-slate-900 dark:text-white">
                  {IELTS_LISTENING_SET.title}
                </h2>
                <p className="text-sm text-slate-500 dark:text-slate-400">
                  {bn
                    ? IELTS_LISTENING_SET.contextBn
                    : 'Listen to the conversation between a caller and a hall receptionist, then answer the questions.'}
                </p>
              </div>
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={playListeningAudio}
                  className="inline-flex items-center gap-2 rounded-xl bg-emerald-500 px-4 py-2 text-sm font-bold text-slate-950 hover:bg-emerald-400"
                >
                  <Volume2 className="h-4 w-4" />
                  {bn ? 'অডিও চালান' : 'Play Audio'}
                </button>
                {listeningSubmitted && (
                  <button
                    type="button"
                    onClick={() => setShowTranscript((v) => !v)}
                    className="rounded-xl border border-slate-300 dark:border-slate-700 px-3.5 py-2 text-xs font-semibold"
                  >
                    {showTranscript ? 'Hide Transcript' : 'Show Transcript'}
                  </button>
                )}
              </div>
            </div>

            {!listeningSubmitted && (
              <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
                {bn
                  ? 'নোট: নিচের কুইজটি সাবমিট করার পর ট্রান্সক্রিপ্ট এবং ডিস্ট্র্যাক্টর ট্র্যাপ বিশ্লেষণ আনলক হবে।'
                  : 'Transcript and distractor trap analysis unlock automatically after you submit your answers below.'}
              </p>
            )}

            {listeningSubmitted && showTranscript && (
              <div className="rounded-2xl bg-slate-50 dark:bg-slate-950/70 p-4 space-y-2 text-sm">
                {IELTS_LISTENING_SET.transcript.map((line, i) => (
                  <p key={i} className="text-slate-700 dark:text-slate-300">
                    <span className="font-bold text-emerald-600">{line.speaker}: </span>
                    {line.text}
                  </p>
                ))}
              </div>
            )}

            {listeningSubmitted && bn && (
              <div className="rounded-xl bg-amber-500/10 p-3 space-y-1 text-xs text-amber-700 dark:text-amber-300">
                <div className="font-bold">Distractor Trap Analysis:</div>
                {IELTS_LISTENING_SET.trapAnalysisBn.map((t) => (
                  <p key={t}>• {t}</p>
                ))}
              </div>
            )}
          </div>

          <QuizEngine
            questions={IELTS_LISTENING_SET.questions}
            lang={profile.lang}
            title="Listening Section 1 Quiz"
            onComplete={async (res) => {
              setListeningSubmitted(true);
              if (res.wrongQuestions.length > 0) {
                const now = new Date();
                await upsertSrsItems(
                  res.wrongQuestions.map((q) => scheduleWrongItem(q, now))
                );
              }
            }}
          />
        </div>
      )}

      {/* Reading */}
      {tab === 'reading' && (
        <div className="grid gap-6 lg:grid-cols-2">
          <div className="rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 space-y-4">
            <span className="text-xs font-bold uppercase text-emerald-600">
              {IELTS_READING_SET.topicTag}
            </span>
            <h2 className="text-xl font-bold text-slate-900 dark:text-white">
              {IELTS_READING_SET.title}
            </h2>
            <div className="space-y-4 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
              {IELTS_READING_SET.paragraphs.map((p) => (
                <p key={p.label}>
                  <span className="mr-2 inline-flex h-6 w-6 items-center justify-center rounded-md bg-emerald-500/15 text-xs font-bold text-emerald-600">
                    {p.label}
                  </span>
                  {p.text}
                </p>
              ))}
            </div>
          </div>

          <QuizEngine
            questions={IELTS_READING_SET.questions}
            lang={profile.lang}
            title="Reading Comprehension Check"
            onComplete={async () => {}}
          />
        </div>
      )}

      {/* Writing & Speaking */}
      {tab === 'writing-speaking' && (
        <div className="space-y-6">
          {/* Speaking Cue Card + Timer */}
          <div className="rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2">
                <Mic className="h-5 w-5 text-emerald-600" />
                <h2 className="text-lg font-bold text-slate-900 dark:text-white">
                  Speaking Part 2 &amp; Part 3 Models
                </h2>
              </div>
              <div className="flex items-center gap-2 rounded-xl bg-slate-100 dark:bg-slate-800 px-3 py-1.5 text-sm font-bold">
                <Clock className="h-4 w-4 text-emerald-600" />
                <span>
                  {Math.floor(cueSeconds / 60)}:{String(cueSeconds % 60).padStart(2, '0')}
                </span>
                <button
                  type="button"
                  onClick={() => setTimerActive((v) => !v)}
                  className="ml-2 rounded-lg bg-emerald-500 px-2.5 py-1 text-xs font-bold text-slate-950"
                >
                  <Play className="inline h-3 w-3 mr-0.5" />
                  {timerActive ? 'Pause' : '2-Min Timer'}
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setTimerActive(false);
                    setCueSeconds(120);
                  }}
                  className="rounded-lg p-1 text-slate-500 hover:bg-slate-200 dark:hover:bg-slate-700"
                >
                  <RotateCcw className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>

            <div className="grid gap-4 md:grid-cols-2">
              {IELTS_SPEAKING_CARDS.map((card) => (
                <div
                  key={card.id}
                  className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950/60 p-4 space-y-3"
                >
                  <div className="flex items-center justify-between">
                    <span className="rounded-full bg-indigo-500/15 px-2.5 py-0.5 text-xs font-bold text-indigo-600">
                      {card.part}
                    </span>
                    <button
                      type="button"
                      onClick={() => speakText(card.modelAnswer, 0.94)}
                      className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-600"
                    >
                      <Volume2 className="h-3.5 w-3.5" />
                      Listen Model
                    </button>
                  </div>
                  <p className="font-bold text-sm text-slate-900 dark:text-white">{card.prompt}</p>
                  {card.bullets && (
                    <ul className="list-disc pl-5 text-xs text-slate-500 space-y-0.5">
                      {card.bullets.map((b) => (
                        <li key={b}>{b}</li>
                      ))}
                    </ul>
                  )}
                  {bn && (
                    <p className="text-[11px] font-semibold text-emerald-600 dark:text-emerald-400">
                      {card.timingMapBn}
                    </p>
                  )}
                  <p className="text-xs leading-relaxed text-slate-700 dark:text-slate-300 whitespace-pre-line">
                    {card.modelAnswer}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Writing Models */}
          <div className="space-y-4">
            {IELTS_WRITING_MODELS.map((w) => (
              <div
                key={w.id}
                className="rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 space-y-3"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="rounded-full bg-emerald-500/15 px-3 py-1 text-xs font-bold text-emerald-600">
                    {w.taskType} • {w.topic}
                  </span>
                  <span className="text-xs font-bold text-amber-600">{w.estimatedBand}</span>
                </div>
                <p className="font-bold text-slate-900 dark:text-white">{w.prompt}</p>
                {bn && (
                  <div className="rounded-xl bg-slate-50 dark:bg-slate-950/60 p-3 space-y-1 text-xs text-slate-600 dark:text-slate-300">
                    {w.structureNotesBn.map((n) => (
                      <p key={n}>• {n}</p>
                    ))}
                  </div>
                )}
                <p className="text-sm leading-relaxed text-slate-700 dark:text-slate-300 whitespace-pre-line">
                  {w.modelAnswer}
                </p>
                <p className="text-xs italic text-slate-500">
                  Examiner Note: {w.examinerNoteEn}
                </p>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* 90-Day Roadmap */}
      {tab === 'roadmap' && (
        <div className="grid gap-4 md:grid-cols-3">
          {IELTS_90_DAY_PLAN.map((phase) => (
            <div
              key={phase.phase}
              className="rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 space-y-3"
            >
              <span className="text-xs font-bold uppercase text-emerald-600">{phase.days}</span>
              <h2 className="text-lg font-bold text-slate-900 dark:text-white">{phase.phase}</h2>
              {bn && <p className="text-xs text-slate-600 dark:text-slate-300">{phase.focusBn}</p>}
              <ul className="list-disc space-y-1.5 pl-4 text-xs text-slate-700 dark:text-slate-300">
                {phase.dailyChecklist.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

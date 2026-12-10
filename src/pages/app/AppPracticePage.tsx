import React, { useState } from 'react';
import {
  AlertTriangle,
  BookOpen,
  CheckCircle2,
  MessageSquare,
  RefreshCw,
  Sparkles,
  Volume2,
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { GOLDEN_FORMULAS, PHRASE_BANKS } from '../../data/communicationChat';
import {
  BANGLA_ERROR_CLINIC,
  GRAMMAR_50_TEST,
  TWELVE_TENSES_MASTER,
} from '../../data/grammarAndErrorClinic';
import { CommunicationChatCoach } from '../../features/chat/CommunicationChatCoach';
import { DebateArena } from '../../features/chat/DebateArena';
import { QuizEngine } from '../../features/quiz/QuizEngine';
import { advanceSrsItem, getDueSrsItems, scheduleWrongItem } from '../../utils/srs';
import { speakText } from '../../utils/speech';

const DAILY_WORDS = [
  { word: 'Improve', bn: 'উন্নতি করা', example: 'I want to improve my spoken English.' },
  { word: 'Routine', bn: 'দৈনন্দিন অভ্যাস', example: 'Reading is part of my morning routine.' },
  { word: 'Fluent', bn: 'সাবলীল', example: 'Daily practice makes you fluent.' },
  { word: 'Prepare', bn: 'প্রস্তুতি নেওয়া', example: 'She is preparing for IELTS.' },
  { word: 'Confident', bn: 'আত্মবিশ্বাসী', example: 'Speak slowly and stay confident.' },
];

type PracticeTab = 'chat' | 'grammar' | 'phrases' | 'srs';

export const AppPracticePage: React.FC = () => {
  const { profile, srsQueue, upsertSrsItems } = useApp();
  const bn = profile.lang === 'bn';
  const dueItems = getDueSrsItems(srsQueue);

  const [activeTab, setActiveTab] = useState<PracticeTab>('chat');
  const [revealed, setRevealed] = useState<Record<string, boolean>>({});
  const [clinicInputs, setClinicInputs] = useState<Record<string, string>>({});
  const [clinicSubmitted, setClinicSubmitted] = useState<Record<string, boolean>>({});
  const [show50Test, setShow50Test] = useState(false);
  const [testDoneSummary, setTestDoneSummary] = useState<number | null>(null);

  const handleSrsGrade = async (questionId: string, correct: boolean) => {
    const item = srsQueue.find((i) => i.questionId === questionId);
    if (!item) return;
    const updated = advanceSrsItem(item, correct, new Date());
    await upsertSrsItems([updated]);
  };

  const tabs: Array<{ id: PracticeTab; labelBn: string; labelEn: string; icon: React.FC<{ className?: string }> }> = [
    { id: 'chat', labelBn: 'AI চ্যাট কোচ (৪৮ প্রশ্ন)', labelEn: 'AI Chat Coach (48 Qs)', icon: MessageSquare },
    { id: 'grammar', labelBn: 'গ্রামার ও এরর ক্লিনিক', labelEn: 'Grammar & Error Clinic', icon: AlertTriangle },
    { id: 'phrases', labelBn: 'ফ্রেজ ব্যাংক ও ফর্মুলা', labelEn: 'Phrase Bank & Formulas', icon: Sparkles },
    { id: 'srs', labelBn: 'রিভিশন ও ফ্ল্যাশকার্ড', labelEn: 'SRS & Flashcards', icon: RefreshCw },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-extrabold text-slate-900 dark:text-white">
          {bn ? 'প্র্যাকটিস হাব' : 'Practice Hub'}
        </h1>
        <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
          {bn
            ? 'রিয়েল-লাইফ কমিউনিকেশন চ্যাট কোচ, বাংলা স্পিকার এরর ক্লিনিক, ৫০ প্রশ্নের গ্রামার টেস্ট ও স্পেসড রিপিটিশন।'
            : 'Real-life AI Chat Coach, Bangla-Speaker Error Clinic, 50-question Grammar Test, Phrase Bank & SRS.'}
        </p>
      </div>

      {/* Tab Bar */}
      <div className="flex flex-wrap gap-2">
        {tabs.map((tab) => {
          const Icon = tab.icon;
          const active = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id)}
              className={`inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold transition ${
                active
                  ? 'bg-emerald-500 text-slate-950 shadow-sm'
                  : 'border border-slate-200 bg-white text-slate-700 hover:bg-slate-50 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300 dark:hover:bg-slate-800'
              }`}
            >
              <Icon className="h-4 w-4" />
              {bn ? tab.labelBn : tab.labelEn}
            </button>
          );
        })}
      </div>

      {/* Tab 1: Communication Chat Coach + Debate Arena */}
      {activeTab === 'chat' && (
        <div className="space-y-8">
          <CommunicationChatCoach lang={profile.lang} />
          <DebateArena />
        </div>
      )}

      {/* Tab 2: Grammar & Error Clinic */}
      {activeTab === 'grammar' && (
        <div className="space-y-6">
          {/* 50-Question Grammar Test Launcher */}
          <section className="rounded-3xl border border-indigo-500/30 bg-indigo-500/5 p-6 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div>
                <h2 className="text-lg font-bold text-slate-900 dark:text-white">
                  {bn ? '৫০ প্রশ্নের পূর্ণাঙ্গ গ্রামার টেস্ট' : '50-Question Complete Grammar Test'}
                </h2>
                <p className="text-sm text-slate-600 dark:text-slate-300">
                  {bn
                    ? 'Tense, Article, Preposition, Conditional এবং কমন ভুলের ওপর সম্পূর্ণ প্র্যাকটিস।'
                    : 'Covers all 12 Tenses, Articles, Prepositions, Conditionals, and common errors.'}
                </p>
              </div>
              <button
                type="button"
                onClick={() => {
                  setTestDoneSummary(null);
                  setShow50Test((v) => !v);
                }}
                className="rounded-xl bg-slate-900 dark:bg-white px-4 py-2.5 text-sm font-bold text-white dark:text-slate-950 hover:bg-slate-800 dark:hover:bg-slate-100"
              >
                {show50Test
                  ? bn
                    ? 'টেস্ট বন্ধ করুন'
                    : 'Close Test'
                  : bn
                  ? '৫০ প্রশ্নের টেস্ট শুরু করুন'
                  : 'Start 50-Q Grammar Test'}
              </button>
            </div>

            {testDoneSummary !== null && (
              <div className="inline-flex items-center gap-2 rounded-xl bg-emerald-500/15 px-4 py-2 text-sm font-bold text-emerald-600 dark:text-emerald-400">
                <CheckCircle2 className="h-4 w-4" />
                {bn ? `আপনার স্কোর: ${testDoneSummary}%` : `Your score: ${testDoneSummary}%`}
              </div>
            )}

            {show50Test && (
              <QuizEngine
                questions={GRAMMAR_50_TEST}
                lang={profile.lang}
                title={bn ? '৫০ প্রশ্নের গ্রামার টেস্ট' : '50-Question Grammar Test'}
                onComplete={async (res) => {
                  setTestDoneSummary(res.scorePct);
                  if (res.wrongQuestions.length > 0) {
                    const now = new Date();
                    await upsertSrsItems(
                      res.wrongQuestions.map((q) => scheduleWrongItem(q, now))
                    );
                  }
                }}
              />
            )}
          </section>

          {/* Interactive Error Clinic (answers & explanations revealed only after student submits) */}
          <section className="rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 space-y-4">
            <div>
              <h2 className="text-lg font-bold text-slate-900 dark:text-white">
                {bn ? 'বাংলা স্পিকার এরর ক্লিনিক (আগে নিজে ঠিক করুন)' : 'Common Learner Error Clinic (Fix Before Reveal)'}
              </h2>
              <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                {bn
                  ? 'ভুল বাক্যটি ঠিক করে সাবমিট করুন — উত্তর দেওয়ার পর সঠিক সমাধান ও ব্যাখ্যা দেখাবে।'
                  : 'Type the corrected sentence and submit — the answer and explanation unlock after your attempt.'}
              </p>
            </div>
            <div className="grid gap-3 md:grid-cols-2">
              {BANGLA_ERROR_CLINIC.map((item) => {
                const isDone = !!clinicSubmitted[item.id];
                const userTry = (clinicInputs[item.id] ?? '').trim();
                const isExact =
                  userTry.toLowerCase().replace(/[.!?]+$/, '') ===
                  item.right.toLowerCase().replace(/[.!?]+$/, '');
                return (
                  <div
                    key={item.id}
                    className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950/60 p-4 space-y-2.5"
                  >
                    <span className="inline-block rounded-md bg-amber-500/15 px-2 py-0.5 text-[11px] font-bold text-amber-600 dark:text-amber-400">
                      {item.category}
                    </span>
                    <p className="text-sm font-medium text-rose-500">✗ {item.wrong}</p>

                    {!isDone ? (
                      <div className="flex gap-2">
                        <input
                          type="text"
                          value={clinicInputs[item.id] ?? ''}
                          onChange={(e) =>
                            setClinicInputs((prev) => ({ ...prev, [item.id]: e.target.value }))
                          }
                          placeholder={bn ? 'সঠিক বাক্যটি লিখুন...' : 'Type your corrected sentence...'}
                          className="flex-1 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 px-3 py-1.5 text-xs focus:border-emerald-500 focus:outline-none"
                        />
                        <button
                          type="button"
                          onClick={() =>
                            setClinicSubmitted((prev) => ({ ...prev, [item.id]: true }))
                          }
                          className="rounded-xl bg-emerald-500 px-3 py-1.5 text-xs font-bold text-slate-950 hover:bg-emerald-400"
                        >
                          {bn ? 'চেক করুন' : 'Check'}
                        </button>
                      </div>
                    ) : (
                      <div className="space-y-1.5 border-t border-slate-200 dark:border-slate-800 pt-2">
                        {userTry && (
                          <p
                            className={`text-xs font-semibold ${
                              isExact ? 'text-emerald-600' : 'text-amber-600'
                            }`}
                          >
                            {isExact
                              ? 'Your answer is spot-on!'
                              : `Your answer: "${userTry}"`}
                          </p>
                        )}
                        <div className="flex items-center justify-between gap-2">
                          <p className="text-sm font-bold text-emerald-600 dark:text-emerald-400">
                            ✓ {item.right}
                          </p>
                          <button
                            type="button"
                            onClick={() => speakText(item.right)}
                            className="rounded-lg p-1 text-slate-500 hover:bg-slate-200 dark:hover:bg-slate-800"
                          >
                            <Volume2 className="h-4 w-4" />
                          </button>
                        </div>
                        {bn && <p className="text-xs text-slate-600 dark:text-slate-400">{item.whyBn}</p>}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </section>

          {/* 12 Tenses Master Table */}
          <section className="rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 space-y-4">
            <div className="flex items-center gap-2">
              <BookOpen className="h-5 w-5 text-emerald-600" />
              <h2 className="text-lg font-bold text-slate-900 dark:text-white">
                {bn ? '১২টি Tense মাস্টার টেবিল' : '12 Tenses Master Table'}
              </h2>
            </div>
            <div className="table-box overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead>
                  <tr className="border-b border-slate-200 dark:border-slate-800 text-xs uppercase text-slate-500">
                    <th className="py-2 pr-4">Tense</th>
                    <th className="py-2 pr-4">Structure</th>
                    {bn && <th className="py-2 pr-4">কখন বসে</th>}
                    <th className="py-2">Example</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                  {TWELVE_TENSES_MASTER.map((row) => (
                    <tr key={row.tense}>
                      <td className="py-2.5 pr-4 font-bold text-slate-900 dark:text-white">
                        {row.tense}
                      </td>
                      <td className="py-2.5 pr-4 font-mono text-xs text-emerald-600 dark:text-emerald-400">
                        {row.formula}
                      </td>
                      {bn && (
                        <td className="py-2.5 pr-4 text-xs text-slate-600 dark:text-slate-300">
                          {row.whenToUseBn}
                        </td>
                      )}
                      <td className="py-2.5 text-xs">
                        <div className="font-medium text-slate-800 dark:text-slate-200">
                          {row.example}
                        </div>
                        {bn && <div className="text-slate-500">{row.exampleBn}</div>}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        </div>
      )}

      {/* Tab 3: Phrase Bank & Golden Formulas */}
      {activeTab === 'phrases' && (
        <div className="space-y-6">
          <section className="rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 space-y-4">
            <h2 className="text-lg font-bold text-slate-900 dark:text-white">
              {bn ? 'কথা বলার গোল্ডেন ফর্মুলা (FORD, PREP, STAR)' : 'Golden Communication Formulas'}
            </h2>
            <div className="grid gap-4 md:grid-cols-2">
              {GOLDEN_FORMULAS.map((gf) => (
                <div
                  key={gf.id}
                  className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950/60 p-4 space-y-2"
                >
                  <h3 className="font-bold text-emerald-600 dark:text-emerald-400">{gf.name}</h3>
                  <p className="text-xs font-mono font-semibold text-slate-700 dark:text-slate-200">
                    {gf.pattern}
                  </p>
                  {bn && <p className="text-xs text-slate-600 dark:text-slate-400">{gf.meaningBn}</p>}
                  <p className="rounded-lg bg-white dark:bg-slate-900 p-2.5 text-xs italic text-slate-700 dark:text-slate-300">
                    “{gf.example}”
                  </p>
                </div>
              ))}
            </div>
          </section>

          <div className="grid gap-4 md:grid-cols-2">
            {PHRASE_BANKS.map((cat) => (
              <section
                key={cat.id}
                className="rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 space-y-3"
              >
                <h3 className="font-bold text-slate-900 dark:text-white">
                  {bn ? cat.titleBn : cat.titleEn}
                </h3>
                <div className="space-y-2.5">
                  {cat.phrases.map((p) => (
                    <div
                      key={p.en}
                      className="rounded-xl bg-slate-50 dark:bg-slate-950/60 p-3 flex items-start justify-between gap-2"
                    >
                      <div>
                        <p className="text-sm font-semibold text-slate-900 dark:text-white">
                          {p.en}
                        </p>
                        {bn && (
                          <>
                            <p className="text-xs text-slate-600 dark:text-slate-400 mt-0.5">{p.bn}</p>
                            <span className="mt-1 inline-block text-[11px] font-medium text-emerald-600 dark:text-emerald-400">
                              {p.whenToUse}
                            </span>
                          </>
                        )}
                      </div>
                      <button
                        type="button"
                        onClick={() => speakText(p.en)}
                        className="shrink-0 rounded-lg bg-emerald-500/15 p-1.5 text-emerald-600"
                      >
                        <Volume2 className="h-4 w-4" />
                      </button>
                    </div>
                  ))}
                </div>
              </section>
            ))}
          </div>
        </div>
      )}

      {/* Tab 4: SRS & Daily Flashcards */}
      {activeTab === 'srs' && (
        <div className="space-y-6">
          <section className="rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 space-y-4">
            <div className="flex items-center gap-2 text-amber-600 font-bold">
              <RefreshCw className="h-5 w-5" />
              <h2>{bn ? 'ভুল প্রশ্নের রিভিশন (1, 3, 7, 14 দিন)' : 'Spaced Repetition Queue'}</h2>
            </div>
            {dueItems.length === 0 ? (
              <p className="text-sm text-slate-500">
                {bn
                  ? 'এখন কোনো বকেয়া রিভিশন নেই। কুইজে কোনো উত্তর ভুল হলে এখানে চলে আসবে।'
                  : 'No items due right now. Missed quiz questions appear here automatically.'}
              </p>
            ) : (
              <div className="space-y-3">
                {dueItems.map((item) => (
                  <div
                    key={item.questionId}
                    className="rounded-2xl border border-slate-200 dark:border-slate-800 p-4 space-y-2"
                  >
                    <p className="font-semibold text-sm">{item.prompt}</p>
                    {revealed[item.questionId] ? (
                      <div className="space-y-2">
                        <p className="text-sm text-emerald-600 font-bold">Answer: {item.answerText}</p>
                        <p className="text-xs text-slate-500">{item.explanationBn}</p>
                        <div className="flex gap-2">
                          <button
                            type="button"
                            onClick={() => void handleSrsGrade(item.questionId, true)}
                            className="rounded-lg bg-emerald-500 px-3 py-1.5 text-xs font-bold text-slate-950"
                          >
                            {bn ? 'মনে আছে (পরবর্তী ধাপ)' : 'Got it'}
                          </button>
                          <button
                            type="button"
                            onClick={() => void handleSrsGrade(item.questionId, false)}
                            className="rounded-lg bg-rose-500/15 px-3 py-1.5 text-xs font-bold text-rose-500"
                          >
                            {bn ? 'আবার দেখব (১ দিন)' : 'Review tomorrow'}
                          </button>
                        </div>
                      </div>
                    ) : (
                      <button
                        type="button"
                        onClick={() => setRevealed((p) => ({ ...p, [item.questionId]: true }))}
                        className="text-xs font-semibold text-emerald-600 hover:underline"
                      >
                        {bn ? 'উত্তর দেখুন' : 'Show Answer'}
                      </button>
                    )}
                  </div>
                ))}
              </div>
            )}
          </section>

          <section className="rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 space-y-4">
            <h2 className="text-lg font-bold text-slate-900 dark:text-white">
              {bn ? 'আজকের ভোকাবুলারি ফ্ল্যাশকার্ড' : 'Daily Vocabulary Flashcards'}
            </h2>
            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {DAILY_WORDS.map((w) => (
                <div
                  key={w.word}
                  className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950/60 p-4"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-base font-bold text-emerald-600">{w.word}</span>
                    <button
                      type="button"
                      onClick={() => speakText(`${w.word}. ${w.example}`)}
                      className="rounded-lg bg-emerald-500/15 p-1.5 text-emerald-600"
                    >
                      <Volume2 className="h-4 w-4" />
                    </button>
                  </div>
                  <p className="mt-1 text-sm font-semibold text-slate-800 dark:text-slate-200">
                    {w.bn}
                  </p>
                  <p className="mt-1.5 text-xs text-slate-500">{w.example}</p>
                </div>
              ))}
            </div>
          </section>
        </div>
      )}
    </div>
  );
};

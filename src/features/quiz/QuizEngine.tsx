import React, { useState } from 'react';
import { CheckCircle2, Mic, RotateCcw, Volume2, XCircle } from 'lucide-react';
import type { Lang, QuizQuestion } from '../../types/domain';
import { gradeQuiz, type UserAnswer } from '../../utils/quizGrading';
import { playFanfare, playSoftError, playTapSound } from '../../utils/soundEffects';
import { speakText, isSpeechRecognitionSupported, startSpeechRecognition } from '../../utils/speech';

interface QuizEngineProps {
  questions: QuizQuestion[];
  lang: Lang;
  title?: string;
  onComplete: (result: {
    scorePct: number;
    passed: boolean;
    wrongQuestions: QuizQuestion[];
  }) => void;
}

export const QuizEngine: React.FC<QuizEngineProps> = ({
  questions,
  lang,
  title,
  onComplete,
}) => {
  const [answers, setAnswers] = useState<Record<string, UserAnswer>>({});
  const [submitted, setSubmitted] = useState(false);
  const [listeningId, setListeningId] = useState<string | null>(null);

  const result = submitted ? gradeQuiz(questions, answers) : null;

  const handleSelect = (qId: string, value: UserAnswer) => {
    if (submitted) return;
    playTapSound();
    setAnswers((prev) => ({ ...prev, [qId]: value }));
  };

  const handleReorderClick = (qId: string, token: string) => {
    if (submitted) return;
    const current = Array.isArray(answers[qId]) ? (answers[qId] as string[]) : [];
    handleSelect(qId, [...current, token]);
  };

  const handleReorderClear = (qId: string) => {
    if (submitted) return;
    handleSelect(qId, []);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const res = gradeQuiz(questions, answers);
    setSubmitted(true);
    if (res.passed) {
      playFanfare();
    } else {
      playSoftError();
    }
    onComplete({
      scorePct: res.scorePct,
      passed: res.passed,
      wrongQuestions: res.wrongQuestions,
    });
  };

  const handleSpeakMic = (qId: string) => {
    if (!isSpeechRecognitionSupported()) return;
    setListeningId(qId);
    startSpeechRecognition(
      (transcript) => {
        setListeningId(null);
        handleSelect(qId, transcript);
      },
      () => {
        setListeningId(null);
      }
    );
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {title && <h3 className="text-lg font-bold text-slate-900 dark:text-white">{title}</h3>}

      {questions.map((q, idx) => {
        const userAns = answers[q.id];
        const isWrong = result?.wrongQuestions.some((w) => w.id === q.id);

        return (
          <div
            key={q.id}
            className={`rounded-2xl border p-5 transition-colors ${
              submitted
                ? isWrong
                  ? 'border-rose-500/40 bg-rose-500/5'
                  : 'border-success-500/40 bg-success-500/5'
                : 'border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/70'
            }`}
          >
            <div className="flex items-start justify-between gap-3">
              <div>
                <span className="inline-block rounded-full bg-slate-100 dark:bg-slate-800 px-2.5 py-0.5 text-xs font-medium uppercase tracking-wide text-slate-600 dark:text-slate-300">
                  Q{idx + 1} · {q.type.replace('_', ' ')}
                </span>
                <p className="mt-2 font-semibold text-slate-900 dark:text-white">{q.prompt}</p>
                {lang === 'bn' && q.promptBn && (
                  <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">{q.promptBn}</p>
                )}
              </div>
              {submitted &&
                (isWrong ? (
                  <XCircle className="h-5 w-5 shrink-0 text-rose-500" />
                ) : (
                  <CheckCircle2 className="h-5 w-5 shrink-0 text-success-500" />
                ))}
            </div>

            {/* Audio button for listen_type */}
            {q.type === 'listen_type' && q.audioText && (
              <div className="mt-3 flex items-center gap-3">
                <button
                  type="button"
                  onClick={() => speakText(q.audioText ?? '')}
                  className="inline-flex items-center gap-2 rounded-xl bg-emerald-500/15 px-3.5 py-2 text-sm font-medium text-emerald-600 dark:text-emerald-300 hover:bg-emerald-500/25"
                >
                  <Volume2 className="h-4 w-4" />
                  {lang === 'bn' ? 'অডিও শুনুন' : 'Play Audio'}
                </button>
              </div>
            )}

            {/* MCQ */}
            {q.type === 'mcq' && q.options && (
              <div className="mt-3 grid gap-2 sm:grid-cols-2">
                {q.options.map((opt) => {
                  const selected = userAns === opt;
                  return (
                    <button
                      type="button"
                      key={opt}
                      onClick={() => handleSelect(q.id, opt)}
                      className={`rounded-xl border px-4 py-2.5 text-left text-sm font-medium transition ${
                        selected
                          ? 'border-emerald-500 bg-emerald-500/15 text-emerald-600 dark:text-emerald-300'
                          : 'border-slate-200 dark:border-slate-800 hover:border-slate-300 dark:hover:border-slate-700 text-slate-700 dark:text-slate-200'
                      }`}
                    >
                      {opt}
                    </button>
                  );
                })}
              </div>
            )}

            {/* Fill Blank / Listen Type */}
            {(q.type === 'fill_blank' || q.type === 'listen_type') && (
              <input
                type="text"
                disabled={submitted}
                value={typeof userAns === 'string' ? userAns : ''}
                onChange={(e) => handleSelect(q.id, e.target.value)}
                placeholder={lang === 'bn' ? 'এখানে উত্তর লিখুন...' : 'Type your answer...'}
                className="mt-3 w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 px-4 py-2.5 text-sm text-slate-900 dark:text-white focus:border-emerald-500 focus:outline-none"
              />
            )}

            {/* Speak & Check */}
            {q.type === 'speak_check' && (
              <div className="mt-3 space-y-2">
                <div className="flex flex-wrap items-center gap-2">
                  {isSpeechRecognitionSupported() && (
                    <button
                      type="button"
                      disabled={submitted}
                      onClick={() => handleSpeakMic(q.id)}
                      className={`inline-flex items-center gap-2 rounded-xl px-3.5 py-2 text-sm font-medium ${
                        listeningId === q.id
                          ? 'bg-rose-500 text-white animate-pulse'
                          : 'bg-indigo-500/15 text-indigo-600 dark:text-indigo-300 hover:bg-indigo-500/25'
                      }`}
                    >
                      <Mic className="h-4 w-4" />
                      {listeningId === q.id
                        ? lang === 'bn'
                          ? 'শুনছি...'
                          : 'Listening...'
                        : lang === 'bn'
                          ? 'মাইক্রোফোনে বলুন'
                          : 'Speak with Mic'}
                    </button>
                  )}
                  <input
                    type="text"
                    disabled={submitted}
                    value={typeof userAns === 'string' ? userAns : ''}
                    onChange={(e) => handleSelect(q.id, e.target.value)}
                    placeholder={
                      lang === 'bn'
                        ? 'অথবা বাক্যটি এখানে টাইপ করুন...'
                        : 'Or type what you spoke...'
                    }
                    className="flex-1 min-w-[200px] rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 px-4 py-2 text-sm text-slate-900 dark:text-white focus:border-emerald-500 focus:outline-none"
                  />
                </div>
              </div>
            )}

            {/* Sentence Reorder */}
            {q.type === 'reorder' && q.options && (
              <div className="mt-3 space-y-3">
                <div className="min-h-[44px] rounded-xl border border-dashed border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 p-2.5 flex flex-wrap gap-2 items-center">
                  {Array.isArray(userAns) && userAns.length > 0 ? (
                    userAns.map((word, wIdx) => (
                      <span
                        key={`${word}-${wIdx}`}
                        className="rounded-lg bg-emerald-500/20 px-2.5 py-1 text-sm font-medium text-emerald-700 dark:text-emerald-300"
                      >
                        {word}
                      </span>
                    ))
                  ) : (
                    <span className="text-xs text-slate-400">
                      {lang === 'bn'
                        ? 'নিচের শব্দগুলোতে ক্লিক করে সঠিক বাক্য সাজান'
                        : 'Click words below in order to build the sentence'}
                    </span>
                  )}
                </div>
                <div className="flex flex-wrap gap-2">
                  {q.options.map((tok, tIdx) => (
                    <button
                      type="button"
                      key={`${tok}-${tIdx}`}
                      disabled={submitted}
                      onClick={() => handleReorderClick(q.id, tok)}
                      className="rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 px-3 py-1.5 text-sm font-medium hover:border-emerald-500"
                    >
                      {tok}
                    </button>
                  ))}
                  <button
                    type="button"
                    disabled={submitted}
                    onClick={() => handleReorderClear(q.id)}
                    className="inline-flex items-center gap-1 rounded-lg px-2.5 py-1.5 text-xs text-slate-500 hover:text-slate-700 dark:hover:text-slate-200"
                  >
                    <RotateCcw className="h-3.5 w-3.5" />
                    Reset
                  </button>
                </div>
              </div>
            )}

            {/* Matching */}
            {q.type === 'matching' && q.pairs && (
              <div className="mt-3 space-y-2">
                {q.pairs.map(([left]) => {
                  const currentMap =
                    userAns && typeof userAns === 'object' && !Array.isArray(userAns)
                      ? (userAns as Record<string, string>)
                      : {};
                  const rightOptions = q.pairs!.map((p) => p[1]);
                  return (
                    <div key={left} className="flex items-center gap-3">
                      <span className="w-36 text-sm font-medium text-slate-800 dark:text-slate-200">
                        {left}
                      </span>
                      <select
                        disabled={submitted}
                        value={currentMap[left] ?? ''}
                        onChange={(e) =>
                          handleSelect(q.id, { ...currentMap, [left]: e.target.value })
                        }
                        className="flex-1 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 px-3 py-2 text-sm text-slate-900 dark:text-white"
                      >
                        <option value="">
                          {lang === 'bn' ? '-- অর্থ বাছুন --' : '-- Select match --'}
                        </option>
                        {rightOptions.map((r) => (
                          <option key={r} value={r}>
                            {r}
                          </option>
                        ))}
                      </select>
                    </div>
                  );
                })}
              </div>
            )}

            {/* Explanation after submit */}
            {submitted && (
              <div className="mt-3 rounded-xl bg-slate-100 dark:bg-slate-800/80 p-3 text-xs text-slate-700 dark:text-slate-300">
                <p className="font-semibold">
                  {lang === 'bn' ? 'সঠিক উত্তর:' : 'Correct answer:'}{' '}
                  <span className="text-success-600 dark:text-success-400">
                    {Array.isArray(q.answer) ? q.answer.join(' ') : q.answer}
                  </span>
                </p>
                <p className="mt-1">{lang === 'bn' ? q.explanationBn : q.explanationEn}</p>
              </div>
            )}
          </div>
        );
      })}

      {!submitted ? (
        <button
          type="submit"
          className="w-full rounded-full bg-emerald-500 px-6 py-3 font-semibold text-slate-950 shadow-gold hover:bg-emerald-400 transition"
        >
          {lang === 'bn' ? 'কুইজ সাবমিট করুন' : 'Submit Quiz'}
        </button>
      ) : (
        result && (
          <div
            className={`rounded-2xl border p-5 text-center ${
              result.passed
                ? 'border-success-500/40 bg-success-500/10'
                : 'border-amber-500/40 bg-amber-500/10'
            }`}
          >
            <p className="text-2xl font-bold text-slate-900 dark:text-white">
              {result.scorePct}% ({result.correctCount}/{result.total})
            </p>
            <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">
              {result.passed
                ? lang === 'bn'
                  ? 'অভিনন্দন! ৭০%+ পেয়েছেন — পরবর্তী লেসন আনলক হয়েছে।'
                  : 'Great job! You scored 70%+ — next lesson unlocked.'
                : lang === 'bn'
                  ? 'পরবর্তী লেসন আনলক করতে কমপক্ষে ৭০% পেতে হবে। ভুল প্রশ্নগুলো রিভিশনে যোগ হয়েছে।'
                  : 'Score at least 70% to unlock the next lesson. Missed items were added to Spaced Repetition.'}
            </p>
          </div>
        )
      )}
    </form>
  );
};

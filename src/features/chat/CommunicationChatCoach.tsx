import React, { useEffect, useRef, useState } from 'react';
import {
  Award,
  CheckCircle2,
  HelpCircle,
  Lightbulb,
  MessageSquare,
  Mic,
  MicOff,
  RotateCcw,
  Send,
  Sparkles,
  Volume2,
} from 'lucide-react';
import {
  CHAT_SCENARIOS,
  evaluateChatResponse,
  type ChatEvaluation,
  type ChatScenario,
} from '../../data/communicationChat';
import type { Lang } from '../../types/domain';
import {
  isSpeechRecognitionSupported,
  speakText,
  startSpeechRecognition,
} from '../../utils/speech';

interface TurnRecord {
  questionPrompt: string;
  userAnswer: string;
  evaluation: ChatEvaluation;
}

export const CommunicationChatCoach: React.FC<{ lang: Lang }> = ({ lang }) => {
  const [selectedScenario, setSelectedScenario] = useState<ChatScenario | null>(null);
  const [questionIndex, setQuestionIndex] = useState(0);
  const [difficulty, setDifficulty] = useState<'normal' | 'easy' | 'hard'>('normal');
  const [showHint, setShowHint] = useState(false);
  const [userInput, setUserInput] = useState('');
  const [isListening, setIsListening] = useState(false);
  const [currentEval, setCurrentEval] = useState<ChatEvaluation | null>(null);
  const [history, setHistory] = useState<TurnRecord[]>([]);
  const [sessionDone, setSessionDone] = useState(false);

  const stopMicRef = useRef<(() => void) | null>(null);

  useEffect(() => {
    return () => {
      if (stopMicRef.current) {
        stopMicRef.current();
      }
    };
  }, []);

  const activeQuestion = selectedScenario
    ? selectedScenario.questions[questionIndex]
    : null;

  const activePrompt = activeQuestion
    ? difficulty === 'easy'
      ? activeQuestion.easyQuestion
      : difficulty === 'hard'
      ? activeQuestion.hardQuestion
      : activeQuestion.question
    : '';

  const startScenario = (scenario: ChatScenario) => {
    setSelectedScenario(scenario);
    setQuestionIndex(0);
    setDifficulty('normal');
    setShowHint(false);
    setUserInput('');
    setCurrentEval(null);
    setHistory([]);
    setSessionDone(false);
  };

  const handleToggleMic = () => {
    if (isListening) {
      stopMicRef.current?.();
      stopMicRef.current = null;
      setIsListening(false);
      return;
    }

    setIsListening(true);
    stopMicRef.current = startSpeechRecognition(
      (transcript) => {
        setUserInput((prev) => (prev ? `${prev} ${transcript}` : transcript));
        setIsListening(false);
      },
      () => {
        setIsListening(false);
      }
    );
  };

  const handleSubmit = (e?: React.FormEvent) => {
    e?.preventDefault();
    if (!activeQuestion) return;

    const lower = userInput.trim().toLowerCase();
    if (lower === 'bujhi nai' || lower === 'hint please') {
      setShowHint(true);
      setUserInput('');
      return;
    }
    if (lower === 'easy question') {
      setDifficulty('easy');
      setUserInput('');
      return;
    }
    if (lower === 'hard question') {
      setDifficulty('hard');
      setUserInput('');
      return;
    }

    const evaluation = evaluateChatResponse(activeQuestion, userInput);
    setCurrentEval(evaluation);
  };

  const handleNextQuestion = () => {
    if (!selectedScenario || !activeQuestion || !currentEval) return;

    const updatedHistory = [
      ...history,
      {
        questionPrompt: activePrompt,
        userAnswer: userInput.trim(),
        evaluation: currentEval,
      },
    ];
    setHistory(updatedHistory);

    if (questionIndex + 1 >= selectedScenario.questions.length) {
      setSessionDone(true);
      setCurrentEval(null);
      return;
    }

    setQuestionIndex((prev) => prev + 1);
    setDifficulty('normal');
    setShowHint(false);
    setUserInput('');
    setCurrentEval(null);
  };

  if (!selectedScenario) {
    return (
      <div className="space-y-4">
        <div className="rounded-2xl border border-emerald-500/30 bg-emerald-500/10 p-5">
          <div className="flex items-start justify-between gap-4">
            <div>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-500/20 px-3 py-1 text-xs font-semibold text-emerald-300">
                <Sparkles className="h-3.5 w-3.5" />
                {lang === 'bn' ? '6টি রিয়েল-লাইফ সিনারিও • ৪৮টি প্রশ্ন' : '6 Real-Life Scenarios • 48 Questions'}
              </span>
              <h2 className="mt-2 text-xl font-bold text-slate-900 dark:text-white">
                {lang === 'bn'
                  ? 'AI কমিউনিকেশন চ্যাট কোচ'
                  : 'AI Communication Chat Coach'}
              </h2>
              <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">
                {lang === 'bn'
                  ? 'একবার করে ১টি প্রশ্ন পাবেন। ইংরেজিতে টাইপ বা মাইকে বলুন — আটকে গেলে "Bujhi nai" বা "Hint please" চাপুন। সাথে সাথে Corrected, Better way ও Score পাবেন।'
                  : 'Practice 1 question at a time via typing or mic. Tap "Bujhi nai" anytime for Bangla hints and instant Corrected / Better way / Score feedback.'}
              </p>
            </div>
          </div>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {CHAT_SCENARIOS.map((scenario) => (
            <button
              key={scenario.id}
              type="button"
              onClick={() => startScenario(scenario)}
              className="group flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-5 text-left shadow-sm transition hover:border-emerald-500 hover:shadow-md dark:border-slate-800 dark:bg-slate-900"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="rounded-full bg-slate-100 px-2.5 py-0.5 text-xs font-semibold text-slate-700 dark:bg-slate-800 dark:text-slate-300">
                    {scenario.badge}
                  </span>
                  <span className="text-xs font-medium text-emerald-600 dark:text-emerald-400">
                    {scenario.questions.length} Qs
                  </span>
                </div>
                <h3 className="mt-3 text-base font-bold text-slate-900 group-hover:text-emerald-600 dark:text-white dark:group-hover:text-emerald-400">
                  {lang === 'bn' ? scenario.titleBn : scenario.titleEn}
                </h3>
                <p className="mt-1 text-xs font-medium text-slate-500 dark:text-slate-400">
                  Partner: {lang === 'bn' ? scenario.roleBn : scenario.roleEn}
                </p>
                <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">
                  {lang === 'bn'
                    ? scenario.descriptionBn
                    : `Practice ${scenario.questions.length} realistic ${scenario.titleEn.toLowerCase()} prompts with ${scenario.roleEn}.`}
                </p>
              </div>
              <div className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-emerald-600 dark:text-emerald-400">
                <MessageSquare className="h-4 w-4" />
                {lang === 'bn' ? 'প্র্যাকটিস শুরু করুন →' : 'Start 8-Question Session →'}
              </div>
            </button>
          ))}
        </div>
      </div>
    );
  }

  if (sessionDone) {
    const validTurns = history.filter((h) => h.evaluation.scores.grammar > 0);
    const divisor = Math.max(1, validTurns.length);
    const avgGrammar = (
      validTurns.reduce((sum, h) => sum + h.evaluation.scores.grammar, 0) / divisor
    ).toFixed(1);
    const avgFluency = (
      validTurns.reduce((sum, h) => sum + h.evaluation.scores.fluency, 0) / divisor
    ).toFixed(1);
    const avgVocab = (
      validTurns.reduce((sum, h) => sum + h.evaluation.scores.vocabulary, 0) / divisor
    ).toFixed(1);

    const allMistakes = Array.from(
      new Set(
        history
          .flatMap((h) => h.evaluation.detectedMistakes)
          .filter((m) => m !== 'Empty response')
      )
    );

    return (
      <div className="space-y-5 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-emerald-500/15 text-emerald-600">
              <Award className="h-6 w-6" />
            </div>
            <div>
              <h2 className="text-xl font-bold text-slate-900 dark:text-white">
                {lang === 'bn' ? 'সেশন ফাইনাল রিপোর্ট' : 'Session Final Report'}
              </h2>
              <p className="text-sm text-slate-500 dark:text-slate-400">
                {lang === 'bn' ? selectedScenario.titleBn : selectedScenario.titleEn} •{' '}
                {history.length}/8 Completed
              </p>
            </div>
          </div>
          <div className="flex gap-2">
            <button
              type="button"
              onClick={() => startScenario(selectedScenario)}
              className="inline-flex items-center gap-1.5 rounded-xl border border-slate-300 px-3.5 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800"
            >
              <RotateCcw className="h-4 w-4" />
              {lang === 'bn' ? 'আবার করুন' : 'Retry'}
            </button>
            <button
              type="button"
              onClick={() => setSelectedScenario(null)}
              className="rounded-xl bg-emerald-500 px-4 py-2 text-sm font-semibold text-slate-950 hover:bg-emerald-400"
            >
              {lang === 'bn' ? 'সব সিনারিও' : 'All Scenarios'}
            </button>
          </div>
        </div>

        <div className="grid gap-3 sm:grid-cols-3">
          <div className="rounded-xl bg-slate-50 p-4 dark:bg-slate-800/70">
            <div className="text-xs font-medium text-slate-500 dark:text-slate-400">Grammar</div>
            <div className="mt-1 text-2xl font-bold text-slate-900 dark:text-white">
              {avgGrammar} <span className="text-sm font-normal text-slate-500">/ 10</span>
            </div>
          </div>
          <div className="rounded-xl bg-slate-50 p-4 dark:bg-slate-800/70">
            <div className="text-xs font-medium text-slate-500 dark:text-slate-400">Fluency</div>
            <div className="mt-1 text-2xl font-bold text-slate-900 dark:text-white">
              {avgFluency} <span className="text-sm font-normal text-slate-500">/ 10</span>
            </div>
          </div>
          <div className="rounded-xl bg-slate-50 p-4 dark:bg-slate-800/70">
            <div className="text-xs font-medium text-slate-500 dark:text-slate-400">Vocabulary</div>
            <div className="mt-1 text-2xl font-bold text-slate-900 dark:text-white">
              {avgVocab} <span className="text-sm font-normal text-slate-500">/ 10</span>
            </div>
          </div>
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          <div className="rounded-xl border border-amber-500/30 bg-amber-500/5 p-4">
            <h3 className="text-sm font-bold text-amber-700 dark:text-amber-300">
              {lang === 'bn' ? 'চিহ্নিত সাধারণ ভুলগুলো' : 'Common Mistakes Spotted'}
            </h3>
            {allMistakes.length === 0 ? (
              <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">
                {lang === 'bn'
                  ? 'দারুণ! কোনো কমন গ্রামার ট্র্যাপ ধরা পড়েনি।'
                  : 'Great job! No common grammar traps detected.'}
              </p>
            ) : (
              <ul className="mt-2 list-disc space-y-1 pl-5 text-sm text-slate-700 dark:text-slate-300">
                {allMistakes.map((m) => (
                  <li key={m}>{m}</li>
                ))}
              </ul>
            )}
          </div>

          <div className="rounded-xl border border-emerald-500/30 bg-emerald-500/5 p-4">
            <h3 className="text-sm font-bold text-emerald-700 dark:text-emerald-300">
              {lang === 'bn' ? 'আজকের হোমওয়ার্ক (৫টি ন্যাচারাল উত্তর)' : 'Homework: 5 Natural Answers to Shadow'}
            </h3>
            <ul className="mt-2 space-y-1.5 text-sm text-slate-700 dark:text-slate-300">
              {selectedScenario.questions.slice(0, 5).map((q) => (
                <li key={q.id} className="flex items-start gap-2">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
                  <span>{q.sampleNaturalAnswer}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {/* Header + Progress */}
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900">
        <div>
          <button
            type="button"
            onClick={() => setSelectedScenario(null)}
            className="text-xs font-semibold text-emerald-600 hover:underline dark:text-emerald-400"
          >
            ← {lang === 'bn' ? 'সব সিনারিওতে ফিরুন' : 'Back to Scenarios'}
          </button>
          <h2 className="mt-0.5 text-lg font-bold text-slate-900 dark:text-white">
            {lang === 'bn' ? selectedScenario.titleBn : selectedScenario.titleEn}
          </h2>
        </div>
        <div className="flex items-center gap-3">
          <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-700 dark:bg-slate-800 dark:text-slate-200">
            Question {questionIndex + 1} of {selectedScenario.questions.length}
          </span>
        </div>
      </div>

      {/* Progress bar */}
      <div className="h-2 w-full overflow-hidden rounded-full bg-slate-200 dark:bg-slate-800">
        <div
          className="h-full bg-emerald-500 transition-all"
          style={{
            width: `${((questionIndex + 1) / selectedScenario.questions.length) * 100}%`,
          }}
        />
      </div>

      {/* Partner Question Bubble */}
      <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="text-xs font-semibold uppercase tracking-wide text-emerald-600 dark:text-emerald-400">
            {lang === 'bn' ? selectedScenario.roleBn : selectedScenario.roleEn} •{' '}
            {difficulty.toUpperCase()}
          </span>
          <div className="flex flex-wrap items-center gap-1.5">
            <button
              type="button"
              onClick={() => speakText(activePrompt, 0.94)}
              className="inline-flex items-center gap-1 rounded-lg border border-slate-200 px-2.5 py-1 text-xs font-medium text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800"
            >
              <Volume2 className="h-3.5 w-3.5" />
              {lang === 'bn' ? 'শুনুন' : 'Listen'}
            </button>
            <button
              type="button"
              onClick={() => setDifficulty('easy')}
              className={`rounded-lg px-2.5 py-1 text-xs font-medium ${
                difficulty === 'easy'
                  ? 'bg-emerald-500 text-slate-950'
                  : 'border border-slate-200 text-slate-600 dark:border-slate-700 dark:text-slate-300'
              }`}
            >
              Easy question
            </button>
            <button
              type="button"
              onClick={() => setDifficulty('hard')}
              className={`rounded-lg px-2.5 py-1 text-xs font-medium ${
                difficulty === 'hard'
                  ? 'bg-slate-900 dark:bg-white text-white dark:text-slate-950'
                  : 'border border-slate-200 text-slate-600 dark:border-slate-700 dark:text-slate-300'
              }`}
            >
              Hard question
            </button>
            <button
              type="button"
              onClick={() => setShowHint((v) => !v)}
              className="inline-flex items-center gap-1 rounded-lg border border-amber-400/50 bg-amber-500/10 px-2.5 py-1 text-xs font-semibold text-amber-700 dark:text-amber-300"
            >
              <HelpCircle className="h-3.5 w-3.5" />
              {lang === 'bn' ? 'Bujhi nai / Hint please' : 'Need a Hint'}
            </button>
          </div>
        </div>

        <p className="mt-3 text-lg font-semibold text-slate-900 dark:text-white">
          “{activePrompt}”
        </p>

        {showHint && activeQuestion && (
          <div className="mt-4 rounded-xl border border-amber-400/40 bg-amber-500/10 p-3.5 text-sm">
            <div className="flex items-center gap-1.5 font-semibold text-amber-700 dark:text-amber-300">
              <Lightbulb className="h-4 w-4" />
              {lang === 'bn' ? 'সহজ বাংলা সাহায্য (Hint)' : 'Quick Hint & Starter'}
            </div>
            {lang === 'bn' && (
              <p className="mt-1 text-slate-700 dark:text-slate-200">{activeQuestion.hintBn}</p>
            )}
            <p className="mt-1.5 text-xs text-slate-600 dark:text-slate-300">
              <span className="font-semibold">Starter: </span>
              “{activeQuestion.starterPhrase}”
            </p>
          </div>
        )}
      </div>

      {/* User Input Form */}
      <form
        onSubmit={handleSubmit}
        className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm dark:border-slate-800 dark:bg-slate-900"
      >
        <label className="block text-xs font-semibold text-slate-500 dark:text-slate-400">
          {lang === 'bn'
            ? 'আপনার উত্তর ইংরেজিতে লিখুন অথবা মাইকে বলুন:'
            : 'Type or speak your response in English:'}
        </label>
        <textarea
          rows={3}
          value={userInput}
          onChange={(e) => setUserInput(e.target.value)}
          placeholder={activeQuestion?.starterPhrase ?? 'Type your English answer here...'}
          className="mt-2 w-full rounded-xl border border-slate-200 bg-slate-50 p-3 text-sm text-slate-900 focus:border-emerald-500 focus:outline-none dark:border-slate-700 dark:bg-slate-800 dark:text-white"
        />
        <div className="mt-3 flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            {isSpeechRecognitionSupported() && (
              <button
                type="button"
                onClick={handleToggleMic}
                className={`inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-semibold ${
                  isListening
                    ? 'bg-rose-600 text-white'
                    : 'border border-slate-300 text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800'
                }`}
              >
                {isListening ? <MicOff className="h-4 w-4" /> : <Mic className="h-4 w-4" />}
                {isListening
                  ? lang === 'bn'
                    ? 'থামান...'
                    : 'Listening...'
                  : lang === 'bn'
                  ? 'মাইকে বলুন'
                  : 'Speak'}
              </button>
            )}
            <button
              type="button"
              onClick={() => {
                if (activeQuestion) setUserInput(activeQuestion.starterPhrase);
              }}
              className="rounded-xl border border-slate-200 px-3 py-2 text-xs font-medium text-slate-600 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800"
            >
              {lang === 'bn' ? 'Starter বসাও' : 'Use Starter'}
            </button>
          </div>

          <button
            type="submit"
            className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-500 px-4 py-2 text-sm font-semibold text-slate-950 hover:bg-emerald-400"
          >
            <Send className="h-4 w-4" />
            {lang === 'bn' ? 'ফিডব্যাক দেখুন' : 'Check Feedback'}
          </button>
        </div>
      </form>

      {/* Evaluation Card */}
      {currentEval && (
        <div className="space-y-4 rounded-2xl border border-emerald-500/40 bg-emerald-500/5 p-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h3 className="text-base font-bold text-slate-900 dark:text-white">
              {lang === 'bn' ? 'AI কোচ ফিডব্যাক' : 'Coach Feedback'}
            </h3>
            <div className="flex flex-wrap gap-2 text-xs font-bold">
              <span className="rounded-lg bg-white px-2.5 py-1 text-slate-800 shadow-sm dark:bg-slate-800 dark:text-slate-200">
                Grammar: {currentEval.scores.grammar}/10
              </span>
              <span className="rounded-lg bg-white px-2.5 py-1 text-slate-800 shadow-sm dark:bg-slate-800 dark:text-slate-200">
                Fluency: {currentEval.scores.fluency}/10
              </span>
              <span className="rounded-lg bg-white px-2.5 py-1 text-slate-800 shadow-sm dark:bg-slate-800 dark:text-slate-200">
                Vocab: {currentEval.scores.vocabulary}/10
              </span>
            </div>
          </div>

          <div className="grid gap-3 md:grid-cols-2">
            <div className="rounded-xl bg-white p-3.5 dark:bg-slate-900">
              <div className="text-xs font-bold uppercase text-sky-600 dark:text-sky-400">
                Corrected
              </div>
              <p className="mt-1 text-sm text-slate-800 dark:text-slate-200">
                {currentEval.corrected}
              </p>
            </div>
            <div className="rounded-xl bg-white p-3.5 dark:bg-slate-900">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold uppercase text-emerald-600 dark:text-emerald-400">
                  Better Way (Natural)
                </span>
                <button
                  type="button"
                  onClick={() => speakText(currentEval.betterWay, 0.94)}
                  className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-600 hover:underline dark:text-emerald-400"
                >
                  <Volume2 className="h-3.5 w-3.5" />
                  Speak
                </button>
              </div>
              <p className="mt-1 text-sm text-slate-800 dark:text-slate-200">
                {currentEval.betterWay}
              </p>
            </div>
          </div>

          <div className="rounded-xl bg-white p-3.5 text-sm dark:bg-slate-900">
            <div className="text-xs font-bold uppercase text-slate-500">Why</div>
            <p className="mt-1 text-slate-700 dark:text-slate-300">
              {lang === 'bn' ? currentEval.whyBn : currentEval.whyEn}
            </p>
            <p className="mt-1.5 text-xs font-medium text-emerald-600 dark:text-emerald-400">
              {lang === 'bn'
                ? currentEval.nextStepTipBn
                : 'Read the "Better Way" sentence aloud twice to lock in the natural phrasing.'}
            </p>
          </div>

          <div className="flex justify-end">
            <button
              type="button"
              onClick={handleNextQuestion}
              className="rounded-xl bg-emerald-500 px-5 py-2.5 text-sm font-semibold text-slate-950 hover:bg-emerald-400"
            >
              {questionIndex + 1 >= selectedScenario.questions.length
                ? lang === 'bn'
                  ? 'ফাইনাল রিপোর্ট দেখুন →'
                  : 'View Final Report →'
                : lang === 'bn'
                ? 'পরের প্রশ্ন →'
                : 'Next Question →'}
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

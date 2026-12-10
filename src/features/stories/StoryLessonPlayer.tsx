import React, { useEffect, useMemo, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import {
  Award,
  BookOpen,
  CheckCircle2,
  Clock,
  FileText,
  HelpCircle,
  Mic,
  PenTool,
  Sparkles,
  Volume2,
} from 'lucide-react';
import { STORIES_40 } from '../../data/stories40';
import { buildStoryLearningUnit, type StoryQuestion } from '../../data/storyLessonBuilder';
import { playFanfare, playSuccessChime, playTapSound } from '../../utils/soundEffects';
import { isSpeechRecognitionSupported, speakText, startSpeechRecognition } from '../../utils/speech';
import {
  countCompletedSections,
  createEmptyStoryProgress,
  isStoryComplete,
  loadAllStoriesProgress,
  saveStoryProgress,
  type StoryProgressEntry,
  type StorySectionKey,
} from '../../utils/storyProgress';

function normalizeAns(v: string): string {
  return v.trim().toLowerCase().replace(/[.!?]+$/, '').replace(/\s+/g, ' ');
}

export const StoryLessonPlayer: React.FC = () => {
  const { storyId } = useParams<{ storyId: string }>();
  const numId = Math.max(1, Math.min(40, Number(storyId) || 1));
  const story = STORIES_40.find((s) => s.id === numId) ?? STORIES_40[0];
  const unit = useMemo(() => buildStoryLearningUnit(story), [story]);

  const [tab, setTab] = useState<StorySectionKey>('reading');
  const [progress, setProgress] = useState<StoryProgressEntry>(() => {
    const all = loadAllStoriesProgress();
    return all[story.id] ?? createEmptyStoryProgress();
  });

  // Section states (answers hidden until submit)
  const [showBnMoral, setShowBnMoral] = useState(false);

  const [grammarAnswers, setGrammarAnswers] = useState<Record<string, string>>({});
  const [grammarSubmitted, setGrammarSubmitted] = useState(false);

  const [vocabAnswers, setVocabAnswers] = useState<Record<string, string>>({});
  const [vocabSubmitted, setVocabSubmitted] = useState(false);

  const [compAnswers, setCompAnswers] = useState<Record<string, string>>({});
  const [compSubmitted, setCompSubmitted] = useState(false);

  const [speakingDoneCount, setSpeakingDoneCount] = useState(0);
  const [speakingText, setSpeakingText] = useState('');
  const [listeningMic, setListeningMic] = useState(false);

  const [writingInputs, setWritingInputs] = useState<Record<string, string>>({});
  const [writingSubmitted, setWritingSubmitted] = useState(false);

  // 45-min Mock Test state
  const [mockSeconds, setMockSeconds] = useState(45 * 60);
  const [mockStarted, setMockStarted] = useState(false);
  const [mockAnswers, setMockAnswers] = useState<Record<string, string>>({});
  const [mockTextAnswers, setMockTextAnswers] = useState<Record<string, string>>({});
  const [mockSubmitted, setMockSubmitted] = useState(false);
  const [mockResult, setMockResult] = useState<{
    total: number;
    weakAreas: string[];
    mistakesBn: string[];
  } | null>(null);

  useEffect(() => {
    const all = loadAllStoriesProgress();
    setProgress(all[story.id] ?? createEmptyStoryProgress());
    setTab('reading');
    setGrammarAnswers({});
    setGrammarSubmitted(false);
    setVocabAnswers({});
    setVocabSubmitted(false);
    setCompAnswers({});
    setCompSubmitted(false);
    setWritingInputs({});
    setWritingSubmitted(false);
    setMockStarted(false);
    setMockSubmitted(false);
    setMockResult(null);
    setMockSeconds(45 * 60);
  }, [story.id]);

  useEffect(() => {
    if (!mockStarted || mockSubmitted) return;
    if (mockSeconds <= 0) return;
    const t = window.setInterval(() => setMockSeconds((s) => s - 1), 1000);
    return () => window.clearInterval(t);
  }, [mockStarted, mockSubmitted, mockSeconds]);

  const markSection = (section: StorySectionKey, extra?: Partial<StoryProgressEntry>) => {
    const all = saveStoryProgress(story.id, { [section]: true, ...extra });
    setProgress(all[story.id]);
  };

  const renderQuizList = (
    questions: StoryQuestion[],
    answers: Record<string, string>,
    setAnswers: React.Dispatch<React.SetStateAction<Record<string, string>>>,
    submitted: boolean
  ) => (
    <div className="space-y-4">
      {questions.map((q, idx) => {
        const userAns = answers[q.id] ?? '';
        const isCorrect = submitted && normalizeAns(userAns) === normalizeAns(q.answer);
        return (
          <div
            key={q.id}
            className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950/60 p-4 space-y-2.5"
          >
            <p className="text-sm font-bold text-slate-900 dark:text-white">
              {idx + 1}. {q.prompt}
            </p>
            {q.options ? (
              <div className="space-y-1.5">
                {q.options.map((opt) => (
                  <button
                    key={opt}
                    type="button"
                    disabled={submitted}
                    onClick={() => {
                      playTapSound();
                      setAnswers((p) => ({ ...p, [q.id]: opt }));
                    }}
                    className={`w-full rounded-xl border px-3 py-2 text-left text-xs font-semibold transition ${
                      userAns === opt
                        ? 'border-emerald-500 bg-emerald-500/15 text-emerald-700 dark:text-emerald-300'
                        : 'border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900'
                    }`}
                  >
                    {opt}
                  </button>
                ))}
              </div>
            ) : (
              <input
                type="text"
                disabled={submitted}
                value={userAns}
                onChange={(e) => setAnswers((p) => ({ ...p, [q.id]: e.target.value }))}
                placeholder="Type your answer..."
                className="w-full rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 px-3 py-2 text-xs"
              />
            )}

            {submitted && (
              <div
                className={`rounded-xl p-3 text-xs space-y-1 ${
                  isCorrect
                    ? 'bg-success-500/15 text-success-700 dark:text-success-300'
                    : 'bg-rose-500/15 text-rose-700 dark:text-rose-300'
                }`}
              >
                <div className="font-bold">
                  {isCorrect ? '✓ Correct!' : `✗ Correct Answer: ${q.answer}`}
                </div>
                <p>{q.explanationBn}</p>
              </div>
            )}
          </div>
        );
      })}
    </div>
  );

  const handleSubmitMock = () => {
    const gCorrect = unit.mockQuestions.grammar.filter(
      (q) => normalizeAns(mockAnswers[q.id] ?? '') === normalizeAns(q.answer)
    ).length;
    const vCorrect = unit.mockQuestions.vocabulary.filter(
      (q) => normalizeAns(mockAnswers[q.id] ?? '') === normalizeAns(q.answer)
    ).length;
    const cCorrect = unit.mockQuestions.comprehension.filter(
      (q) => normalizeAns(mockAnswers[q.id] ?? '') === normalizeAns(q.answer)
    ).length;

    const gMarks = gCorrect * 2; // 10 marks
    const vMarks = vCorrect * 2; // 10 marks
    const cMarks = cCorrect * 2; // 10 marks

    const sentFilled = unit.mockQuestions.sentenceFormation.filter(
      (w) => (mockTextAnswers[`sf-${w}`] ?? '').trim().split(/\s+/).length >= 3
    ).length;
    const sfMarks = Math.round((sentFilled / 3) * 5);

    const transFilled = unit.mockQuestions.translation.filter(
      (_, i) => (mockTextAnswers[`tr-${i}`] ?? '').trim().length >= 8
    ).length;
    const trMarks = Math.round((transFilled / 2) * 5);

    const writingWords = (mockTextAnswers.writing ?? '').trim().split(/\s+/).filter(Boolean).length;
    const wMarks = writingWords >= 25 ? 10 : writingWords >= 12 ? 6 : writingWords >= 4 ? 3 : 0;

    const speakingWords = (mockTextAnswers.speaking ?? '').trim().split(/\s+/).filter(Boolean).length;
    const spMarks = speakingWords >= 20 ? 10 : speakingWords >= 10 ? 6 : speakingWords >= 3 ? 3 : 0;

    const total = gMarks + vMarks + cMarks + sfMarks + trMarks + wMarks + spMarks;
    const weakAreas: string[] = [];
    if (gMarks < 6) weakAreas.push('Grammar');
    if (vMarks < 6) weakAreas.push('Vocabulary');
    if (cMarks < 6) weakAreas.push('Story Comprehension');
    if (wMarks < 6) weakAreas.push('Writing');
    if (spMarks < 6) weakAreas.push('Speaking');

    const mistakesBn: string[] = [];
    [...unit.mockQuestions.grammar, ...unit.mockQuestions.vocabulary, ...unit.mockQuestions.comprehension].forEach(
      (q) => {
        if (normalizeAns(mockAnswers[q.id] ?? '') !== normalizeAns(q.answer)) {
          mistakesBn.push(`${q.prompt} → সঠিক উত্তর: ${q.answer} (${q.explanationBn})`);
        }
      }
    );

    setMockResult({ total, weakAreas, mistakesBn });
    setMockSubmitted(true);
    playFanfare();
    markSection('mockTest', { mockScore: total });
  };

  const tabs: Array<{ key: StorySectionKey; label: string; icon: React.FC<{ className?: string }> }> = [
    { key: 'reading', label: '1. Reading', icon: BookOpen },
    { key: 'grammar', label: '2. Grammar', icon: Sparkles },
    { key: 'vocabulary', label: '3. Vocabulary', icon: FileText },
    { key: 'comprehension', label: '4. Comprehension', icon: HelpCircle },
    { key: 'speaking', label: '5. Speaking', icon: Mic },
    { key: 'writing', label: '6. Writing', icon: PenTool },
    { key: 'mockTest', label: '7. Mock (60)', icon: Award },
  ];

  const completedSections = countCompletedSections(progress);
  const storyDone = isStoryComplete(progress);

  return (
    <div className="space-y-6 pb-24">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <Link to="/stories" className="text-xs font-bold text-emerald-600 hover:underline">
            ← Back to 40 Stories Roadmap
          </Link>
          <div className="mt-1 flex flex-wrap items-center gap-2">
            <span className="rounded-full bg-indigo-500/15 px-2.5 py-0.5 text-xs font-bold text-indigo-600">
              Story #{story.id} • {story.difficulty}
            </span>
            <span
              className={`rounded-full px-2.5 py-0.5 text-xs font-bold ${
                storyDone
                  ? 'bg-emerald-500/15 text-emerald-600'
                  : 'bg-amber-500/15 text-amber-600'
              }`}
            >
              {completedSections}/7 Sections Complete {storyDone ? '✓' : ''}
            </span>
          </div>
          <h1 className="mt-1 text-2xl font-extrabold text-slate-900 dark:text-white">
            {story.title}
          </h1>
        </div>
        <div className="flex gap-2">
          {story.id > 1 && (
            <Link
              to={`/stories/${story.id - 1}`}
              className="rounded-xl border border-slate-300 dark:border-slate-700 px-3 py-2 text-xs font-semibold"
            >
              ← Prev
            </Link>
          )}
          {story.id < 40 && (
            <Link
              to={`/stories/${story.id + 1}`}
              className="rounded-full bg-emerald-500 px-3.5 py-2 text-xs font-bold text-slate-950"
            >
              Next Story →
            </Link>
          )}
        </div>
      </div>

      {/* 7-Section Tabs */}
      <div className="flex flex-wrap gap-2">
        {tabs.map((t) => {
          const Icon = t.icon;
          const active = tab === t.key;
          const done = progress[t.key];
          return (
            <button
              key={t.key}
              type="button"
              onClick={() => {
                playTapSound();
                setTab(t.key);
              }}
              className={`inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-bold transition ${
                active
                  ? 'bg-emerald-500 text-slate-950'
                  : 'border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-300'
              }`}
            >
              <Icon className="h-3.5 w-3.5" />
              {t.label}
              {done && <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-300" />}
            </button>
          );
        })}
      </div>

      {/* Section 1: Story Reading */}
      {tab === 'reading' && (
        <div className="rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2 className="text-lg font-bold text-slate-900 dark:text-white">
              Section 1: Story Reading
            </h2>
            <div className="flex gap-2">
              <button
                type="button"
                onClick={() => speakText(story.paragraphs.join(' '), 0.92)}
                className="inline-flex items-center gap-1.5 rounded-full bg-emerald-500 px-3.5 py-2 text-xs font-bold text-slate-950"
              >
                <Volume2 className="h-4 w-4" /> Listen Full Story
              </button>
              <button
                type="button"
                onClick={() => setShowBnMoral((v) => !v)}
                className="rounded-xl border border-slate-300 dark:border-slate-700 px-3 py-2 text-xs font-semibold"
              >
                {showBnMoral ? 'Hide Bangla Moral' : 'Show Bangla Moral'}
              </button>
            </div>
          </div>

          <div className="space-y-4 text-base leading-relaxed text-slate-800 dark:text-slate-200">
            {story.paragraphs.map((p, i) => (
              <div key={i} className="rounded-2xl bg-slate-50 dark:bg-slate-950/60 p-4 flex items-start justify-between gap-3">
                <p>{p}</p>
                <button
                  type="button"
                  onClick={() => speakText(p, 0.92)}
                  className="shrink-0 rounded-lg p-1.5 text-emerald-600 hover:bg-emerald-500/10"
                  aria-label="Listen paragraph"
                >
                  <Volume2 className="h-4 w-4" />
                </button>
              </div>
            ))}
          </div>

          {showBnMoral && (
            <div className="rounded-2xl border border-amber-500/30 bg-amber-500/10 p-4 text-sm space-y-1">
              <p className="font-bold text-amber-600 dark:text-amber-300">Moral: {story.moralEn}</p>
              <p className="text-slate-700 dark:text-slate-200">বাংলা শিক্ষা: {story.moralBn}</p>
            </div>
          )}

          <button
            type="button"
            onClick={() => {
              playSuccessChime();
              markSection('reading');
              setTab('grammar');
            }}
            className="rounded-full bg-emerald-500 px-5 py-2.5 text-sm font-bold text-slate-950"
          >
            Complete Reading &amp; Go to Grammar →
          </button>
        </div>
      )}

      {/* Section 2: Grammar Practice */}
      {tab === 'grammar' && (
        <div className="rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 space-y-5">
          <h2 className="text-lg font-bold text-slate-900 dark:text-white">
            Section 2: Grammar Practice ({story.grammarFocus})
          </h2>
          {unit.grammarRules.map((r) => (
            <div key={r.title} className="rounded-2xl bg-indigo-500/10 border border-indigo-500/30 p-4 space-y-2 text-sm">
              <div className="font-bold text-indigo-600 dark:text-indigo-300">{r.title}</div>
              <p className="text-slate-700 dark:text-slate-200">{r.banglaNote}</p>
              <p className="text-xs font-mono">Structure: {r.structure}</p>
              <p className="text-xs italic">Story Sentence: “{r.storySentence}”</p>
            </div>
          ))}
          {renderQuizList(unit.grammarQuestions, grammarAnswers, setGrammarAnswers, grammarSubmitted)}
          {!grammarSubmitted ? (
            <button
              type="button"
              onClick={() => {
                playSuccessChime();
                setGrammarSubmitted(true);
                markSection('grammar');
              }}
              className="rounded-full bg-emerald-500 px-5 py-2.5 text-sm font-bold text-slate-950"
            >
              Submit Grammar Quiz (Reveal Answers &amp; Bangla Explanations)
            </button>
          ) : (
            <button
              type="button"
              onClick={() => setTab('vocabulary')}
              className="rounded-full bg-slate-900 dark:bg-white px-5 py-2.5 text-sm font-bold text-white dark:text-slate-950"
            >
              Continue to Vocabulary →
            </button>
          )}
        </div>
      )}

      {/* Section 3: Vocabulary Practice */}
      {tab === 'vocabulary' && (
        <div className="rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 space-y-6">
          <h2 className="text-lg font-bold text-slate-900 dark:text-white">
            Section 3: Story Vocabulary ({unit.vocabularyWords.length} Words)
          </h2>
          <div className="grid gap-3 sm:grid-cols-2">
            {unit.vocabularyWords.map((w) => (
              <div key={w.word} className="rounded-2xl bg-slate-50 dark:bg-slate-950/60 p-3.5 space-y-1">
                <div className="flex items-center justify-between">
                  <span className="font-bold text-emerald-600">
                    {w.word} <span className="text-xs text-slate-500 font-normal">({w.pos}) {w.ipa}</span>
                  </span>
                  <button type="button" onClick={() => speakText(w.word)} className="text-emerald-600">
                    <Volume2 className="h-4 w-4" />
                  </button>
                </div>
                <p className="text-xs font-semibold text-slate-800 dark:text-slate-200">{w.bangla}</p>
                <p className="text-xs text-slate-600 dark:text-slate-400">{w.definition}</p>
                <p className="text-xs italic text-slate-500">“{w.example}”</p>
              </div>
            ))}
          </div>

          <h3 className="font-bold text-slate-900 dark:text-white">
            Vocabulary Drills (Fill-in-the-Blanks &amp; MCQs)
          </h3>
          {renderQuizList(
            [...unit.vocabBlanks, ...unit.vocabMcqs],
            vocabAnswers,
            setVocabAnswers,
            vocabSubmitted
          )}
          {!vocabSubmitted ? (
            <button
              type="button"
              onClick={() => {
                playSuccessChime();
                setVocabSubmitted(true);
                markSection('vocabulary');
              }}
              className="rounded-full bg-emerald-500 px-5 py-2.5 text-sm font-bold text-slate-950"
            >
              Submit Vocabulary Practice
            </button>
          ) : (
            <button
              type="button"
              onClick={() => setTab('comprehension')}
              className="rounded-full bg-slate-900 dark:bg-white px-5 py-2.5 text-sm font-bold text-white dark:text-slate-950"
            >
              Continue to Comprehension →
            </button>
          )}
        </div>
      )}

      {/* Section 4: Comprehension */}
      {tab === 'comprehension' && (
        <div className="rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 space-y-5">
          <h2 className="text-lg font-bold text-slate-900 dark:text-white">
            Section 4: Comprehension Questions
          </h2>
          {renderQuizList(unit.comprehensionQuestions, compAnswers, setCompAnswers, compSubmitted)}
          <div className="rounded-2xl bg-indigo-500/10 p-4 space-y-2 text-sm">
            <div className="font-bold text-indigo-600">Critical Thinking Questions</div>
            {unit.criticalThinking.map((ct) => (
              <p key={ct} className="text-slate-700 dark:text-slate-200">• {ct}</p>
            ))}
          </div>
          {!compSubmitted ? (
            <button
              type="button"
              onClick={() => {
                playSuccessChime();
                setCompSubmitted(true);
                markSection('comprehension');
              }}
              className="rounded-full bg-emerald-500 px-5 py-2.5 text-sm font-bold text-slate-950"
            >
              Submit Comprehension Answers
            </button>
          ) : (
            <button
              type="button"
              onClick={() => setTab('speaking')}
              className="rounded-full bg-slate-900 dark:bg-white px-5 py-2.5 text-sm font-bold text-white dark:text-slate-950"
            >
              Continue to Speaking →
            </button>
          )}
        </div>
      )}

      {/* Section 5: Speaking Practice */}
      {tab === 'speaking' && (
        <div className="rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 space-y-5">
          <h2 className="text-lg font-bold text-slate-900 dark:text-white">
            Section 5: Speaking &amp; Story Retelling
          </h2>
          <div className="space-y-2">
            {unit.speakingQa.map((item, i) => (
              <div key={i} className="rounded-2xl bg-slate-50 dark:bg-slate-950/60 p-3.5 flex items-center justify-between gap-2">
                <div>
                  <p className="text-sm font-bold text-slate-900 dark:text-white">{item.q}</p>
                  <p className="text-xs text-slate-500 mt-0.5">Hint: {item.sampleCue}</p>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    speakText(item.q);
                    setSpeakingDoneCount((c) => c + 1);
                  }}
                  className="shrink-0 rounded-full bg-emerald-500/15 px-3 py-1.5 text-xs font-bold text-emerald-600"
                >
                  Listen
                </button>
              </div>
            ))}
          </div>

          <div className="space-y-2">
            <label className="text-xs font-bold text-slate-500">
              Retell "{story.title}" and explain its moral in your own words:
            </label>
            <textarea
              rows={3}
              value={speakingText}
              onChange={(e) => setSpeakingText(e.target.value)}
              placeholder="Speak with your mic or type your spoken retelling..."
              className="w-full rounded-2xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 p-3 text-sm"
            />
            <div className="flex flex-wrap gap-2">
              {isSpeechRecognitionSupported() && (
                <button
                  type="button"
                  onClick={() => {
                    setListeningMic(true);
                    startSpeechRecognition(
                      (tr) => {
                        setSpeakingText((p) => (p ? `${p} ${tr}` : tr));
                        setListeningMic(false);
                      },
                      () => setListeningMic(false)
                    );
                  }}
                  className="inline-flex items-center gap-1.5 rounded-xl border border-slate-300 dark:border-slate-700 px-3.5 py-2 text-xs font-bold"
                >
                  <Mic className="h-4 w-4 text-emerald-600" />
                  {listeningMic ? 'Listening...' : 'Speak with Mic'}
                </button>
              )}
              <button
                type="button"
                onClick={() => {
                  playSuccessChime();
                  markSection('speaking');
                  setTab('writing');
                }}
                disabled={speakingDoneCount === 0 && speakingText.trim().length < 5}
                className="rounded-full bg-emerald-500 px-5 py-2 text-sm font-bold text-slate-950 disabled:opacity-50"
              >
                Save Speaking &amp; Go to Writing →
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Section 6: Writing Practice */}
      {tab === 'writing' && (
        <div className="rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 space-y-5">
          <h2 className="text-lg font-bold text-slate-900 dark:text-white">
            Section 6: Writing &amp; Translation Practice
          </h2>
          <div className="space-y-3">
            <h3 className="text-sm font-bold text-indigo-600">1. Make Sentences (5 Words)</h3>
            {unit.writingSentenceWords.map((w) => (
              <div key={w} className="flex flex-col sm:flex-row sm:items-center gap-2">
                <span className="w-32 text-xs font-bold text-emerald-600">{w}:</span>
                <input
                  type="text"
                  value={writingInputs[`sent-${w}`] ?? ''}
                  onChange={(e) =>
                    setWritingInputs((p) => ({ ...p, [`sent-${w}`]: e.target.value }))
                  }
                  placeholder={`Write an original sentence using "${w}"...`}
                  className="flex-1 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 px-3 py-2 text-xs"
                />
              </div>
            ))}
          </div>

          <div className="space-y-3">
            <h3 className="text-sm font-bold text-indigo-600">2. Translate Bangla → English</h3>
            {unit.writingTranslations.map((tr, i) => (
              <div key={i} className="space-y-1">
                <p className="text-xs font-semibold text-slate-700 dark:text-slate-300">{tr.bn}</p>
                <input
                  type="text"
                  value={writingInputs[`tr-${i}`] ?? ''}
                  onChange={(e) => setWritingInputs((p) => ({ ...p, [`tr-${i}`]: e.target.value }))}
                  placeholder="Write English translation..."
                  className="w-full rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 px-3 py-2 text-xs"
                />
                {writingSubmitted && (
                  <p className="text-xs font-semibold text-emerald-600">Sample: {tr.sampleEn}</p>
                )}
              </div>
            ))}
          </div>

          <div className="space-y-2">
            <label className="text-xs font-bold text-indigo-600">{unit.writingSummaryPrompt}</label>
            <textarea
              rows={3}
              value={writingInputs.summary ?? ''}
              onChange={(e) => setWritingInputs((p) => ({ ...p, summary: e.target.value }))}
              className="w-full rounded-2xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 p-3 text-sm"
            />
          </div>

          {!writingSubmitted ? (
            <button
              type="button"
              onClick={() => {
                playSuccessChime();
                setWritingSubmitted(true);
                markSection('writing');
              }}
              className="rounded-full bg-emerald-500 px-5 py-2.5 text-sm font-bold text-slate-950"
            >
              Submit Writing &amp; View Sample Translations
            </button>
          ) : (
            <button
              type="button"
              onClick={() => setTab('mockTest')}
              className="rounded-full bg-slate-900 dark:bg-white px-5 py-2.5 text-sm font-bold text-white dark:text-slate-950"
            >
              Proceed to 60-Mark Final Mock Test →
            </button>
          )}
        </div>
      )}

      {/* Section 7: Final Mock Test (60 Marks, 45 Min) */}
      {tab === 'mockTest' && (
        <div className="rounded-3xl border border-amber-500/30 bg-white dark:bg-slate-900 p-6 space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="text-lg font-bold text-slate-900 dark:text-white">
                Section 7: Final Mock Test — {story.title} (60 Marks)
              </h2>
              <p className="text-xs text-slate-500">
                Answers stay hidden until you submit. Complete all parts within 45 minutes.
              </p>
            </div>
            <div className="inline-flex items-center gap-2 rounded-xl bg-amber-500/15 px-3.5 py-2 text-sm font-bold text-amber-600">
              <Clock className="h-4 w-4" />
              {Math.floor(mockSeconds / 60)}:{String(mockSeconds % 60).padStart(2, '0')}
            </div>
          </div>

          {!mockStarted && !mockSubmitted ? (
            <button
              type="button"
              onClick={() => setMockStarted(true)}
              className="rounded-full bg-emerald-500 px-6 py-3 text-sm font-bold text-slate-950"
            >
              Start 45-Minute Mock Test
            </button>
          ) : (
            <div className="space-y-6">
              <h3 className="font-bold text-indigo-600">A. Grammar (10 Marks)</h3>
              {renderQuizList(unit.mockQuestions.grammar, mockAnswers, setMockAnswers, mockSubmitted)}

              <h3 className="font-bold text-indigo-600">B. Vocabulary (10 Marks)</h3>
              {renderQuizList(unit.mockQuestions.vocabulary, mockAnswers, setMockAnswers, mockSubmitted)}

              <h3 className="font-bold text-indigo-600">C. Comprehension (10 Marks)</h3>
              {renderQuizList(unit.mockQuestions.comprehension, mockAnswers, setMockAnswers, mockSubmitted)}

              <h3 className="font-bold text-indigo-600">D. Sentence Formation (5 Marks)</h3>
              {unit.mockQuestions.sentenceFormation.map((w) => (
                <input
                  key={w}
                  type="text"
                  disabled={mockSubmitted}
                  value={mockTextAnswers[`sf-${w}`] ?? ''}
                  onChange={(e) => setMockTextAnswers((p) => ({ ...p, [`sf-${w}`]: e.target.value }))}
                  placeholder={`Write a complete sentence using "${w}"...`}
                  className="w-full rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 px-3 py-2 text-xs"
                />
              ))}

              <h3 className="font-bold text-indigo-600">E. Translation (5 Marks)</h3>
              {unit.mockQuestions.translation.map((t, i) => (
                <div key={i} className="space-y-1">
                  <p className="text-xs font-semibold">{t.bn}</p>
                  <input
                    type="text"
                    disabled={mockSubmitted}
                    value={mockTextAnswers[`tr-${i}`] ?? ''}
                    onChange={(e) => setMockTextAnswers((p) => ({ ...p, [`tr-${i}`]: e.target.value }))}
                    placeholder="Translate into English..."
                    className="w-full rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 px-3 py-2 text-xs"
                  />
                </div>
              ))}

              <h3 className="font-bold text-indigo-600">F. Writing Practice (10 Marks)</h3>
              <p className="text-xs text-slate-600 dark:text-slate-300">{unit.mockQuestions.writingPrompt}</p>
              <textarea
                rows={3}
                disabled={mockSubmitted}
                value={mockTextAnswers.writing ?? ''}
                onChange={(e) => setMockTextAnswers((p) => ({ ...p, writing: e.target.value }))}
                className="w-full rounded-2xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 p-3 text-sm"
              />

              <h3 className="font-bold text-indigo-600">G. Speaking Test (10 Marks)</h3>
              <p className="text-xs text-slate-600 dark:text-slate-300">{unit.mockQuestions.speakingPrompt}</p>
              <textarea
                rows={2}
                disabled={mockSubmitted}
                value={mockTextAnswers.speaking ?? ''}
                onChange={(e) => setMockTextAnswers((p) => ({ ...p, speaking: e.target.value }))}
                placeholder="Speak via mic or type your spoken response..."
                className="w-full rounded-2xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 p-3 text-sm"
              />

              {!mockSubmitted && (
                <button
                  type="button"
                  onClick={handleSubmitMock}
                  className="rounded-full bg-emerald-500 px-6 py-3 text-sm font-bold text-slate-950"
                >
                  Submit Final Mock Test (60 Marks)
                </button>
              )}

              {mockSubmitted && mockResult && (
                <div className="rounded-2xl border border-emerald-500/40 bg-emerald-500/10 p-5 space-y-3">
                  <div className="text-xl font-extrabold text-emerald-600">
                    Final Score: {mockResult.total} / 60
                  </div>
                  <p className="text-xs font-semibold">
                    Weak Areas:{' '}
                    {mockResult.weakAreas.length > 0
                      ? mockResult.weakAreas.join(', ')
                      : 'None — strong mastery across all sections!'}
                  </p>
                  {mockResult.mistakesBn.length > 0 && (
                    <div className="space-y-1 text-xs text-slate-700 dark:text-slate-200">
                      <div className="font-bold">Mistakes &amp; Bangla Explanations:</div>
                      {mockResult.mistakesBn.map((m, idx) => (
                        <p key={idx}>• {m}</p>
                      ))}
                    </div>
                  )}
                </div>
              )}
            </div>
          )}
        </div>
      )}
    </div>
  );
};

import React, { useState } from 'react';
import { BookOpen, CheckCircle2, Play, Square, Volume2 } from 'lucide-react';
import {
  READ_LISTEN_STORIES,
  type DictionaryEntry,
} from '../../data/readAndListen';
import { playSoftError, playSuccessChime, playTapSound } from '../../utils/soundEffects';
import { speakText } from '../../utils/speech';

export const AppReadListenPage: React.FC = () => {
  const [storyIdx, setStoryIdx] = useState(0);
  const [activeSentence, setActiveSentence] = useState<number | null>(null);
  const [speed, setSpeed] = useState(1.0);
  const [selectedWord, setSelectedWord] = useState<DictionaryEntry | null>(null);
  const [selectedOpt, setSelectedOpt] = useState<string | null>(null);

  const story = READ_LISTEN_STORIES[storyIdx];

  const handlePlaySentence = (index: number) => {
    setActiveSentence(index);
    speakText(story.sentences[index], speed);
  };

  const handlePlayAll = () => {
    setActiveSentence(0);
    speakText(story.sentences.join(' '), speed);
  };

  const handleStop = () => {
    setActiveSentence(null);
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
  };

  const renderSentenceWithGlossary = (sentence: string) => {
    return sentence.split(/(\s+)/).map((token, idx) => {
      const clean = token.toLowerCase().replace(/[^a-z]/g, '');
      const entry = story.glossary[clean];
      if (!entry) return <React.Fragment key={idx}>{token}</React.Fragment>;
      return (
        <button
          key={idx}
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            playTapSound();
            setSelectedWord(entry);
            speakText(entry.word, 0.9);
          }}
          className="mx-0.5 rounded bg-indigo-500/15 px-1 font-semibold text-indigo-600 underline decoration-dotted hover:bg-indigo-500/25 dark:text-indigo-300"
        >
          {token}
        </button>
      );
    });
  };

  return (
    <div className="space-y-6 pb-24">
      <div>
        <span className="inline-flex items-center gap-1.5 rounded-full bg-indigo-500/15 px-3 py-1 text-xs font-bold text-indigo-600">
          <BookOpen className="h-3.5 w-3.5" /> Read &amp; Listen Library
        </span>
        <h1 className="mt-2 text-2xl font-extrabold text-slate-900 dark:text-white">
          Interactive Read &amp; Listen Library
        </h1>
        <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
          Tap any sentence to listen with speed control, or tap highlighted words for instant phonetics and definitions.
        </p>
      </div>

      {/* Story Selector */}
      <div className="flex flex-wrap gap-2">
        {READ_LISTEN_STORIES.map((s, idx) => (
          <button
            key={s.id}
            type="button"
            onClick={() => {
              playTapSound();
              handleStop();
              setStoryIdx(idx);
              setSelectedWord(null);
              setSelectedOpt(null);
            }}
            className={`rounded-xl px-4 py-2 text-xs font-bold transition ${
              idx === storyIdx
                ? 'bg-emerald-500 text-slate-950'
                : 'border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-300'
            }`}
          >
            {s.level} • {s.category}
          </button>
        ))}
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        {/* Main Reader */}
        <div className="lg:col-span-2 rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <span className="text-xs font-bold uppercase text-emerald-600">
                CEFR {story.level} • {story.category}
              </span>
              <h2 className="mt-1 text-xl font-extrabold text-slate-900 dark:text-white">
                {story.title}
              </h2>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              {[0.75, 1.0, 1.25].map((rate) => (
                <button
                  key={rate}
                  type="button"
                  onClick={() => setSpeed(rate)}
                  className={`rounded-lg px-2.5 py-1 text-xs font-bold ${
                    speed === rate
                      ? 'bg-slate-900 dark:bg-white text-white dark:text-slate-950'
                      : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300'
                  }`}
                >
                  {rate}x
                </button>
              ))}
              <button
                type="button"
                onClick={handlePlayAll}
                className="inline-flex items-center gap-1 rounded-xl bg-emerald-500 px-3.5 py-1.5 text-xs font-bold text-slate-950"
              >
                <Play className="h-3.5 w-3.5" /> Play All
              </button>
              <button
                type="button"
                onClick={handleStop}
                className="inline-flex items-center gap-1 rounded-xl border border-slate-300 dark:border-slate-700 px-3 py-1.5 text-xs font-semibold"
              >
                <Square className="h-3 w-3" /> Stop
              </button>
            </div>
          </div>

          <div className="space-y-3">
            {story.sentences.map((sent, i) => (
              <div
                key={i}
                onClick={() => handlePlaySentence(i)}
                className={`cursor-pointer rounded-2xl border p-4 text-sm leading-relaxed transition ${
                  activeSentence === i
                    ? 'border-emerald-500 bg-emerald-500/10'
                    : 'border-slate-100 dark:border-slate-800 hover:border-indigo-400'
                }`}
              >
                <div className="flex items-start justify-between gap-3">
                  <p className="text-slate-800 dark:text-slate-200">
                    {renderSentenceWithGlossary(sent)}
                  </p>
                  <Volume2 className="mt-1 h-4 w-4 shrink-0 text-emerald-600" />
                </div>
              </div>
            ))}
          </div>

          {/* Quick Comprehension Check */}
          <div className="rounded-2xl bg-slate-50 dark:bg-slate-950/60 p-4 space-y-3">
            <h3 className="text-sm font-bold text-slate-900 dark:text-white">
              Quick Check: {story.question.prompt}
            </h3>
            <div className="space-y-2">
              {story.question.options.map((opt) => {
                const isChosen = selectedOpt === opt;
                const isCorrect = opt === story.question.answer;
                return (
                  <button
                    key={opt}
                    type="button"
                    onClick={() => {
                      setSelectedOpt(opt);
                      if (isCorrect) playSuccessChime();
                      else playSoftError();
                    }}
                    className={`w-full rounded-xl border p-3 text-left text-xs font-semibold transition ${
                      isChosen
                        ? isCorrect
                          ? 'border-emerald-500 bg-emerald-500/15 text-emerald-600 dark:text-emerald-300'
                          : 'border-rose-500 bg-rose-500/15 text-rose-600 dark:text-rose-300'
                        : 'border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900'
                    }`}
                  >
                    {opt}
                  </button>
                );
              })}
            </div>
            {selectedOpt && (
              <div className="flex items-center gap-1.5 text-xs font-bold text-emerald-600">
                <CheckCircle2 className="h-4 w-4" />
                {selectedOpt === story.question.answer
                  ? 'Correct! +10 XP'
                  : `Answer: ${story.question.answer}`}
              </div>
            )}
          </div>
        </div>

        {/* Tap-to-Define Dictionary Card */}
        <div className="rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 h-fit space-y-4">
          <h3 className="text-sm font-extrabold uppercase tracking-wider text-indigo-600">
            Instant Word Dictionary
          </h3>
          {selectedWord ? (
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <div>
                  <div className="text-xl font-extrabold text-slate-900 dark:text-white">
                    {selectedWord.word}
                  </div>
                  <div className="text-xs text-slate-500">
                    {selectedWord.phonetic} • <em>{selectedWord.pos}</em>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => speakText(selectedWord.word)}
                  className="rounded-xl bg-indigo-500/15 p-2 text-indigo-600"
                >
                  <Volume2 className="h-4 w-4" />
                </button>
              </div>
              <p className="text-sm text-slate-700 dark:text-slate-300">
                {selectedWord.definition}
              </p>
              <div className="rounded-xl bg-slate-50 dark:bg-slate-950/60 p-3 text-xs italic text-slate-600 dark:text-slate-400">
                “{selectedWord.example}”
              </div>
            </div>
          ) : (
            <p className="text-sm text-slate-500 dark:text-slate-400">
              Tap any highlighted word in the story to see its pronunciation, part of speech, and real-world example.
            </p>
          )}
        </div>
      </div>
    </div>
  );
};

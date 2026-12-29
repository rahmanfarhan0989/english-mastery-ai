import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  BookOpen,
  CheckCircle2,
  ClipboardCheck,
  Headphones,
  Mic,
  NotebookPen,
  PenLine,
  Search,
  Sparkles,
  Trash2,
} from 'lucide-react';
import {
  addMistake,
  CHALLENGE_DAYS,
  DAILY_PLAN_STEPS,
  isMistakeFixed,
  parsePersonalPlatformState,
  PERSONAL_PLATFORM_STORAGE_KEY,
  practiseMistake,
  removeMistake,
  todayKey,
  toggleChallengeDay,
  toggleDailyCheck,
  type PersonalPlatformState,
} from '../data/personalPlatform';

const cardClass = 'dash-card';

function loadState(): PersonalPlatformState {
  return parsePersonalPlatformState(
    typeof window === 'undefined'
      ? null
      : window.localStorage.getItem(PERSONAL_PLATFORM_STORAGE_KEY),
  );
}

const IELTS_TILES = [
  {
    title: 'Listening',
    bangla: 'Sune bujha',
    detail: 'Form completion, map, multiple choice — trap gula chena.',
    href: '/ielts/listening',
    icon: Headphones,
    chip: 'chip-teal',
  },
  {
    title: 'Reading',
    bangla: 'Pore answer ber kora',
    detail: 'True/False/Not Given, headings, summary completion.',
    href: '/ielts/reading',
    icon: BookOpen,
    chip: 'chip-sky',
  },
  {
    title: 'Writing',
    bangla: 'Task 1 + Task 2',
    detail: 'Structure age, tarpor sentence — template mukhosto na.',
    href: '/ielts/writing',
    icon: PenLine,
    chip: 'chip-violet',
  },
  {
    title: 'Speaking',
    bangla: 'Part 1, 2, 3',
    detail: 'Jore bole practice, ekta kore vul fix.',
    href: '/ielts/speaking',
    icon: Mic,
    chip: 'chip-rose',
  },
] as const;

/**
 * Tasfiqur's personal learning + practice sections on the homepage:
 * daily 30-minute plan, IELTS modules, baseline + 7-day challenge,
 * mistake notebook, and the Rhea/Lina update board.
 */
export const PersonalPlatform: React.FC = () => {
  const [state, setState] = useState<PersonalPlatformState>(loadState);
  const [wrong, setWrong] = useState('');
  const [correct, setCorrect] = useState('');
  const [note, setNote] = useState('');
  const [baselineLevel, setBaselineLevel] = useState('');

  // Maya Teacher saves corrections into the same notebook storage.
  useEffect(() => {
    const reload = () => setState(loadState());
    window.addEventListener('em-personal-platform-updated', reload);
    return () => window.removeEventListener('em-personal-platform-updated', reload);
  }, []);

  useEffect(() => {
    try {
      window.localStorage.setItem(PERSONAL_PLATFORM_STORAGE_KEY, JSON.stringify(state));
    } catch {
      // On-device storage full/blocked: practice still works this session.
    }
  }, [state]);

  const today = todayKey();
  const todayChecks = state.dailyChecks[today] ?? {};
  const doneToday = DAILY_PLAN_STEPS.filter((step) => todayChecks[step.id]).length;
  const challengeDone = CHALLENGE_DAYS.filter((day) => state.challengeDays[String(day)]).length;
  const openMistakes = state.mistakes.filter((entry) => !isMistakeFixed(entry));

  const submitMistake = (event: React.FormEvent) => {
    event.preventDefault();
    setState((prev) => addMistake(prev, wrong, correct, note));
    setWrong('');
    setCorrect('');
    setNote('');
  };

  const saveBaseline = (kind: 'baseline' | 'retest') => {
    const level = baselineLevel.trim();
    if (!level) return;
    setState((prev) => ({
      ...prev,
      [kind]: { level, note: '', takenAt: new Date().toISOString() },
    }));
    setBaselineLevel('');
  };

  return (
    <>
      {/* Daily 30-minute plan */}
      <section className={cardClass} aria-label="Daily 30 minute plan">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <p className="eyebrow">Start here today • Ajker plan</p>
            <h2 className="mt-1 text-2xl font-extrabold text-slate-900 dark:text-white">
              30 minute practice, basics first
            </h2>
            <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
              Beshi na, protidin choto kore. Step sesh hole tick dao.
            </p>
          </div>
          <p className="badge-soft">
            {doneToday}/{DAILY_PLAN_STEPS.length} done today
          </p>
        </div>
        <div
          className="progress-track mt-5"
          role="progressbar"
          aria-valuenow={Math.round((doneToday / DAILY_PLAN_STEPS.length) * 100)}
          aria-valuemin={0}
          aria-valuemax={100}
          aria-label="Today's plan progress"
        >
          <div
            className="progress-fill"
            style={{ width: `${(doneToday / DAILY_PLAN_STEPS.length) * 100}%` }}
          />
        </div>
        <ol className="mt-5 grid gap-3 sm:grid-cols-2">
          {DAILY_PLAN_STEPS.map((step) => {
            const done = Boolean(todayChecks[step.id]);
            return (
              <li
                key={step.id}
                className={`rounded-3xl border p-5 transition ${
                  done
                    ? 'border-teal-500/60 bg-gradient-to-br from-teal-500/10 to-amber-400/10'
                    : 'border-slate-200 bg-white/70 hover:border-amber-400/70 dark:border-slate-800 dark:bg-white/5'
                }`}
              >
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <p className="font-extrabold text-slate-900 dark:text-white">
                      {step.title}{' '}
                      <span className="badge-soft ml-1 !px-2 !py-0.5">
                        • {step.minutes} min
                      </span>
                    </p>
                    <p className="mt-1 text-sm leading-5 text-slate-500 dark:text-slate-400">
                      {step.detail}
                    </p>
                  </div>
                  <button
                    type="button"
                    aria-pressed={done}
                    aria-label={`Mark ${step.title} ${done ? 'not done' : 'done'}`}
                    onClick={() => setState((prev) => toggleDailyCheck(prev, today, step.id))}
                    className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-full border-2 transition ${
                      done
                        ? 'border-transparent bg-gradient-to-br from-teal-500 to-amber-500 text-white shadow-md'
                        : 'border-slate-300 text-transparent hover:border-amber-500 dark:border-slate-700'
                    }`}
                  >
                    <CheckCircle2 className="h-5 w-5" />
                  </button>
                </div>
                {step.href.startsWith('#') ? (
                  <a
                    href={step.href}
                    className="mt-3 inline-flex items-center gap-1 text-sm font-extrabold text-teal-700 hover:text-amber-600 dark:text-teal-300"
                  >
                    Open mistake notebook →
                  </a>
                ) : (
                  <Link
                    to={step.href}
                    className="mt-3 inline-flex items-center gap-1 text-sm font-extrabold text-teal-700 hover:text-amber-600 dark:text-teal-300"
                  >
                    Practice now →
                  </Link>
                )}
              </li>
            );
          })}
        </ol>
      </section>

      {/* IELTS 4 modules */}
      <section aria-label="IELTS modules">
        <p className="eyebrow">IELTS • 4 module</p>
        <h2 className="mt-1 text-2xl font-extrabold text-slate-900 dark:text-white">
          Ekta kore module, step by step
        </h2>
        <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
          Age English strong, tarpor IELTS technique. Band guarantee nai — result daily practice
          thekei asbe.
        </p>
        <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {IELTS_TILES.map((tile) => {
            const Icon = tile.icon;
            return (
              <Link
                key={tile.title}
                to={tile.href}
                className="dash-card tile-lift group !p-6"
              >
                <span className={`icon-chip ${tile.chip}`}>
                  <Icon className="h-6 w-6" />
                </span>
                <h3 className="mt-4 text-xl font-extrabold text-slate-900 dark:text-white">
                  {tile.title}
                </h3>
                <p className="mt-0.5 text-xs font-extrabold uppercase tracking-wide text-amber-600 dark:text-amber-400">
                  {tile.bangla}
                </p>
                <p className="mt-2 text-sm leading-6 text-slate-500 dark:text-slate-400">
                  {tile.detail}
                </p>
                <p className="mt-4 text-sm font-extrabold text-teal-700 transition group-hover:text-amber-600 dark:text-teal-300">
                  Practice start koro →
                </p>
              </Link>
            );
          })}
        </div>
        <p className="mt-3 text-sm text-slate-500 dark:text-slate-400">
          Sob module ek jaygay practice korte{' '}
          <Link
            to="/ielts-drills"
            className="font-bold text-emerald-600 hover:underline dark:text-emerald-300"
          >
            IELTS Drills kholo
          </Link>
          .
        </p>
      </section>

      {/* Baseline + 7-day challenge */}
      <section className="grid gap-6 md:grid-cols-2">
        <div className={cardClass}>
          <p className="section-label">
            <ClipboardCheck className="h-4 w-4" /> Baseline test
          </p>
          <h2 className="mt-2 text-2xl font-extrabold text-slate-900 dark:text-white">
            Age jano ekhon kothay acho
          </h2>
          <p className="mt-2 text-sm leading-6 text-slate-500 dark:text-slate-400">
            Level test diye result ta ekhane save koro. 7 din pore abar test diye before/after
            score dekho — improvement score diyei bujhba.
          </p>
          <div className="mt-4 space-y-2 text-sm">
            <p className="rounded-2xl border border-teal-900/10 bg-gradient-to-r from-teal-500/10 to-amber-400/10 px-4 py-3.5 dark:border-white/10">
              <strong>Baseline:</strong>{' '}
              {state.baseline
                ? `${state.baseline.level} (${state.baseline.takenAt.slice(0, 10)})`
                : 'ekhono dao nai'}
            </p>
            <p className="rounded-2xl border border-teal-900/10 bg-gradient-to-r from-teal-500/10 to-amber-400/10 px-4 py-3.5 dark:border-white/10">
              <strong>Day 7 retest:</strong>{' '}
              {state.retest
                ? `${state.retest.level} (${state.retest.takenAt.slice(0, 10)})`
                : '7 din seshe'}
            </p>
          </div>
          <div className="mt-4 flex flex-wrap gap-2">
            <input
              value={baselineLevel}
              onChange={(event) => setBaselineLevel(event.target.value)}
              placeholder="Result likho, jemon A2 ba Band 5.5"
              aria-label="Baseline or retest result"
              className="field min-w-0 flex-1"
            />
            <button
              type="button"
              onClick={() => saveBaseline('baseline')}
              className="btn-ghost !min-h-[50px] !px-5"
            >
              Save baseline
            </button>
            <button
              type="button"
              onClick={() => saveBaseline('retest')}
              className="btn-ghost !min-h-[50px] !px-5"
            >
              Save retest
            </button>
          </div>
          <Link
            to="/free-test"
            className="btn-primary mt-5"
          >
            Baseline test dao →
          </Link>
        </div>

        <div className={cardClass}>
          <p className="section-label">
            <Sparkles className="h-4 w-4" /> 7-day challenge
          </p>
          <h2 className="mt-2 text-2xl font-extrabold text-slate-900 dark:text-white">
            7 din, protidin 30 minute
          </h2>
          <p className="mt-2 text-sm leading-6 text-slate-500 dark:text-slate-400">
            Din sesh hole tick dao. {challengeDone}/7 din done
            {state.challengeStartedAt
              ? ` • start ${state.challengeStartedAt.slice(0, 10)}`
              : ''}
            .
          </p>
          <div className="mt-5 grid grid-cols-7 gap-2">
            {CHALLENGE_DAYS.map((day) => {
              const done = Boolean(state.challengeDays[String(day)]);
              return (
                <button
                  key={day}
                  type="button"
                  aria-pressed={done}
                  aria-label={`Challenge day ${day} ${done ? 'done' : 'not done'}`}
                  onClick={() => setState((prev) => toggleChallengeDay(prev, day))}
                  className={`min-h-[64px] rounded-2xl border-2 py-3 text-center transition ${
                    done
                      ? 'border-transparent bg-gradient-to-br from-teal-500 to-amber-500 text-white shadow-md'
                      : 'border-slate-200 bg-white/70 hover:border-amber-500 dark:border-slate-800 dark:bg-white/5'
                  }`}
                >
                  <span className="block text-[10px] font-extrabold uppercase">Day</span>
                  <span className="block text-lg font-extrabold">{day}</span>
                </button>
              );
            })}
          </div>
          <div
            className="progress-track mt-5"
            role="progressbar"
            aria-valuenow={Math.round((challengeDone / 7) * 100)}
            aria-valuemin={0}
            aria-valuemax={100}
            aria-label="7-day challenge progress"
          >
            <div className="progress-fill" style={{ width: `${(challengeDone / 7) * 100}%` }} />
          </div>
          <p className="mt-4 text-sm text-slate-500 dark:text-slate-400">
            Day 7 seshe baseline test abar diye score compare koro. Score na barle method change
            hobe — platform ke dosh diye lav nai.
          </p>
        </div>
      </section>

      {/* Mistake notebook */}
      <section id="mistake-notebook" className={`${cardClass} scroll-mt-24`}>
        <p className="section-label">
          <NotebookPen className="h-4 w-4" /> Mistake notebook
        </p>
        <h2 className="mt-2 text-2xl font-extrabold text-slate-900 dark:text-white">
          Nijer vul, nijer notebook e
        </h2>
        <p className="mt-2 text-sm leading-6 text-slate-500 dark:text-slate-400">
          Vul sentence ar thik sentence likhe rakho. Ekta vul 2 bar thik kore practice na korle
          fixed hobe na. Ekhon {openMistakes.length} ta vul baki ache.
        </p>
        <form onSubmit={submitMistake} className="mt-5 grid gap-3 sm:grid-cols-3">
          <input
            value={wrong}
            onChange={(event) => setWrong(event.target.value)}
            placeholder="Vul sentence, jemon: I am go to market"
            aria-label="Wrong sentence"
            className="field"
          />
          <input
            value={correct}
            onChange={(event) => setCorrect(event.target.value)}
            placeholder="Thik sentence: I am going to the market"
            aria-label="Correct sentence"
            className="field"
          />
          <div className="flex gap-2">
            <input
              value={note}
              onChange={(event) => setNote(event.target.value)}
              placeholder="Note (optional)"
              aria-label="Mistake note"
              className="field min-w-0 flex-1"
            />
            <button
              type="submit"
              className="btn-primary shrink-0 !min-h-[50px] !px-6"
            >
              Add
            </button>
          </div>
        </form>
        {state.mistakes.length === 0 ? (
          <p className="mt-5 rounded-3xl border border-dashed border-teal-900/20 bg-teal-500/5 px-5 py-4 text-sm text-slate-500 dark:border-white/15 dark:text-slate-400">
            Notebook ekhono khali. Ajker practice e prothom vul ta ekhane likho.
          </p>
        ) : (
          <ul className="mt-5 space-y-3">
            {state.mistakes.map((entry) => {
              const fixed = isMistakeFixed(entry);
              return (
                <li
                  key={entry.id}
                  className={`flex flex-wrap items-center justify-between gap-3 rounded-3xl border p-5 ${
                    fixed
                      ? 'border-teal-500/60 bg-gradient-to-br from-teal-500/10 to-amber-400/10'
                      : 'border-slate-200 bg-white/70 dark:border-slate-800 dark:bg-white/5'
                  }`}
                >
                  <div className="min-w-0">
                    <p className="text-sm text-slate-500 line-through dark:text-slate-400">
                      {entry.wrong}
                    </p>
                    <p className="font-bold text-slate-900 dark:text-white">{entry.correct}</p>
                    {entry.note && (
                      <p className="text-xs text-slate-500 dark:text-slate-400">{entry.note}</p>
                    )}
                    <p className="mt-1 badge-soft ml-1 !px-2 !py-0.5">
                      {fixed
                        ? 'Fixed ✓'
                        : `Thik practice ${entry.correctCount}/2 — aro ${2 - entry.correctCount} bar`}
                    </p>
                  </div>
                  <div className="flex shrink-0 gap-2">
                    {!fixed && (
                      <button
                        type="button"
                        onClick={() => setState((prev) => practiseMistake(prev, entry.id))}
                        className="btn-ghost !min-h-[44px] !px-4 !py-2"
                      >
                        Thik korechi
                      </button>
                    )}
                    <button
                      type="button"
                      aria-label={`Remove mistake ${entry.wrong}`}
                      onClick={() => setState((prev) => removeMistake(prev, entry.id))}
                      className="flex h-11 w-11 items-center justify-center rounded-full border border-slate-300 transition hover:border-red-400 hover:text-red-500 dark:border-slate-700"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                </li>
              );
            })}
          </ul>
        )}
      </section>

      {/* Rhea + Lina board */}
      <section className={cardClass} aria-label="Rhea research and Lina update">
        <p className="section-label">
          <Search className="h-4 w-4" /> Rhea research • Lina update
        </p>
        <h2 className="mt-2 text-2xl font-extrabold text-slate-900 dark:text-white">
          Proti ghontay research, tarpor update
        </h2>
        <div className="mt-4 grid gap-4 sm:grid-cols-2">
          <div className="rounded-3xl border border-teal-900/10 bg-gradient-to-br from-teal-500/10 via-white/60 to-amber-400/10 p-5 dark:border-white/10 dark:from-teal-500/15 dark:via-white/5 dark:to-amber-400/10">
            <h3 className="font-extrabold text-slate-900 dark:text-white">
              Rhea — Researcher Agent
            </h3>
            <p className="mt-1 text-sm leading-6 text-slate-500 dark:text-slate-400">
              Facebook, Instagram, Threads, LinkedIn, X, YouTube ar trusted source theke
              English/IELTS research kore proti ghontay report dibe. Prothom report ekhono ashe
              nai — ashle ekhane dekhabe, fake findings bosano hobe na.
            </p>
          </div>
          <div className="rounded-3xl border border-teal-900/10 bg-gradient-to-br from-teal-500/10 via-white/60 to-amber-400/10 p-5 dark:border-white/10 dark:from-teal-500/15 dark:via-white/5 dark:to-amber-400/10">
            <h3 className="font-extrabold text-slate-900 dark:text-white">
              Lina — Website Update Agent
            </h3>
            <p className="mt-1 text-sm leading-6 text-slate-500 dark:text-slate-400">
              Rhea-r research niye personal practice update sajabe. Live website e publish korte
              tomar approval lagbe. Ekhono kono update ready na.
            </p>
          </div>
        </div>
      </section>
    </>
  );
};

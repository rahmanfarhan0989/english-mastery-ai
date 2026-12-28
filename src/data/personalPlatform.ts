/**
 * Tasfiqur's personal learning + practice state.
 * Stored on-device (localStorage) so it works with or without sign-in
 * and never touches lesson data, progress or auth.
 */
export const PERSONAL_PLATFORM_STORAGE_KEY = 'em_personal_platform_v1';

export interface MistakeEntry {
  id: string;
  wrong: string;
  correct: string;
  note: string;
  /** Times Tasfiqur practised it correctly. Fixed only after 2. */
  correctCount: number;
  createdAt: string;
}

export interface BaselineResult {
  level: string;
  note: string;
  takenAt: string;
}

export interface PersonalPlatformState {
  /** Daily 30-minute plan checks, keyed by YYYY-MM-DD then step id. */
  dailyChecks: Record<string, Record<string, boolean>>;
  /** 7-day challenge: day number (1-7) -> done. */
  challengeDays: Record<string, boolean>;
  challengeStartedAt?: string;
  baseline?: BaselineResult;
  retest?: BaselineResult;
  mistakes: MistakeEntry[];
}

export const EMPTY_PERSONAL_PLATFORM: PersonalPlatformState = {
  dailyChecks: {},
  challengeDays: {},
  mistakes: [],
};

export const DAILY_PLAN_STEPS = [
  {
    id: 'listening',
    title: 'Listening',
    minutes: 10,
    detail: 'Sune bujho, tarpor answer check koro.',
    href: '/read-listen',
  },
  {
    id: 'speaking',
    title: 'Speaking',
    minutes: 10,
    detail: 'Jore bole practice koro, ekta vul fix koro.',
    href: '/practice',
  },
  {
    id: 'reading-writing',
    title: 'Reading / Writing',
    minutes: 5,
    detail: 'Ekdin Reading, ekdin Writing — choto kore.',
    href: '/ielts-drills',
  },
  {
    id: 'mistake-review',
    title: 'Mistake review',
    minutes: 5,
    detail: 'Mistake notebook er vul gula abar practice koro.',
    href: '#mistake-notebook',
  },
] as const;

export const CHALLENGE_DAYS = [1, 2, 3, 4, 5, 6, 7] as const;

function isMistakeEntry(value: unknown): value is MistakeEntry {
  if (!value || typeof value !== 'object') return false;
  const entry = value as Record<string, unknown>;
  return (
    typeof entry.id === 'string' &&
    typeof entry.wrong === 'string' &&
    typeof entry.correct === 'string' &&
    typeof entry.note === 'string' &&
    typeof entry.correctCount === 'number' &&
    typeof entry.createdAt === 'string'
  );
}

function isBaseline(value: unknown): value is BaselineResult {
  if (!value || typeof value !== 'object') return false;
  const entry = value as Record<string, unknown>;
  return (
    typeof entry.level === 'string' &&
    typeof entry.note === 'string' &&
    typeof entry.takenAt === 'string'
  );
}

export function parsePersonalPlatformState(raw: string | null): PersonalPlatformState {
  if (!raw) return { ...EMPTY_PERSONAL_PLATFORM };
  try {
    const parsed = JSON.parse(raw) as Record<string, unknown>;
    const dailyChecks =
      parsed.dailyChecks && typeof parsed.dailyChecks === 'object'
        ? (parsed.dailyChecks as Record<string, Record<string, boolean>>)
        : {};
    const challengeDays =
      parsed.challengeDays && typeof parsed.challengeDays === 'object'
        ? (parsed.challengeDays as Record<string, boolean>)
        : {};
    return {
      dailyChecks,
      challengeDays,
      challengeStartedAt:
        typeof parsed.challengeStartedAt === 'string' ? parsed.challengeStartedAt : undefined,
      baseline: isBaseline(parsed.baseline) ? parsed.baseline : undefined,
      retest: isBaseline(parsed.retest) ? parsed.retest : undefined,
      mistakes: Array.isArray(parsed.mistakes) ? parsed.mistakes.filter(isMistakeEntry) : [],
    };
  } catch {
    return { ...EMPTY_PERSONAL_PLATFORM };
  }
}

export function todayKey(now = new Date()): string {
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, '0');
  const day = String(now.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

export function toggleDailyCheck(
  state: PersonalPlatformState,
  dateKey: string,
  stepId: string,
): PersonalPlatformState {
  const day = { ...(state.dailyChecks[dateKey] ?? {}) };
  day[stepId] = !day[stepId];
  return { ...state, dailyChecks: { ...state.dailyChecks, [dateKey]: day } };
}

export function toggleChallengeDay(
  state: PersonalPlatformState,
  day: number,
  now = new Date().toISOString(),
): PersonalPlatformState {
  const key = String(day);
  return {
    ...state,
    challengeStartedAt: state.challengeStartedAt ?? now,
    challengeDays: { ...state.challengeDays, [key]: !state.challengeDays[key] },
  };
}

export function addMistake(
  state: PersonalPlatformState,
  wrong: string,
  correct: string,
  note: string,
  now = new Date().toISOString(),
): PersonalPlatformState {
  const cleanWrong = wrong.trim();
  const cleanCorrect = correct.trim();
  if (!cleanWrong || !cleanCorrect) return state;
  const exists = state.mistakes.some(
    (entry) => entry.wrong.trim().toLowerCase() === cleanWrong.toLowerCase(),
  );
  if (exists) return state;
  return {
    ...state,
    mistakes: [
      {
        id: `mistake-${now}-${cleanWrong.toLowerCase().replace(/[^a-z0-9]+/g, '-').slice(0, 40)}`,
        wrong: cleanWrong,
        correct: cleanCorrect,
        note: note.trim(),
        correctCount: 0,
        createdAt: now,
      },
      ...state.mistakes,
    ],
  };
}

/** A mistake counts as fixed only after 2 correct practices. */
export function practiseMistake(
  state: PersonalPlatformState,
  mistakeId: string,
): PersonalPlatformState {
  return {
    ...state,
    mistakes: state.mistakes.map((entry) =>
      entry.id === mistakeId
        ? { ...entry, correctCount: Math.min(entry.correctCount + 1, 2) }
        : entry,
    ),
  };
}

export function removeMistake(
  state: PersonalPlatformState,
  mistakeId: string,
): PersonalPlatformState {
  return { ...state, mistakes: state.mistakes.filter((entry) => entry.id !== mistakeId) };
}

export function isMistakeFixed(entry: MistakeEntry): boolean {
  return entry.correctCount >= 2;
}

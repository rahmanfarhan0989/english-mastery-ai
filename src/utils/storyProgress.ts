export type StorySectionKey =
  | 'reading'
  | 'grammar'
  | 'vocabulary'
  | 'comprehension'
  | 'speaking'
  | 'writing'
  | 'mockTest';

export interface StoryProgressEntry {
  reading: boolean;
  grammar: boolean;
  vocabulary: boolean;
  comprehension: boolean;
  speaking: boolean;
  writing: boolean;
  mockTest: boolean;
  mockScore: number | null; // out of 60
}

export type AllStoriesProgress = Record<number, StoryProgressEntry>;

const STORAGE_KEY = 'em_stories_progress_v1';

export function createEmptyStoryProgress(): StoryProgressEntry {
  return {
    reading: false,
    grammar: false,
    vocabulary: false,
    comprehension: false,
    speaking: false,
    writing: false,
    mockTest: false,
    mockScore: null,
  };
}

export function loadAllStoriesProgress(): AllStoriesProgress {
  if (typeof window === 'undefined') return {};
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return {};
    return JSON.parse(raw) as AllStoriesProgress;
  } catch {
    return {};
  }
}

export function saveStoryProgress(
  storyId: number,
  patch: Partial<StoryProgressEntry>
): AllStoriesProgress {
  const all = loadAllStoriesProgress();
  const prev = all[storyId] ?? createEmptyStoryProgress();
  const next: AllStoriesProgress = {
    ...all,
    [storyId]: { ...prev, ...patch },
  };
  if (typeof window !== 'undefined') {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    } catch {
      // Ignore quota errors
    }
  }
  return next;
}

export function countCompletedSections(entry?: StoryProgressEntry): number {
  if (!entry) return 0;
  const keys: StorySectionKey[] = [
    'reading',
    'grammar',
    'vocabulary',
    'comprehension',
    'speaking',
    'writing',
    'mockTest',
  ];
  return keys.filter((k) => entry[k]).length;
}

export function isStoryComplete(entry?: StoryProgressEntry): boolean {
  return countCompletedSections(entry) === 7;
}

export function getOverallStoryProgress(all: AllStoriesProgress, total = 40): {
  completedStories: number;
  total: number;
  pct: number;
} {
  let completedStories = 0;
  for (let id = 1; id <= total; id++) {
    if (isStoryComplete(all[id])) completedStories++;
  }
  return {
    completedStories,
    total,
    pct: Math.round((completedStories / total) * 100),
  };
}

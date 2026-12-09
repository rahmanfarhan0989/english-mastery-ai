import { COURSE_STAGES } from './curriculum';
import type { CefrLevel, LessonContent, LessonProgress, StageId } from '../types/domain';

export const MY_LEARNING_STORAGE_KEY = 'em_my_learning_v1';

export type LessonSkill =
  | 'Grammar'
  | 'Vocabulary'
  | 'Speaking'
  | 'Listening'
  | 'Reading'
  | 'Writing'
  | 'Conversation'
  | 'Quiz';

export const LESSON_SKILLS: LessonSkill[] = [
  'Grammar',
  'Vocabulary',
  'Speaking',
  'Listening',
  'Reading',
  'Writing',
  'Conversation',
  'Quiz',
];

export interface WordBankEntry {
  id: string;
  word: string;
  note: string;
  sourceLessonId?: string;
  known: boolean;
  createdAt: string;
}

export interface MyLearningState {
  savedLessonIds: string[];
  wordBank: WordBankEntry[];
  lastLessonId?: string;
  lastStudiedAt?: string;
}

export const EMPTY_MY_LEARNING: MyLearningState = {
  savedLessonIds: [],
  wordBank: [],
};

function isWordBankEntry(value: unknown): value is WordBankEntry {
  if (!value || typeof value !== 'object') return false;
  const entry = value as Record<string, unknown>;
  return (
    typeof entry.id === 'string' &&
    typeof entry.word === 'string' &&
    typeof entry.note === 'string' &&
    typeof entry.known === 'boolean' &&
    typeof entry.createdAt === 'string' &&
    (entry.sourceLessonId === undefined || typeof entry.sourceLessonId === 'string')
  );
}

export function parseMyLearningState(raw: string | null): MyLearningState {
  if (!raw) return { ...EMPTY_MY_LEARNING };
  try {
    const parsed = JSON.parse(raw) as Record<string, unknown>;
    const savedLessonIds = Array.isArray(parsed.savedLessonIds)
      ? [...new Set(parsed.savedLessonIds.filter((id): id is string => typeof id === 'string'))]
      : [];
    const wordBank = Array.isArray(parsed.wordBank)
      ? parsed.wordBank.filter(isWordBankEntry)
      : [];
    return {
      savedLessonIds,
      wordBank,
      lastLessonId: typeof parsed.lastLessonId === 'string' ? parsed.lastLessonId : undefined,
      lastStudiedAt: typeof parsed.lastStudiedAt === 'string' ? parsed.lastStudiedAt : undefined,
    };
  } catch {
    return { ...EMPTY_MY_LEARNING };
  }
}

export function toggleSavedLesson(state: MyLearningState, lessonId: string): MyLearningState {
  const saved = state.savedLessonIds.includes(lessonId);
  return {
    ...state,
    savedLessonIds: saved
      ? state.savedLessonIds.filter((id) => id !== lessonId)
      : [...state.savedLessonIds, lessonId],
  };
}

export function addWordBankEntry(
  state: MyLearningState,
  word: string,
  note: string,
  sourceLessonId?: string,
  now = new Date().toISOString(),
): MyLearningState {
  const cleanWord = word.trim();
  if (!cleanWord) return state;
  const exists = state.wordBank.some(
    (entry) => entry.word.trim().toLowerCase() === cleanWord.toLowerCase(),
  );
  if (exists) return state;
  return {
    ...state,
    wordBank: [
      {
        id: `word-${now}-${cleanWord.toLowerCase().replace(/[^a-z0-9]+/g, '-').slice(0, 40)}`,
        word: cleanWord,
        note: note.trim(),
        sourceLessonId,
        known: false,
        createdAt: now,
      },
      ...state.wordBank,
    ],
  };
}

export function levelForStage(stageId: StageId): CefrLevel {
  return COURSE_STAGES.find((stage) => stage.id === stageId)?.level ?? 'A0-A1';
}

export function skillForLesson(lesson: LessonContent): LessonSkill {
  const title = lesson.titleEn.toLowerCase();
  if (/quiz/.test(title)) return 'Quiz';
  if (/(communication|phone|change a plan)/.test(title)) return 'Conversation';
  if (/(greeting|introduction|question|agree|disagree|debate|presentation|storytelling|doctor|symptom|appointment|hotel)/.test(title)) {
    return 'Speaking';
  }
  if (/(alphabet|phonics|vowel|consonant|sound|listening|announcement)/.test(title)) return 'Listening';
  if (/(writing|paragraph|email|formal)/.test(title)) return 'Writing';
  if (/(family|objects|numbers|collocation|phrasal|vocabulary)/.test(title)) return 'Vocabulary';
  if (/(reading|story)/.test(title)) return 'Reading';
  if (lesson.stages.task.mode === 'speaking' && lesson.courseId === 'communicator') {
    return 'Conversation';
  }
  return 'Grammar';
}

export interface LessonLibraryFilter {
  query: string;
  level: CefrLevel | 'all';
  skill: LessonSkill | 'all';
  savedOnly: boolean;
  savedLessonIds: string[];
}

export function filterLessons(
  lessons: LessonContent[],
  filter: LessonLibraryFilter,
): LessonContent[] {
  const query = filter.query.trim().toLowerCase();
  return lessons.filter((lesson) => {
    if (filter.level !== 'all' && levelForStage(lesson.courseId) !== filter.level) return false;
    if (filter.skill !== 'all' && skillForLesson(lesson) !== filter.skill) return false;
    if (filter.savedOnly && !filter.savedLessonIds.includes(lesson.id)) return false;
    if (!query) return true;
    const haystack = [
      lesson.titleEn,
      lesson.courseId,
      levelForStage(lesson.courseId),
      skillForLesson(lesson),
      lesson.stages.explanation.structure,
      lesson.stages.explanation.whenToUseEn,
    ]
      .join(' ')
      .toLowerCase();
    return haystack.includes(query);
  });
}

export interface PathProgress {
  stageId: StageId;
  title: string;
  level: CefrLevel;
  goal: string;
  completed: number;
  total: number;
  percent: number;
  nextLesson?: LessonContent;
}

export function buildPathProgress(
  lessons: LessonContent[],
  progress: Record<string, LessonProgress>,
): PathProgress[] {
  return COURSE_STAGES.slice(0, 4).map((stage) => {
    const stageLessons = lessons
      .filter((lesson) => lesson.courseId === stage.id)
      .sort((a, b) => a.order - b.order);
    const completed = stageLessons.filter((lesson) => progress[lesson.id]?.completed).length;
    return {
      stageId: stage.id,
      title: stage.titleEn,
      level: stage.level,
      goal: stage.goalEn,
      completed,
      total: stageLessons.length,
      percent: stageLessons.length ? Math.round((completed / stageLessons.length) * 100) : 0,
      nextLesson: stageLessons.find((lesson) => !progress[lesson.id]?.completed),
    };
  });
}

export function continueLesson(
  lessons: LessonContent[],
  progress: Record<string, LessonProgress>,
  lastLessonId?: string,
): LessonContent | undefined {
  const last = lessons.find((lesson) => lesson.id === lastLessonId);
  if (last && !progress[last.id]?.completed) return last;
  return (
    lessons.find((lesson) => progress[lesson.id]?.unlocked && !progress[lesson.id]?.completed) ??
    lessons.find((lesson) => !progress[lesson.id]?.completed) ??
    lessons[0]
  );
}

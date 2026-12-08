import { describe, expect, it } from 'vitest';
import { ALL_LESSONS } from '../../data/curriculum';
import {
  addWordBankEntry,
  buildPathProgress,
  continueLesson,
  EMPTY_MY_LEARNING,
  filterLessons,
  parseMyLearningState,
  skillForLesson,
  toggleSavedLesson,
} from '../../data/myLearning';

describe('my learning', () => {
  it('parses only valid saved personal state', () => {
    const raw = JSON.stringify({
      savedLessonIds: ['foundation-1', 'foundation-1', 42],
      wordBank: [
        {
          id: 'w1',
          word: 'steady progress',
          note: 'small steps every day',
          known: false,
          createdAt: '2026-12-08T00:00:00.000Z',
        },
        { id: 2, word: 'broken' },
      ],
      lastLessonId: 'foundation-2',
    });
    const state = parseMyLearningState(raw);
    expect(state.savedLessonIds).toEqual(['foundation-1']);
    expect(state.wordBank).toHaveLength(1);
    expect(state.lastLessonId).toBe('foundation-2');
    expect(parseMyLearningState('not json')).toEqual(EMPTY_MY_LEARNING);
  });

  it('toggles saved lessons and dedupes word bank entries', () => {
    const saved = toggleSavedLesson(EMPTY_MY_LEARNING, 'foundation-1');
    expect(saved.savedLessonIds).toEqual(['foundation-1']);
    expect(toggleSavedLesson(saved, 'foundation-1').savedLessonIds).toEqual([]);

    const withWord = addWordBankEntry(
      EMPTY_MY_LEARNING,
      'Steady progress',
      'My example',
      'foundation-1',
      '2026-12-08T00:00:00.000Z',
    );
    expect(withWord.wordBank).toHaveLength(1);
    expect(addWordBankEntry(withWord, 'steady progress', 'again').wordBank).toHaveLength(1);
  });

  it('filters the lesson library by level, skill, search, and saved list', () => {
    const foundation = filterLessons(ALL_LESSONS, {
      query: '',
      level: 'A0-A1',
      skill: 'all',
      savedOnly: false,
      savedLessonIds: [],
    });
    expect(foundation.length).toBeGreaterThan(0);
    expect(foundation.every((lesson) => lesson.courseId === 'foundation')).toBe(true);

    const searched = filterLessons(ALL_LESSONS, {
      query: 'present simple',
      level: 'all',
      skill: 'all',
      savedOnly: false,
      savedLessonIds: [],
    });
    expect(searched.some((lesson) => lesson.titleEn.toLowerCase().includes('present'))).toBe(true);

    const savedOnly = filterLessons(ALL_LESSONS, {
      query: '',
      level: 'all',
      skill: 'all',
      savedOnly: true,
      savedLessonIds: [ALL_LESSONS[0].id],
    });
    expect(savedOnly.map((lesson) => lesson.id)).toEqual([ALL_LESSONS[0].id]);
    expect(ALL_LESSONS.every((lesson) => skillForLesson(lesson).length > 0)).toBe(true);
  });

  it('builds level path progress and continue lesson from basics', () => {
    const first = ALL_LESSONS[0];
    const progress = {
      [first.id]: {
        lessonId: first.id,
        unlocked: true,
        completed: true,
        bestScore: 90,
        attempts: 1,
      },
      [ALL_LESSONS[1].id]: {
        lessonId: ALL_LESSONS[1].id,
        unlocked: true,
        completed: false,
        bestScore: 0,
        attempts: 0,
      },
    };
    const paths = buildPathProgress(ALL_LESSONS, progress);
    expect(paths.map((path) => path.level)).toEqual(['A0-A1', 'A2', 'B1', 'B2']);
    expect(paths[0].completed).toBe(1);
    expect(paths[0].percent).toBeGreaterThan(0);
    expect(continueLesson(ALL_LESSONS, progress, first.id)?.id).toBe(ALL_LESSONS[1].id);
  });
});

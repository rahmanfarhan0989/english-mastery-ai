import { describe, expect, it } from 'vitest';
import { ALL_LESSONS, getLessonById, getNextLessonId } from '../../data/curriculum';
import { filterLessons, skillForLesson } from '../../data/myLearning';

describe('B2 opinion article reading pack', () => {
  it('adds one ready reading lesson after the strong adjectives lesson in sequence', () => {
    const lesson = getLessonById('advanced-14');
    expect(lesson?.titleEn).toContain('Opinion Article');
    expect(lesson?.courseId).toBe('advanced');
    expect(lesson?.order).toBe(14);
    expect(lesson?.isReady).toBe(true);
    expect(ALL_LESSONS.filter((item) => item.id === 'advanced-14')).toHaveLength(1);
    expect(getNextLessonId('advanced-13')).toBe('advanced-14');
    expect(getNextLessonId('advanced-14')).toBe('advanced-15');
  });

  it('contains examples, practice, a writing task and answerable quiz questions', () => {
    const lesson = getLessonById('advanced-14');
    expect(lesson?.stages.examples.items.length).toBeGreaterThanOrEqual(8);
    expect(lesson?.stages.practice.drills.map((drill) => drill.type)).toEqual([
      'listen_type',
      'fill_blank',
      'speak_check',
    ]);
    expect(lesson?.stages.task.mode).toBe('writing');
    expect(lesson?.stages.quiz.questions).toHaveLength(5);
    for (const question of lesson?.stages.quiz.questions ?? []) {
      expect(question.explanationEn.length).toBeGreaterThan(0);
      if (question.type === 'mcq') {
        expect(question.options).toContain(question.answer);
      }
    }
    expect(JSON.stringify(lesson)).not.toContain('/app/');
  });

  it('is findable in My Learning as B2 reading', () => {
    const lesson = getLessonById('advanced-14');
    expect(lesson && skillForLesson(lesson)).toBe('Reading');
    const found = filterLessons(ALL_LESSONS, {
      query: 'opinion article',
      level: 'B2',
      skill: 'Reading',
      savedOnly: false,
      savedLessonIds: [],
    });
    expect(found.map((item) => item.id)).toContain('advanced-14');
  });
});

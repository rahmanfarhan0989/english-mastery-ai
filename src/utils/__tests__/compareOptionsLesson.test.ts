import { describe, expect, it } from 'vitest';
import { ALL_LESSONS, getLessonById, getNextLessonId } from '../../data/curriculum';
import { filterLessons, skillForLesson } from '../../data/myLearning';

describe('compare options speaking dialogue pack', () => {
  it('adds one ready B2 speaking lesson after future forms grammar', () => {
    const lesson = getLessonById('advanced-58');
    expect(lesson?.titleEn).toContain('Compare Two Options');
    expect(lesson?.courseId).toBe('advanced');
    expect(lesson?.order).toBe(58);
    expect(lesson?.isReady).toBe(true);
    expect(ALL_LESSONS.filter((item) => item.id === 'advanced-58')).toHaveLength(1);
    expect(getNextLessonId('advanced-57')).toBe('advanced-58');
    expect(getNextLessonId('advanced-58')).toBe('advanced-59');
  });
  it('contains dialogue examples, practice, a speaking task and answerable quiz questions', () => {
    const lesson = getLessonById('advanced-58');
    expect(lesson?.stages.examples.items.length).toBeGreaterThanOrEqual(8);
    expect(lesson?.stages.practice.drills.map((d) => d.type)).toEqual(['listen_type','fill_blank','speak_check']);
    expect(lesson?.stages.task.mode).toBe('speaking');
    expect(lesson?.stages.quiz.questions).toHaveLength(5);
    for (const q of lesson?.stages.quiz.questions ?? []) {
      expect(q.explanationEn.length).toBeGreaterThan(0);
      if (q.type === 'mcq') expect(q.options).toContain(q.answer);
    }
    expect(JSON.stringify(lesson)).not.toContain('/app/');
  });
  it('is findable in My Learning as B2 speaking', () => {
    const lesson = getLessonById('advanced-58');
    expect(lesson && skillForLesson(lesson)).toBe('Speaking');
    const found = filterLessons(ALL_LESSONS, { query: 'compare two options', level: 'B2', skill: 'Speaking', savedOnly: false, savedLessonIds: [] });
    expect(found.map((i) => i.id)).toContain('advanced-58');
  });
});

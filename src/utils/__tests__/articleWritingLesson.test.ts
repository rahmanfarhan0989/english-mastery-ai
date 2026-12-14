import { describe, expect, it } from 'vitest';
import { ALL_LESSONS, getLessonById, getNextLessonId } from '../../data/curriculum';
import { filterLessons, skillForLesson } from '../../data/myLearning';

describe('article writing pack', () => {
  it('adds one ready B2 writing lesson after the discussion listening lesson', () => {
    const lesson = getLessonById('advanced-37');
    expect(lesson?.titleEn).toContain('Write an Article');
    expect(lesson?.courseId).toBe('advanced');
    expect(lesson?.order).toBe(37);
    expect(lesson?.isReady).toBe(true);
    expect(ALL_LESSONS.filter((item) => item.id === 'advanced-37')).toHaveLength(1);
    expect(getNextLessonId('advanced-36')).toBe('advanced-37');
    expect(getNextLessonId('advanced-37')).toBe('advanced-38');
  });
  it('contains examples, practice, a writing task and answerable quiz questions', () => {
    const lesson = getLessonById('advanced-37');
    expect(lesson?.stages.examples.items.length).toBeGreaterThanOrEqual(8);
    expect(lesson?.stages.practice.drills.map((d) => d.type)).toEqual(['listen_type','fill_blank','speak_check']);
    expect(lesson?.stages.task.mode).toBe('writing');
    expect(lesson?.stages.quiz.questions).toHaveLength(5);
    for (const q of lesson?.stages.quiz.questions ?? []) {
      expect(q.explanationEn.length).toBeGreaterThan(0);
      if (q.type === 'mcq') expect(q.options).toContain(q.answer);
    }
    expect(JSON.stringify(lesson)).not.toContain('/app/');
  });
  it('is findable in My Learning as B2 writing', () => {
    const lesson = getLessonById('advanced-37');
    expect(lesson && skillForLesson(lesson)).toBe('Writing');
    const found = filterLessons(ALL_LESSONS, { query: 'write an article', level: 'B2', skill: 'Writing', savedOnly: false, savedLessonIds: [] });
    expect(found.map((i) => i.id)).toContain('advanced-37');
  });
});
